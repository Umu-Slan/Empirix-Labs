/**
 * Generate sitemap.xml from seo/pages.json
 * Run: node scripts/generate-sitemap.mjs
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');
const site = JSON.parse(fs.readFileSync(path.join(root, 'seo', 'site.json'), 'utf8'));
const { pages } = JSON.parse(fs.readFileSync(path.join(root, 'seo', 'pages.json'), 'utf8'));

const today = new Date().toISOString().slice(0, 10);
const base = site.url.replace(/\/$/, '');

function abs(p) {
  const clean = p.startsWith('/') ? p : `/${p}`;
  return `${base}${clean}`;
}

function urlEntry(page) {
  const loc = abs(page.path);
  let links = '';
  if (page.alternate) {
    const en = page.lang === 'en' ? loc : abs(page.alternate);
    const ar = page.lang === 'ar' ? loc : abs(page.alternate);
    links = `
    <xhtml:link rel="alternate" hreflang="en" href="${en}"/>
    <xhtml:link rel="alternate" hreflang="ar" href="${ar}"/>`;
  }
  return `  <url>
    <loc>${loc}</loc>${links}
    <lastmod>${today}</lastmod>
    <changefreq>${page.changefreq || 'monthly'}</changefreq>
    <priority>${page.priority ?? 0.5}</priority>
  </url>`;
}

const body = pages.map(urlEntry).join('\n');
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${body}
</urlset>
`;

fs.writeFileSync(path.join(root, 'sitemap.xml'), xml);
console.log(`sitemap.xml — ${pages.length} URLs`);
