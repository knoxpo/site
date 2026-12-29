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
  const service = services[index];
  return <section className="frame planner" id="capabilities">
    {services.map(item=><span key={item.id} id={item.id} aria-hidden/>)}
    <div>
      <h2>What do you need to build?</h2>
      <div role="group" aria-label="Project type">
        {services.map((item,i)=><Button key={item.id} variant="ghost" aria-pressed={i===index}
          onClick={()=>{
            history.replaceState(history.state,'','#'+item.id);
            select(i);
          }}>{item.goal}<span aria-hidden>→</span></Button>)}
      </div>
    </div>
    <div className="scope" aria-live="polite">
      <article key={service.id}>
        <p className="eyebrow"><span/>Example project</p>
        <h3>{service.title}</h3>
        <p>{service.example}</p>
        <h4>First milestone</h4>
        <p>{service.milestone}</p>
        <h4>What you receive</h4>
        <ul>{service.deliverables.map(text=><li key={text}>{text}</li>)}</ul>
        <a className="button" href={href(base,'/contact/?service='+service.id)}>Start a project brief →</a>
      </article>
    </div>
  </section>;
}

export function Auris({base}:{base:string}) {
  const [expanded, expand] = useState(true);
  const [phase, select] = useState(1);
  const [result, report] = useState('');
  const stages = ['Transfer','Verify','Trial boot','Confirmed'];
  const outcomes = [
    'The transfer stops before the new image is complete. The previous firmware remains available.',
    'The new firmware has yet to be selected for a trial. The device returns to the previous version.',
    'The trial ended without confirmation. The bootloader returns to the last confirmed version.',
    'The new version was already confirmed. It starts again when power returns.',
  ];
  return <>
    <section className="frame auris">
      <div>
        <a className="text-link" href={href(base,'/research/')}>← Knoxpo Research</a>
        <h1>Auris Micro OS</h1>
        <p className="lede">An operating system in Rust for small devices. Our work starts with the ESP32 and a question about reliability. Can a device recover from a failed update on its own?</p>
        <div className="actions"><a className="button" href="#recovery">Try the recovery demo ↓</a><a className="text-link" href="https://auris.knoxpo.com/">Project site ↗</a></div>
      </div>
      <div className="device" data-expanded={expanded}>
        <Processor/>
        <Button variant="ghost" className="device-toggle" onClick={()=>expand(!expanded)}>{expanded?'Assemble layers':'Separate layers'}</Button>
      </div>
    </section>
    <div id="recovery">
      <Lab title="What survives a power cut?" description="Select a point in the update and interrupt power. This simplified model shows why a device keeps its previous firmware until a new version proves it can start.">
        <div className="readout">Firmware update <strong>{result?'Restarted':stages[phase]}</strong></div>
        <div className="slots">{['Previous image','New image'].map((label,i)=><div key={label}>
          <b>{label}</b>
          <div key={phase} className="blocks" aria-hidden="true">{Array.from({length:32},(_,n)=><i key={n} className={i===0 || phase>0 || n<15?'written':''}/>)}</div>
          <span>{i===0 ? phase===3?'Backup':'Confirmed' : phase===0?'Partial':phase===3?'Confirmed':phase===1?'Pending':'Trial'}</span>
        </div>)}</div>
        <div className="switch">{stages.map((stage,i)=><Button variant="ghost" key={stage} aria-pressed={phase===i} onClick={()=>{select(i);report('')}}>{stage}</Button>)}</div>
        <Button className="button" onClick={()=>report(result?'':outcomes[phase])}>{result?'Reset example':'Interrupt power'}</Button>
        <p aria-live="polite">{result || 'Choose a stage to explore the restart behavior.'}</p>
      </Lab>
    </div>
    <section className="frame resources">
      <h2>Inside Auris</h2>
      <a href="https://auris.knoxpo.com/micro-os/kernel/">Explore the kernel and thread scheduling ↗</a>
      <a href="https://auris.knoxpo.com/micro-os/ota/">Follow an update through the bootloader ↗</a>
      <a href="https://auris.knoxpo.com/docs/quick-start/">Run the first ESP32 example ↗</a>
      <a href={href(base,'/publications/validating-embedded-systems/')}>Read how we validate embedded systems →</a>
      <a href="https://github.com/knoxpo/auris-micro-os">Browse the source and test records ↗</a>
    </section>
  </>;
}
