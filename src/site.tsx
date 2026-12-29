import { ArrowUp, ArrowUpRight, Mail } from 'lucide-react';
import { DesktopNav } from './navigation';
import { Button } from './components/ui/button';
import { Paths } from './paths';
import { Portfolio, Showcase, Stack } from './showcase';
import { Auris, ProjectPlanner } from './labs';
import { Search, Brief, Reading } from './discovery';
import { Explorer, Guide } from './explore';
import { Assembly, InsideMark, Opening } from './assembly';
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

const topicNames = ['All', 'Systems', 'Developer tools'] as const;
const homePath = '/';
const dateFormat = new Intl.DateTimeFormat('en', { dateStyle: 'long', timeZone: 'UTC' });

function createLinks(base: string) {
  return function Link({ to, children, className }: LinkProps) {
    return <a href={href(base, to)} className={className}>{children}</a>;
  };
}

function Arrow({ external = false }: { external?: boolean }) {
  return <span aria-hidden="true">{external ? '↗' : '→'}</span>;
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
        } else if (panel.contains(event.target as Node)) continue;
        panel.open = false;
      }
    };
    document.addEventListener('keydown',close);
    document.addEventListener('pointerdown',close);
    document.addEventListener('focusin',close);
    return () => {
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
          {division && <section>{local[division.icon].map(([name,url])=><a key={name} href={href(base,url)}>{name}</a>)}</section>}
          <div className="menu-divisions">{divisions.map(item=><a key={item.icon} href={href(base,item.path)}>Knoxpo {item.name}<Arrow/></a>)}</div>
          <div>{[...company,...library].filter(item=>!division || !local[division.icon].some(([,url])=>url===item.path)).map(link)}</div>
          <a className="text-link" href={href(base,contact)}>Contact <Arrow /></a>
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

function Home({ base }: { base: string }) {
  const Link = createLinks(base);
  const feature = publications[0];

  return (
    <>
      <Opening />
      <section className="frame home-hero" aria-labelledby="home-title">
        <div className="hero-copy">
          <p className="eyebrow"><span />A research-driven technology company</p>
          <h1 id="home-title">Knowledge<br />into power<span className="hero-period">.</span></h1>
          <p className="lede">We research computing systems, build software for clients and develop our own products, starting with Bidancer.</p>
          <div className="actions">
            <Link to="#work" className="button">Explore our divisions <span aria-hidden="true">↓</span></Link>
            <Link to="/contact/" className="text-link">Discuss a project <Arrow /></Link>
          </div>
        </div>
        <Assembly />
      </section>
      <Showcase base={base}/>
      <Stack/>
      <section className="feature">
        <div className="frame feature-inner">
          <div>
            <p className="eyebrow"><span />Knoxpo Research</p>
            <h2>How do we test Auris?</h2>
            <p className="lede">An emulator can tell us whether firmware starts. To understand what happens when a device loses power during an update, we also need to test the board itself.</p>
            <Link to="/publications/" className="text-link">Explore publications <Arrow /></Link>
          </div>
          <Link to={feature.path} className="feature-story">
            <span className="eyebrow">{feature.type} <span aria-hidden="true">↗</span></span>
            <strong>{feature.title}</strong>
            <span>{feature.description}</span>
          </Link>
        </div>
      </section>
      <section className="contact-band">
        <div className="frame">
          <h2>What would you like to build?</h2>
          <p>Tell us what’s getting in the way, who it affects and what you’ve tried.</p>
          <div className="actions">
            <Link className="button" to="/contact/">Discuss a project <Arrow/></Link>
            <Link className="button" to="/partnerships/">Partner with us <Arrow/></Link>
          </div>
        </div>
      </section>
    </>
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
        {division.icon==='research'?'Research projects ↓':division.icon==='engineering'?'Discuss a project →':'Visit Bidancer ↗'}
      </Link>}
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
        <a className="text-link" href="#records">View {count} matching {count===1?'record':'records'} ↓</a>
      </div>}
      {divisions.filter(item => item.path === page.path).map(item => <Explorer key={item.icon} base={base} kind={item.icon} />)}
    </section>
  );
}

function Rows({ title, children, id }: { title: string; children: ReactNode; id?: string }) {
  return <section className="frame rows" id={id}><h2>{title}</h2><div>{children}</div></section>;
}

function Item({ title, tag, description, children, id }: { title: string; tag?: string; description: string; children?: ReactNode; id?: string }) {
  return (
    <article className="row" id={id}>
      <div>{tag && <p className="eyebrow">{tag}</p>}<h3>{title}</h3></div>
      <div><p>{description}</p>{children}</div>
    </article>
  );
}

function PublicationList({ base,topic }: { base: string; topic:number }) {
  const selected = topicNames[topic];
  const Link = createLinks(base);
  return (
    <Rows title="Browse publications" id="records">
      {publications.filter((item) => selected === 'All' || selected === item.category).map((item) => (
        <Item key={item.path} tag={item.type + ' / ' + item.category} title={item.title} description={item.description}>
          <Link className="text-link" to={item.path}>Read {item.type.toLowerCase()} <Arrow external={item.path.startsWith('https:')} /></Link>
        </Item>
      ))}
    </Rows>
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
    <Button variant="outline" className="copy" aria-live="polite" onClick={async () => {
      try {
        await navigator.clipboard.writeText(email);
        show('Copied');
      } catch {
        show('Select the address to copy');
      }
    }}>{message}</Button>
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
        <Rows title="How we work" id="process">
          <Item title="Walk through the current process" description="Show us how a customer or teammate handles the task today. Together we identify the slowest step, the exceptions and a way to measure improvement." />
          <Item title="Choose a first release" description="We agree on one complete workflow to build first. You see what fits in the release, which decisions are still open and what can wait." />
          <Item title="Test with the people doing the work" description="Your team tries the software with real scenarios. We use that feedback to refine the release and walk your engineers through testing, deployment and support." />
        </Rows>
        <Callout base={base} title="Talk through your project with us." to="/contact/" label="Discuss a project" />
      </>;
    case 'ventures':
      return <><Rows title="Our product" id="bidancer"><Item tag="A Knoxpo venture" title="Bidancer"
        description="A list of suppliers rarely tells a buyer who can meet a particular requirement. Bidancer pairs business profiles with specific enquiries so both parties can decide whether to start a conversation.">
        <Link className="text-link" to="https://bidancer.com/">Explore Bidancer <Arrow external /></Link>
      </Item></Rows>
      <Rows title="From a requirement to a reply">
        <Item tag="Buyer" title="Describe the purchase" description="Imagine a retailer looking for packaging. The buyer can specify the box dimensions, order quantity and delivery date so suppliers know what to quote." />
        <Item tag="Supplier" title="Show what you can deliver" description="A packaging supplier can present its products, check the enquiry against its production capacity and reply with available sizes, pricing and lead times." />
        <Item tag="Both businesses" title="Check the details together" description="With company identities established, the two businesses can focus on outstanding questions. Does the price include printing? Can the supplier send a sample before production?" />
      </Rows>
      <Callout base={base} title="Work with our ventures team." to="/partnerships/" label="Explore partnerships" /></>;
    case 'publications':
      return <PublicationList base={base} topic={topic} />;
    case 'open-source':
      return <Rows title="Projects and repositories">
        {projects.map((project) => <Item key={project.name} title={project.name} tag="By Knoxpo Research" description={project.description}>
          <div className="actions">
            {'repository' in project && <Link className="text-link" to={project.repository}>Browse source <Arrow external /></Link>}
            {'repository' in project && <Link className="text-link" to={project.repository+'/issues'}>View issues <Arrow external /></Link>}
            <Link className="text-link" to={project.url}>Project site <Arrow external /></Link>
          </div>
        </Item>)}
      </Rows>;
    case 'insights':
      return <><Rows title="Latest updates">
        <Item title={launchArticle.title} tag={launchArticle.type + ' / ' + dateFormat.format(new Date(launchArticle.date))} description={launchArticle.description}>
          <Link className="text-link" to={launchArticle.path}>Read the announcement <Arrow /></Link>
        </Item>
      </Rows>
      <Callout base={base} title="Looking for technical notes?" to="/publications/" label="Browse publications" /></>;
    case 'about':
      return <>
        <Rows title="Our direction">
          <Item title="From software engineering to original technology" description="Building applications brought us close to the same questions across projects. What happens when a device fails? Which work should an application repeat when data changes? Those questions now have a home in Knoxpo Research." />
          <Item title="How we choose what to build" description="For a client, we start with the job the software needs to do. For a research project, we start with a question we can test. For a venture, we look for a recurring problem that several businesses share." />
        </Rows>
        <Rows title="How Knoxpo works">
          {divisions.map((division) => <Item key={division.name} title={division.name} tag={division.label} description={division.description}>
            <Link className="text-link" to={division.path}>{division.cta} <Arrow /></Link>
          </Item>)}
        </Rows>
      </>;
    case 'careers':
      return <>
        <Rows title="Working at Knoxpo">
          <Item title="Research, engineering, and product" description="A research engineer might reproduce a device failure. A product engineer might work out how a buyer compares suppliers. Both need to explain what they tried, what changed and how they know it worked." />
          <Item title="Open roles" description="We have no openings listed on this site. For general career inquiries, tell us what you’ve worked on and where you’d like to contribute.">
            <Link className="text-link" to="/contact/#careers">Contact us about careers <Arrow /></Link>
          </Item>
        </Rows>
      </>;
    case 'partnerships':
      return <Rows title="Ways to work together">
        <Item title="Research collaboration" description="Have a board, workload or test environment that could put one of our projects through its paces? Send us the question, the setup you can provide and what you hope to measure.">
          <Link className="text-link" to="/contact/#research">Contact Research <Arrow /></Link>
        </Item>
        <Item title="Technology and commercial partnerships" description="Tell us which systems need to work together, who uses them today and what a successful pilot would look like.">
          <Link className="text-link" to="/contact/#partnerships">Contact us about partnerships <Arrow /></Link>
        </Item>
      </Rows>;
    case 'contact':
      return <Rows title="Find the right team">
        <nav className="jump" aria-label="Inquiry topics">
          {contacts.map(contact => <a key={contact.id} href={'#'+contact.id}>{contact.title} ↓</a>)}
        </nav>
        {contacts.map((contact) => <Item key={contact.id} title={contact.title} description={contact.description} id={contact.id}>
          <ContactAddress email={contact.email} subject={contact.subject}/>
        </Item>)}
        <Item title="Product support" description="Use the product’s official site to find its support and documentation.">
          <div className="actions">
            {[...projects.map(({ name, url }) => ({ name, url })), { name: 'Bidancer', url: 'https://bidancer.com/' }].map((product) => (
              <Link key={product.name} to={product.url} className="text-link">{product.name} <Arrow external /></Link>
            ))}
          </div>
        </Item>
      </Rows>;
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
      <main id="main">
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
