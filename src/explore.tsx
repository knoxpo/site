import { MotionMark } from './motion-mark';
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';
import { Paths } from './paths';
import { Button } from './components/ui/button';
import { useState } from 'react';
import { Study } from './assembly';
import { auris, href } from './routes';
import { projects } from './content';

const topics = {
  research: [
    ['Auris Micro OS', 'How can a device recover if it loses power during a firmware update?', auris.path],
    ['JoinBud', 'When one value changes, which parts of an application need to update?', projects[1].url],
    ['Unified DB', 'How can a team preview a schema change across different database engines?', projects[2].url],
  ],
  engineering: [
    ['Web & mobile', 'We turn a customer journey into screens, working software and a release your users can try.', '#product-engineering'],
    ['Architecture', 'We trace dependencies and plan how to modernize a system while your team keeps shipping.', '#architecture'],
    ['Integration', 'We connect business tools and define how to handle missing, duplicate and conflicting records.', '#enterprise'],
  ],
  ventures: [
    ['Source', 'Buyers describe what they need, how much they want and when they need it. Suppliers can respond to a specific enquiry.', '#bidancer'],
    ['Discover', 'Businesses can explore products and services and find suppliers whose offerings match a purchase.', '#bidancer'],
    ['Verify', 'Business verification helps both sides know which company they are speaking to before discussing terms.', '#bidancer'],
  ],
} as const;

export function Explorer({ kind, base }: { kind: keyof typeof topics; base: string }) {
  const [index, select] = useState(0);
  return <div className={'explorer topic-explorer ' + kind}>
    <Study kind={kind} step={index}/>
    <div className="picker" role="group" aria-label={'Explore ' + kind} data-index={index}>
      {topics[kind].map(([label],i) => <Button variant="ghost" type="button" key={label} aria-pressed={i===index}
        onClick={() => select(i)}>{label}</Button>)}
    </div>
    <div className="explanation" aria-live="polite">
      {topics[kind].map(([name, detail, url],i)=>{
        const action = kind === 'ventures' ? 'See a sample enquiry' : kind === 'engineering' ? 'View example project'
          : url === auris.path ? 'Explore Auris research' : 'Visit ' + name;
        const Icon = url.startsWith('#') ? ArrowDown : url.startsWith('/') ? ArrowRight : ArrowUpRight;
        return <div key={name} aria-hidden={i!==index}>
          <p>{detail}</p>
          <a className="text-link" href={href(base,url)}>{action}<Icon size={16} aria-hidden/></a>
        </div>;
      })}
    </div>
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
  const symbols = ['research','engineering','ventures'] as const;
  const diagram = id==='about' || id==='open-source';
  return <div className={'explorer guide'+(diagram?'':' prompt-guide')}>
    {diagram ? <Paths kind={id} active={index} select={select} labels={guides[id].map(([label])=>label)}/> :
      <p className="eyebrow">{id==='careers'?'Portfolio ideas':'Choose your team'}</p>}
    <div className="picker" role="group" aria-label="Explore topics">
      {guides[id].map(([label],i)=><Button variant="ghost" key={label} type="button" aria-pressed={i===index}
        onClick={()=>select(i)}>{label}</Button>)}
    </div>
    <div className="explanation" aria-live="polite">
      {guides[id].map(([label,title,detail,url],i)=>
        <div key={label} aria-hidden={index!==i}>
          {!diagram && index===i && <MotionMark name={symbols[i]}/>}
          <h2>{title}</h2><p>{detail}</p>
          <a className="text-link" href={href(base,url)}>
            {id==='about' ? 'Explore '+symbols[i] : id==='open-source' ? 'Open project' : 'Get in touch'}
            {url.startsWith('/')?<ArrowRight size={16} aria-hidden/>:<ArrowUpRight size={16} aria-hidden/>}
          </a>
        </div>)}
    </div>
  </div>;
}
