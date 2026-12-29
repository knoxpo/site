import { beforeAll, expect, test } from 'bun:test';
import { createServer } from 'vite';
import { pages } from '../src/routes';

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

test('each static page includes a heading, the company CIN and a single Contact link in the header', () => {
  for (const { path } of pages) {
    const source = html(path);
    expect(source.match(/<h1\b/g)?.length, path).toBe(1);
    expect(source.match(/<footer\b.*?<\/footer>/s)?.[0], path).toContain('U72900MH2019PTC329210');
    const header = source.match(/<header\b.*?<\/header>/s)?.[0];
    expect(header?.match(/href="\/site\/contact\//g)?.length, path).toBe(1);
  }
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
