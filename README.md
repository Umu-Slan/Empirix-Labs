# Empirix Labs - Acquisition Website

A conversion-focused acquisition landing page for Empirix Labs, inspired by [Hive Analytics](https://hiveanalytics.com/). Built with semantic HTML, GSAP animations, and SEO best practices.

## Features

- **Animations**: GSAP + ScrollTrigger — hero reveal, parallax, scroll-triggered reveals, number counters
- **SEO**: Meta tags, Open Graph, Twitter Card, Schema.org JSON-LD, sitemap.xml, robots.txt
- **Accessibility**: Semantic HTML, ARIA labels, keyboard-friendly navigation
- **Responsive**: Mobile-first layout with hamburger menu
- **Images**: Uses visual assets from the reference site (framerusercontent CDN)

## Structure

```
Empirix Labs/
├── index.html              # Homepage
├── services.html           # Services overview
├── about.html              # About us
├── contact.html            # Contact / Get in touch
├── styles.css              # Styles
├── animations.js           # GSAP animations
├── robots.txt              # Search engine directives
├── sitemap.xml             # Sitemap for SEO
├── blog/                   # Blog (SEO content)
│   ├── index.html
│   └── *.html              # 6 articles
├── services/               # Service funnel pages
│   ├── performance-marketing.html
│   ├── web-development.html
│   ├── ai-content-creation.html
│   ├── email-marketing.html
│   ├── content-production.html
│   └── mobile-reels-production.html
└── README.md               # This file
```

## Local Development

Open `index.html` in a browser or run a local server:

```bash
# Python
python -m http.server 8000

# Node (npx)
npx serve .
```

Then visit `http://localhost:8000`

## SEO (lead generation)

All page metadata is managed in `seo/pages.json`. After edits:

```bash
node scripts/apply-seo.mjs
node scripts/generate-sitemap.mjs
```

See [seo/README.md](seo/README.md) for Search Console, OG image, and launch checklist.

## Deployment

1. **Domain:** [empirixlabs.com](https://empirixlabs.com) — `sitemap.xml`, `robots.txt`, `_redirects`, `js/site-config.js`
2. **Contact:** grow@empirixlabs.com — FormSubmit (activate on first submission)
3. **Brand:** Empirix Labs — logo in `/images`; SEO copy in `seo/pages.json`
4. Deploy to Netlify, Vercel, Cloudflare Pages, etc. (use `_redirects` on Netlify)

## Customization

- **Brand**: Brand is Empirix Labs (empirixlabs.com) and update the logo in the header
- **Contact**: Point the form `action` to your backend or form service (Formspree, Netlify Forms, etc.)
- **Images**: Replace CDN URLs with your own hosted images in `/images`
