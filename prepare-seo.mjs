// Run once the public site URL is known: node prepare-seo.mjs https://your-domain/
import { readFileSync, writeFileSync } from 'node:fs';

const base = new URL(process.argv[2]);
if (base.protocol !== 'https:' || base.search || base.hash || base.username || base.password) {
  throw new Error('Provide a public HTTPS base URL without credentials, query or fragment.');
}
if (!base.pathname.endsWith('/')) base.pathname += '/';
const root = new URL('./', import.meta.url);
const pages = ['index', 'about', 'social-media', 'software', 'marketing-research', 'talent-education', 'rnd-tech', 'contact', 'privacy'];
const entries = [];
for (const page of pages) {
  const file = new URL(page + '.html', root);
  const canonical = new URL(page === 'index' ? '' : page + '.html', base).href;
  const html = readFileSync(file, 'utf8').replace(/  <!-- public URLs -->[\s\S]*?<!-- end public URLs -->\n/, '');
  const tags = [
    '  <!-- public URLs -->',
    '  <link rel="canonical" href="' + canonical + '">',
    '  <meta property="og:url" content="' + canonical + '">',
    '  <meta property="og:image" content="' + new URL('share.png', base).href + '">',
    '  <meta property="og:image:alt" content="Poppi – Công nghệ và truyền thông cho doanh nghiệp">',
    '  <!-- end public URLs -->'
  ];
  writeFileSync(file, html.replace('</head>', tags.join('\n') + '\n</head>'));
  entries.push('  <url><loc>' + canonical.replaceAll('&', '&amp;') + '</loc></url>');
}
writeFileSync(new URL('sitemap.xml', root), [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...entries,
  '</urlset>', ''
].join('\n'));
writeFileSync(new URL('robots.txt', root), 'User-agent: *\nAllow: /\nSitemap: ' + new URL('sitemap.xml', base).href + '\n');
