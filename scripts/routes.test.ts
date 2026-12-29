import { expect, test } from 'bun:test';
import { findPage, href, legacy, pages } from '../src/routes';

for (const base of ['/', '/site/']) {
  test('every canonical route and its static HTML entry resolve under ' + base, async () => {
    for (const page of pages) {
      const url = href(base, page.path);
      expect((await findPage(url, base))?.id).toBe(page.id);
      expect((await findPage(url + 'index.html', base))?.id).toBe(page.id);
    }
    expect(await findPage(href(base, '/missing-page/'), base)).toBeUndefined();
  });

  test('every legacy target points to a current route under ' + base, async () => {
    for (const target of Object.values(legacy)) {
      expect(await findPage(href(base, target.split('#')[0]), base)).toBeDefined();
    }
  });
}
