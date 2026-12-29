import { Assembly, Study } from './assembly';
import { signal } from '@joinbud/delta';
import { useDeltaValue } from '@joinbud/delta-react';
import { marked } from 'marked';
import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { contacts, divisions, launchArticle, projects, publications, services } from './content';
import { href, primaryNav, sections } from './routes';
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
  const menu = useRef<HTMLDetailsElement>(null);
  const [isOpen] = useState(() => signal(false));
  const open = useDeltaValue(isOpen);

  function links() {
    return primaryNav.map((item) => (
      <a key={item.id} href={href(base, item.path)}
        className={item.id === 'contact' ? 'header-contact' : undefined}
        aria-current={page?.path === item.path ? 'page' : undefined}>
        {item.label}{item.id === 'contact' && <Arrow external />}
      </a>
    ));
  }

  return (
    <header className="header">
      <div className="frame header-inner">
        <Wordmark base={base} />
        <nav aria-label="Main" className="desktop-nav">{links()}</nav>
        <details className="mobile-nav" ref={menu} onToggle={(event) => isOpen.set(event.currentTarget.open)}
          onKeyDown={(event) => {
            if (event.key !== 'Escape' || !menu.current?.open) return;
            menu.current.open = false;
            menu.current.querySelector('summary')?.focus();
          }}>
          <summary>{open ? 'Close' : 'Menu'} <span className="menu-mark" aria-hidden="true" /></summary>
          <nav aria-label="Mobile main">{links()}</nav>
        </details>
      </div>
    </header>
  );
}

function Footer({ base }: { base: string }) {
  const Link = createLinks(base);
  return (
    <footer className="footer">
      <div className="frame footer-main">
        <div>
          <Wordmark base={base} />
          <p>A research-driven technology company.</p>
        </div>
        <nav aria-label="Footer">
          {sections.slice(1).map((section) => <Link key={section.id} to={section.path}>{section.label}</Link>)}
        </nav>
      </div>
      <div className="frame footer-bottom">
        <span>© Knoxpo Solutions Pvt. Ltd.</span>
        <nav aria-label="Company policies" className="actions">
          <Link to="/privacy-policy/">Privacy</Link>
          <Link to="/terms-and-conditions/">Terms</Link>
          <Link to="https://github.com/knoxpo">GitHub <Arrow external /></Link>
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
      <section className="frame home-hero" aria-labelledby="home-title">
        <div className="hero-copy">
          <p className="eyebrow"><span />A research-driven technology company</p>
          <h1 id="home-title">Knowledge<br />into power<span className="hero-period">.</span></h1>
          <p className="lede">Knoxpo researches computing systems, builds software with clients, and brings its own products to market.</p>
          <div className="actions">
            <Link to="#work" className="button">Explore our work <Arrow /></Link>
            <Link to="/contact/#engineering" className="secondary">Discuss a project <Arrow /></Link>
          </div>
        </div>
        <div className="scene"><Assembly /></div>
        <button type="button" className="replay" aria-label="Replay opening animation" title="Replay opening animation"
          onClick={() => {
            const root = document.documentElement;
            root.classList.remove('hero-assemble');
            void root.offsetWidth;
            root.classList.add('hero-assemble');
          }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
            <path d="M3 4v6h6M3.5 10a9 9 0 1 1 1 7" />
          </svg>
        </button>
      </section>
      <div className="frame work-heading"><h2>Our work</h2></div>
      <section className="frame divisions" id="work" aria-label="What we do">
        {divisions.map((division) => (
          <article className="division" key={division.name}>
            <Study kind={division.icon} />
            <h2><Link to={division.path}>{division.name}</Link></h2>
            <p>{division.description}</p>
            <Link to={division.path} className="text-link">{division.cta} <Arrow /></Link>
          </article>
        ))}
      </section>
      <section className="feature">
        <div className="frame feature-inner">
          <div>
            <p className="eyebrow"><span />Knoxpo Research</p>
            <h2>Research in the open.</h2>
            <p className="lede">Find design decisions, experiments, and the evidence behind our work.</p>
            <Link to="/publications/" className="text-link">Browse publications <Arrow /></Link>
          </div>
          <Link to={feature.path} className="feature-story">
            <span className="eyebrow">{feature.type} <span aria-hidden="true">↗</span></span>
            <strong>{feature.title}</strong>
            <span>{feature.description}</span>
          </Link>
        </div>
      </section>
      <Callout base={base} title="Working on something complex?" to="/contact/#engineering" label="Discuss a project" />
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

function Intro({ page, base }: { page: Page; base: string }) {
  const article = page.id === 'embedded-validation' ? publications[0] : page.id === 'one-knoxpo' ? launchArticle : null;
  const Link = createLinks(base);
  return (
    <section className="frame intro">
      {divisions.filter(item => item.path === page.path).map(item => <Study key={item.icon} kind={item.icon} />)}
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

function PublicationList({ base }: { base: string }) {
  const [topic] = useState(() => signal<(typeof topicNames)[number]>('All'));
  const [ready, setReady] = useState(false);
  const selected = useDeltaValue(topic);
  const Link = createLinks(base);
  useEffect(() => setReady(true), []);

  return (
    <Rows title="Browse publications">
      {ready && <div className="filters" role="group" aria-label="Filter publication topics">
        {topicNames.map((name) => <button type="button" key={name} aria-pressed={selected === name} onClick={() => topic.set(name)}>{name}</button>)}
      </div>}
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
  return <div className="frame article-wrap"><article className="prose" dangerouslySetInnerHTML={{ __html: html }} /></div>;
}

function SectionContent({ page, base }: { page: Page; base: string }) {
  const Link = createLinks(base);
  switch (page.id) {
    case 'research':
      return <>
        <Rows title="Research portfolio">
          {projects.map((project) => <Item key={project.name} tag={project.domain} title={project.name} description={project.description}>
            <p className="supporting">{project.evidence}</p>
            <Link className="text-link" to={project.url}>Explore {project.name} <Arrow external /></Link>
          </Item>)}
        </Rows>
        <Callout base={base} title="Explore the evidence behind our work." to="/publications/" label="Browse publications" />
      </>;
    case 'engineering':
      return <>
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
      return <Rows title="Portfolio"><Item tag="A Knoxpo venture" title="Bidancer"
        description="A B2B commerce platform for verified businesses. Bidancer helps buyers and suppliers discover products and services, publish inquiries and tenders, and engage through a verified business network.">
        <Link className="text-link" to="https://bidancer.com/">Explore Bidancer <Arrow external /></Link>
      </Item></Rows>;
    case 'publications':
      return <PublicationList base={base} />;
    case 'open-source':
      return <Rows title="Projects and repositories">
        {projects.map((project) => <Item key={project.name} title={project.name} tag="By Knoxpo Research" description={project.description}>
          <div className="actions">
            {'repository' in project && <Link className="text-link" to={project.repository}>Repository and licensing <Arrow external /></Link>}
            <Link className="text-link" to={project.url}>Project site <Arrow external /></Link>
          </div>
        </Item>)}
      </Rows>;
    case 'insights':
      return <Rows title="Latest updates">
        <Item title={launchArticle.title} tag={launchArticle.type + ' / ' + dateFormat.format(new Date(launchArticle.date))} description={launchArticle.description}>
          <Link className="text-link" to={launchArticle.path}>Read the announcement <Arrow /></Link>
        </Item>
      </Rows>;
    case 'about':
      return <>
        <Rows title="Our direction">
          <Item title="From software engineering to original technology" description="Knoxpo grew through software and product engineering. Today that experience informs our research into foundational technology, our client work, and the commercial products we build." />
          <Item title="How we choose what to build" description="We value efficient systems, interoperability, accessibility, and trust. We publish technical evidence where we can and describe the limits of what the evidence supports." />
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
          <Item title="Research, engineering, and product" description="Our teams work on foundational technologies, client software, and commercial products. We value careful technical decisions and clear communication across these disciplines." />
          <Item title="Open roles" description="We have no openings listed on this site. For general career inquiries, tell us what you’ve worked on and where you’d like to contribute.">
            <Link className="text-link" to="/contact/#careers">Contact us about careers <Arrow /></Link>
          </Item>
        </Rows>
      </>;
    case 'partnerships':
      return <Rows title="Ways to work together">
        <Item title="Research collaboration" description="Discuss a scoped research problem, shared validation work, or open-source collaboration with Knoxpo Research.">
          <Link className="text-link" to="/contact/#research">Contact Research <Arrow /></Link>
        </Item>
        <Item title="Technology and commercial partnerships" description="Explore engineering collaboration, integrations, or partnerships connected to Knoxpo’s commercial products.">
          <Link className="text-link" to="/contact/#partnerships">Contact us about partnerships <Arrow /></Link>
        </Item>
      </Rows>;
    case 'contact':
      return <Rows title="Find the right team">
        {contacts.map((contact) => <Item key={contact.id} title={contact.title} description={contact.description} id={contact.id}>
          <Link className="text-link" to={'mailto:' + contact.email + '?subject=' + encodeURIComponent(contact.subject)}>{contact.email} <Arrow external /></Link>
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
      return <div className="frame article-wrap"><article className="prose"
        dangerouslySetInnerHTML={{ __html: page.id === 'privacy-policy' ? privacy : terms }} /></div>;
    case 'home':
      return null;
  }
}

export function Site({ base, page }: SiteProps) {
  const Link = createLinks(base);
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Navigation base={base} page={page} />
      <main id="main">
        {page?.path === homePath ? <Home base={base} /> : page ? <>
          <Intro base={base} page={page} />
          <SectionContent base={base} page={page} />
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
