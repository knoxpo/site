import { Button } from './components/ui/button';
import { useState } from 'react';
import { Processor } from './processor';
import { href } from './routes';

function Lab({title, description, children}: {title:string; description:string; children:React.ReactNode}) {
  return <section className="frame lab">
    <div><p className="eyebrow"><span/>Interactive example</p><h2>{title}</h2><p className="lede">{description}</p></div>
    <div className="console">{children}</div>
  </section>;
}

export function RequestLab() {
  const [calls, change] = useState(6);
  const [parallel, toggle] = useState(false);
  const time = parallel ? 120 : 120*calls;
  return <Lab title="Where does the wait come from?" description="A dashboard needs several independent API responses. Try fetching them together. This example gives each request 120 ms and assumes enough connections for all of them.">
    <div className="readout">Time to last response <strong>{time} ms</strong></div>
    <div className="waterfall" aria-hidden="true">
      {Array.from({length:calls},(_,i)=><div key={i}><i style={{left:(parallel?0:i)*10+'%'}}/></div>)}
    </div>
    <label>API requests <output>{calls}</output><input type="range" min="2" max="10" value={calls} onChange={e=>change(e.target.valueAsNumber)}/></label>
    <div className="switch">{['One at a time','In parallel'].map((name,i)=><Button variant="ghost" key={name} aria-pressed={parallel===Boolean(i)} onClick={()=>toggle(Boolean(i))}>{name}</Button>)}</div>
    <p aria-live="polite">{parallel ? 'The requests start together. This saves '+(calls-1)*120+' ms in this model.' : 'Each request waits for the previous response. The delays add up.'}</p>
  </Lab>;
}

const offers = [
  {name:'A',days:3,units:250}, {name:'B',days:7,units:600}, {name:'C',days:12,units:1000},
];

export function TradeLab() {
  const [units, setUnits] = useState(400);
  const [days, setDays] = useState(8);
  const matches = offers.filter(o=>o.units>=units && o.days<=days);
  return <Lab title="What makes an offer fit?" description="A buyer needs packaging for a product launch. Adjust the order and the deadline to compare three fictional offers. This illustrates the buyer’s decision using sample data.">
    <div className="readout">Offers that fit <strong>{matches.length} / 3</strong></div>
    <div className="offers">{offers.map(o=><div key={o.name} className={matches.includes(o)?'match':''}>
      <b>Offer {o.name}</b><span>{o.units} units</span><span>{o.days} days</span>
      <strong>{matches.includes(o)?'Fits':o.units<units?'Too few':'Too late'}</strong>
    </div>)}</div>
    <label>Order size <output>{units} units</output><input type="range" min="100" max="1000" step="50" value={units} onChange={e=>setUnits(e.target.valueAsNumber)}/></label>
    <label>Delivery within <output>{days} days</output><input type="range" min="3" max="14" value={days} onChange={e=>setDays(e.target.valueAsNumber)}/></label>
    <p aria-live="polite">{matches.length ? 'Meets both requirements: '+matches.map(o=>'Offer '+o.name).join(', ') : 'No offer fits both constraints. Try a later deadline or a smaller order.'}</p>
  </Lab>;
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
