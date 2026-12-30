import { ArrowDown, ArrowRight, ArrowUpRight, BookOpen, ChevronDown, ClipboardList, GitBranch, PackageOpen, ShoppingBag } from 'lucide-react';
import { EngineeringCatalog } from '@/pages/engineering';
import { UpcomingProducts } from '@/components/upcoming';
import { DivisionArt } from '@/art/division-art';
import { ProjectPlanner, VentureStory } from '@/demos/labs';
import { Portfolio } from '@/components/showcase';
import { auris, bidancer, joinbud, unified } from '@/data/projects';
import { ProjectMark } from '@/components/brand';
import { externalLink, href, linkProps } from '@/data/routes';
import { publications } from '@/data/content';
import { Link } from '@/components/link';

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
    lead: 'Knoxpo Ventures builds two things. Bidancer is a marketplace where verified buyers and suppliers find each other. The Knoxpo Business Suite is four tools that take a job from contract to signature, delivery and the books.',
    primary: ['Meet Bidancer',bidancer.path],
    secondary: ['Explore the Business Suite','#business-suite'],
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
          return <Link key={path} className={i?'text-link':'button'} href={href(base,path)}>
            {label}<Icon aria-hidden size={16}/>
          </Link>;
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
      <Link className="button" href={href(base,path)}>{label}<ArrowRight aria-hidden size={16}/></Link>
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

const questions = [
  [auris,'How does a small device decide what runs next?','A pump that must start now cannot wait behind a sensor reading. Auris Micro OS explores scheduling on devices with very little memory, and tests each claim on real boards as well as in emulators.'],
  [joinbud,'What should change when one value changes?','Edit one line of an invoice and only the total needs to update. JoinBud’s Delta tracks which parts of an app depend on a value, so the rest stays untouched.'],
  [unified,'How do you change a database without fear?','Adding a field to live data is easy to get wrong. Unified DB describes PostgreSQL and Redis in one schema and shows the exact change before it is applied.'],
] as const;

const practice = [
  ['Say what was tested', 'A kernel test answers a narrower question than a hardware compatibility claim. We record checks for the kernel, chip, board and drivers separately, so each result supports only what it measured.'],
  ['Record the setup', 'Every measurement names its target, hardware revision, build and test conditions. An emulator run is marked as an emulator run. It does not stand in for a physical board.'],
  ['Publish the reasoning', 'Design decisions are written down next to the code, with the options we rejected. Anyone can read why JoinBud’s compiler, router and state work the way they do.'],
  ['Keep the source open', 'All three projects are public repositories. You can run the examples, repeat a test and open an issue when your result differs from ours.'],
] as const;

export function Research({base}:Props) {
  return <>
    <Hero base={base} kind="research"/>
    <Portfolio base={base}/>
    <section className="frame division-section market-tools" id="questions">
      <p className="eyebrow"><span/>Research areas</p>
      <h2>Three questions we keep coming back to</h2>
      <div>{questions.map(([project,title,text])=><article key={project.id}>
        <ProjectMark base={base} id={project.id}/>
        <h3>{title}</h3><p>{text}</p>
        <Link className="text-link" href={href(base,project.path)}>{project.title}<ArrowRight size={15} aria-hidden/></Link>
      </article>)}</div>
    </section>
    <section className="feature-ink research-notes">
      <div className="frame division-section division-split">
        <div>
          <p className="eyebrow"><span/>From the lab</p>
          <h2>Research notes and results</h2>
          <p>See how we test Auris on hardware and in emulators, inspect the measurements or read the design decisions behind JoinBud.</p>
          <Link className="text-link" href={href(base,'/open-source/')}>Find source code <ArrowRight aria-hidden size={16}/></Link>
        </div>
        <div className="record-list">
          {publications.map(({title,type,path})=>{
            const external=path.startsWith('https:');
            const Icon=external?GitBranch:BookOpen;
            const Arrow=external?ArrowUpRight:ArrowRight;
            return <Link key={path} {...linkProps(base,path)}><Icon size={20} aria-hidden/>
              <div><span>{type}</span>{title}</div><Arrow size={18} aria-hidden/>
            </Link>;
          })}
        </div>
      </div>
    </section>
    <section className="frame division-section division-split" id="method">
      <div>
        <p className="eyebrow"><span/>How we work</p>
        <h2>Results you can check</h2>
        <p>A research result is only useful if someone else can repeat it. These four habits shape everything we publish.</p>
        <Link className="text-link" href={href(base,'/publications/validating-embedded-systems/')}>Read how we validate embedded systems <ArrowRight size={16} aria-hidden/></Link>
      </div>
      <div className="engagements">
        {practice.map(([title,description],i)=><details key={title} open={i===0}>
          <summary>{title}<ChevronDown aria-hidden size={18}/></summary>
          <p>{description}</p>
        </details>)}
      </div>
    </section>
    <Invitation base={base} heading="Can you reproduce a result?" detail="Share the board, build or dataset you tested and what you observed." label="Contact research" path="/contact/#research"/>
  </>;
}

const tradeTools = [
  [ShoppingBag,'Describe a purchase', 'A buyer needs a carton that fits a particular product. An enquiry puts the dimensions, quantity and delivery window in one place.', 'Explore enquiries','enquiries'],
  [PackageOpen,'Product listings', 'Product listings describe materials, sizes and finishes so buyers can check the fit before asking for a quote.', 'Explore product listings','product-signals'],
  [ClipboardList,'Compare offers', 'Tenders let a buyer share the same specification with eligible suppliers and compare their bids.', 'Explore tenders','tenders'],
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
        <Link className="text-link" href={href(base,'/partnerships/')}>How we partner <ArrowRight aria-hidden size={16}/></Link>
      </div>
    </section>
    <Invitation base={base} heading="Interested in a product?" detail="Tell us which product you’d like to try or how you’d like to work together." label="Talk to ventures" path="/contact/#partnerships"/>
  </>;
}
