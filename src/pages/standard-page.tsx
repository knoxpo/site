import { useDeltaSignal, useDeltaValue } from '@joinbud/delta-react';
import { ArrowDown } from 'lucide-react';
import { Guide } from '@/components/explore';
import { Arrow, createLinks } from '@/components/link';
import { MotionMark } from '@/components/motion-mark';
import { Paths } from '@/components/paths';
import { Button } from '@/components/ui/button';
import privacy from '@/content/privacy-policy.html?raw';
import terms from '@/content/terms-and-conditions.html?raw';
import { divisions, launchArticle, publications } from '@/data/content';
import { linkProps, type Page } from '@/data/routes';
import { PublicationList, Reading, Repositories, topicNames, Updates } from '@/pages/discovery';

const dateFormat = new Intl.DateTimeFormat('en', { dateStyle: 'long', timeZone: 'UTC' });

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

export async function articleBody(page: Page, base: string) {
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

export function StandardPage({ base, page, article }: { base: string; page: Page; article?: string }) {
  const filter = useDeltaSignal(0);
  const topic = useDeltaValue(filter);
  return <>
    <Intro base={base} page={page} topic={topic} choose={index=>filter.set(index)} />
    {article !== undefined ? <Reading html={article}/> : <SectionContent base={base} page={page} topic={topic} />}
  </>;
}
