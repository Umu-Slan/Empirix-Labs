/**
 * Apply centralized SEO metadata to all HTML pages.
 * Run: node scripts/apply-seo.mjs
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');
const site = JSON.parse(fs.readFileSync(path.join(root, 'seo', 'site.json'), 'utf8'));
const { pages } = JSON.parse(fs.readFileSync(path.join(root, 'seo', 'pages.json'), 'utf8'));

const SEO_START = '<!-- empirix-seo:start -->';
const SEO_END = '<!-- empirix-seo:end -->';
const BC_START = '<!-- empirix-breadcrumb:start -->';
const BC_END = '<!-- empirix-breadcrumb:end -->';

function escAttr(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;');
}

function escHtml(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
}

function absUrl(p) {
  const base = site.url.replace(/\/$/, '');
  const clean = p.startsWith('/') ? p : `/${p}`;
  return `${base}${clean === '/' ? '/' : clean}`;
}

function relHref(fromFile, toPath) {
  const fromDir = path.dirname(fromFile).replace(/\\/g, '/');
  const target = toPath.startsWith('/') ? toPath.slice(1) : toPath;
  let rel = path.relative(fromDir === '.' ? '' : fromDir, target).replace(/\\/g, '/');
  if (!rel.startsWith('.') && rel !== '') rel = './' + rel;
  if (rel === '') rel = path.basename(target) || 'index.html';
  if (toPath.endsWith('/') && !rel.endsWith('/')) {
    const idx = target.endsWith('/') ? path.join(target, 'index.html') : target;
    rel = path.relative(fromDir === '.' ? '' : fromDir, idx).replace(/\\/g, '/');
    if (!rel.startsWith('.')) rel = './' + rel;
  }
  return rel || 'index.html';
}

function stripLegacySeo(head) {
  return head
    .replace(/<meta name="description"[^>]*>\s*/gi, '')
    .replace(/<meta name="keywords"[^>]*>\s*/gi, '')
    .replace(/<meta name="robots"[^>]*>\s*/gi, '')
    .replace(/<meta name="author"[^>]*>\s*/gi, '')
    .replace(/<link rel="canonical"[^>]*>\s*/gi, '')
    .replace(/<link rel="alternate"[^>]*hreflang[^>]*>\s*/gi, '')
    .replace(/<link rel="sitemap"[^>]*>\s*/gi, '')
    .replace(/<meta property="og:[^"]+"[^>]*>\s*/gi, '')
    .replace(/<meta property="article:[^"]+"[^>]*>\s*/gi, '')
    .replace(/<meta name="twitter:[^"]+"[^>]*>\s*/gi, '')
    .replace(/<meta name="theme-color"[^>]*>\s*/gi, '')
    .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>\s*/gi, '');
}

function buildHreflang(page) {
  if (!page.alternate) return '';
  const en =
    page.lang === 'en' ? absUrl(page.path) : absUrl(page.alternate);
  const ar =
    page.lang === 'ar' ? absUrl(page.path) : absUrl(page.alternate);
  return `  <link rel="alternate" hreflang="en" href="${en}">
  <link rel="alternate" hreflang="ar" href="${ar}">
  <link rel="alternate" hreflang="x-default" href="${en}">`;
}

function buildSchema(page) {
  const url = absUrl(page.path);
  const graph = [];
  const org = {
    '@type': 'Organization',
    '@id': `${site.url}/#organization`,
    name: site.name,
    url: site.url,
    logo: { '@type': 'ImageObject', url: site.logo },
    email: site.email,
    description: page.lang === 'ar' ? site.orgDescriptionAr : site.orgDescriptionEn,
    areaServed: site.areaServed,
  };

  if (page.type === 'home') {
    graph.push(org);
    graph.push({
      '@type': 'WebSite',
      '@id': `${site.url}/#website`,
      url: site.url,
      name: site.name,
      description: page.description,
      publisher: { '@id': `${site.url}/#organization` },
      inLanguage: ['en', 'ar'],
    });
    graph.push({
      '@type': 'ProfessionalService',
      '@id': `${site.url}/#service`,
      name: site.name,
      url: site.url,
      image: site.ogImage,
      email: site.email,
      description: page.description,
      areaServed: site.areaServed,
      serviceType: site.serviceTypes,
      provider: { '@id': `${site.url}/#organization` },
    });
  } else if (page.type === 'service') {
    graph.push(org);
    graph.push({
      '@type': 'Service',
      name: page.serviceName,
      serviceType: page.serviceName,
      url,
      description: page.description,
      provider: { '@id': `${site.url}/#organization` },
      areaServed: site.areaServed,
    });
    if (page.faq?.length) {
      graph.push({
        '@type': 'FAQPage',
        mainEntity: page.faq.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      });
    }
  } else if (page.type === 'services') {
    graph.push(org);
    const items = [
      '/services/performance-marketing.html',
      '/services/web-development.html',
      '/services/ai-content-creation.html',
      '/services/email-marketing.html',
      '/services/content-production.html',
      '/services/mobile-reels-production.html',
    ];
    graph.push({
      '@type': 'ItemList',
      name: page.lang === 'ar' ? 'خدمات إمبيريكس لابز' : 'Empirix Labs Services',
      itemListElement: items.map((p, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        url: absUrl(p),
      })),
    });
  } else if (page.type === 'article') {
    graph.push({
      '@type': 'Article',
      headline: page.title.replace(/ \| Empirix Labs.*$/, ''),
      description: page.description,
      datePublished: page.published,
      dateModified: page.published,
      author: { '@type': 'Organization', name: site.name },
      publisher: {
        '@type': 'Organization',
        name: site.name,
        logo: { '@type': 'ImageObject', url: site.logo },
      },
      image: site.ogImage,
      mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    });
  } else if (page.type === 'blog-index') {
    graph.push(org);
    graph.push({
      '@type': 'Blog',
      name: `${site.name} Blog`,
      url,
      description: page.description,
      publisher: { '@id': `${site.url}/#organization` },
    });
  } else {
    graph.push(org);
    graph.push({
      '@type': 'WebPage',
      name: page.title,
      url,
      description: page.description,
      isPartOf: { '@id': `${site.url}/#website` },
    });
  }

  if (page.breadcrumb?.length) {
    const homeName = page.lang === 'ar' ? 'الرئيسية' : 'Home';
    const homePath = page.lang === 'ar' ? '/ar/' : '/';
    const crumbs = [
      { name: homeName, path: homePath },
      ...page.breadcrumb,
    ];
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: crumbs.map((c, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: c.name,
        item: absUrl(c.path),
      })),
    });
  }

  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, null, 2);
}

function buildSeoBlock(page) {
  const url = absUrl(page.path);
  const locale = page.lang === 'ar' ? site.localeAr : site.locale;
  const ogType = page.type === 'article' ? 'article' : 'website';
  const hreflang = buildHreflang(page);
  const manifestHref = relHref(page.file, '/site.webmanifest');
  const articleMeta =
    page.type === 'article'
      ? `  <meta property="article:published_time" content="${page.published}">\n  <meta property="article:author" content="${site.name}">\n`
      : '';

  return `${SEO_START}
  <meta name="description" content="${escAttr(page.description)}">
  <meta name="keywords" content="${escAttr(page.keywords)}">
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
  <meta name="author" content="${escAttr(site.name)}">
  <meta name="theme-color" content="#0a0a0a">
  <link rel="canonical" href="${url}">
  <link rel="manifest" href="${manifestHref}">
  <link rel="sitemap" type="application/xml" title="Sitemap" href="${site.url}/sitemap.xml">
${hreflang}
  <meta property="og:site_name" content="${escAttr(site.name)}">
  <meta property="og:type" content="${ogType}">
  <meta property="og:title" content="${escAttr(page.title)}">
  <meta property="og:description" content="${escAttr(page.description)}">
  <meta property="og:url" content="${url}">
  <meta property="og:locale" content="${locale}">
  <meta property="og:image" content="${site.ogImage}">
  <meta property="og:image:alt" content="${escAttr(site.name)} — ${escAttr(site.tagline)}">
${articleMeta}  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escAttr(page.title)}">
  <meta name="twitter:description" content="${escAttr(page.description)}">
  <meta name="twitter:image" content="${site.ogImage}">
  <!-- Google Search Console: <meta name="google-site-verification" content="YOUR_CODE" /> -->
  <script type="application/ld+json">
${buildSchema(page)}
  </script>
${SEO_END}`;
}

function buildBreadcrumb(page) {
  if (!page.breadcrumb?.length) return '';
  const homeName = page.lang === 'ar' ? 'الرئيسية' : 'Home';
  const homePath = page.lang === 'ar' ? '/ar/' : '/';
  const crumbs = [{ name: homeName, path: homePath }, ...page.breadcrumb];
  const items = crumbs
    .map((c, i) => {
      const isLast = i === crumbs.length - 1;
      const href = relHref(page.file, c.path);
      if (isLast) return `<li aria-current="page">${escHtml(c.name)}</li>`;
      return `<li><a href="${href}">${escHtml(c.name)}</a></li>`;
    })
    .join('\n        ');
  const label = page.lang === 'ar' ? 'مسار التنقل' : 'Breadcrumb';
  return `${BC_START}
    <nav class="breadcrumb" aria-label="${label}">
      <ol>
        ${items}
      </ol>
    </nav>
${BC_END}`;
}

function applyPage(page) {
  const filePath = path.join(root, page.file);
  if (!fs.existsSync(filePath)) {
    console.warn('Missing:', page.file);
    return;
  }
  let html = fs.readFileSync(filePath, 'utf8');
  const seoBlock = buildSeoBlock(page);
  const bcBlock = buildBreadcrumb(page);

  if (html.includes(SEO_START)) {
    html = html.replace(new RegExp(`${SEO_START}[\\s\\S]*?${SEO_END}`), seoBlock);
  } else {
    const headMatch = html.match(/<head>([\s\S]*?)<\/head>/i);
    if (headMatch) {
      let head = stripLegacySeo(headMatch[1]);
      head = head.replace(
        /(<meta name="viewport"[^>]*>)/i,
        `$1\n${seoBlock}`
      );
      head = head.replace(/<title>[\s\S]*?<\/title>\s*/i, '');
      html = html.replace(headMatch[0], `<head>${head}\n  <title>${escHtml(page.title)}</title>\n</head>`);
    }
  }

  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escHtml(page.title)}</title>`);

  if (bcBlock) {
    if (html.includes(BC_START)) {
      html = html.replace(new RegExp(`${BC_START}[\\s\\S]*?${BC_END}`), bcBlock);
    } else {
      html = html.replace(/(<main[^>]*>)/i, `$1\n${bcBlock}`);
    }
  }

  fs.writeFileSync(filePath, html);
  console.log('SEO ✓', page.file);
}

pages.forEach(applyPage);
console.log(`\nDone — ${pages.length} pages updated.`);
