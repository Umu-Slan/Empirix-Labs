# SEO system — Empirix Labs

Centralized SEO for all HTML pages. Edit metadata in JSON, then regenerate.

## Market positioning

**Primary:** Gulf (GCC) — KSA, UAE, Kuwait, Qatar, Bahrain, Oman  
**Secondary:** Europe, then United States & Canada  

Edit `seo/site.json` (`areaServed`, `orgDescriptionEn/Ar`) and visible copy in HTML when markets change.

## Files

| File | Purpose |
|------|---------|
| `seo/site.json` | Brand, domain, OG image, areas served, market copy |
| `seo/pages.json` | Per-page title, description, keywords, hreflang pairs, FAQ |
| `scripts/apply-seo.mjs` | Injects `<!-- empirix-seo:start/end -->` + breadcrumbs |
| `scripts/generate-sitemap.mjs` | Builds `sitemap.xml` |
| `llms.txt` | AI crawlers / LLM discovery |
| `site.webmanifest` | PWA / mobile hints |
| `_redirects` | www → non-www, HTTPS (Netlify) |
| `404.html` | Custom not-found page |

## Commands

```bash
node scripts/apply-seo.mjs
node scripts/generate-sitemap.mjs
```

Run both after changing `seo/pages.json` or `seo/site.json`.

## On every new page

1. Add an entry to `seo/pages.json` (`file`, `path`, `title`, `description`, …).
2. Run the two commands above.
3. Link the page from nav/footer or related blog posts.

## After deploy (required for leads)

1. **Google Search Console** — add property `empirixlabs.com`, submit sitemap:  
   `https://empirixlabs.com/sitemap.xml`
2. Paste verification meta in `apply-seo.mjs` (comment in head block) or DNS.
3. **Bing Webmaster Tools** — same sitemap.
4. **OG image** — replace `images/empirix-logo.png` with a **1200×630** `images/og-share.jpg` and set `ogImage` in `seo/site.json`.
5. **Analytics** — GA4 / Meta Pixel (add via tag manager when ready).

## Checklist per page (automated)

- [x] Unique title & meta description  
- [x] Canonical URL  
- [x] hreflang EN ↔ AR (paired pages)  
- [x] Open Graph + Twitter Card  
- [x] JSON-LD (Organization, Service, Article, FAQ, Breadcrumb)  
- [x] Visible breadcrumb on inner pages  
- [x] `robots.txt` + `sitemap.xml`  
