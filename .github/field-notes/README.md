# Field Notes publishing workflow

The live collection is /field-notes/. It intentionally starts empty with noindex,follow until approved editorial content exists. Never upload unpublished drafts.

## Categories
Use one primary category per note. Use the exact key and label below:
- systems — Systems, competency & human realities
- commerce — Commerce & design economics
- judgement — Judgement & people leadership
- organisation — Organisational design
- futures — Industry & possible futures

## Publish an approved note
1. Copy article-template.html into field-notes/<slug>/index.html. Replace every placeholder (including CATEGORY_KEY, CATEGORY_NAME and CATEGORY_DESCRIPTION). For CATEGORY_DESCRIPTION, copy the exact paragraph from the matching data-context-category section in field-notes/index.html; keep it static in the article sidebar before the category link. Use a durable lowercase hyphenated slug, approved prose and actual date. Escape HTML values and JSON-escape TITLE_JSON and DESCRIPTION_JSON separately (escape < as Unicode U+003C in inline JSON). Keep canonical URL and author ID https://amritaganguly.com/#person. Remove the reading-time metadata block if unknown. OPTIONAL_COVER_HTML can be empty or a figure with class="article-cover", meaningful image alt text and optional caption; add approved absolute same-domain og:image and Article image metadata where appropriate. Use a representative image actually associated with the article; also set twitter:image and twitter:card to summary_large_image when suitable. For ISO_DATE, use the actual publication timestamp with timezone offset (ISO 8601) when recorded, consistently in datePublished and article:published_time; publication dates are metadata only, not visible in the article UI; otherwise retain the verified publication date. Never invent a time or timezone to clear an optional validator warning.
2. Insert a static card into the existing ul#note-list in field-notes/index.html, newest first. Use this structure:
```html
<li data-category="CATEGORY_KEY"><a class="note-card" href="./slug/"><span class="category-label">CATEGORY_NAME</span><span class="note-meta">FORMAT</span><h3>TITLE</h3><p>DESCRIPTION</p><span class="note-action">Read note <svg class="board-arrow" viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 15 15 5M6 5h9v9"/></svg></span></a></li>
```
   Optionally add an approved image before the title; the shared list-view CSS places it alongside the editorial copy. Do not display publication dates on archive cards or in the article sidebar. Remove hidden from the related section when providing static curated links. Otherwise the related section automatically reads published archive cards, excludes the current article, and groups same-category and other-category notes. For search crawlability, preferably include static related links at publication (with category label and note title), update those links as relevant new articles appear, and remove the hidden attribute. The JS fallback requires a successful same-origin archive fetch; the all-notes/category links remain usable regardless.
3. Update initial published count and add hidden to #note-empty when the first note is published. Keep #note-empty in the markup for filter-specific empty states. Remove collection noindex,follow only at first approved publication. All static cards remain accessible without JS; filtering requires JS.
4. Add the collection URL (once) and article canonical URL to sitemap.xml. No drafts or templates in sitemap. Verify canonical, article schema, links, mobile layout, category filters, related links and sitemap.

Formats may include essay, visual essay, reflection, observation or research note. Do not invent dates, citations, read times or claims. The template is a scaffold, not a published article.
