import { renderToString } from 'react-dom/server';
import { openSite } from '@/app/site';
import { documentTitle, href, legacy, pages, sections } from '@/data/routes';
import type { Page } from '@/data/routes';
import { aiOverview } from '@/data/ai-services';
import type { Project, Upcoming } from '@/data/projects';
import { contacts, socials } from '@/data/content';

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[char] ?? char));
}

function jsonLd(data: object) {
  return '<script type="application/ld+json">' + JSON.stringify({ '@context': 'https://schema.org', ...data })
    .replace(/</g, '\\u003c') + '</script>';
}

function breadcrumbs(trail: string[][]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: trail.map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })),
  };
}

function projectMetadata(project: Project | Upcoming, root: string, image: string) {
  const url = href(root, project.path);
  return jsonLd({
    '@type': 'WebPage',
    url, name: project.title, description: project.description, image,
    mainEntity: 'url' in project ? {
      ...('repository' in project
        ? { '@type': 'SoftwareSourceCode', codeRepository: project.repository }
        : { '@type': 'WebSite' }),
      name: project.title, url: project.url,
    } : undefined,
    breadcrumb: breadcrumbs([
      ['Knoxpo', root],
      ['Knoxpo ' + project.label, href(root, '/' + project.division + '/')],
      [project.title, url],
    ]),
  });
}

// The home page names the company and its divisions; every other page says where it sits.
function siteMetadata(page: Page, root: string) {
  if ('parent' in page) {
    const url = href(root, page.path);
    return jsonLd({
      '@type': 'WebPage', url, name: page.title, description: page.description,
      mainEntity: {
        '@type': 'Service', name: page.title, serviceType: page.title, description: page.description, url,
        provider: { '@type': 'Organization', '@id': root + '#organization', name: 'Knoxpo', url: root },
      },
      breadcrumb: breadcrumbs([
        ['Knoxpo', root],
        ['Knoxpo Engineering', href(root, '/engineering/')],
        ...[...new Set([aiOverview, page])].map(item => [item.title, href(root, item.path)]),
      ]),
    });
  }
  if (page.id !== 'home') return jsonLd(breadcrumbs([['Knoxpo', root], [page.title, href(root, page.path)]]));
  return [
    jsonLd({
      '@type': 'Organization', '@id': root + '#organization', name: 'Knoxpo',
      legalName: 'Knoxpo Solutions Pvt. Ltd.', url: root, logo: root + 'knoxpo.png',
      email: contacts[0].email, description: page.description, sameAs: socials.map(([, url]) => url),
      department: sections.filter((item) => ['research', 'engineering', 'ventures'].includes(item.id))
        .map((item) => ({ '@type': 'Organization', name: item.title, url: href(root, item.path) })),
    }),
    jsonLd({ '@type': 'WebSite', name: 'Knoxpo', url: root, publisher: { '@id': root + '#organization' } }),
  ].join('\n  ');
}

function metadata(page: Page | undefined, base: string, origin: string) {
  if (!page) return '<title>' + documentTitle() + '</title><meta name="robots" content="noindex">';
  const project = 'division' in page ? page : undefined;
  const brand = project ? 'Knoxpo ' + project.label : 'Knoxpo';
  const title = escapeHtml(documentTitle(page));
  const description = escapeHtml(page.description);
  const canonical = escapeHtml(href(origin + base, page.path));
  const image = href(origin + base, project ? '/art/share-' + project.id + '.jpg' : '/art/planes-1440.webp');
  const alt = project ? project.title + ' from ' + brand : 'Intersecting graphite planes with an orange seam';
  return [
    '<title>' + title + '</title>',
    '<meta name="description" content="' + description + '">',
    '<link rel="canonical" href="' + canonical + '">',
    '<meta name="robots" content="index, follow, max-image-preview:large">',
    '<meta property="og:site_name" content="Knoxpo">',
    '<meta property="og:type" content="' + (page.id === 'embedded-validation' || page.id === 'one-knoxpo' ? 'article' : 'website') + '">',
    '<meta property="og:title" content="' + title + '">',
    '<meta property="og:description" content="' + description + '">',
    '<meta property="og:url" content="' + canonical + '">',
    '<meta property="og:image" content="' + escapeHtml(image) + '">',
    '<meta property="og:image:alt" content="' + escapeHtml(alt) + '">',
    '<meta name="twitter:card" content="summary_large_image">',
    ...(project ? [projectMetadata(project, origin + base, image)] : []),
    ...(project ? [] : [siteMetadata(page, origin + base)]),
  ].join('\n  ');
}

export async function documents(template: string, base: string, origin: string) {
  const files = new Map<string, string>();
  for (const page of [...pages, undefined]) {
    const site = await openSite(base, page ? href(base, page.path) : base + '404.html');
    if (site.page?.id !== page?.id) throw new Error('Could not resolve ' + page?.path);
    const markup = renderToString(site.app);
    site.close();
    const html = template.replace('<title>Knoxpo</title>', () => metadata(page, base, origin))
      .replace('<div id="root"></div>', () => '<div id="root"' + (page ? '' : ' data-page="404"') + '>' +
        markup + '</div>');
    files.set(page ? page.path.slice(1) + 'index.html' : '404.html', html);
  }

  for (const [from, to] of Object.entries(legacy)) {
    const target = escapeHtml(href(base, to));
    const canonical = escapeHtml(href(origin + base, to.split('#')[0]));
    files.set(from.slice(1) + 'index.html', `<!doctype html>
<html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1, minimum-scale=1, maximum-scale=1, user-scalable=no">
<title>Page moved | Knoxpo</title><link rel="canonical" href="${canonical}">
<meta http-equiv="refresh" content="0; url=${target}"></head>
<body><main><h1>This page has moved.</h1><p><a href="${target}">Continue to the new page</a></p></main></body></html>`);
  }

  const urls = pages.map((page) => '  <url><loc>' + escapeHtml(href(origin + base, page.path)) + '</loc></url>');
  files.set('sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls.join('\n') + '\n</urlset>\n');
  // Same page list as the sitemap, grouped for assistants. Policies go under Optional per llmstxt.org.
  const groups = new Map<string, string[]>();
  for (const page of pages) {
    const group = 'division' in page || 'parent' in page || ['research', 'engineering', 'ventures'].includes(page.id)
      ? 'Knoxpo ' + page.label : page.label === 'Knoxpo' ? 'Optional' : 'Company';
    // Section headlines are slogans. Their labels say what the page is.
    const title = sections.some(item => item.id === page.id) && !page.title.startsWith('Knoxpo ') ? page.label : page.title;
    groups.set(group, [...groups.get(group) ?? [],
      '- [' + title + '](' + href(origin + base, page.path) + '): ' + page.description]);
  }
  files.set('llms.txt', [
    '# Knoxpo',
    '> Knoxpo Solutions Pvt. Ltd. is a software company in Surat and Mumbai, India, with three divisions. Knoxpo Research studies embedded systems, reactive software and database tools. Knoxpo Engineering builds software, AI agents and automated workflows for clients. Knoxpo Ventures runs the Bidancer B2B marketplace and is building the Knoxpo Business Suite: Finopser, Planner, eContract and eSign.',
    'Contact: ' + contacts[0].email + '. Careers: ' + contacts.find(item => item.id === 'careers')!.email + '.\n' +
      'Profiles: ' + socials.map(([, url]) => url).join(', '),
    ...[...groups].sort(([a], [b]) => +(a === 'Optional') - +(b === 'Optional'))
      .map(([name, lines]) => '## ' + name + '\n\n' + lines.join('\n')),
  ].join('\n\n') + '\n');
  files.set('robots.txt', 'User-agent: *\nAllow: /\nSitemap: ' + origin + base + 'sitemap.xml\n');
  return files;
}
