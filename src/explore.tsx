import { Paths } from './paths';
import { Button } from './components/ui/button';
import { useState } from 'react';
import { Study } from './assembly';
import { auris, href } from './routes';
import { projects } from './content';

const topics = {
  research: [
    ['Auris Micro OS', 'What happens when a device loses power mid-update? Auris explores how small devices can check an image, start it safely and recover if it fails.', auris.path],
    ['JoinBud', 'When a value changes in an application, which parts need to update? JoinBud Delta tracks the dependencies between values so developers can follow that change.', projects[1].url],
    ['Unified DB', 'How do teams keep a schema consistent across database engines? Unified DB explores how to describe the intended structure and plan changes across systems.', projects[2].url],
  ],
  engineering: [
    ['Web & mobile', 'Start with a workflow your users need. We map the screens, define the data behind them and build a working release you can test with your team.', '/engineering/#product-engineering'],
    ['Architecture', 'When an application starts to strain, we trace requests through the system, identify the bottlenecks and plan an upgrade in steps your team can ship.', '/engineering/#architecture'],
    ['Integration', 'Connect two systems that disagree about the same data. We map records, define an API and plan how to recover if a transfer fails halfway through.', '/engineering/#enterprise'],
  ],
  ventures: [
    ['Source', 'On Bidancer, buyers describe a requirement in an enquiry or tender. Suppliers get a specific brief to respond to.', 'https://bidancer.com/'],
    ['Discover', 'Buyers can explore products and services. Suppliers can make their offering visible to businesses looking for it.', 'https://bidancer.com/'],
    ['Verify', 'Bidancer puts business verification at the start of the relationship so participants know which company is on the other side of a conversation.', 'https://bidancer.com/'],
  ],
} as const;

export function Explorer({ kind, base }: { kind: keyof typeof topics; base: string }) {
  const [index, select] = useState(0);
  const [name, detail, url] = topics[kind][index];
  const action = url === auris.path ? 'Explore Auris research' : kind === 'research' ? 'Visit ' + name : kind === 'ventures' ? 'Explore Bidancer' : 'View capability';
  return <div className={'explorer ' + kind}>
    <Study kind={kind} step={index}/>
    <div className="picker" role="group" aria-label={'Explore ' + kind}>
      {topics[kind].map(([label],i) => <Button variant="ghost" type="button" key={label} aria-pressed={i===index}
        onClick={() => select(i)}>{label}</Button>)}
    </div>
    <div className="explanation" aria-live="polite"><div key={index}>
      <p>{detail}</p>
      <a className="text-link" href={href(base,url)}>{action} <span aria-hidden="true">{url.startsWith('/')?'→':'↗'}</span></a>
    </div></div>
  </div>;
}

const guides = {
  about: [
    ['Research', 'What can we demonstrate?', 'We publish technical decisions and test records so developers can examine how a result was obtained.', '/research/'],
    ['Engineering', 'What does the client need?', 'We select an approach around the systems a team already uses, the work it needs to support and the constraints on delivery.', '/engineering/'],
    ['Ventures', 'Who faces the same problem?', 'Bidancer gives companies a place to describe a purchase, find suppliers and respond to enquiries.', '/ventures/'],
  ],
  careers: [
    ['Research', 'Show us an experiment.', 'Pick a surprising result. What were you testing, how did you reproduce it and what would you try next?', '/contact/#careers'],
    ['Engineering', 'Walk us through a decision.', 'Tell us about a system you changed, the constraints you faced and how you checked the impact on users.', '/contact/#careers'],
    ['Product', 'Describe a user problem.', 'Show us how you learned about a workflow, what you changed and how you knew whether it helped.', '/contact/#careers'],
  ],
  partnerships: [
    ['Research lab', 'Propose a shared experiment.', 'Include your research question, the equipment or data available and how you would like to share the results.', '/contact/#research'],
    ['Software team', 'Plan an integration.', 'Describe the systems, their interfaces and one end-to-end workflow we could test together.', '/contact/#partnerships'],
    ['Business network', 'Explore a commercial pilot.', 'Describe the buyers or suppliers you work with and how they currently find trading partners.', '/contact/#partnerships'],
  ],
  'open-source': [
    ['Auris', 'Run a board example.', 'Check the target chip and board requirements before choosing a test. The project guide distinguishes emulator checks from experiments on physical devices.', 'https://github.com/knoxpo/auris-micro-os#readme'],
    ['JoinBud', 'Follow a working example.', 'Open the example applications to see routing, rendering and state in context. Check the development instructions before submitting a change.', 'https://github.com/knoxpo/joinbud/tree/main/apps'],
    ['Unified DB', 'Explore schema planning.', 'Start with the project website for the current approach to representing database structures and planning changes.', projects[2].url],
  ],
} as const;

export function Guide({ id, base }: { id: keyof typeof guides; base: string }) {
  const [index, select] = useState(0);
  const [,title,detail,url] = guides[id][index];
  const kind = ['research','engineering','ventures'][index];
  return <div className="explorer guide">
    <Paths kind={id} active={index} select={select} labels={guides[id].map(([label])=>label)}/>
    <div className="picker" role="group" aria-label="Explore topics">
      {guides[id].map(([label],i)=><Button variant="ghost" key={label} type="button" aria-pressed={i===index}
        onClick={()=>select(i)}>{label}</Button>)}
    </div>
    <div className="explanation" aria-live="polite"><div key={index}>
      <h2>{title}</h2><p>{detail}</p>
      <a className="text-link" href={href(base,url)}>
        {id==='about' ? 'Explore '+kind : id==='open-source' ? 'Open project' : 'Get in touch'} <span aria-hidden="true">↗</span>
      </a>
    </div></div>
  </div>;
}
