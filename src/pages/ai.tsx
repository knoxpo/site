import { useDeltaSignal, useDeltaValue } from '@joinbud/delta-react';
import { ArrowDown, ArrowLeft, ArrowRight, Check, ChevronDown, X } from 'lucide-react';
import type { ReactNode } from 'react';
import { AiArt, SystemArt } from '@/art/ai-art';
import { AiCards } from '@/components/ai-cards';
import { Link } from '@/components/link';
import { departments, fit, layers, questions, shift, stages } from '@/data/ai-overview';
import { aiOverview, type AiService as Service } from '@/data/ai-services';
import { href } from '@/data/routes';
import { AiRun } from '@/demos/ai-run';

type Props = {base:string};

function Hero({base,id,title,lead,parent,children}:Props & {
  id:(typeof aiOverview | Service)['id']; title:string; lead:string; parent:{path:string;title:string}; children:ReactNode;
}) {
  return <section className="frame division-hero ai-hero">
    <div>
      <Link className="project-back" href={href(base,parent.path)}><ArrowLeft size={16} aria-hidden/>{parent.title}</Link>
      <h1>{title}</h1>
      <p>{lead}</p>
      <div className="actions">{children}</div>
    </div>
    <AiArt id={id}/>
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

function System() {
  const selectedSignal = useDeltaSignal(3);
  const selected = useDeltaValue(selectedSignal);
  return <section className="feature-ink ai-system" id="system" aria-labelledby="system-heading">
    <div className="frame division-section">
      <div>
        <h2 id="system-heading">What an agentic system is made of</h2>
        <p className="ai-lede">A chatbot answers a question. An agentic system finishes a task, and it needs more than a model to do that safely. Open each layer to follow one case: a supplier’s invoice shows a higher price than the order.</p>
        <div className="ai-layers">
          {layers.map(([name,text,example],i)=>({name,text,example,i})).reverse().map(({name,text,example,i})=>
            <details key={name} name="ai-layer" open={i===3} onToggle={event=>{if(event.currentTarget.open)selectedSignal.set(i)}}>
              <summary>{name}<ChevronDown aria-hidden size={18}/></summary>
              <p>{text}</p>
              <p className="inline-example">{example}</p>
            </details>)}
        </div>
      </div>
      <SystemArt selected={selected}/>
    </div>
  </section>;
}

export function AiOverview({base}:Props) {
  return <>
    <Hero base={base} id={aiOverview.id} title={aiOverview.title} parent={{path:'/engineering/',title:'Knoxpo Engineering'}}
      lead="We design, build and test AI agents that carry out real work in your business, from software delivery to purchasing and quality. A small team can now deliver what used to need a large one, and your people still make the decisions.">
      <Link className="button" href={href(base,'/contact/#engineering')}>Discuss a workflow<ArrowRight size={16} aria-hidden/></Link>
      <Link className="text-link" href="#system">See how it works<ArrowDown size={16} aria-hidden/></Link>
    </Hero>
    <section className="frame division-section" id="shift">
      <div className="ai-intro">
        <h2>The work has moved from writing to directing</h2>
        <div>
          <p>Software used to be limited by how many people could write it. Coding agents have changed that. They can read a codebase, write a feature, test it and correct their own mistakes.</p>
          <p>The engineering hasn’t gone away. It now lies in choosing the right problem, setting the limits and judging the result. Here is how each stage changes.</p>
        </div>
      </div>
      <table className="ai-table">
        <thead><tr><th scope="col">Stage</th><th scope="col">Before</th><th scope="col">With agents</th><th scope="col">People decide</th></tr></thead>
        <tbody>{shift.map(([stage,before,after,people])=><tr key={stage}>
          <th scope="row">{stage}</th><td data-label="Before">{before}</td><td data-label="With agents">{after}</td><td data-label="People decide">{people}</td>
        </tr>)}</tbody>
      </table>
    </section>
    <System/>
    <section className="frame division-section" id="services" aria-labelledby="ai-services-heading">
      <div className="ai-intro">
        <h2 id="ai-services-heading">AI services</h2>
        <p>Most projects start with one of these and grow into the others. An automated workflow often needs document search, and both need evaluation.</p>
      </div>
      <AiCards base={base}/>
    </section>
    <section className="ai-departments" id="departments">
      <div className="frame division-section">
        <div className="ai-intro">
          <h2>Where agents can help a business like yours</h2>
          <p>The best first task is rarely the most impressive one. It is the routine work that holds up skilled people every day.</p>
        </div>
        <dl>{departments.map(([name,work,decision])=><div key={name}>
          <dt>{name}</dt><dd>{work}</dd><dd className="ai-decision"><span>Your team decides</span>{decision}</dd>
        </div>)}</dl>
      </div>
    </section>
    <section className="frame division-section" id="fit">
      <div className="ai-intro">
        <h2>Is your task a good fit?</h2>
        <p>Not every process needs an agent. We would rather tell you that before the build than after it.</p>
      </div>
      <div className="ai-fit">
        <div><h3>A strong candidate</h3><ul>{fit.good.map(text=><li key={text}><Check size={18} aria-hidden/>{text}</li>)}</ul></div>
        <div><h3>Better solved another way</h3><ul>{fit.poor.map(text=><li key={text}><X size={18} aria-hidden/>{text}</li>)}</ul></div>
      </div>
    </section>
    <section className="frame division-section" id="control">
      <div className="ai-intro">
        <h2>Who checks the agent’s work?</h2>
        <p>Your team does, at the points that matter. We agree on these four things before an agent touches a live system.</p>
      </div>
      <dl className="ai-control">{control.map(([name,text])=><div key={name}><dt>{name}</dt><dd>{text}</dd></div>)}</dl>
    </section>
    <section className="feature-ink" id="process">
      <div className="frame division-section">
        <div className="ai-intro">
          <h2>From one task to everyday use</h2>
          <p>You can stop after any stage and keep what it produced.</p>
        </div>
        <ol className="ai-stages">{stages.map(([name,text,result],i)=><li key={name}>
          <span aria-hidden>{i+1}</span><div><h3>{name}</h3><p>{text}</p></div><p><b>You receive</b>{result}</p>
        </li>)}</ol>
      </div>
    </section>
    <section className="frame division-section division-split ai-questions" id="questions">
      <div>
        <h2>Questions worth asking first</h2>
        <p>If yours isn’t here, bring it to the first conversation.</p>
      </div>
      <div className="engagements">
        {questions.map(([title,text],i)=><details key={title} open={i===0}>
          <summary>{title}<ChevronDown aria-hidden size={18}/></summary><p>{text}</p>
        </details>)}
      </div>
    </section>
    <Invitation base={base} heading="Which task would you hand over first?" detail="Describe how it works today and where it slows down." label="Talk to engineering" path="/contact/#engineering"/>
  </>;
}

export function AiServicePage({base,service}:Props & {service:Service}) {
  const {id,title,lead,run,uses,builds,deliverables}=service;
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
    <section className="frame division-section">
      <h2>Where it helps</h2>
      <dl className="ai-control ai-uses">{uses.map(([name,text])=><div key={name}><dt>{name}</dt><dd>{text}</dd></div>)}</dl>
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
