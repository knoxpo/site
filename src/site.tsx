import { MotionMark, XMark } from './motion-mark';
import { Home } from './home';
import { ArrowRight, ArrowDown, ArrowUp, ChevronDown, Mail, Monitor, Moon, Sun } from 'lucide-react';
import { DesktopNav } from './navigation';
import { localMenus, useCurrentLink } from './active-nav';
import './active-nav.css';
import { Button } from './components/ui/button';
import { Paths } from './paths';
import { Search, Reading, PublicationList, Repositories, Updates, topicNames } from './discovery';
import { Guide } from './explore';
import { cross, Opening } from './assembly';
import { signal } from '@joinbud/delta';
import { useDeltaValue } from '@joinbud/delta-react';
import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { askAi, contacts, divisions, launchArticle, publications, socials } from './content';
import { href, linkProps, sections } from './routes';
import { projectPages, suite } from './projects';
import privacy from './content/privacy-policy.html?raw';
import terms from './content/terms-and-conditions.html?raw';
import type { Page } from './routes';

type LinkProps = { to: string; children: ReactNode; className?: string };
type SiteProps = { base: string; page?: Page };

const dateFormat = new Intl.DateTimeFormat('en', { dateStyle: 'long', timeZone: 'UTC' });

function createLinks(base: string) {
  return function Link({ to, children, className }: LinkProps) {
    return <a {...linkProps(base, to)} className={className}>{children}</a>;
  };
}

function Arrow() {
  return <ArrowRight size={16} aria-hidden/>;
}

// Inside a division, the logo's X gives way to that division's mark.
// Elsewhere the header redraws the X itself: traced, then filled, like the home opening.
function Wordmark({ base, home, mark, trace }: { base: string; home?: boolean; mark?: 'research' | 'engineering' | 'ventures'; trace?: boolean }) {
  const logo = <img src={href(base, '/knoxpo.png')} width="764" height="190" alt="" />;
  return (
    <a className="wordmark" href={base} aria-label="Knoxpo home" aria-current={home ? 'page' : undefined}>
      {mark ? <span className="wordmark-art">{logo}<XMark name={mark} color="#ff6b1e"/></span>
        : trace ? <span className="wordmark-art">{logo}<svg className="x-trace" viewBox="-359.5 -7 764 190" aria-hidden="true"><path d={cross} pathLength="1" fill="#ff6b1e" stroke="#ff6b1e" strokeWidth="0"/></svg></span>
        : logo}
    </a>
  );
}

function Navigation({ base, page }: SiteProps) {
  const header = useRef<HTMLElement>(null);
  const [isOpen] = useState(() => signal(false));
  const open = useDeltaValue(isOpen);
  const owner = page && 'division' in page ? page.division : page?.id;
  const division = divisions.find(d=>owner===d.icon);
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
    return <a key={item.id} href={href(base,item.path)}
      aria-current={currentLink(item.path)}>{item.label}</a>;
  }

  return <header className="header" ref={header}>
    <div className="frame header-inner">
      <div className="brand-lockup">
        <Wordmark base={base} home={page?.id==='home'} mark={division?.icon} trace/>
        {division && <details className="division-switch">
          <summary aria-label={division.name+', switch division'}>{division.name}<ChevronDown size={14} aria-hidden/></summary>
          <nav aria-label="Divisions">
            {divisions.map(item=><a key={item.icon} href={href(base,item.path)}
              aria-current={item===division ? (page!.id===item.icon?'page':'location') : undefined}>
              <MotionMark name={item.icon}/>Knoxpo {item.name}
            </a>)}
          </nav>
        </details>}
      </div>
      <DesktopNav base={base} local={local} currentLink={currentLink}/>
      <Search base={base}/>
      <a className="header-contact" href={href(base,contact)} aria-current={currentLink('/contact/')}>Contact <Arrow /></a>
      <details className="mobile-nav" onToggle={event => isOpen.set(event.currentTarget.open)}>
        <summary aria-label={open?'Close menu':'Open menu'}><span /></summary>
        <nav aria-label="Mobile main" onClick={e=>{if ((e.target as Element).closest("a")) e.currentTarget.closest("details")!.open=false;}}>
          {division ? <div className="local-menu">
            {local.map(([name,url])=><a key={name} href={href(base,url)} aria-current={currentLink(url)}>{name}<Arrow/></a>)}
          </div> : <>
            <div className="menu-divisions">
              {divisions.map(item=><a key={item.icon} href={href(base,item.path)}>
                <MotionMark name={item.icon}/>Knoxpo {item.name}<Arrow/>
              </a>)}
            </div>
            <div className="menu-more">{[...company,...library].map(link)}</div>
          </>}
        </nav>
      </details>
    </div>
  </header>;
}
declare function setTheme(choice: string): void;
declare function storedTheme(): string;

function ThemeSwitch() {
  const [choice, choose] = useState('light');
  useEffect(() => choose(storedTheme()), []);
  return <div className="theme-switch" role="group" aria-label="Colour theme">
    {([['light',Sun],['dark',Moon],['system',Monitor]] as const).map(([name,Icon])=>
      <button key={name} type="button" aria-pressed={choice===name} title={name[0].toUpperCase()+name.slice(1)+' theme'}
        onClick={()=>{ setTheme(name); choose(name); }}>
        <Icon size={16} aria-hidden/><span>{name}</span>
      </button>)}
  </div>;
}

function Footer({ base }: SiteProps) {
  const Link = createLinks(base);
  return (
    <footer className="directory" id="footer">
      <div className="frame footer-main">
        <div className="footer-brand">
          <Wordmark base={base}/>
          <p>We research computing systems, develop software for clients and build our own products.</p>
          <a href={'mailto:'+contacts[0].email}><Mail size={16} aria-hidden/>{contacts[0].email}</a>
          <div className="footer-tools">
            <p>Ask AI about Knoxpo</p>
            <div className="icon-row">{askAi(base).map(([name,url,logo])=>
              <a key={name} {...linkProps(base,url)} aria-label={'Ask '+name+' about Knoxpo'} title={'Ask '+name}>
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden><path d={logo}/></svg>
              </a>)}</div>
            <p>Follow</p>
            <div className="icon-row">{socials.map(([name,url,logo])=>
              <a key={name} {...linkProps(base,url)} aria-label={'Knoxpo on '+name} title={name}>
                <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden><path d={logo}/></svg>
              </a>)}</div>
            <p>Appearance</p>
            <ThemeSwitch/>
          </div>
        </div>
        <nav aria-label="Footer">
          <div>
            <h2>Divisions</h2>
            {divisions.map(item=><Link key={item.name} to={item.path}>Knoxpo {item.name}</Link>)}
          </div>
          <div>
            <h2>Projects</h2>
            {projectPages.map(item=><Link key={item.id} to={item.path}>{item.title}</Link>)}
            <Link to={suite.path}>{suite.title}</Link>
          </div>
          {Object.entries({
            Resources: ['publications','open-source'],
            Company: ['about','insights','careers','partnerships','contact'],
          }).map(([title,ids])=><div key={title}>
            <h2>{title}</h2>
            {ids.map(id=>sections.find(item=>item.id===id)!).map(item=>
              <Link key={item.id} to={item.path}>{item.label}</Link>)}
          </div>)}
        </nav>
      </div>
      <div className="frame footer-bottom">
        <div className="footer-identity">
          <span>© {new Date().getUTCFullYear()} Knoxpo Solutions Pvt. Ltd.</span>
          <span><abbr title="Corporate Identification Number">CIN</abbr> U72900MH2019PTC329210</span>
        </div>
        <nav aria-label="Footer utilities" className="actions">
          <Link to="/privacy-policy/">Privacy policy</Link>
          <Link to="/terms-and-conditions/">Terms and conditions</Link>
          <a href="#main" aria-label="Back to top"><ArrowUp size={16} aria-hidden/></a>
        </nav>
      </div>
      <div className="frame footer-art" aria-hidden>
        <img src={href(base,'/knoxpo.png')} width="764" height="190" alt=""/>
      </div>
    </footer>
  );
}

function Intro({ page, base,topic,choose }: { page: Page; base: string; topic:number; choose:(index:number)=>void }) {
  const article = page.id === 'embedded-validation' ? publications[0] : page.id === 'one-knoxpo' ? launchArticle : null;
  const count = publications.filter(item=>!topic || item.category===topicNames[topic]).length;
  const Link = createLinks(base);
  return (
    <section className="frame intro">
      <div>
      <p className="eyebrow">
        <span />
        {article
          ? <><Link to={page.id === 'embedded-validation' ? '/publications/' : '/insights/'}>{page.label}</Link> / {article.type}</>
          : page.label}
      </p>
      <h1>{page.title}</h1>
      {page.label !== 'Knoxpo' && <p className="lede">{page.description}</p>}
      {page.id === 'about' && <Link className="text-link" to={launchArticle.path}>Read our story <Arrow/></Link>}
      {article && <p className="article-meta">
        {article.author} <span aria-hidden="true">·</span> <time dateTime={article.date}>{dateFormat.format(new Date(article.date))}</time>
        {'version' in article && <> <span aria-hidden="true">·</span> Version {article.version}</>}
      </p>}
      </div>
      {(page.id === 'about' || page.id === 'partnerships' || page.id === 'open-source') &&
        <Guide id={page.id} base={base}/>}
      {page.id === 'publications' && <div className="explorer">
        <Paths base={base} kind="publications" active={topic} select={choose} labels={[...topicNames]}/>
        <div className="picker" role="group" aria-label="Publication topics">
          {topicNames.map((name,i)=><Button key={name} variant="ghost" aria-pressed={i===topic} onClick={()=>choose(i)}>{name}</Button>)}
        </div>
        <a className="text-link" href="#records">View {count} matching {count===1?'record':'records'} <ArrowDown size={16} aria-hidden/></a>
      </div>}
    </section>
  );
}

async function articleBody(page: Page, base: string) {
  const { marked } = await import('marked');
  const article = page.id === 'embedded-validation' ? publications[0] : launchArticle;
  const html = marked.parse(article.markdown, { async: false }).replace(
    /<a href="([^"]*)"/g,
    (_match, link: string) => {
      const props = linkProps(base, link);
      return 'target' in props
        ? `<a href="${props.href}" target="${props.target}" rel="${props.rel}"`
        : `<a href="${props.href}"`;
    },
  );
  return html;
}

function SectionContent({ page, base,topic }: { page: Page; base: string; topic:number }) {
  const Link = createLinks(base);
  switch (page.id) {
    case 'publications':
      return <PublicationList base={base} topic={topic} />;
    case 'open-source':
      return <Repositories base={base}/>;
    case 'insights':
      return <Updates base={base}/>;
    case 'about':
      return <section className="frame company">
        <h2>How Knoxpo works</h2>
        <p>Building applications for clients led us to questions that cut across projects. What happens when a device fails? How should an application react when its data changes? We now explore these questions in our own research and build products for problems shared by many businesses.</p>
        <p>Knoxpo Solutions Pvt. Ltd. was incorporated in 2019 and works from offices in Surat and Mumbai. The three divisions feed each other. Client projects show us which problems keep coming back, research turns the hardest of them into tools, and ventures turn the most common into products. This site is one example: it is built with JoinBud, our own framework.</p>
        <div className="division-links">
          {divisions.map(item=><Link to={item.path} key={item.name}>
            <MotionMark name={item.icon}/>
            <h3>Knoxpo {item.name} <Arrow/></h3>
            <p>{item.description}</p>
          </Link>)}
        </div>
      </section>;
    case 'partnerships':
      return <section className="frame company">
        <h2>What could we try together?</h2>
        <div className="pilots">
          <article>
            <MotionMark name="research"/>
            <h3>Test a research question</h3>
            <p>For example, a hardware lab could run the same firmware update on two boards and compare how each recovers after a power cut.</p>
            <Link className="text-link" to="/contact/#research">Propose an experiment <Arrow/></Link>
          </article>
          <article>
            <MotionMark name="ventures"/>
            <h3>Plan a commercial pilot</h3>
            <p>A trade association could work with us to understand which details its members need before they can reply to a buyer on Bidancer.</p>
            <Link className="text-link" to="/contact/#partnerships">Discuss a pilot <Arrow/></Link>
          </article>
        </div>
      </section>;
    case 'privacy-policy':
    case 'terms-and-conditions':
      return <Reading html={page.id === 'privacy-policy' ? privacy : terms}/>;
  }
}

function StandardPage({ base, page, article }: { base: string; page: Page; article?: string }) {
  const [filter] = useState(()=>signal(0));
  const topic = useDeltaValue(filter);
  return <>
    <Intro base={base} page={page} topic={topic} choose={index=>filter.set(index)} />
    {article !== undefined ? <Reading html={article}/> : <SectionContent base={base} page={page} topic={topic} />}
  </>;
}

// Share route selection between static HTML and hydration. Keep the heavier
// illustrations and examples out of the main bundle.
async function pageContent({ base, page }: SiteProps) {
  const Link = createLinks(base);
  if (!page) return <section className="frame intro">
    <h1>Page unavailable.</h1>
    <p className="lede">This link may have changed.</p>
    <Link to="/" className="button">Back to Knoxpo <Arrow /></Link>
  </section>;

  if ('preview' in page) {
    const { ProductPreview } = await import('./product-preview');
    return <ProductPreview product={page} base={base}/>;
  }

  switch (page.id) {
    case 'home':
      return <Home base={base}/>;
    case 'careers': {
      const { Careers } = await import('./careers');
      return <Careers base={base}/>;
    }
    case 'contact': {
      const { Contact } = await import('./contact');
      return <Contact base={base}/>;
    }
    case 'auris':
    case 'joinbud':
    case 'unified-db':
    case 'bidancer': {
      const { ProjectPage } = await import('./project-pages');
      return <ProjectPage base={base} project={page}/>;
    }
    case 'engineering':
    case 'research':
    case 'ventures': {
      const { Engineering, Research, Ventures } = await import('./division-pages');
      const Division = { engineering: Engineering, research: Research, ventures: Ventures }[page.id];
      return <Division base={base}/>;
    }
    case 'embedded-validation':
    case 'one-knoxpo':
      return <StandardPage base={base} page={page} article={await articleBody(page, base)}/>;
    default:
      return <StandardPage base={base} page={page}/>;
  }
}

export async function renderSite({ base, page }: SiteProps) {
  const content = await pageContent({ base, page });
  return (
    <>
      <Opening/>
      <a className="skip" href="#main">Skip to content</a>
      <Navigation base={base} page={page} />
      <main id="main" data-page={page?.id}>
        {content}
      </main>
      <Footer base={base} />
    </>
  );
}
