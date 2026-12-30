import { expect, test } from 'bun:test';
import { Script } from 'node:vm';

// Exercise the inline script that runs before the page is painted, with one tab's storage.
const template = await Bun.file('index.html').text();
const source = template.match(/<script>([\s\S]*?)<\/script>/)![1];

for (const base of ['/', '/site/']) {
  test('the opening replays on homepage and division refreshes under ' + base, () => {
    const script = new Script(source.replaceAll('%BASE_URL%', base));
    const storage = new Map<string,string>();
    function load(path: string, type: PerformanceNavigationTiming['type'], motion = true) {
      const classList = new Set<string>();
      script.runInNewContext({
        location: new URL(base + path, 'https://knoxpo.test'),
        performance: { getEntriesByType: () => [{ type }] },
        sessionStorage: { getItem: storage.get.bind(storage), setItem: storage.set.bind(storage) },
        document: Object.assign(new EventTarget(), { referrer: '', documentElement: { classList } }),
        window: new EventTarget(),
        matchMedia: () => Object.assign(new EventTarget(), { matches: motion }),
        AbortController,
      });
      return classList.has('opening-active');
    }

    expect(load('', 'navigate')).toBe(true);
    expect(load('', 'reload')).toBe(true);
    expect(load('', 'reload')).toBe(true);
    expect(load('index.html?from=share', 'reload')).toBe(true);
    for (const path of ['research/', 'engineering/', 'ventures/index.html']) expect(load(path, 'reload'), path).toBe(true);
    expect(load('research/joinbud/', 'reload')).toBe(false);
    expect(load('about/', 'reload')).toBe(false);
    expect(load('', 'navigate')).toBe(false);
    expect(load('', 'back_forward')).toBe(false);
    expect(load('', 'reload', false)).toBe(false);
  });
}
