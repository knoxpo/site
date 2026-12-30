import type { BrowserLocationHost } from '@joinbud/router';

// JoinBud writes paths without a trailing slash; the static host serves folders that end in one.
const strip = (path: string) => path.replace(/index\.html$/, '').replace(/(.)\/$/, '$1');
const slash = (url: string) => url.replace(/^[^?#]*/, (path) => /(\/|\.[^/]*)$/.test(path) ? path : path + '/');

export function browserHost(window: Window): BrowserLocationHost {
  const { location, history } = window;
  // history.pushState is silent about fragments, and page components follow `hashchange`.
  function announce(write: () => void) {
    const before = location.hash;
    write();
    if (location.hash !== before) window.dispatchEvent(new Event('hashchange'));
  }
  return {
    location: {
      get pathname() { return strip(location.pathname); },
      get search() { return location.search; },
      get hash() { return location.hash; },
    },
    history: {
      get state() { return history.state; },
      pushState: (data, title, url) => announce(() => history.pushState(data, title, slash(url))),
      replaceState: (data, title, url) => announce(() => history.replaceState(data, title, slash(url))),
      go: (delta) => history.go(delta),
    },
    addEventListener: (name, listener) => window.addEventListener(name, listener),
    removeEventListener: (name, listener) => window.removeEventListener(name, listener),
  };
}
