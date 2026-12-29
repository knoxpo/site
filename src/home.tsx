import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';
import { Assembly, Opening } from './assembly';
import { publications } from './content';
import { MotionMark } from './motion-mark';
import { href } from './routes';
import { Showcase, ProjectDirectory } from './showcase';

export function Home({ base }: { base: string }) {
  return (
    <>
      <Opening />
      <section className="frame home-hero" aria-labelledby="home-title">
        <div className="hero-copy">
          <p className="eyebrow"><span />Research, engineering &amp; ventures</p>
          <h1 id="home-title">Knowledge<br />into power<span className="hero-period">.</span></h1>
          <p className="lede">At Knoxpo, we study how computing systems work, build software with clients and run products of our own.</p>
          <div className="actions">
            <a href="#work" className="button">Our divisions <ArrowDown aria-hidden size={16}/></a>
            <a href={href(base,'/engineering/#capabilities')} className="text-link">Plan a project <ArrowRight aria-hidden size={16}/></a>
          </div>
        </div>
        <Assembly />
      </section>
      <ProjectDirectory base={base}/>
      <Showcase base={base}/>
      <section className="home-library frame" aria-labelledby="library-title">
        <div>
          <MotionMark/>
          <h2 id="library-title">Inside Knoxpo Research</h2>
          <p className="lede">How does a test on a physical board differ from one in an emulator? Follow an experiment, inspect the measurements or read how our engineers make design decisions.</p>
          <a href={href(base,'/publications/')} className="text-link">All publications <ArrowRight aria-hidden size={16}/></a>
        </div>
        <ul>
          {publications.map(item=>{
            const Icon = item.path.startsWith('https:') ? ArrowUpRight : ArrowRight;
            return <li key={item.path}>
              <a href={href(base,item.path)}>
                <span className="eyebrow">{item.type}</span>
                <h3>{item.title}</h3>
                <Icon size={18} aria-hidden/>
              </a>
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
            <a className="button" href={href(base,'/contact/')}>Discuss a project <ArrowRight aria-hidden size={16}/></a>
            <a className="button" href={href(base,'/partnerships/')}>Partner with us <ArrowRight aria-hidden size={16}/></a>
          </div>
        </div>
      </section>
    </>
  );
}
