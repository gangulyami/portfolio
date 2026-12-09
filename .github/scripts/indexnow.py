"""Notify IndexNow only for sitemap-listed new, updated or removed URLs."""
import json
import os
import pathlib
import subprocess
import time
import urllib.request
import urllib.error
import urllib.parse
import xml.etree.ElementTree as ET

HOST = "amritaganguly.com"
ROOT = "https://" + HOST + "/"
KEY = "9111db4d5ec4451eb0d93b873f2cd09a"
KEY_FILE = KEY + ".txt"
NS = {"s": "http://www.sitemaps.org/schemas/sitemap/0.9"}

def git(*args):
    return subprocess.check_output(["git", *args], text=True).strip()

def urls(xml):
    return {e.text for e in ET.fromstring(xml).findall("s:url/s:loc", NS)
            if e.text and urllib.parse.urlsplit(e.text).netloc == HOST
            and urllib.parse.urlsplit(e.text).scheme == "https"}

def path_for(url):
    path = urllib.parse.unquote(urllib.parse.urlsplit(url).path).lstrip("/")
    return path + "index.html" if not path or path.endswith("/") else path

def read_url(url, headers=None):
    with urllib.request.urlopen(urllib.request.Request(url, headers=headers or {}), timeout=25) as r:
        return r.read()

def main():
    current = urls(pathlib.Path("sitemap.xml").read_text())
    before = os.getenv("BEFORE_SHA", "")
    head = git("rev-parse", "HEAD")
    initial = os.getenv("EVENT_NAME") == "workflow_dispatch"
    if not initial:
        try:
            git("cat-file", "-e", before + ":" + KEY_FILE)
            old = urls(git("show", before + ":sitemap.xml"))
            changed = set(git("-c", "core.quotepath=false", "diff", "--name-only", before, head).splitlines())
            selected = (current ^ old) | {u for u in current if path_for(u) in changed}
            # A shared stylesheet change may affect all published articles.
            if "field-notes/editorial.css" in changed:
                selected |= {u for u in current if u.startswith(ROOT + "field-notes/")}
        except subprocess.CalledProcessError:
            initial = True
    if initial:
        selected = current
    if not selected:
        print("No changed public URLs to submit.")
        return
    api = "https://api.github.com/repos/" + os.environ["GITHUB_REPOSITORY"] + "/actions/runs?head_sha=" + head + "&per_page=30"
    headers = {"Authorization": "Bearer " + os.environ["GH_TOKEN"], "Accept": "application/vnd.github+json", "User-Agent": "portfolio-indexnow"}
    for attempt in range(40):
        try:
            runs = json.loads(read_url(api, headers))["workflow_runs"]
            deployed = any(r["name"] == "pages build and deployment" and r["head_sha"] == head and r["conclusion"] == "success" for r in runs)
            if deployed and read_url(ROOT + KEY_FILE).decode().strip() == KEY:
                break
        except (urllib.error.URLError, TimeoutError, ValueError):
            pass
        time.sleep(15)
    else:
        raise RuntimeError("Pages deployment or live key could not be verified; no URLs submitted.")
    payload = {"host": HOST, "key": KEY, "keyLocation": ROOT + KEY_FILE, "urlList": sorted(selected)}
    req = urllib.request.Request("https://api.indexnow.org/indexnow", data=json.dumps(payload).encode(), headers={"Content-Type": "application/json; charset=utf-8", "User-Agent": "portfolio-indexnow"}, method="POST")
    with urllib.request.urlopen(req, timeout=40) as response:
        if response.status not in (200, 202):
            raise RuntimeError("Unexpected response: " + str(response.status))
        print(f"IndexNow HTTP {response.status}: {len(selected)} URLs submitted.")
        print("\n".join(sorted(selected)))

if __name__ == "__main__":
    main()
