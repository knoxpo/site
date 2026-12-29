import { useEffect, useState } from 'react';
import { bidancer } from './projects';
import { sections, type Page } from './routes';

const projects = '/research/#projects';
const previews = '/ventures/#upcoming';

export const localMenus = {
  research: [['Projects',projects],['Publications','/publications/'],['Open source','/open-source/']],
  engineering: [
    ['Solutions','/engineering/#solutions'],['Services','/engineering/#services'],
    ['Technologies','/engineering/#technologies'],['Industries','/engineering/#industries'],
    ['Project planner','/engineering/#capabilities'],
  ],
  ventures: [['Bidancer',bidancer.path],['Upcoming products',previews],['Partnerships','/partnerships/']],
} as const;

export type CurrentLink = (url: string) => 'page' | 'location' | undefined;

// Use canonical site paths for both SSR and hydration, independent of the deployment base.
export function currentLinkFor(page?: Page, section?: string): CurrentLink {
  if (!page) return () => undefined;
  let destination: string = page.path;
  if ('preview' in page) destination = previews;
  else if ('division' in page) destination = page.division === 'research' ? projects : page.path;
  else if (section) destination = section;
  else {
    const parent = sections.find(item => item.id !== 'home' && page.path.startsWith(item.path));
    if (parent) destination = parent.path;
  }
  return url => url !== destination ? undefined : url === page.path ? 'page' : 'location';
}

export function useCurrentLink(page?: Page) {
  const [section, setSection] = useState<string>();
  const id = page?.id;
  useEffect(() => {
    if (id !== 'research' && id !== 'engineering' && id !== 'ventures') return;
    const ranges = new Map<HTMLElement, string>();
    function add(anchor: string, url: string) {
      const element = document.getElementById(anchor);
      if (element) ranges.set(element, url);
    }
    for (const [, url] of localMenus[id]) {
      const anchor = url.split('#')[1];
      if (anchor) add(anchor, url);
    }
    if (id === 'ventures') {
      add('bidancer', bidancer.path);
      add('marketplace', bidancer.path);
    }

    // A client-only render can finish after the browser attempts the initial
    // fragment jump. Leave history restoration and reload positions alone.
    const targetElement = () => location.hash ? document.getElementById(location.hash.slice(1)) : null;
    const initial = targetElement();
    if (initial && window.scrollY === 0 && [...ranges.keys()].some(element => element.contains(initial))) {
      const [navigation] = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[];
      if (navigation?.type === 'navigate') initial.scrollIntoView({ behavior: 'instant' });
    }

    let frame = 0;
    function measure() {
      frame = 0;
      const target = targetElement();
      const line = Math.max(104, Math.min(innerHeight * .25, 200));
      let selected: string | undefined;
      let nearest = -Infinity;
      for (const [element, url] of ranges) {
        const { top, bottom } = element.getBoundingClientRect();
        if (top > line || bottom <= 64) continue;
        // The Engineering columns can share a row. Prefer the requested column,
        // including links to a nested entry such as an old product bookmark.
        if (top > nearest || (top === nearest && element.contains(target))) {
          nearest = top;
          selected = url;
        }
      }
      setSection(selected);
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(measure);
    }
    const observer = new ResizeObserver(schedule);
    for (const element of ranges.keys()) observer.observe(element);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    window.addEventListener('hashchange', schedule);
    measure();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      window.removeEventListener('hashchange', schedule);
    };
  }, [id]);
  return currentLinkFor(page, section);
}
