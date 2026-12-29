import { renderToString } from 'react-dom/server';
import { Site } from './site';
import { findPage, href, legacy, pages } from './routes';
import type { Page } from './routes';

const opening = `try {
  if (!location.hash && localStorage.getItem('knoxpo-motion') !== 'paused' && matchMedia('(prefers-reduced-motion: no-preference)').matches &&
      !sessionStorage.getItem('knoxpo-x')) {
    sessionStorage.setItem('knoxpo-x', 'seen');
    const root = document.documentElement;
    root.classList.add('opening-active');
    const finish = () => {
      root.classList.remove('opening-active');
      for (const event of events) window.removeEventListener(event, finish);
    };
    const events = ['keydown', 'pointerdown', 'wheel', 'touchstart'];
    for (const event of events) window.addEventListener(event, finish, { passive: true });
    setTimeout(finish, 3700);
  }
} catch {}`;

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[char] ?? char));
}

function metadata(page: Page | undefined, base: string, origin: string) {
  const icon = '<link rel="icon" href="' + escapeHtml(href(base, '/favicon.ico')) + '">';
  if (!page) return '<title>Page unavailable | Knoxpo</title><meta name="robots" content="noindex">' + icon;
  const title = escapeHtml(page.title + ' | Knoxpo');
  const description = escapeHtml(page.description);
  const canonical = escapeHtml(href(origin + base, page.path));
  const image = escapeHtml(href(origin + base, '/art/planes-1440.webp'));
  return [
    '<title>' + title + '</title>',
    icon,
    '<meta name="description" content="' + description + '">',
    '<link rel="canonical" href="' + canonical + '">',
    '<meta property="og:site_name" content="Knoxpo">',
    '<meta property="og:type" content="' + (page.id === 'embedded-validation' || page.id === 'one-knoxpo' ? 'article' : 'website') + '">',
    '<meta property="og:title" content="' + title + '">',
    '<meta property="og:description" content="' + description + '">',
    '<meta property="og:url" content="' + canonical + '">',
    '<meta property="og:image" content="' + image + '">',
    '<meta property="og:image:alt" content="Intersecting graphite planes with an orange seam">',
    '<meta name="twitter:card" content="summary_large_image">',
    page.id === 'home' ? '<script>' + opening + '</script>' : '',
  ].join('\n  ');
}

export async function documents(template: string, base: string, origin: string) {
  const files = new Map<string, string>();
  for (const page of [...pages, undefined]) {
    if (page && (await findPage(href(base, page.path), base))?.id !== page.id) {
      throw new Error('Could not resolve ' + page.path);
    }
    const html = template.replace('<title>Knoxpo</title>', () => metadata(page, base, origin))
      .replace('<div id="root"></div>', () => '<div id="root"' + (page ? '' : ' data-page="404"') + '>' +
        renderToString(<Site base={base} page={page} />) + '</div>');
    files.set(page ? page.path.slice(1) + 'index.html' : '404.html', html);
  }

  for (const [from, to] of Object.entries(legacy)) {
    const target = escapeHtml(href(base, to));
    const canonical = escapeHtml(href(origin + base, to.split('#')[0]));
    files.set(from.slice(1) + 'index.html', `<!doctype html>
<html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Page moved | Knoxpo</title><link rel="canonical" href="${canonical}">
<meta http-equiv="refresh" content="0; url=${target}"></head>
<body><main><h1>This page has moved.</h1><p><a href="${target}">Continue to the new page</a></p></main></body></html>`);
  }

  const urls = pages.map((page) => '  <url><loc>' + escapeHtml(href(origin + base, page.path)) + '</loc></url>');
  files.set('sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls.join('\n') + '\n</urlset>\n');
  files.set('robots.txt', 'User-agent: *\nAllow: /\nSitemap: ' + origin + base + 'sitemap.xml\n');
  return files;
}
