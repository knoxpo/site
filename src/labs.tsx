import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Check, FileText, GitBranch, Layers, Package, PanelsTopLeft, Power, RotateCcw, Workflow } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';
import { Button } from './components/ui/button';
import { services } from './content';
import { useEffect, useState } from 'react';
import { Processor } from './processor';
import { href } from './routes';

function Lab({title, description, children}: {title:string; description:string; children:React.ReactNode}) {
  return <section className="frame lab">
    <div><p className="eyebrow"><span/>Interactive example</p><h2>{title}</h2><p className="lede">{description}</p></div>
    <div className="console">{children}</div>
  </section>;
}

const serviceIcons = { 'product-engineering': PanelsTopLeft, architecture: Layers, enterprise: Workflow };

export function ProjectPlanner({base}:{base:string}) {
  const [index, select] = useState(0);
  useEffect(()=>{
    const sync = () => {
      const next = services.findIndex(item => location.hash === '#'+item.id);
      if (next >= 0) select(next);
    };
    sync();
    window.addEventListener('hashchange',sync);
    return () => window.removeEventListener('hashchange',sync);
  },[]);
  return <section className="frame planner" id="capabilities">
    {services.map(item=><span key={item.id} id={item.id} aria-hidden/>)}
    <div>
      <p className="eyebrow"><span/>Project planning</p>
      <h2>What would a first release look like?</h2>
      <p className="planner-intro">Choose a project to see an example problem, a first milestone and what your team would take away.</p>
      <div role="group" aria-label="Project type">
        {services.map((item,i)=>{
          const Icon = serviceIcons[item.id];
          return <Button key={item.id} variant="ghost" aria-pressed={i===index}
            onClick={()=>{
              history.replaceState(history.state,'','#'+item.id);
              select(i);
            }}>
            <Icon aria-hidden/>{item.goal}<ArrowRight aria-hidden/>
          </Button>;
        })}
      </div>
    </div>
    <div className="scope" aria-live="polite">
      {services.map((service,i)=><article key={service.id} inert={i!==index}>
        <p className="eyebrow"><span/>Example project</p>
        <h3>{service.title}</h3>
        <p>{service.example}</p>
        <h4>First milestone</h4>
        <p>{service.milestone}</p>
        <h4>What you receive</h4>
        <ul>{service.deliverables.map(text=><li key={text}><Check size={16} aria-hidden/>{text}</li>)}</ul>
      </article>)}
      <a className="button" href={href(base,'/contact/?service='+services[index].id+'#engineering')}>Start a project brief <ArrowRight size={16} aria-hidden/></a>
    </div>
  </section>;
}

const enquiry = [
  {
    label: 'Enquiry', author: 'Buyer', title: 'Custom packaging for a product launch',
    message: 'We need 2,000 folding cartons for a new range of tea. Can you print our design and deliver within four weeks?',
    details: [['Carton size', '80 × 50 × 140 mm'], ['Finish', 'Matte'], ['Print', 'Two colours']],
  },
  {
    label: 'Reply', author: 'Supplier', title: 'A sample before production',
    message: 'We can supply that size and finish. If you share the artwork this week, we can send a sample for approval.',
    details: [['Capacity', '2,000 cartons'], ['Sample', 'Five working days'], ['Next step', 'Share artwork']],
  },
  {
    label: 'Follow-up', author: 'Buyer', title: 'Confirming the details',
    message: 'We can send the artwork today. Could you quote the total cost including printing, the sample and delivery?',
    details: [['Artwork', 'Ready to send'], ['Quantity', '2,000 cartons'], ['Next step', 'Review quote']],
  },
] as const;

export function VentureStory() {
  return <section className="frame venture-story" id="bidancer">
    <div>
      <p className="eyebrow"><span/>A Knoxpo venture</p>
      <h2>Bidancer</h2>
      <p className="lede">Who can make the right packaging, in the right quantity, before launch day? Bidancer lets a buyer put those questions to verified suppliers in a single enquiry.</p>
      <p className="lede">Follow a sample conversation between a tea retailer and a packaging supplier.</p>
      <a className="text-link" href="https://bidancer.com/">Explore Bidancer <ArrowUpRight size={16} aria-hidden/></a>
    </div>
    <Tabs className="enquiry stacked-tabs" defaultValue="Enquiry">
      <TabsList aria-label="Sample conversation">
        {enquiry.map(step=><TabsTrigger key={step.label} value={step.label}>{step.label}</TabsTrigger>)}
      </TabsList>
      {enquiry.map(({label,author,title,message,details})=><TabsContent keepMounted key={label} value={label}>
        <p className="eyebrow"><Package size={18} aria-hidden/>Sample message · {author}</p>
        <h3>{title}</h3>
        <p>{message}</p>
        <dl>{details.map(([name,value])=><div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl>
      </TabsContent>)}
    </Tabs>
  </section>;
}

const resources = [
  [Layers, 'Kernel and thread scheduling', 'https://auris.knoxpo.com/micro-os/kernel/'],
  [Workflow, 'Firmware updates and the bootloader', 'https://auris.knoxpo.com/micro-os/ota/'],
  [PanelsTopLeft, 'First ESP32 example', 'https://auris.knoxpo.com/docs/quick-start/'],
  [FileText, 'How we validate embedded systems', '/publications/validating-embedded-systems/'],
  [GitBranch, 'Source code and test records', 'https://github.com/knoxpo/auris-micro-os'],
] as const;

export function Auris({base}:{base:string}) {
  const [expanded, expand] = useState(true);
  const [phase, select] = useState(1);
  const [restarted, restart] = useState(false);
  const stages = ['Transfer','Verify','Trial boot','Confirmed'];
  const outcomes = [
    'The transfer stops before the new image is complete. The previous firmware remains available.',
    'The new firmware has yet to be selected for a trial. The device returns to the previous version.',
    'The trial ended without confirmation. The bootloader returns to the last confirmed version.',
    'The new version was already confirmed. It starts again when power returns.',
  ];
  const confirmed = phase === 3;
  const imageStatus = [
    confirmed ? 'Backup' : 'Confirmed',
    ['Partial','Pending',restarted ? 'Unconfirmed' : 'Trial','Confirmed'][phase],
  ];
  const selectedImage = confirmed ? 1 : 0;
  const running = restarted ? selectedImage : -1;
  return <>
    <section className="frame auris">
      <div>
        <a className="text-link" href={href(base,'/research/')}><ArrowLeft size={16} aria-hidden/> Knoxpo Research</a>
        <h1>Auris Micro OS</h1>
        <p className="lede">An operating system in Rust for small devices. Our work starts with the ESP32 and a question about reliability. Can a device recover from a failed update on its own?</p>
        <div className="actions"><a className="button" href="#recovery">Try the recovery demo <ArrowDown size={16} aria-hidden/></a><a className="text-link" href="https://auris.knoxpo.com/">Project site <ArrowUpRight size={16} aria-hidden/></a></div>
      </div>
      <div className="device" data-expanded={expanded}>
        <Processor/>
        <Button variant="ghost" className="device-toggle" onClick={()=>expand(!expanded)}><Layers aria-hidden/>{expanded?'Assemble layers':'Separate layers'}</Button>
      </div>
    </section>
    <div id="recovery">
      <Lab title="What survives a power cut?" description="Select a point in the update and interrupt power. This simplified model shows why a device keeps its previous firmware until a new version proves it can start.">
        <div className="readout">Firmware update <strong>{restarted?'Restarted':stages[phase]}</strong></div>
        <div className="switch" role="group" aria-label="Update stage">{stages.map((stage,i)=><Button variant="ghost" key={stage} aria-pressed={phase===i} onClick={()=>{select(i);restart(false)}}>{stage}</Button>)}</div>
        <div className="slots">{['Previous image','New image'].map((label,i)=><div key={label} data-restored={running===i}>
          <b>{label}</b>
          <div className="blocks" aria-hidden="true">{Array.from({length:32},(_,n)=><i key={n} className={i===0 || phase>0 || n<15?'written':''}/>)}</div>
          <span>{running===i ? 'Running' : imageStatus[i]}</span>
        </div>)}</div>
        <Button className="button" onClick={()=>restart(!restarted)}>
          {restarted?<><RotateCcw aria-hidden/>Reset example</>:<><Power aria-hidden/>Interrupt power</>}
        </Button>
        <p aria-live="polite">{restarted ? outcomes[phase] : 'Choose a stage to explore the restart behavior.'}</p>
      </Lab>
    </div>
    <section className="frame resources auris-resources">
      <h2>Inside Auris</h2>
      <div>{resources.map(([Icon,label,url])=>{
        const Arrow = url.startsWith('/') ? ArrowRight : ArrowUpRight;
        return <a key={url} href={href(base,url)}><Icon aria-hidden size={18}/>{label}<Arrow aria-hidden size={16}/></a>;
      })}</div>
    </section>
  </>;
}
