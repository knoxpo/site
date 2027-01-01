import { ArrowDown, ArrowLeft, ArrowRight, Check, ChevronDown } from 'lucide-react';
import type { ReactNode } from 'react';
import { aiArt } from '@/art/ai-art';
import { CatalogIllustration } from '@/art/catalog-illustration';
import { AiCards } from '@/components/ai-cards';
import { Link } from '@/components/link';
import { aiOverview, type AiService as Service } from '@/data/ai-services';
import { href } from '@/data/routes';
import { AiRun } from '@/demos/ai-run';

type Props = {base:string};

function Hero({base,id,title,lead,parent,children}:Props & {
  id:keyof typeof aiArt; title:string; lead:string; parent:{path:string;title:string}; children:ReactNode;
}) {
  return <section className="frame division-hero ai-hero">
    <div>
      <Link className="project-back" href={href(base,parent.path)}><ArrowLeft size={16} aria-hidden/>{parent.title}</Link>
      <h1>{title}</h1>
      <p>{lead}</p>
      <div className="actions">{children}</div>
    </div>
    <div className="solution-drawing"><CatalogIllustration scene={aiArt[id]}/></div>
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

const control = [
  ['Permissions', 'An agent gets the access its task needs and nothing more. Reading an order and changing one are separate permissions.'],
  ['Approvals', 'Payments, customer messages and releases wait for a named person. You choose where those points are.'],
  ['Records', 'Each run keeps its inputs, the steps taken and the result, so your team can trace a mistake to its cause.'],
  ['Evaluation', 'We test against examples from your own work before launch and whenever a prompt, model or tool changes.'],
] as const;

const start = [
  ['Choose one workflow', 'Pick a task your team repeats often, where a wrong result is easy to spot. We watch how it is done today.'],
  ['Measure a first version', 'We build it with your real examples and compare it with the current process. If a simpler fix works better, we’ll tell you.'],
  ['Widen it step by step', 'Once the results hold up, the workflow takes on more cases. Your team learns to run it and change it.'],
] as const;

function Steps({heading}:{heading:string}) {
  return <section className="frame division-section product-steps ai-steps">
    <p className="eyebrow"><span/>How we work</p>
    <h2>{heading}</h2>
    <ol>{start.map(([title,text],i)=><li key={title}><span>{i+1}</span><h3>{title}</h3><p>{text}</p></li>)}</ol>
  </section>;
}

export function AiOverview({base}:Props) {
  return <>
    <Hero base={base} id={aiOverview.id} title={aiOverview.title} parent={{path:'/engineering/',title:'Knoxpo Engineering'}}
      lead="Software no longer has to be written line by line. We help your business put AI agents to work on real tasks, so a small team can deliver what used to need a large one.">
      <Link className="button" href={href(base,'/contact/#engineering')}>Discuss a workflow<ArrowRight size={16} aria-hidden/></Link>
      <Link className="text-link" href="#services">AI services<ArrowDown size={16} aria-hidden/></Link>
    </Hero>
    <section className="feature-ink">
      <div className="frame division-section division-split">
        <div>
          <p className="eyebrow"><span/>What has changed</p>
          <h2>Engineering moved up a level</h2>
        </div>
        <div className="ai-shift">
          <p>Coding agents can now write a feature, test it and fix what breaks. The engineering is still there. It has moved to choosing the right problem, giving agents what they need to know and judging the result.</p>
          <p>The same shift is open to the rest of a business. Invoices, support questions and weekly reports all follow steps an agent can learn, with your team handling the decisions.</p>
        </div>
      </div>
    </section>
    <section className="frame division-section" id="services" aria-labelledby="ai-services-heading">
      <p className="eyebrow"><span/>How we can help</p>
      <h2 id="ai-services-heading">AI services</h2>
      <AiCards base={base}/>
    </section>
    <section className="frame division-section division-split" id="control">
      <div>
        <p className="eyebrow"><span/>People in control</p>
        <h2>Who checks the agent’s work?</h2>
        <p>Your team does, at the points that matter. We agree on these four things before an agent touches a live system.</p>
      </div>
      <div className="engagements">
        {control.map(([title,description],i)=><details key={title} open={i===0}>
          <summary>{title}<ChevronDown aria-hidden size={18}/></summary>
          <p>{description}</p>
        </details>)}
      </div>
    </section>
    <Steps heading="Start with one workflow"/>
    <Invitation base={base} heading="Which task would you hand over first?" detail="Describe how it works today and where it slows down." label="Talk to engineering" path="/contact/#engineering"/>
  </>;
}

export function AiServicePage({base,service}:Props & {service:Service}) {
  const {id,title,lead,run,builds,deliverables}=service;
  const contact='/contact/?service='+id+'#engineering';
  return <>
    <Hero base={base} id={id} title={title} lead={lead} parent={aiOverview}>
      <Link className="button" href={href(base,contact)}>Start a project brief<ArrowRight size={16} aria-hidden/></Link>
      <Link className="text-link" href="#sample-run">See a sample run<ArrowDown size={16} aria-hidden/></Link>
    </Hero>
    <section className="feature-ink" id="sample-run">
      <div className="frame division-section division-split">
        <div>
          <p className="eyebrow"><span/>Sample run</p>
          <h2>{run.heading}</h2>
          <p>{run.intro}</p>
          <p className="ai-note">Illustrative example with sample data.</p>
        </div>
        <AiRun run={run}/>
      </div>
    </section>
    <section className="frame division-section ai-builds">
      <div>
        <p className="eyebrow"><span/>What we build</p>
        <h2>What this covers</h2>
        <dl>{builds.map(([name,text])=><div key={name}><dt>{name}</dt><dd>{text}</dd></div>)}</dl>
      </div>
      <div className="partner-example">
        <h3>What you receive</h3>
        <ul>{deliverables.map(text=><li key={text}><Check size={18} aria-hidden/>{text}</li>)}</ul>
      </div>
    </section>
    <Steps heading="Start small and measure"/>
    <section className="frame division-section">
      <h2>More AI services</h2>
      <AiCards base={base} except={id}/>
    </section>
    <Invitation base={base} heading="Have a task in mind?" detail="Our short brief asks the questions we need answered first." label="Start a project brief" path={contact}/>
  </>;
}
