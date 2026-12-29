import { useEffect, useRef, useState } from 'react';
import { Atom, Boxes, Braces, Check, Circle, Cpu, Database, Globe2, GitBranch, Layers, Loader, Pause, Play, Route, Server, Wind, X, Zap } from 'lucide-react';
import { Button } from './components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';
import { Globe } from './globe';
import { href } from './routes';

const stack = [
  [Boxes,'JoinBud'],[Route,'Router'],[Zap,'Delta'],[Atom,'React'],[Braces,'TypeScript'],
  [Wind,'Tailwind CSS'],[Layers,'Vite'],[Server,'Bun'],[GitBranch,'GitHub Actions'],[Cpu,'Rust'],[Database,'Unified DB'],
] as const;

function Stack() {
  const [paused, setPaused] = useState(false);
  return <div className="toolstrip">
    <div className="frame">
      <span className="eyebrow">Our stack</span>
      <div className="window" role="region" aria-label="Technology stack" tabIndex={0}><div className="belt" style={{animationPlayState:paused?'paused':'running'}}>
        {[0,1].map(copy=><div key={copy} aria-hidden={!!copy}>{stack.map(([Icon,name])=>
          <span key={name}><Icon aria-hidden size={23}/>{name}</span>)}</div>)}
      </div></div>
      <Button variant="ghost" size="icon" aria-label={paused?'Play technology strip':'Pause technology strip'} onClick={()=>setPaused(!paused)}>
        {paused?<Play/>:<Pause/>}
      </Button>
    </div>
  </div>;
}

const stages = [
  { name:'Network', icon:Globe2, title:'A supplier sends a quote.', path:'London → Dubai',
    copy:'A supplier enters a price and taps Send. The browser opens an encrypted connection to a gateway, which passes the quote to the application.' },
  { name:'Compute', icon:Server, title:'The application checks the offer.', path:'Dubai → Mumbai',
    copy:'Is the supplier invited to bid? Is the request still open? The application checks both before it accepts the price.' },
  { name:'Storage', icon:Database, title:'The buyer gets one offer.', path:'Mumbai → Singapore',
    copy:'The database saves the quote with a unique request ID. If the supplier loses the connection and retries, the same ID prevents a duplicate offer.' },
];

export function Showcase({base}:{base:string}) {
  const [stage,setStage] = useState(0);
  return <div className="showcase">
    <Stack/>
    <section className="frame journey">
      <div>
        <p className="eyebrow"><span/>Interactive example</p>
        <h2>Where does a quote go?</h2>
        <Tabs value={stage} onValueChange={value=>setStage(Number(value))}>
          <TabsList aria-label="Follow a quote">
            {stages.map(({name,icon:Icon},i)=><TabsTrigger key={name} value={i}><Icon/>{name}</TabsTrigger>)}
          </TabsList>
          {stages.map(({name,title,copy,path},i)=><TabsContent key={name} value={i}>
            <p className="eyebrow">0{i+1} / 03 · {path}</p>
            <h3>{title}</h3><p>{copy}</p>
          </TabsContent>)}
        </Tabs>
        <a className="text-link" href={href(base,'/engineering/#architecture')}>Explore engineering <span>→</span></a>
      </div>
      <figure>
        <Globe stage={stage}/>
        <figcaption>Drag to rotate · Illustrative route</figcaption>
      </figure>
    </section>
    <Release/>
  </div>;
}

const steps=['Push to main','Run checks','Build pages','Publish site'];
function Release() {
  const [run,setRun] = useState<{fail:boolean,step:number}|null>(null);
  const log = useRef<HTMLDivElement>(null);
  useEffect(()=>{
    const observer = new IntersectionObserver(([entry])=>{
      if (!entry.isIntersecting) return;
      observer.disconnect();
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches &&
          !document.documentElement.classList.contains('paused')) {
        setRun(current=>current ?? {fail:false,step:0});
      }
    },{threshold:.5});
    observer.observe(log.current!);
    return ()=>observer.disconnect();
  },[]);
  const end = run?.fail ? 1 : steps.length;
  const busy = !!run && run.step<end;
  useEffect(()=>{
    if (!run || !busy) return;
    const timer = setTimeout(()=>setRun({...run,step:run.step+1}),650);
    return ()=>clearTimeout(timer);
  },[run,busy]);
  return <section className="frame pipeline">
    <div>
      <p className="eyebrow"><span/>Release simulator</p>
      <h2>What ships to this site?</h2>
      <p>Every change to main starts a GitHub Actions run. Try a clean release or introduce a broken test to see where it stops.</p>
      <div className="actions">
        <Button onClick={()=>setRun({fail:false,step:0})}><Play/>Run release</Button>
        <Button variant="outline" onClick={()=>setRun({fail:true,step:0})}>Fail a test</Button>
      </div>
    </div>
    <div className="release-log" ref={log}>
      <div><GitBranch size={18}/> knoxpo/site <span>main</span></div>
      {steps.map((name,i)=>{
        const [Icon,label] = !run ? [Circle,'Ready'] : i<run.step ? [Check,'Passed'] :
          i===run.step ? busy ? [Loader,'Running'] : [X,'Failed'] : [Circle,busy?'Waiting':'Skipped'];
        return <div key={name} data-status={label}><Icon size={18}/>{name}<span>{label}</span></div>;
      })}
      <p role="status">{!run?'Simulation ready':busy?steps[run.step]+'…':run.fail?'Release blocked. Previous version stays live.':'Checks passed. New version published in simulation.'}</p>
    </div>
  </section>;
}
