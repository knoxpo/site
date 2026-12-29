import { MotionMark } from './motion-mark';
import { Home } from './home';
import { ArrowRight, ArrowDown, ArrowUp, ArrowUpRight, Mail, Check, Copy, BriefcaseBusiness, MessagesSquare } from 'lucide-react';
import { DesktopNav } from './navigation';
import { Button } from './components/ui/button';
import { Paths } from './paths';
import { Portfolio } from './showcase';
import { Auris, ProjectPlanner, VentureStory } from './labs';
import { Search, Brief, Reading, PublicationList, Repositories, Updates, topicNames } from './discovery';
import { Explorer, Guide } from './explore';
import { InsideMark } from './assembly';
import { signal } from '@joinbud/delta';
import { useDeltaValue } from '@joinbud/delta-react';
import { marked } from 'marked';
import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { contacts, divisions, launchArticle, projects, publications } from './content';
import { auris, href, sections } from './routes';
import privacy from './content/privacy-policy.html?raw';
import terms from './content/terms-and-conditions.html?raw';
import type { Page } from './routes';

type LinkProps = { to: string; children: ReactNode; className?: string };
type SiteProps = { base: string; page?: Page };

const homePath = '/';
const dateFormat = new Intl.DateTimeFormat('en', { dateStyle: 'long', timeZone: 'UTC' });

function createLinks(base: string) {
  return function Link({ to, children, className }: LinkProps) {
    return <a href={href(base, to)} className={className}>{children}</a>;
  };
}

function Arrow({ external = false }: { external?: boolean }) {
  const Icon = external ? ArrowUpRight : ArrowRight;
  return <Icon size={16} aria-hidden/>;
}

function Wordmark({ base }: { base: string }) {
  return (
    <a className="wordmark" href={base} aria-label="Knoxpo home">
      <img src={href(base, '/knoxpo.png')} width="764" height="190" alt="" />
    </a>
  );
}

function Navigation({ base, page }: SiteProps) {
  const header = useRef<HTMLElement>(null);
  const [isOpen] = useState(() => signal(false));
  const open = useDeltaValue(isOpen);
  const division = divisions.find(d=>page?.id===d.icon || (page?.id==='auris' && d.icon==='research'));
  const company = sections.filter(item=>['about','insights','careers','partnerships'].includes(item.id));
  const library = sections.filter(item=>['publications','open-source'].includes(item.id));
  const local = {
    research: [['Projects','/research/#projects'],['Publications','/publications/'],['Open source','/open-source/']],
    engineering: [['Services','/engineering/#capabilities'],['Our process','/engineering/#process']],
    ventures: [['Bidancer','/ventures/#bidancer'],['Partnerships','/partnerships/']],
  };
  const contact = division && division.icon !== 'engineering' ? '/contact/#'+(division.icon==='ventures'?'partnerships':division.icon) : '/contact/';
  useEffect(() => {
    const close = (event: Event) => {
      for (const panel of header.current?.querySelectorAll('details[open]') ?? []) {
        if (!(panel instanceof HTMLDetailsElement)) continue;
        if (event instanceof KeyboardEvent) {
          if (event.key !== 'Escape') continue;
          panel.querySelector('summary')?.focus();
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
      aria-current={page?.path === item.path || (page?.id === 'auris' && item.id === 'research') ? 'page' : undefined}>{item.label}</a>;
  }

  return <header className="header" ref={header}>
    <div className="frame header-inner">
      <div className="brand-lockup">
        <Wordmark base={base}/>
        {division && <a href={href(base,division.path)}>{division.name}</a>}
      </div>
      <DesktopNav base={base} division={division?.icon} local={division?local[division.icon]:[]}/>
      <Search base={base}/>
      <a className="header-contact" href={href(base,contact)}>Contact <Arrow /></a>
      <details className="mobile-nav" onToggle={event => isOpen.set(event.currentTarget.open)}>
        <summary aria-label={open?'Close menu':'Open menu'}><span /></summary>
        <nav aria-label="Mobile main" onClick={e=>{if ((e.target as Element).closest("a")) e.currentTarget.closest("details")!.open=false;}}>
          {division && <div className="local-menu">
            {local[division.icon].map(([name,url])=><a key={name} href={href(base,url)}>{name}</a>)}
          </div>}
          <div className="menu-divisions">
            {divisions.map(item=><a key={item.icon} href={href(base,item.path)}
              aria-current={division===item?'page':undefined}>
              <MotionMark name={item.icon}/>Knoxpo {item.name}<Arrow/>
            </a>)}
          </div>
          <div className="menu-more">
            {[...company,...library].filter(item=>!division || !local[division.icon].some(([,url])=>url===item.path)).map(link)}
          </div>
        </nav>
      </details>
    </div>
  </header>;
}
function Footer({ base }: { base: string }) {
  const Link = createLinks(base);
  return (
    <footer className="directory" id="footer">
      <div className="frame footer-main">
        <div className="footer-brand">
          <Wordmark base={base}/>
          <p>We research computing systems, develop software for clients and build our own products.</p>
          <a href={'mailto:'+contacts[0].email}><Mail size={16} aria-hidden/>{contacts[0].email}</a>
        </div>
        <nav aria-label="Footer">
          <div>
            <h2>Divisions</h2>
            {divisions.map(item=><Link key={item.name} to={item.path}>Knoxpo {item.name}</Link>)}
          </div>
          <div>
            <h2>Projects</h2>
            <Link to={auris.path}>Auris Micro OS</Link>
            {projects.slice(1).map(item=><Link key={item.name} to={item.url}>{item.name}<ArrowUpRight aria-hidden size={14}/></Link>)}
            <Link to="https://bidancer.com/">Bidancer<ArrowUpRight aria-hidden size={14}/></Link>
          </div>
          {Object.entries({
            Resources: ['publications','open-source','insights'],
            Company: ['about','careers','partnerships','contact'],
          }).map(([title,ids])=><div key={title}>
            <h2>{title}</h2>
            {ids.map(id=>sections.find(item=>item.id===id)!).map(item=>
              <Link key={item.id} to={item.path}>{item.label}</Link>)}
            {title==='Resources' && <Link to="https://github.com/knoxpo">GitHub<ArrowUpRight aria-hidden size={14}/></Link>}
          </div>)}
        </nav>
      </div>
      <div className="frame footer-bottom">
        <span>© {new Date().getUTCFullYear()} Knoxpo Solutions Pvt. Ltd.</span>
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

function Callout({ base, title, to, label }: { base: string; title: string; to: string; label: string }) {
  const Link = createLinks(base);
  return (
    <section className="frame callout">
      <h2>{title}</h2>
      <Link to={to} className="button">{label} <Arrow external={to.startsWith('https:')} /></Link>
    </section>
  );
}

function Intro({ page, base,topic,choose }: { page: Page; base: string; topic:number; choose:(index:number)=>void }) {
  const article = page.id === 'embedded-validation' ? publications[0] : page.id === 'one-knoxpo' ? launchArticle : null;
  const division = divisions.find(item=>item.path===page.path);
  const count = publications.filter(item=>!topic || item.category===topicNames[topic]).length;
  const Link = createLinks(base);
  return (
    <section className="frame intro">
      <div>
      <p className="eyebrow">
        <span />
        {article
          ? <><Link to={page.id === 'embedded-validation' ? '/publications/' : '/insights/'}>{page.label}</Link> / {article.type}</>
          : division ? division.label : page.label}
      </p>
      <h1>{division ? <>Knoxpo <em>{division.name}</em></> : page.title}</h1>
      {page.label !== 'Knoxpo' && <p className="lede">{division?.purpose ?? page.description}</p>}
      {division && <Link className="button" to={division.icon==='research'?'#projects':division.icon==='engineering'?'/contact/':'https://bidancer.com/'}>
        {division.icon==='research'?<>Research projects <ArrowDown size={16} aria-hidden/></>:
          division.icon==='engineering'?<>Discuss a project <Arrow/></>:<>Visit Bidancer <Arrow external/></>}
      </Link>}
      {page.id === 'about' && <Link className="text-link" to={launchArticle.path}>Read our story <Arrow/></Link>}
      {page.id === 'careers' && <Link className="text-link" to="#roles">Open roles <ArrowDown size={16} aria-hidden/></Link>}
      {article && <p className="article-meta">
        {article.author} <span aria-hidden="true">·</span> <time dateTime={article.date}>{dateFormat.format(new Date(article.date))}</time>
        {'version' in article && <> <span aria-hidden="true">·</span> Version {article.version}</>}
      </p>}
      </div>
      {(page.id === 'about' || page.id === 'careers' || page.id === 'partnerships' || page.id === 'open-source') &&
        <Guide id={page.id} base={base}/>}
      {page.id === 'contact' && <Brief/>}
      {page.id === 'insights' && <InsideMark/>}
      {page.id === 'publications' && <div className="explorer">
        <Paths kind="publications" active={topic} select={choose} labels={[...topicNames]}/>
        <div className="picker" role="group" aria-label="Publication topics">
          {topicNames.map((name,i)=><Button key={name} variant="ghost" aria-pressed={i===topic} onClick={()=>choose(i)}>{name}</Button>)}
        </div>
        <a className="text-link" href="#records">View {count} matching {count===1?'record':'records'} <ArrowDown size={16} aria-hidden/></a>
      </div>}
      {division && <Explorer base={base} kind={division.icon} />}
    </section>
  );
}

function Article({ page, base }: { page: Page; base: string }) {
  const article = page.id === 'embedded-validation' ? publications[0] : launchArticle;
  const html = marked.parse(article.markdown, { async: false }).replace(
    /href="(\/(?!\/)[^"]*)"/g,
    (_match, link: string) => 'href="' + href(base, link) + '"',
  );
  return <Reading html={html}/>;
}

function ContactAddress({ email, subject }: {email:string; subject:string}) {
  const [message, show] = useState('Copy address');
  useEffect(() => {
    if (message === 'Copy address') return;
    const timer = setTimeout(() => show('Copy address'), 3000);
    return () => clearTimeout(timer);
  }, [message]);
  return <div className="actions">
    <a className="text-link" href={'mailto:' + email + '?subject=' + encodeURIComponent(subject)}>{email} <Arrow external /></a>
    <Button variant="outline" className="copy" aria-label={message+' '+email} title={message} onClick={async () => {
      try {
        await navigator.clipboard.writeText(email);
        show('Copied');
      } catch {
        show('Select the address to copy');
      }
    }}>{message==='Copied'?<Check aria-hidden/>:<Copy aria-hidden/>}</Button>
    <span role="status">{message==='Copy address'?'':message}</span>
  </div>;
}

function SectionContent({ page, base,topic }: { page: Page; base: string; topic:number }) {
  const Link = createLinks(base);
  switch (page.id) {
    case 'auris':
      return <Auris base={base}/>;
    case 'research':
      return <>
        <Portfolio base={base}/>
        <Callout base={base} title="Read our test results and design decisions." to="/publications/" label="Browse publications" />
      </>;
    case 'engineering':
      return <>
        <ProjectPlanner base={base}/>
        <section className="frame company process" id="process">
          <h2>How we work</h2>
          <ol>
            <li><h3>Map the workflow</h3><p>Show us how a customer or teammate handles the task today. We identify the slowest step, the exceptions and a way to measure improvement.</p></li>
            <li><h3>Choose a first release</h3><p>We agree on one complete workflow to build first. You see what fits in the release, which decisions are open and what can wait.</p></li>
            <li><h3>Test and hand over</h3><p>Your team tries the software with real scenarios. We use that feedback to refine the release and walk your engineers through testing, deployment and support.</p></li>
          </ol>
        </section>
        <Callout base={base} title="Talk through your project with us." to="/contact/" label="Discuss a project" />
      </>;
    case 'ventures':
      return <><VentureStory/>
      <Callout base={base} title="Work with our ventures team." to="/partnerships/" label="Explore partnerships" /></>;
    case 'publications':
      return <PublicationList base={base} topic={topic} />;
    case 'open-source':
      return <Repositories/>;
    case 'insights':
      return <Updates base={base}/>;
    case 'about':
      return <section className="frame company">
        <h2>How Knoxpo works</h2>
        <p>Building applications for clients led us to questions that cut across projects. What happens when a device fails? How should an application react when its data changes? We now explore these questions in our own research and build products for problems shared by many businesses.</p>
        <div className="division-links">
          {divisions.map(item=><Link to={item.path} key={item.name}>
            <MotionMark name={item.icon}/>
            <h3>Knoxpo {item.name} <Arrow/></h3>
            <p>{item.description}</p>
          </Link>)}
        </div>
      </section>;
    case 'careers':
      return <section className="frame company split" id="roles">
        <div>
          <h2>Open roles</h2>
          <p>We don’t have any openings listed right now. You can still introduce yourself to the team.</p>
          <Link className="text-link" to="/contact/#careers">Introduce yourself <Arrow/></Link>
        </div>
        <div>
          <h3>What to include</h3>
          <ul>
            <li><Check aria-hidden/>The kind of work you’d like to do at Knoxpo</li>
            <li><Check aria-hidden/>One project and the part you played in it</li>
            <li><Check aria-hidden/>A link to a portfolio, repository or write-up you can share</li>
          </ul>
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
    case 'contact':
      return <section className="frame company split">
        <div>
          <h2>Email the team directly</h2>
          <h3><MessagesSquare aria-hidden/>Projects, research and partnerships</h3>
          <ContactAddress email={contacts[0].email} subject="Knoxpo inquiry"/>
          <h3><BriefcaseBusiness aria-hidden/>Careers</h3>
          <ContactAddress email={contacts.find(c=>c.id==='careers')!.email} subject="Career inquiry"/>
        </div>
        <div className="product-help">
          <h2>Product support</h2>
          <p>Visit the project site for documentation and support.</p>
          {[...projects, {name:'Bidancer',url:'https://bidancer.com/'}].map(({name,url})=>
            <Link key={name} to={url}>{name} <Arrow external/></Link>)}
        </div>
      </section>;
    case 'embedded-validation':
    case 'one-knoxpo':
      return <Article base={base} page={page} />;
    case 'privacy-policy':
    case 'terms-and-conditions':
      return <Reading html={page.id === 'privacy-policy' ? privacy : terms}/>;
    case 'home':
      return null;
  }
}

export function Site({ base, page }: SiteProps) {
  const [filter] = useState(()=>signal(0));
  const topic = useDeltaValue(filter);
  const Link = createLinks(base);
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Navigation base={base} page={page} />
      <main id="main" data-page={page?.id}>
        {page?.path === homePath ? <Home base={base} /> : page ? <>
          {page.id !== 'auris' && <Intro base={base} page={page} topic={topic} choose={index=>filter.set(index)} />}
          <SectionContent base={base} page={page} topic={topic} />
        </> : (
          <section className="frame intro">
            <h1>Page unavailable.</h1>
            <p className="lede">This link may have changed.</p>
            <Link to="/" className="button">Back to Knoxpo <Arrow /></Link>
          </section>
        )}
      </main>
      <Footer base={base} />
    </>
  );
}
