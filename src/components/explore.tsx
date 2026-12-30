import { useDeltaSignal, useDeltaValue } from '@joinbud/delta-react';
import { MotionMark } from '@/components/motion-mark';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Paths } from '@/components/paths';
import { Button } from '@/components/ui/button';
import { linkProps } from '@/data/routes';
import { auris, joinbud, unified } from '@/data/projects';
import { Link } from '@/components/link';

const guides = {
  about: [
    ['Research', 'What can we demonstrate?', 'We publish technical decisions and test records so developers can examine how a result was obtained.', '/research/'],
    ['Engineering', 'What does the client need?', 'We select an approach around the systems a team already uses, the work it needs to support and the constraints on delivery.', '/engineering/'],
    ['Ventures', 'Who faces the same problem?', 'Bidancer connects buyers and suppliers. We’re also building tools to help teams keep their books, plan sprints, draft contracts and collect signatures.', '/ventures/'],
  ],
  partnerships: [
    ['Research lab', 'Propose a shared experiment.', 'Include your research question, the equipment or data available and how you would like to share the results.', '/contact/#research'],
    ['Software team', 'Plan an integration.', 'Describe the systems, their interfaces and one end-to-end workflow we could test together.', '/contact/#partnerships'],
    ['Business network', 'Explore a commercial pilot.', 'Describe the buyers or suppliers you work with and how they currently find trading partners.', '/contact/#partnerships'],
  ],
  'open-source': [
    ['Auris', 'Run a board example.', 'Check the target chip and board requirements before choosing a test. The project guide distinguishes emulator checks from experiments on physical devices.', auris.repository+'#readme'],
    ['JoinBud', 'Follow a working example.', 'Open the example applications to see routing, rendering and state in context. Check the development instructions before submitting a change.', joinbud.repository+'/tree/main/apps'],
    ['Unified DB', 'Preview a schema change.', 'Walk through the store example to see how orders and customer records relate in PostgreSQL.', unified.url+'docs/postgresql/store-example/'],
  ],
} as const;

export function Guide({ id, base }: { id: keyof typeof guides; base: string }) {
  const indexSignal = useDeltaSignal(0);
  const index = useDeltaValue(indexSignal);
  const symbols = ['research','engineering','ventures'] as const;
  const diagram = id==='about' || id==='open-source';
  return <div className={'explorer guide'+(diagram?'':' prompt-guide')}>
    {diagram ? <Paths base={base} kind={id} active={index} select={next=>indexSignal.set(next)} labels={guides[id].map(([label])=>label)}/> :
      <p className="eyebrow">Choose your team</p>}
    <div className="picker" role="group" aria-label="Explore topics">
      {guides[id].map(([label],i)=><Button variant="ghost" key={label} type="button" aria-pressed={i===index}
        onClick={()=>indexSignal.set(i)}>{label}</Button>)}
    </div>
    <div className="explanation" aria-live="polite">
      {guides[id].map(([label,title,detail,url],i)=>
        <div key={label} aria-hidden={index!==i}>
          {!diagram && index===i && <MotionMark name={symbols[i]}/>}
          <h2>{title}</h2><p>{detail}</p>
          <Link className="text-link" {...linkProps(base,url)}>
            {id==='about' ? 'Explore '+symbols[i] : id==='open-source' ? 'Open project' : 'Get in touch'}
            {url.startsWith('/')?<ArrowRight size={16} aria-hidden/>:<ArrowUpRight size={16} aria-hidden/>}
          </Link>
        </div>)}
    </div>
  </div>;
}
