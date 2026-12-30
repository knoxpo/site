import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { BidancerWordmark, ProjectMark } from '@/components/brand';
import { projectPages, type Project, type ProjectId } from '@/data/projects';
import { externalLink, href, linkProps } from '@/data/routes';
import { Processor } from '@/demos/processor';
import { AurisCli } from '@/demos/auris-cli';
import { JoinBudDemo } from '@/demos/joinbud-demo';
import { UnifiedDemo } from '@/demos/unified-demo';
import { BidancerDemo } from '@/demos/bidancer-demo';
import { BidancerArt } from '@/art/bidancer-art';
import { JoinBudArt } from '@/art/joinbud-art';
import { UnifiedArt } from '@/art/unified-art';
import { Link } from '@/components/link';

type Props = {base:string; project:Project};
type Link = readonly [title:string, url:string];
type Detail = {
  heading:string;
  introduction:string;
  demo:{ id:string; action:string; title:string; detail:string; link:Link };
  features:string;
  topics:readonly (readonly [title:string, text:string, path:string])[];
  resourceTitle:string;
  resources:readonly Link[];
};

const details:Record<ProjectId,Detail> = {
  auris: {
    heading: 'A real-time operating system for small devices.',
    introduction: 'Auris uses Rust to bring scheduling, startup and firmware updates to microcontrollers such as the ESP32. Its kernel gives urgent work priority, even when the device is busy.',
    demo: {
      id:'scene', action:'Watch it run', title:'From an idea to a running device',
      detail:'One project, from its first command to its first signal. Add a button and a lamp, write the program, build it, flash it and watch the board answer. The drivers pass their tests with simulated parts, and not with real ones yet.',
      link:['Try it on your board','docs/quick-start/'],
    },
    features:'Inside Auris Micro OS',
    topics:[
      ['The kernel','A sensor triggers an interrupt while a device is writing a log. The kernel runs the highest-priority ready thread first. It does this without allocating memory at runtime.','micro-os/kernel/'],
      ['The board','The board and chip layers isolate hardware details from the program. The ESP32 DevKit V1 is the first port. The startup guide traces execution from reset to the first thread.','docs/boards/espressif/esp32-devkit-v1/start-up/'],
      ['The development tools','The Auris command line checks the development environment, builds the program, flashes it to the board and streams the running device’s output.','micro-os/cli/'],
    ],
    resourceTitle:'Run Auris on a board',
    resources:[
      ['Build your first ESP32 project','docs/quick-start/'],
      ['Compare Nano, Lite and Micro flash budgets','docs/boards/profiles/'],
      ['Inspect kernel measurements','docs/kernel/performance/'],
      ['How firmware recovery works','micro-os/ota/'],
      ['How Knoxpo validates embedded systems','/publications/validating-embedded-systems/'],
    ],
  },
  joinbud: {
    heading:'Build for the web and desktop with TypeScript.',
    introduction:'JoinBud brings reactive state, forms, routing and server rendering to React. Use an individual module in an existing application or try the native desktop preview in a GPUI window.',
    demo:{
      id:'delta', action:'Try Delta', title:'What changes when you edit one line?',
      detail:'Change a quantity on this invoice. JoinBud Delta subtracts the old line amount and adds the new one to the total. The other line stays untouched.',
      link:['Explore Delta collections','docs/delta/collections/'],
    },
    features:'How the pieces fit together',
    topics:[
      ['Framework','A typed router connects URLs to screens. Scoped services handle shared dependencies while forms and Delta track the values each view needs. This Knoxpo site uses the router and Delta.','docs/'],
      ['Native desktop preview','The native renderer maps React components to a GPUI window. The component model stays familiar while the desktop application draws its interface without a browser.','docs/native/'],
      ['Tools and releases','A Rust compiler, CLI and language server support development and builds. The Gate module lets teams roll out a feature to a subset of users and change who sees it.','docs/gate/'],
    ],
    resourceTitle:'Build a first application',
    resources:[
      ['Start a TypeScript project','docs/quick-start/'],
      ['Browse working examples','docs/examples/'],
      ['Explore the command line','docs/cli/'],
      ['Connect Vite, Bun and your editor','docs/plugins/'],
    ],
  },
  'unified-db': {
    heading:'Plan a database change before it reaches your users.',
    introduction:'Unified DB is an experimental toolkit for PostgreSQL and Redis. A .udb file describes models, access rules and logic. The command line checks the schema and generates typed clients.',
    demo:{
      id:'schema', action:'Preview a change', title:'What happens to existing orders?',
      detail:'A shop wants to add an optional note to every order. Preview the SQL to see how a change in the model translates to a new PostgreSQL column. The example runs entirely on this page.',
      link:['How diff and push work','docs/cli/diff-push/'],
    },
    features:'One schema, two database engines',
    topics:[
      ['Schema language','Define fields and relationships alongside your models. For PostgreSQL, you can also specify access rules. Validation flags features a chosen database cannot represent before you apply a change.','docs/language/'],
      ['PostgreSQL','A store can keep customers, orders and line items in related tables. Preview the SQL, write a migration and review the indexes and constraints that protect those relationships.','docs/postgresql/store-example/'],
      ['Redis','Models map to hashes that the application can fetch by key. The tool plans changes as repeatable steps and compiles supported routines into Lua for Redis.','docs/redis/'],
    ],
    resourceTitle:'Start with a schema',
    resources:[
      ['Try your first schema','docs/getting-started/'],
      ['Generate TypeScript, Go and Rust clients','docs/clients/'],
      ['Explore data in Studio','docs/studio/'],
      ['Draw diagrams from a schema','docs/diagrams/'],
    ],
  },
  bidancer: {
    heading:'A trust-first marketplace for business buying.',
    introduction:'Bidancer is Knoxpo Ventures’ B2B marketplace. Every business is verified before it trades. Buyers describe what they need, suppliers review it, and contact details are shared only when both sides agree to talk.',
    demo:{
      id:'enquiry', action:'Try an enquiry', title:'Would you accept this enquiry?',
      detail:'A tea retailer needs packaging for a launch. Review the request as a supplier and see when contact details become visible. Your choice here stays in the example.',
      link:['How enquiries work','tools/enquiries'],
    },
    features:'From a requirement to a conversation',
    topics:[
      ['Verify a business','Businesses complete identity checks before trading. A verified profile gives a buyer or supplier a way to check who is on the other side of a request.','verification-guide'],
      ['Describe the purchase','A buyer can share dimensions, quantities and a delivery window up front. A supplier can use those details to check capacity before agreeing to discuss terms.','tools/enquiries'],
      ['Decide together','Bidancer uses credits for introductions. A supplier can decline a request without charge. When both sides agree to talk, they can negotiate directly.','pricing'],
    ],
    resourceTitle:'Explore Bidancer',
    resources:[
      ['Discover business categories','discover/category'],
      ['How Bidancer handles your data','trust'],
      ['Read the procurement guides','docs/guides/'],
      ['See the sample buyer conversation','/ventures/#bidancer'],
    ],
  },
};

// Bidancer's own product documents describe it as trust-first and intent-priced. The owner confirmed every platform feature below is live (2026-12-30).
const bidancerSides = [
  ['For buyers', [
    ['Find verified suppliers', 'Browse by category and see who has passed business verification before you reach out.'],
    ['Ask once, clearly', 'One enquiry carries the specification, quantity and delivery window, so suppliers can answer without a round of questions.'],
    ['Keep your details private', 'Your contact details stay hidden until a supplier accepts and you both agree to talk.'],
  ]],
  ['For suppliers', [
    ['Show who you are', 'A verified business profile tells buyers they are dealing with a real, checked company.'],
    ['Review before you commit', 'Read the full requirement and check your capacity before deciding. Declining costs nothing.'],
    ['Pay for real intent', 'Credits are used when an introduction is accepted, not for every lead that lands in an inbox.'],
  ]],
] as const;

const bidancerPlatform = [
  ['Verification', 'Identity checks for the people and the businesses on the marketplace.'],
  ['Business profiles', 'One profile per organisation, with the team members who act for it.'],
  ['Product catalogues', 'Listings with materials, sizes and finishes, so buyers can check the fit first.'],
  ['Discovery', 'Search and category browsing to find businesses that match a need.'],
  ['Enquiries', 'Structured requests that a supplier can accept or decline.'],
  ['Tenders and bidding', 'Share one specification with eligible suppliers and compare their bids.'],
  ['Wallet and credits', 'A credit balance that pays for accepted introductions.'],
  ['Ratings and reputation', 'Feedback after an engagement, building a track record over time.'],
] as const;

function BidancerStory() {
  return <>
    <section className="frame division-section division-split bidancer-why">
      <div>
        <p className="eyebrow"><span/>Why we built it</p>
        <h2>Not another business directory</h2>
        <p>Directories reward whoever lists the most and buys the most leads. Buyers get calls they did not ask for, and suppliers pay for enquiries that go nowhere. Bidancer starts from trust and only counts a result when two businesses choose to talk.</p>
      </div>
      <dl>
        <div><dt>A directory optimises for</dt><dd>Listings</dd><dd>Clicks</dd><dd>Enquiry volume</dd><dd>Traffic</dd></div>
        <div><dt>Bidancer optimises for</dt><dd>Trust</dd><dd>Successful engagements</dd><dd>Procurement quality</dd><dd>Long-term relationships</dd></div>
      </dl>
    </section>
    <section className="frame division-section bidancer-sides">
      <p className="eyebrow"><span/>Who it’s for</p>
      <h2>One marketplace, two sides</h2>
      <div>{bidancerSides.map(([side,points])=><article key={side}>
        <h3>{side}</h3>
        <ul>{points.map(([title,text])=><li key={title}><Check size={18} aria-hidden/><div><h4>{title}</h4><p>{text}</p></div></li>)}</ul>
      </article>)}</div>
    </section>
    <section className="frame division-section bidancer-sides bidancer-platform">
      <p className="eyebrow"><span/>Inside the platform</p>
      <h2>What you can do on Bidancer</h2>
      <ul>{bidancerPlatform.map(([title,text])=><li key={title}><Check size={18} aria-hidden/><div><h4>{title}</h4><p>{text}</p></div></li>)}</ul>
    </section>
  </>;
}

// Why each research project exists and where it is heading. "Now" holds only what works today.
type Story = {
  name?:readonly string[];
  why:readonly [title:string, ...paragraphs:string[]];
  vision:string;
  mission:string;
  path:readonly (readonly [stage:string, title:string, text:string])[];
  outcomes:readonly string[];
};

const stories:Partial<Record<ProjectId,Story>> = {
  auris: {
    name:['Adaptive','Unified','Runtime for','Integrated','Systems'],
    why:['Why we are building an operating system',
      'The code of a product is often small. The work below it is not: reacting in time, updating safely and saying what went wrong. Every team builds that again.',
      'Auris is our embedded operating system. We start with microcontrollers (MCUs) because that is the smaller, quicker goal, and carry what we learn and measure there towards microprocessors (MPUs).'],
    vision:'A reliable operating system inside every smart device, from a water pump to a home appliance.',
    mission:'We build the basic software every device needs, so product teams can focus on their product.',
    path:[
      ['Now','Auris Micro OS','Our own microcontroller kernel and bootloader, written in Rust. It runs on the ESP32, with the auris command to build, flash and monitor.'],
      ['Next','Boards and ecosystem','More chips, starting with RISC-V, then drivers and packages that others can build on and share.'],
      ['Ahead','Auris for microprocessors','Our own MPU kernel, leading to a full Auris operating system. For its interfaces we intend to use JoinBud to write native applications.'],
    ],
    outcomes:['Devices that react in time and recover from a bad update','Product teams that spend their time on the product, not the layer below it','One family of kernels, from small microcontrollers to microprocessors'],
  },
  joinbud: {
    why:['Why we are building JoinBud',
      'Large applications need an architecture for state, services, forms and routing, and teams often assemble it from parts that do not know about each other.',
      'Web developers also face a second language and a rewrite when they want a native application. JoinBud Native starts from the React components they already know.'],
    vision:'If you can build a web app, you can build a native app.',
    mission:'Give web developers one set of tools to build for the web, the desktop and devices.',
    path:[
      ['Now','Web framework and desktop preview','Signals, dependency injection, forms, routing and server rendering, with a Rust compiler and command line. A preview renders React components in a native GPUI window.'],
      ['Next','Bring existing React projects','Move an existing React application to a native one by changing how it is compiled, with as little rewriting as we can manage.'],
      ['Ahead','Native UI for Auris','Use JoinBud as the main language for applications on Auris microprocessor devices.'],
    ],
    outcomes:['One codebase and one set of skills for web and native','Rust performance without asking every team to write Rust','An application layer for the Auris ecosystem'],
  },
  'unified-db': {
    why:['Why we are building Unified DB',
      'ORMs differ in how they manage a database from code. The harder problem starts when an application uses several data sources and has to relate and coordinate the data between them.',
      'Versions are the other critical part: the schema changes, and so does the database server underneath. Unified DB is inspired by Prisma ORM and takes those problems into one schema.'],
    vision:'One place to manage all your databases.',
    mission:'Let you write your data models and business rules once, and keep using them as your databases grow and upgrade.',
    path:[
      ['Now','One schema for PostgreSQL and Redis','Models, access rules, triggers and functions in .udb files; diff, push and migrations; typed clients for TypeScript, Go and Rust. Experimental.'],
      ['Next','Prove it on a real product','Move an existing Prisma application, Knoxpo Planner, onto the generated clients. Importing and adopting its database already works.'],
      ['Ahead','Carry logic across upgrades','Let the same source be compiled for newer database versions, so an upgrade does not mean rewriting the logic.'],
    ],
    outcomes:['Important business rules in one readable place','Database changes you can see before they are applied','Less glue code between data sources'],
  },
};

function ProjectStory({title,story}:{title:string; story:Story}) {
  const {name,why:[heading,...paragraphs],vision,mission,path,outcomes}=story;
  return <>
    <section className="frame division-section division-split story-why">
      <div>
        <p className="eyebrow"><span/>{title}</p>
        <h2>{heading}</h2>
        {paragraphs.map(text=><p key={text}>{text}</p>)}
      </div>
      <dl>
        <div><dt>Vision</dt><dd>{vision}</dd></div>
        <div><dt>Mission</dt><dd>{mission}</dd></div>
      </dl>
    </section>
    {name && <p className="frame story-name">
      <strong>Auris</strong> stands for {name.map(word=><span key={word}><b>{word[0]}</b>{word.slice(1)} </span>)}
    </p>}
    <section className="frame division-section story-path">
      <h2>Where it is and where it is going</h2>
      <ol>{path.map(([stage,name,text])=><li key={stage}>
        <p className="eyebrow">{stage}</p>
        <h3>{name}</h3>
        <p>{text}</p>
      </li>)}</ol>
      <h3>What we expect to come out of it</h3>
      <ul>{outcomes.map(text=><li key={text}><Check size={18} aria-hidden/>{text}</li>)}</ul>
    </section>
  </>;
}

function AurisArt() {
  return <div className="device"><Processor/></div>;
}

const artwork = {auris:AurisArt,joinbud:JoinBudArt,'unified-db':UnifiedArt,bidancer:BidancerArt};
const examples = {auris:AurisCli,joinbud:JoinBudDemo,'unified-db':UnifiedDemo,bidancer:BidancerDemo};

function ProjectTitle({base,project}:Props) {
  if (project.id==='auris' || project.id==='bidancer') return <>
    <span className="sr-only">{project.title}</span>
    {project.id==='auris' ? <>
      <img className="auris-wordmark" src={href(base,'/brands/auris-wordmark.svg')} alt="" width="1220" height="380"/>
      <img className="auris-wordmark on-dark" src={href(base,'/brands/auris-wordmark-dark.svg')} alt="" width="1220" height="380"/>
    </> : <BidancerWordmark base={base} alt=""/>}
  </>;
  return <><ProjectMark base={base} id={project.id}/>{project.title}</>;
}

export function ProjectPage({base,project}:Props) {
  const {id,title,url,label,division}=project;
  const {heading,introduction,demo,features,topics,resourceTitle,resources}=details[id];
  const Art=artwork[id];
  const Example=examples[id];
  const story=stories[id];
  return <div className="project-page" data-project={id}>
    <section className="project-hero">
      <div className="frame">
        <div>
          <Link className="project-back" href={href(base,'/'+division+'/')}><ArrowLeft size={16} aria-hidden/>Knoxpo {label}</Link>
          <h1><ProjectTitle base={base} project={project}/></h1>
          <p className="project-statement">{heading}</p>
          <p className="project-summary">{introduction}</p>
          <div className="actions">
            <a className="button" href={url} {...externalLink}>Visit {title}<ArrowUpRight size={16} aria-hidden/></a>
            <a className="text-link" href={'#'+demo.id}>{demo.action}<ArrowDown size={16} aria-hidden/></a>
          </div>
        </div>
        <Art base={base}/>
      </div>
    </section>
    {story && <ProjectStory title={title} story={story}/>}
    <section id={demo.id} className="feature-ink project-example">
      <div className="frame division-section division-split">
        <div>
          <p className="eyebrow"><span/>Interactive example</p>
          <h2>{demo.title}</h2>
          <p>{demo.detail}</p>
          <a className="text-link" href={url+demo.link[1]} {...externalLink}>{demo.link[0]}<ArrowUpRight size={16} aria-hidden/></a>
        </div>
        <Example base={base}/>
      </div>
    </section>
    <section className="frame division-section project-topics">
      <h2>{features}</h2>
      <div>{topics.map(([name,text,path])=><article key={name}>
        <h3><a href={url+path} {...externalLink}>{name}<ArrowUpRight size={17} aria-hidden/></a></h3>
        <p>{text}</p>
      </article>)}</div>
    </section>
    {id==='bidancer' && <BidancerStory/>}
    <section className="frame division-section division-split project-guides">
      <div>
        <p className="eyebrow"><span/>Resources</p>
        <h2>{resourceTitle}</h2>
        <a className="text-link" href={url} {...externalLink}>{new URL(url).hostname}<ArrowUpRight size={16} aria-hidden/></a>
      </div>
      <div>
        {resources.map(([name,path])=>{
          const internal = path.startsWith('/');
          const Arrow = internal ? ArrowRight : ArrowUpRight;
          return <Link key={path} {...linkProps(base, internal ? path : url+path)}>{name}<Arrow size={17} aria-hidden/></Link>;
        })}
        {'repository' in project && <a href={project.repository} {...externalLink}>View {title} on GitHub<ArrowUpRight size={17} aria-hidden/></a>}
      </div>
    </section>
    <nav className="frame project-others" aria-label="Other Knoxpo projects">
      <h2>More from Knoxpo</h2>
      {projectPages.filter(other=>other.id!==id).map(other=>
        <Link key={other.id} href={href(base,other.path)}>
          <ProjectMark id={other.id} base={base}/>{other.title}<ArrowRight size={16} aria-hidden/>
        </Link>)}
    </nav>
  </div>;
}
