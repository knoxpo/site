import { useDeltaSignal, useDeltaValue } from '@joinbud/delta-react';
import { ChevronDown } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { localMenus, useCurrentLink } from '@/components/layout/active-nav';
import { DesktopNav } from '@/components/layout/navigation';
import { Search } from '@/components/layout/search';
import { SiteTools } from '@/components/layout/site-tools';
import { Wordmark } from '@/components/layout/wordmark';
import { Arrow, Link } from '@/components/link';
import { MotionMark } from '@/components/motion-mark';
import { divisions } from '@/data/content';
import { href, sections, type Page } from '@/data/routes';
import '@/styles/active-nav.css';

// The division a page belongs to, which decides the menu the header shows.
export function divisionOf(page?: Page) {
  const owner = page && 'division' in page ? page.division : page && 'parent' in page ? 'engineering' : page?.id;
  return divisions.find(d=>owner===d.icon);
}

export function Header({ base, page, fresh }: { base: string; page?: Page; fresh: boolean }) {
  const header = useRef<HTMLElement>(null);
  const isOpen = useDeltaSignal(false);
  const open = useDeltaValue(isOpen);
  const division = divisionOf(page);
  const company = sections.filter(item=>['about','insights','careers','partnerships'].includes(item.id));
  const library = sections.filter(item=>['publications','open-source'].includes(item.id));
  const local = division ? localMenus[division.icon] : [];
  const currentLink = useCurrentLink(page);
  const contact = division && division.icon !== 'engineering' ? '/contact/#'+(division.icon==='ventures'?'partnerships':division.icon) : '/contact/';
  useEffect(() => {
    const bar = header.current!;
    const sync = () => bar.toggleAttribute('data-scrolled', window.scrollY >= 10);
    sync();
    window.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('pageshow', sync);
    return () => {
      window.removeEventListener('scroll', sync);
      window.removeEventListener('pageshow', sync);
    };
  }, []);

  useEffect(() => {
    const close = (event: Event) => {
      for (const panel of header.current?.querySelectorAll('details[open]') ?? []) {
        if (!(panel instanceof HTMLDetailsElement)) continue;
        if (event instanceof KeyboardEvent) {
          if (event.key !== 'Escape') continue;
          panel.querySelector('summary')?.focus({ preventScroll: true });
        } else if (event.target instanceof Node && panel.contains(event.target)) continue;
        panel.open = false;
      }
    };
    const desktop = matchMedia('(min-width: 1001px)');
    desktop.addEventListener('change',close);
    document.addEventListener('keydown',close);
    document.addEventListener('pointerdown',close);
    document.addEventListener('focusin',close);
    return () => {
      desktop.removeEventListener('change',close);
      document.removeEventListener('keydown',close);
      document.removeEventListener('pointerdown',close);
      document.removeEventListener('focusin',close);
    };
  }, []);

  function link(item: typeof sections[number]) {
    return <Link key={item.id} href={href(base,item.path)}
      aria-current={currentLink(item.path)}>{item.label}</Link>;
  }

  return <header className="header" ref={header} data-fresh={fresh || undefined}>
    <div className="frame header-inner">
      <div className="brand-lockup">
        <Wordmark base={base} home={page?.id==='home'} mark={division?.icon} trace/>
        {division && <details className="division-switch">
          <summary aria-label={division.name+', switch division'}>{division.name}<ChevronDown size={14} aria-hidden/></summary>
          <nav aria-label="Divisions" onClick={e=>{if ((e.target as Element).closest("a")) e.currentTarget.closest("details")!.open=false;}}>
            {divisions.map(item=><Link key={item.icon} href={href(base,item.path)}
              aria-current={item===division ? (page!.id===item.icon?'page':'location') : undefined}>
              <MotionMark name={item.icon}/>Knoxpo {item.name}
            </Link>)}
          </nav>
        </details>}
      </div>
      <DesktopNav base={base} local={local} currentLink={currentLink}/>
      <Search base={base}/>
      <Link className="header-contact" href={href(base,contact)} aria-current={currentLink('/contact/')}>Contact <Arrow /></Link>
      <details className="mobile-nav" onToggle={event => isOpen.set(event.currentTarget.open)}>
        <summary aria-label={open?'Close menu':'Open menu'}><span /></summary>
        <div className="menu-panel" onClick={e=>{if ((e.target as Element).closest("a")) e.currentTarget.closest("details")!.open=false;}}>
        <nav aria-label="Mobile main">
          {division ? <div className="local-menu">
            {local.map(([name,url])=><Link key={name} href={href(base,url)} aria-current={currentLink(url)}>{name}<Arrow/></Link>)}
          </div> : <>
            <div className="menu-divisions">
              {divisions.map(item=><Link key={item.icon} href={href(base,item.path)}>
                <MotionMark name={item.icon}/>Knoxpo {item.name}<Arrow/>
              </Link>)}
            </div>
            <div className="menu-more">{[...company,...library].map(link)}</div>
          </>}
        </nav>
        <div className="menu-tools"><SiteTools base={base}/></div>
        </div>
      </details>
    </div>
  </header>;
}
declare function setTheme(choice: string): void;
declare function storedTheme(): string;
