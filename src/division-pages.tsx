import { ArrowDown, ArrowRight, ArrowUpRight, BookOpen, ChevronDown, ClipboardList, GitBranch, PackageOpen, ShoppingBag } from 'lucide-react';
import { EngineeringCatalog } from './engineering';
import { UpcomingProducts } from './upcoming';
import { DivisionArt } from './division-art';
import { ProjectPlanner, VentureStory } from './labs';
import { Portfolio } from './showcase';
import { bidancer } from './projects';
import { externalLink, href, linkProps } from './routes';
import { publications } from './content';

const heroes = {
  engineering: {
    name: 'Knoxpo Engineering',
    heading: 'From first sketch to working software',
    lead: 'We build applications, connect devices and modernize the software your business relies on. Our engineers work with your team from the first prototype through testing and release.',
    primary: ['Discuss a project','/contact/#engineering'],
    secondary: ['Our services','#services'],
  },
  research: {
    name: 'Knoxpo Research',
    heading: 'Inside the systems we build',
    lead: 'We study how small devices prioritize tasks, how apps respond to edits and how databases handle change. Try each project’s interactive example to see what happens step by step.',
    primary: ['Explore projects','#projects'],
    secondary: ['Publications','/publications/'],
  },
  ventures: {
    name: 'Knoxpo Ventures',
    heading: 'Products for the way businesses work',
    lead: 'Find suppliers and compare offers with Bidancer. Preview Finopser for bookkeeping, Planner for team projects, eContract for drafting agreements and eSign for collecting signatures.',
    primary: ['Meet Bidancer',bidancer.path],
    secondary: ['Explore product previews','#finopser'],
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

const engagements = [
  ['A short technical review', 'When one decision is holding up a release, we can review the code or test a prototype with your team. We can agree on an hourly limit and the question you want answered before we start.'],
  ['A defined project', 'For a first release or a migration, we agree on the scope, milestones and acceptance tests. Each milestone gives your team working software to review before the next stage.'],
  ['An ongoing product team', 'For a product with a continuing roadmap, a monthly engagement reserves engineering time for new features, maintenance and feedback from users. Your team sets the priorities with us.'],
] as const;

export function Engineering({base}:Props) {
  return <>
    <Hero base={base} kind="engineering"/>
    <EngineeringCatalog base={base}/>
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

export function Research({base}:Props) {
  return <>
    <Hero base={base} kind="research"/>
    <Portfolio base={base}/>
    <section className="feature-ink research-notes">
      <div className="frame division-section division-split">
        <div>
          <p className="eyebrow"><span/>From the lab</p>
          <h2>Research notes and results</h2>
          <p>See how we test Auris on hardware and in emulators, inspect the measurements or read the design decisions behind JoinBud.</p>
          <a className="text-link" href={href(base,'/open-source/')}>Find source code <ArrowRight aria-hidden size={16}/></a>
        </div>
        <div className="record-list">
          {publications.map(({title,type,path})=>{
            const external=path.startsWith('https:');
            const Icon=external?GitBranch:BookOpen;
            const Arrow=external?ArrowUpRight:ArrowRight;
            return <a key={path} {...linkProps(base,path)}><Icon size={20} aria-hidden/>
              <div><span>{type}</span>{title}</div><Arrow size={18} aria-hidden/>
            </a>;
          })}
        </div>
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
          <a className="text-link" href={bidancer.url+'tools/'+slug} {...externalLink}>{action}<ArrowUpRight size={15} aria-hidden/></a>
        </article>)}
      </div>
    </section>
    <UpcomingProducts base={base}/>
    <section className="frame division-section division-split venture-partners" id="partnerships">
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
    <Invitation base={base} heading="Interested in a product?" detail="Tell us which product you’d like to try or how you’d like to work together." label="Talk to ventures" path="/contact/#partnerships"/>
  </>;
}
