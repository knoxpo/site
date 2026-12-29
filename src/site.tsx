import { Button } from './components/ui/button';
import { Paths } from './paths';
import { Showcase } from './showcase';
import { Auris, RequestLab, TradeLab } from './labs';
import { Search, Brief, Reading } from './discovery';
import { Explorer, Guide } from './explore';
import { Assembly, InsideMark, Opening } from './assembly';
import { signal } from '@joinbud/delta';
import { useDeltaValue } from '@joinbud/delta-react';
import { marked } from 'marked';
import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { contacts, divisions, launchArticle, projects, publications, services } from './content';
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
  const [paused, pause] = useState(false);
  useEffect(() => {
    try {
      const saved = localStorage.getItem('knoxpo-motion') === 'paused';
      document.documentElement.classList.toggle('paused', saved);
      pause(saved);
    } catch { /* Storage may be unavailable. */ }
  }, []);
  const motion = <button className="motion-setting" onClick={() => {
    document.documentElement.classList.toggle('paused', !paused);
    pause(!paused);
    try { localStorage.setItem('knoxpo-motion', paused ? 'playing' : 'paused'); } catch {}
  }}>{paused ? 'Resume motion' : 'Pause motion'}</button>;
  const company = sections.filter(item => ['about','insights','partnerships','careers'].includes(item.id));
  const work = sections.filter(item => ['research','engineering','ventures','publications','open-source'].includes(item.id));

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
      <Wordmark base={base} />
      <nav aria-label="Main" className="desktop-nav">
        {work.map(link)}
        <details className="company">
          <summary>Company</summary>
          <div>{company.map(link)}{motion}</div>
        </details>
      </nav>
      <Search base={base}/>
      <a className="header-contact" href={href(base,'/contact/')}>Contact <Arrow /></a>
      <details className="mobile-nav" onToggle={event => isOpen.set(event.currentTarget.open)}>
        <summary aria-label={open?'Close menu':'Open menu'}><span /></summary>
        <nav aria-label="Mobile main">
          <div>{work.map(link)}</div>
          <div>{company.map(link)}{motion}</div>
          <a className="text-link" href={href(base,'/contact/')}>Contact <Arrow /></a>
        </nav>
      </details>
    </div>
  </header>;
}
function Footer({ base }: { base: string }) {
  const Link = createLinks(base);
  return (
    <footer className="directory">
      <div className="frame footer-main">
        <div>
          <Wordmark base={base}/>
          <p>Knowledge into power.</p>
          <a href="#main">Back to top ↑</a>
        </div>
        <nav aria-label="Footer">
          {Object.entries({
            Work: ['research','engineering','ventures'],
            Resources: ['open-source','publications','insights'],
            Company: ['about','careers','partnerships','contact'],
          }).map(([title,ids])=><div key={title}>
            <h2>{title}</h2>
            {ids.map(id=>sections.find(item=>item.id===id)!).map(item=>
              <Link key={item.id} to={item.path}>{item.label}</Link>)}
          </div>)}
          <div><h2>Projects</h2>
            <Link to={auris.path}>Auris Micro OS</Link>
            {projects.slice(1).map(item=><Link key={item.name} to={item.url}>{item.name} <Arrow external/></Link>)}
            <Link to="https://github.com/knoxpo">GitHub <Arrow external/></Link>
          </div>
        </nav>
      </div>
      <div className="frame footer-bottom">
        <span>© Knoxpo Solutions Pvt. Ltd.</span>
        <nav aria-label="Company policies" className="actions">
          <Link to="/privacy-policy/">Privacy</Link>
          <Link to="/terms-and-conditions/">Terms</Link>
        </nav>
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
          <p className="eyebrow"><span />Research-driven technology</p>
          <h1 id="home-title">Knowledge<br />into power<span className="hero-period">.</span></h1>
          <p className="lede">We study how computing systems work, engineer software with clients and build products of our own.</p>
          <div className="actions">
            <Link to="#work" className="button">Explore our work <span aria-hidden="true">↓</span></Link>
            <Link to="/contact/#engineering" className="text-link">Discuss a project <Arrow /></Link>
          </div>
        </div>
        <Assembly />
      </section>
      <nav className="frame index-strip" aria-label="Our work" id="work">
        {divisions.map(item => <Link key={item.icon} to={'#'+item.icon}>{item.name} <span aria-hidden="true">↘</span></Link>)}
      </nav>
      <div className="chapters">
        {divisions.map(item => <section key={item.icon} className="frame chapter" id={item.icon}>
          <div>
            <p className="eyebrow"><span/>Knoxpo {item.name}</p>
            <h2>{item.label}</h2>
            <p className="lede">{item.description}</p>
            <Link className="text-link" to={item.path}>{item.cta} <Arrow /></Link>
          </div>
          <Explorer base={base} kind={item.icon} />
        </section>)}
      </div>
      <Showcase base={base}/>
      <section className="feature">
        <div className="frame feature-inner">
          <div>
            <p className="eyebrow"><span />Knoxpo Research</p>
            <h2>What counts as a passing test?</h2>
            <p className="lede">A test can pass in an emulator and still fail on a board. Our technical notes explain what we tested, where it ran and what we learned.</p>
            <Link to="/publications/" className="text-link">Browse publications <Arrow /></Link>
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
            <Link className="button" to="/contact/#engineering">Discuss a project <Arrow/></Link>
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
        <Rows title="Research portfolio">
          {projects.map((project) => <Item key={project.name} tag={project.domain} title={project.name} description={project.description}>
            <p className="supporting">{project.evidence}</p>
            {project.name === auris.title && <Link className="button" to={auris.path}>Explore Auris research →</Link>}
            <Link className="text-link" to={project.url}>Visit {project.name} <Arrow external /></Link>
          </Item>)}
        </Rows>
        <Callout base={base} title="Explore the evidence behind our work." to="/publications/" label="Browse publications" />
      </>;
    case 'engineering':
      return <>
        <RequestLab/>
        <Rows title="Capabilities" id="capabilities">
          {services.map((service) => <Item key={service.id} {...service} />)}
        </Rows>
        <Rows title="How we work">
          <Item title="Understand the system" description="We start with the problem, the current architecture, your users, and the constraints that shape delivery." />
          <Item title="Define the work" description="We agree on scope, priorities, milestones, and how we’ll evaluate the result." />
          <Item title="Build and hand over" description="We implement and validate the work, documenting decisions and preparing the handover." />
        </Rows>
        <Callout base={base} title="Talk through your project with us." to="/contact/#engineering" label="Discuss a project" />
      </>;
    case 'ventures':
      return <><TradeLab/><Rows title="Portfolio"><Item tag="A Knoxpo venture" title="Bidancer"
        description="A business looking for a supplier needs more than a directory. Bidancer brings company verification, enquiries and tenders into one place so buyers and suppliers can start with a clear requirement.">
        <Link className="text-link" to="https://bidancer.com/">Explore Bidancer <Arrow external /></Link>
      </Item></Rows>
      <Rows title="How businesses use Bidancer">
        <Item title="For buyers" description="Describe a purchase, publish an enquiry or tender and find suppliers that offer the right products or services." />
        <Item title="For suppliers" description="Present your offering to verified businesses and respond to buying requests that fit what you provide." />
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
