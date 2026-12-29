import { useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Layers } from 'lucide-react';
import { Button } from './components/ui/button';
import { BidancerWordmark, ProjectMark } from './brand';
import { projectPages, type Project, type ProjectId } from './projects';
import { href } from './routes';
import { Processor } from './processor';
import { AurisDemo } from './labs';
import { JoinBudDemo } from './joinbud-demo';
import { UnifiedDemo } from './unified-demo';
import { BidancerDemo } from './bidancer-demo';
import { BidancerArt } from './bidancer-art';
import { JoinBudArt } from './joinbud-art';
import { UnifiedArt } from './unified-art';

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
    heading: 'Software for devices that need to recover on their own.',
    introduction: 'Auris is a real-time operating system written in Rust. It handles scheduling, startup and firmware updates on small computers such as the ESP32.',
    demo: {
      id:'recovery', action:'Try the recovery demo', title:'What survives a power cut?',
      detail:'Pick a stage of a firmware update and interrupt power. This simulation shows how the Lite and Micro profiles keep a working version until the new one starts successfully.',
      link:['How firmware recovery works','micro-os/ota/'],
    },
    features:'From a sensor reading to a running device',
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
    heading:'A marketplace for verified businesses.',
    introduction:'Bidancer is Knoxpo Ventures’ B2B platform. Buyers describe a purchase, suppliers review the details and both sides decide whether to start a conversation.',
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

function AurisArt() {
  const [expanded, expand] = useState(true);
  return <div className="device" data-expanded={expanded}>
    <Processor/>
    <Button variant="outline" className="device-toggle" onClick={()=>expand(!expanded)}>
      <Layers data-icon="inline-start" aria-hidden/>{expanded?'Assemble layers':'Separate layers'}
    </Button>
  </div>;
}

const artwork = {auris:AurisArt,joinbud:JoinBudArt,'unified-db':UnifiedArt,bidancer:BidancerArt};
const examples = {auris:AurisDemo,joinbud:JoinBudDemo,'unified-db':UnifiedDemo,bidancer:BidancerDemo};

function ProjectTitle({base,project}:Props) {
  if (project.id==='auris' || project.id==='bidancer') return <>
    <span className="sr-only">{project.title}</span>
    {project.id==='auris' ? <img className="auris-wordmark" src={href(base,'/brands/auris-wordmark.svg')}
      alt="" width="1220" height="380"/> : <BidancerWordmark base={base} alt=""/>}
  </>;
  return <><ProjectMark base={base} id={project.id}/>{project.title}</>;
}

export function ProjectPage({base,project}:Props) {
  const {id,title,url,label,division}=project;
  const {heading,introduction,demo,features,topics,resourceTitle,resources}=details[id];
  const Art=artwork[id];
  const Example=examples[id];
  return <div className="project-page" data-project={id}>
    <section className="project-hero">
      <div className="frame">
        <div>
          <a className="project-back" href={href(base,'/'+division+'/')}><ArrowLeft size={16} aria-hidden/>Knoxpo {label}</a>
          <h1><ProjectTitle base={base} project={project}/></h1>
          <p className="project-statement">{heading}</p>
          <p className="project-summary">{introduction}</p>
          <div className="actions">
            <a className="button" href={url}>Visit {title}<ArrowUpRight size={16} aria-hidden/></a>
            <a className="text-link" href={'#'+demo.id}>{demo.action}<ArrowDown size={16} aria-hidden/></a>
          </div>
        </div>
        <Art base={base}/>
      </div>
    </section>
    <section id={demo.id} className="feature-ink project-example">
      <div className="frame division-section division-split">
        <div>
          <p className="eyebrow"><span/>Interactive example</p>
          <h2>{demo.title}</h2>
          <p>{demo.detail}</p>
          <a className="text-link" href={url+demo.link[1]}>{demo.link[0]}<ArrowUpRight size={16} aria-hidden/></a>
        </div>
        <Example base={base}/>
      </div>
    </section>
    <section className="frame division-section project-topics">
      <h2>{features}</h2>
      <div>{topics.map(([name,text,path])=><article key={name}>
        <h3><a href={url+path}>{name}<ArrowUpRight size={17} aria-hidden/></a></h3>
        <p>{text}</p>
      </article>)}</div>
    </section>
    <section className="frame division-section division-split project-guides">
      <div>
        <p className="eyebrow"><span/>Resources</p>
        <h2>{resourceTitle}</h2>
        <a className="text-link" href={url}>{new URL(url).hostname}<ArrowUpRight size={16} aria-hidden/></a>
      </div>
      <div>
        {resources.map(([name,path])=>{
          const internal = path.startsWith('/');
          const Arrow = internal ? ArrowRight : ArrowUpRight;
          return <a key={path} href={internal?href(base,path):url+path}>{name}<Arrow size={17} aria-hidden/></a>;
        })}
        {'repository' in project && <a href={project.repository}>View {title} on GitHub<ArrowUpRight size={17} aria-hidden/></a>}
      </div>
    </section>
    <nav className="frame project-others" aria-label="Other Knoxpo projects">
      <h2>More from Knoxpo</h2>
      {projectPages.filter(other=>other.id!==id).map(other=>
        <a key={other.id} href={href(base,other.path)}>
          <ProjectMark id={other.id} base={base}/>{other.title}<ArrowRight size={16} aria-hidden/>
        </a>)}
    </nav>
  </div>;
}
