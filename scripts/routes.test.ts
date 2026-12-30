import { expect, test } from 'bun:test';
import { createBrowserLocation } from '@joinbud/router';
import { browserHost } from '../src/app/history';
import { createMatcher, href, legacy, pages } from '../src/data/routes';

for (const base of ['/', '/site/']) {
  const matcher = createMatcher(base);
  const matched = async (url: string) => (await matcher.recognize(url)).matches[0]?.route.id;

  test('every canonical route resolves under ' + base, async () => {
    for (const page of pages) expect(await matched(href(base, page.path))).toBe(page.id);
    expect(await matched(href(base, '/missing-page/'))).toBe('not-found');
  });

  test('every legacy target points to a current route under ' + base, async () => {
    for (const target of Object.values(legacy)) {
      expect(await matched(href(base, target.split('#')[0]))).not.toBe('not-found');
    }
  });
}

test('the address bar keeps trailing slashes and fragment changes are announced', () => {
  const url = new URL('https://knoxpo.test/site/research/index.html');
  const events: string[] = [];
  const window = Object.assign(new EventTarget(), {
    location: url,
    history: {
      state: null as unknown,
      pushState(state: unknown, _title: string, next: string) { this.state = state; url.href = new URL(next, url).href; },
      replaceState(state: unknown, title: string, next: string) { this.pushState(state, title, next); },
      go() {},
    },
  });
  window.addEventListener('hashchange', () => events.push(url.hash));
  const location = createBrowserLocation(browserHost(window as unknown as Window), 'knoxpo');
  expect(location.current().href).toBe('/site/research');
  location.push('/site/engineering?service=x#capabilities');
  expect(url.pathname + url.search + url.hash).toBe('/site/engineering/?service=x#capabilities');
  location.push('/site/404.html');
  expect(url.pathname).toBe('/site/404.html');
  expect(events).toEqual(['#capabilities', '']);
});
