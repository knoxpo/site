import { ArrowDown, ArrowRight, ArrowUpRight, BookOpen, ChevronDown, ClipboardList, CodeXml, FileCheck2, GitBranch, PackageOpen, PenTool, PlugZap, ShoppingBag } from 'lucide-react';
import { useState } from 'react';
import { Button } from './components/ui/button';
import { DivisionArt } from './division-art';
import { ProjectPlanner, VentureStory } from './labs';
import { Portfolio } from './showcase';
import { auris, bidancer } from './projects';
import { ProjectMark } from './brand';
import { href } from './routes';
import { publications } from './content';

const heroes = {
  engineering: {
    name: 'Knoxpo Engineering',
    heading: 'From product idea to working software',
    lead: 'We design and build web and mobile products with your team. Bring us a first sketch, an application that needs a rethink or two systems that need to work together.',
    primary: ['Discuss a project','/contact/#engineering'],
    secondary: ['Our services','#services'],
  },
  research: {
    name: 'Knoxpo Research',
    heading: 'Inside the systems we build',
    lead: 'Our experiments follow software from a tiny device up to the apps and databases people use every day. Explore the code, try a simulation or inspect the test results.',
    primary: ['Explore projects','#projects'],
    secondary: ['Publications','/publications/'],
  },
  ventures: {
    name: 'Knoxpo Ventures',
    heading: 'Building better ways to trade',
    lead: 'We build and run products that help businesses work together. Our first venture, Bidancer, connects buyers and suppliers through verified business profiles and purchase enquiries.',
    primary: ['Meet Bidancer',bidancer.path],
    secondary: ['Partner with us','/partnerships/'],
  },
} as const;

type Props = {base:string};

function Hero({base,kind}:Props & {kind:keyof typeof heroes}) {
  const {name,heading,lead,primary,secondary}=heroes[kind];
  return <section className="frame division-hero">
    <div>
      <p className="eyebrow"><span/>{name}</p>
      <h1>{heading}<span className="hero-period">.</span></h1>
      <p>{lead}</p>
      <div className="actions">
        {[primary,secondary].map(([label,path],i)=>{
          const Icon = path.startsWith('#') ? ArrowDown : ArrowRight;
          return <a key={path} className={i?'text-link':'button'} href={href(base,path)}>
            {label}<Icon aria-hidden size={16}/>
          </a>;
        })}
      </div>
    </div>
    <DivisionArt kind={kind}/>
  </section>;
}

function Invitation({base,heading,detail,label,path}:Props & {heading:string;detail:string;label:string;path:string}) {
  return <section className="contact-band division-invite">
    <div className="frame">
      <div><h2>{heading}</h2><p>{detail}</p></div>
      <a className="button" href={href(base,path)}>{label}<ArrowRight aria-hidden size={16}/></a>
    </div>
  </section>;
}

const capabilities = [
  [PenTool, 'Product design', 'Map the steps people take today. Try a clickable prototype with them before committing to a build.'],
  [CodeXml, 'Web and mobile', 'Build the screens, business rules and APIs for a first release or extend a product your customers already use.'],
  [PlugZap, 'Systems integration', 'Connect orders, inventory and billing. Define which tool owns each record and how to recover when a transfer fails.'],
  [FileCheck2, 'Testing and delivery', 'Automate checks for critical tasks, rehearse the rollout and give your engineers a guide to the next release.'],
] as const;
const engagements = [
  ['A short technical review', 'When one decision is holding up a release, we can review the code or test a prototype with your team. We can agree on an hourly limit and the question you want answered before we start.'],
  ['A defined project', 'For a first release or a migration, we agree on the scope, milestones and acceptance tests. Each milestone gives your team working software to review before the next stage.'],
  ['An ongoing product team', 'For a product with a continuing roadmap, a monthly engagement reserves engineering time for new features, maintenance and feedback from users. Your team sets the priorities with us.'],
] as const;

export function Engineering({base}:Props) {
  return <>
    <Hero base={base} kind="engineering"/>
    <section className="feature-ink" id="services">
      <div className="frame division-section">
        <div className="division-head">
          <h2>Engineering services</h2>
          <a className="text-link" href="#capabilities">See example projects <ArrowDown aria-hidden size={16}/></a>
        </div>
        <div className="service-line">
          {capabilities.map(([Icon,title,description])=><article key={title}>
            <Icon aria-hidden size={30} strokeWidth={1.55}/>
            <h3>{title}</h3><p>{description}</p>
          </article>)}
        </div>
      </div>
    </section>
    <ProjectPlanner base={base}/>
    <section className="frame division-section division-split" id="process">
      <div>
        <p className="eyebrow"><span/>How we work</p>
        <h2>How much support do you need?</h2>
        <p>A code review, a launch and an ongoing product roadmap call for different kinds of collaboration.</p>
      </div>
      <div className="engagements">
        {engagements.map(([title,description],i)=><details key={title} open={i===0}>
          <summary>{title}<ChevronDown aria-hidden size={18}/></summary>
          <p>{description}</p>
        </details>)}
      </div>
    </section>
    <Invitation base={base} heading="Tell us what’s getting in the way." detail="Start with the task your users find hardest today." label="Talk to engineering" path="/contact/#engineering"/>
  </>;
}

// An illustrative, reversible test, separate from the full Auris recovery simulation.
function RecoveryPreview() {
  const [cut,setCut] = useState(false);
  return <div className="boot-preview" data-cut={cut}>
    <div className="boot-label"><span>Firmware update</span><span>Simulation</span></div>
    <div aria-hidden className="boot-trace">
      <span>On</span><span>Off</span>
      <svg viewBox="0 0 420 110" fill="none">
        <path d="M0 22H420M0 55H420M0 88H420" stroke="#e1e0dd" strokeDasharray="2 5"/>
        {cut && <rect x="188" width="66" height="110" fill="#ffe4d1"/>}
        <path className="voltage" d={cut?'M0 23H188V88H254V23H420':'M0 23H420'} stroke="#db540a" strokeWidth="2.6"/>
        {cut ? <><circle cx="188" cy="88" r="4" fill="#db540a"/><circle cx="254" cy="23" r="4" fill="#db540a"/></>
          : <circle className="power-dot" cx="5" cy="23" r="5" fill="#db540a"/>}
      </svg>
    </div>
    <div className="boot-images">
      {['Previous version','New version'].map((label,i)=><div key={label}>
        {label}
        <div aria-hidden>{Array.from({length:24},(_,j)=><i key={j} data-ready={!i || j<15}/>)}</div>
      </div>)}
    </div>
    <div className="boot-result">
      <p aria-live="polite">{cut?'Power returns. The previous version starts.':'Power is on. The new version is transferring.'}</p>
      <Button onClick={()=>setCut(!cut)}>{cut?'Reset':'Cut power'}</Button>
    </div>
  </div>;
}

export function Research({base}:Props) {
  return <>
    <Hero base={base} kind="research"/>
    <section className="feature-ink">
      <div className="frame division-section division-split">
        <div>
          <a className="project-label" href={href(base,auris.path)}><ProjectMark id="auris" base={base}/>Auris Micro OS <ArrowRight aria-hidden size={16}/></a>
          <h2>What if a device loses power mid-update?</h2>
          <p>A partially written update can leave a device unable to start. Cut power during the transfer to see how the Lite and Micro profiles keep the last confirmed version available.</p>
          <a className="text-link" href={href(base,auris.path+'#recovery')}>Test all four stages <ArrowRight aria-hidden size={16}/></a>
        </div>
        <RecoveryPreview/>
      </div>
    </section>
    <Portfolio base={base}/>
    <section className="frame division-section division-split research-notes">
      <div>
        <p className="eyebrow"><span/>From the lab</p>
        <h2>Read the project records</h2>
        <p>Each project leaves a trail of questions, design decisions and tests. Start with a research note or go straight to the repository.</p>
        <a className="text-link" href={href(base,'/open-source/')}>Find source code <ArrowRight aria-hidden size={16}/></a>
      </div>
      <div className="record-list">
        {publications.map(({title,type,path})=>{
          const external=path.startsWith('https:');
          const Icon=external?GitBranch:BookOpen;
          const Arrow=external?ArrowUpRight:ArrowRight;
          return <a key={path} href={href(base,path)}><Icon size={20} aria-hidden/>
            <div><span>{type}</span>{title}</div><Arrow size={18} aria-hidden/>
          </a>;
        })}
      </div>
    </section>
    <Invitation base={base} heading="Can you reproduce a result?" detail="Share the board, build or dataset you tested and what you observed." label="Contact research" path="/contact/#research"/>
  </>;
}

const tradeTools = [
  [ShoppingBag,'Describe a purchase', 'A buyer needs a carton that fits a particular product. An enquiry puts the dimensions, quantity and delivery window in one place.', 'Explore enquiries','enquiries'],
  [PackageOpen,'Product listings', 'Bidancer’s planned product listings describe materials, sizes and finishes so buyers can check the fit before asking for a quote.', 'Preview product listings','product-signals'],
  [ClipboardList,'Compare offers', 'The planned tender tool lets a buyer share the same specification with eligible suppliers and compare their bids.', 'Preview tenders','tenders'],
] as const;

export function Ventures({base}:Props) {
  return <>
    <Hero base={base} kind="ventures"/>
    <div className="feature-ink"><VentureStory base={base}/></div>
    <section className="frame division-section market-tools" id="marketplace">
      <p className="eyebrow"><span/>Inside the marketplace</p>
      <h2>From a specification to a short list</h2>
      <div>
        {tradeTools.map(([Icon,title,text,action,slug])=><article key={slug}>
          <Icon aria-hidden size={28} strokeWidth={1.5}/>
          <h3>{title}</h3><p>{text}</p>
          <a className="text-link" href={bidancer.url+'tools/'+slug}>{action}<ArrowUpRight size={15} aria-hidden/></a>
        </article>)}
      </div>
    </section>
    <section className="frame division-section division-split venture-partners">
      <div>
        <p className="eyebrow"><span/>Partnerships</p>
        <h2>Where does a deal get stuck?</h2>
        <p>If you represent a trade group or a supplier network, tell us where members lose time finding one another or comparing offers.</p>
      </div>
      <div className="partner-example">
        <p className="eyebrow">An example pilot</p>
        <h3>Can suppliers quote on the first request?</h3>
        <p>Pick one category with your members. Together we could identify the details most often missing from a request, try a revised version and compare how many follow-up questions it takes to get a quote.</p>
        <a className="text-link" href={href(base,'/partnerships/')}>How we partner <ArrowRight aria-hidden size={16}/></a>
      </div>
    </section>
    <Invitation base={base} heading="Bring us a trade problem." detail="Tell us who’s buying, who’s supplying and what slows them down." label="Talk to ventures" path="/contact/#partnerships"/>
  </>;
}
