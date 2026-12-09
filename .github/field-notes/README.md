# Field Notes publishing workflow

The live collection is /field-notes/. It intentionally starts empty and has noindex,follow until there is approved editorial content. No draft text should be uploaded to this public repository.

## Publish a note

1. Copy article-template.html into field-notes/<slug>/index.html. Use a durable lowercase hyphenated slug. Replace every placeholder. Escape HTML text/attributes and separately JSON-escape TITLE_JSON and DESCRIPTION_JSON (without surrounding quotation marks; also escape < as Unicode U+003C in inline JSON). Use the actual publication date and the approved prose. Remove READ_TIME if unknown. Use meaningful h2 headings and real text for visual stories; add descriptive alt text and figure captions where needed. Optional article images go in the article's folder; include og:image and Article image if there is a suitable approved image.
2. Use the collection's shared editorial.css. Keep the article link and canonical URL identical to its final path. Use the same person ID https://amritaganguly.com/#person.
3. Replace the empty state in field-notes/index.html with a list using this structure (newest first):
   <ul class="note-list">
     <li><a class="note-card" href="./slug/"><div><span class="mono">TOPIC · FORMAT · DATE</span><h3>TITLE</h3><p>DESCRIPTION</p></div><svg class="arrow" aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 15 15 5 M6 5h9v9"/></svg></a></li>
   </ul>
   Update the published count. Remove the collection's noindex,follow tag at first publication.
4. Add the collection URL (once) and each published article canonical URL to the root sitemap.xml. Do not add drafts, templates or duplicates. Keep sitemap entries consistent with published pages.
5. Verify the page, article schema, HTML links, mobile layout, images and sitemap. Add optional social-post source links if appropriate; no requirement to reproduce every social post verbatim.

Formats may include essay, visual essay, reflection, observation or research note. No date, citation, read time or claim should be invented. A social post that has been adapted for the site can retain its original context and link back to its discussion.

The template is a scaffold, not a published article. GitHub Pages does not publish this dot-directory by default.
