import { beforeAll, expect, test } from 'bun:test';
import { createServer } from 'vite';
import { pages } from '../src/routes';
import { businessSuite, projectPages } from '../src/projects';
import { industries, services, solutions, technologies } from '../src/engineering-catalog';

const base = '/site/';
const origin = 'https://knoxpo.github.io';
let files: Map<string, string>;

beforeAll(async () => {
  const vite = await createServer({
    base, appType: 'custom', server: { middlewareMode: true, ws: false, watch: null },
  });
  try {
    const { documents } = await vite.ssrLoadModule('/src/render.tsx') as typeof import('../src/render');
    files = await documents(await Bun.file('index.html').text(), base, origin);
  } finally {
    await vite.close();
  }
});

function html(path: string) {
  const file = files.get(path.slice(1) + 'index.html');
  if (!file) throw new Error('Missing static page ' + path);
  return file;
}

test('project summaries have crawlable links, local artwork and metadata for the correct division', async () => {
  const root = origin + base;
  const main = (path: string) => html(path).match(/<main\b.*?<\/main>/s)?.[0];
  for (const project of projectPages) {
    const { id, path, title, division, label, url } = project;
    const local = base + path.slice(1);
    const link = 'href="' + local + '"';
    expect(main('/')).toContain(link);
    expect(main('/' + division + '/')).toContain(link);
    expect(main(path)).toContain('href="' + url + '"');
    if ('repository' in project) expect(main(path)).toContain('href="' + project.repository + '"');
    const source = html(path);
    expect(source).toContain('<title>' + title + ' | Knoxpo ' + label + '</title>');
    expect(source.match(/<h1\b.*?<\/h1>/s)?.[0]).toContain(title);
    expect(source).toContain('<link rel="canonical" href="' + origin + local + '">');
    expect(files.get('sitemap.xml')).toContain('<loc>' + origin + local + '</loc>');
    const data = JSON.parse(source.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)![1]);
    expect(data.mainEntity.url).toBe(url);
    expect(data.breadcrumb.itemListElement.map((item: { item: string }) => item.item))
      .toEqual([root, root + division + '/', origin + local]);
    expect(data.image).toBe(root + 'art/share-' + id + '.jpg');
    expect(await Bun.file('public/art/share-' + id + '.jpg').exists()).toBe(true);
    expect(await Bun.file('public/brands/' + id + '.svg').exists()).toBe(true);
  }
});

test('each static page includes a heading, the company CIN and a single Contact link in the header', () => {
  for (const { path } of pages) {
    const source = html(path);
    expect(source.match(/<h1\b/g)?.length, path).toBe(1);
    expect(source.match(/<footer\b.*?<\/footer>/s)?.[0], path).toContain('U72900MH2019PTC329210');
    const header = source.match(/<header\b.*?<\/header>/s)?.[0];
    expect(header?.match(/href="\/site\/contact\//g)?.length, path).toBe(1);
  }
});

test('all pages share the opening and text-only footer while division menus stay local', () => {
  for (const { path } of pages) {
    const source = html(path);
    const header = source.match(/<header\b.*?<\/header>/s)![0];
    const footer = source.match(/<footer\b.*?<\/footer>/s)![0];
    const isDivision = /^\/(research|engineering|ventures)\//.test(path);
    expect(source.match(/class="opening"/g), path).toHaveLength(1);
    expect(header, path).not.toContain('All Knoxpo');
    expect(header.includes('aria-label="Company menu"'), path).toBe(!isDivision);
    expect(header.includes('class="local-menu"'), path).toBe(isDivision);
    expect(footer, path).not.toContain('project-mark');
    for (const project of projectPages) expect(footer).toContain('>'+project.title+'</a>');
  }
});

test('external sites open separately and internal links keep the current tab', () => {
  for (const { path } of pages) {
    for (const [tag, link] of html(path).matchAll(/<a\b[^>]*\bhref="([^"]+)"[^>]*>/g)) {
      if (/^https?:\/\//.test(link)) {
        expect(tag, link).toContain('target="_blank"');
        expect(tag, link).toContain('rel="noopener noreferrer"');
      } else {
        expect(tag, link).not.toContain('target="_blank"');
      }
    }
  }
});

test('the Engineering catalogue and legacy redirects share the same destinations', () => {
  const engineering = html('/engineering/');
  const groups = {
    solutions: solutions.map(item => item.title),
    services: services.map(item => item.title),
    technologies: technologies.flatMap(group => group.items),
    industries,
  };
  for (const [section, entries] of Object.entries(groups)) {
    const target = base+'engineering/#'+section;
    expect(files.get(section+'/index.html')).toContain('url='+target);
    expect(engineering).toContain('href="'+target+'"');
    const body = engineering.split('<section id="'+section+'"')[1].split('</section>')[0];
    for (const name of entries) expect(body).toContain(name);
  }
});

test('Ventures lists all four upcoming products without links to unreleased sites', () => {
  const suite = html('/ventures/').split('id="business-suite"')[1].split('</section>')[0];
  expect(suite).toContain('Knoxpo Business Suite');
  expect(businessSuite).toHaveLength(4);
  for (const { id, title } of businessSuite) {
    const listing = suite.split('id="'+id+'"')[1].split('</li>')[0];
    expect(listing).toContain(title);
    expect(listing).toContain('Early beta starting soon');
    expect(listing).not.toContain('href=');
  }
});

test('Contact offers an accessible topic picker and Auris opens with the scheduler', () => {
  const trigger = html('/contact/').match(/<button\b[^>]*id="inquiry-topic"[^>]*>/)?.[0];
  expect(trigger).toContain('role="combobox"');
  expect(trigger).toContain('data-slot="select-trigger"');
  const auris = html('/research/auris-micro-os/');
  expect(auris).toContain('id="scheduler"');
  expect(auris).toContain('aria-label="Wake Pump"');
  expect(auris).not.toContain('device-toggle');
  expect(html('/research/')).not.toContain('boot-preview');
});

test('visitor addresses and map queries use the same locations', () => {
  const contact = html('/contact/');
  const addresses = [...contact.matchAll(/<address>(.*?)<\/address>/g)]
    .map(match => match[1].replace(/<br\s*\/?>/, ', '));
  const queries = [...contact.matchAll(/href="https:\/\/www.google.com\/maps\/search\/\?api=1&amp;query=([^"]+)"/g)]
    .map(match => decodeURIComponent(match[1]));
  expect(addresses).toHaveLength(2);
  expect(addresses[0]).toMatch(/802, Homeland City.*Surat, Gujarat 395007/);
  expect(addresses[1]).toMatch(/Marol MIDC.*Andheri East.*Mumbai, Maharashtra 400093/);
  expect(queries).toEqual(addresses);
});

test('links between static pages point to existing pages and sections', () => {
  const missing: string[] = [];
  for (const { path } of pages) {
    const url = origin + base + path.slice(1);
    for (const [, link] of html(path).matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)) {
      const target = new URL(link, url);
      if (target.origin !== origin) continue;
      const destination = files.get(target.pathname.slice(base.length) + 'index.html');
      if (!target.pathname.startsWith(base) || !destination ||
        (target.hash && !destination.includes('id="' + target.hash.slice(1) + '"'))) {
        missing.push(path + ' → ' + link);
      }
    }
  }
  expect(missing).toEqual([]);
});
