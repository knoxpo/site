import { useDeltaSignal, useDeltaValue } from '@joinbud/delta-react';
import { useEffect } from 'react';
import { aiOverview } from '@/data/ai-services';
import { bidancer, suite, upcoming } from '@/data/projects';
import { sections, type Page } from '@/data/routes';

const projects = '/research/#projects';

export const localMenus = {
  research: [['Research areas','/research/#questions'],['Projects',projects],['How we work','/research/#method'],['Publications','/publications/'],['Open source','/open-source/']],
  engineering: [
    ['AI',aiOverview.path],['Solutions','/engineering/#solutions'],['Services','/engineering/#services'],
    ['Technologies','/engineering/#technologies'],['Industries','/engineering/#industries'],
    ['Project planner','/engineering/#capabilities'],
  ],
  ventures: [bidancer,{title:'Business Suite',path:suite.path},...upcoming].map(product=>[product.title.replace(/^Knoxpo /,''),product.path] as const),
} as const;

export type CurrentLink = (url: string) => 'page' | 'location' | undefined;

// Use canonical site paths for both SSR and hydration, independent of the deployment base.
export function currentLinkFor(page?: Page, section?: string): CurrentLink {
  if (!page) return () => undefined;
  let destination: string = page.path;
  if ('division' in page) destination = page.division === 'research' ? projects : page.path;
  else if ('parent' in page) destination = aiOverview.path;
  else if (section) destination = section;
  else {
    const parent = sections.find(item => item.id !== 'home' && page.path.startsWith(item.path));
    if (parent) destination = parent.path;
  }
  return url => url !== destination ? undefined : url === page.path ? 'page' : 'location';
}

export function useCurrentLink(page?: Page) {
  const sectionSignal = useDeltaSignal<string | undefined>(undefined);
  const section = useDeltaValue(sectionSignal);
  const id = page?.id;
  useEffect(() => {
    if (id !== 'research' && id !== 'engineering' && id !== 'ventures') return;
    const ranges = new Map<HTMLElement, string>();
    function add(anchor: string, url: string) {
      const element = document.getElementById(anchor);
      if (element) ranges.set(element, url);
    }
    if (id === 'engineering') add('ai', aiOverview.path);
    for (const [, url] of localMenus[id]) {
      const anchor = url.split('#')[1];
      if (anchor) add(anchor, url);
    }
    if (id === 'ventures') {
      add('bidancer', bidancer.path);
      add('marketplace', bidancer.path);
      for (const product of upcoming) add(product.id, product.path);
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
      const line = Math.max(104, Math.min(innerHeight * .25, 200));
      let selected: string | undefined;
      for (const [element, url] of ranges) {
        const { top, bottom } = element.getBoundingClientRect();
        if (top <= line && line < bottom) {
          selected = url;
          break;
        }
      }
      sectionSignal.set(selected);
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
