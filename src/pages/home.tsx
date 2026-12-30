import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';
import { Assembly } from '@/art/assembly';
import { publications } from '@/data/content';
import { MotionMark } from '@/components/motion-mark';
import { href, linkProps } from '@/data/routes';
import { Showcase, ProjectDirectory } from '@/components/showcase';
import { ProjectMark } from '@/components/brand';
import { bidancer, researchProjects, upcoming } from '@/data/projects';
import { solutions } from '@/data/engineering-catalog';
import { Link } from '@/components/link';

const built = [
  ...researchProjects.map(item=>({...item, status:'Open source'})),
  {...bidancer, status:'Live'},
  ...upcoming.map(item=>({...item, description:item.summary, status:'Early beta soon'})),
];

const loop = [
  ['engineering','Engineering finds the problem','Client projects show us which problems keep coming back: a device that drops a task, a screen that redraws too much, a schema nobody dares to change.'],
  ['research','Research builds the tool','We take the hardest of those problems apart in the open. Auris Micro OS, JoinBud and Unified DB each started as a question from delivery work.'],
  ['ventures','Ventures ships the product','When many businesses share a problem, we build a product for it. Bidancer and the Knoxpo Business Suite are the result.'],
] as const;

export function Home({ base }: { base: string }) {
  return (
    <>
      <section className="frame home-hero" aria-labelledby="home-title">
        <div className="hero-copy">
          <p className="eyebrow"><span />Research, engineering &amp; ventures</p>
          <h1 id="home-title">Knowledge<br />into power<span className="hero-period">.</span></h1>
          <p className="lede">At Knoxpo, we study how computing systems work, build software with clients and run products of our own.</p>
          <div className="actions">
            <a href="#work" className="button">Our divisions <ArrowDown aria-hidden size={16}/></a>
            <Link href={href(base,'/engineering/#capabilities')} className="text-link">Plan a project <ArrowRight aria-hidden size={16}/></Link>
          </div>
        </div>
        <Assembly />
      </section>
      <ProjectDirectory base={base}/>
      <Showcase base={base}/>
      <section className="frame division-section home-built" aria-labelledby="built-title">
        <p className="eyebrow"><span/>Projects and products</p>
        <h2 id="built-title">What we’ve built, and what’s next</h2>
        <div>{built.map(item=><Link key={item.id} href={href(base,item.path)}>
          <ProjectMark base={base} id={item.id}/>
          <span className="eyebrow">{item.domain} · {item.status}</span>
          <h3>{item.title}</h3>
          <p>{item.description}</p>
        </Link>)}</div>
      </section>
      <section className="feature-ink">
        <div className="frame division-section division-split">
          <div>
            <p className="eyebrow"><span/>Client work</p>
            <h2>Software built around your team</h2>
            <p>Knoxpo Engineering designs, builds and maintains software for clients. We start from the task your users find hardest and agree a first release you can test.</p>
            <Link className="text-link" href={href(base,'/engineering/#capabilities')}>Plan a first release <ArrowRight aria-hidden size={16}/></Link>
          </div>
          <div className="record-list">
            {solutions.slice(0,4).map(({title,description})=><Link key={title} href={href(base,'/engineering/#solutions')}>
              <div className="titled">{title}<span>{description}</span></div><ArrowRight size={18} aria-hidden/>
            </Link>)}
          </div>
        </div>
      </section>
      <section className="frame division-section market-tools" aria-labelledby="loop-title">
        <p className="eyebrow"><span/>One company, three divisions</p>
        <h2 id="loop-title">How the work connects</h2>
        <div>{loop.map(([icon,title,text])=><article key={icon}>
          <MotionMark name={icon}/>
          <h3>{title}</h3><p>{text}</p>
          <Link className="text-link" href={href(base,'/'+icon+'/')}>Knoxpo {icon[0].toUpperCase()+icon.slice(1)} <ArrowRight aria-hidden size={15}/></Link>
        </article>)}</div>
      </section>
      <section className="home-library frame" aria-labelledby="library-title">
        <div>
          <MotionMark/>
          <h2 id="library-title">Inside Knoxpo Research</h2>
          <p className="lede">How does a test on a physical board differ from one in an emulator? Follow an experiment, inspect the measurements or read how our engineers make design decisions.</p>
          <Link href={href(base,'/publications/')} className="text-link">All publications <ArrowRight aria-hidden size={16}/></Link>
        </div>
        <ul>
          {publications.map(item=>{
            const Icon = item.path.startsWith('https:') ? ArrowUpRight : ArrowRight;
            return <li key={item.path}>
              <Link {...linkProps(base,item.path)}>
                <span className="eyebrow">{item.type}</span>
                <h3>{item.title}</h3>
                <Icon size={18} aria-hidden/>
              </Link>
            </li>;
          })}
        </ul>
      </section>
      <section className="contact-band" aria-labelledby="home-contact">
        <div className="frame">
          <div>
            <h2 id="home-contact">What would you like to build?</h2>
            <p>Tell us who it’s for and what they need to do.</p>
          </div>
          <div className="actions">
            <Link className="button" href={href(base,'/contact/')}>Discuss a project <ArrowRight aria-hidden size={16}/></Link>
            <Link className="button" href={href(base,'/partnerships/')}>Partner with us <ArrowRight aria-hidden size={16}/></Link>
          </div>
        </div>
      </section>
    </>
  );
}
