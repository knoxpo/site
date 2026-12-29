import { useState } from 'react';
import { Blocks, BookOpen, Boxes, BriefcaseBusiness, Building2, Cable, CircleUserRound, CodeXml, Cpu, Database, FileCheck2, FlaskConical, GitBranch, Handshake, Landmark, Layers3, Microscope, Network, PencilRuler, Workflow } from 'lucide-react';
import { Button } from './components/ui/button';

const diagrams = {
  about: [Boxes, Microscope, CodeXml, BriefcaseBusiness],
  careers: [CircleUserRound, FlaskConical, Workflow, PencilRuler],
  partnerships: [Handshake, Landmark, Cable, Building2],
  'open-source': [GitBranch, Cpu, Blocks, Database],
  publications: [BookOpen, FileCheck2, Layers3, Network],
} as const;

export type Diagram = keyof typeof diagrams;

// The routes and endpoint controls share a single 480 × 240 coordinate system.
export function Paths({kind, labels, active, select}:{
  kind:Diagram; labels:string[]; active:number; select:(index:number)=>void
}) {
  const [Hub,...nodes] = diagrams[kind];
  const [hover,preview] = useState<number|null>(null);
  const index = hover ?? active;
  return <div className="paths" onPointerLeave={()=>preview(null)}>
    <svg viewBox="0 0 480 240" aria-hidden>
      {[38,52,72,98,128,160].map(r=><circle key={r} cx="240" cy="76" r={r} stroke="#ffffff26"
        strokeDasharray={r===72?'2 6':'1 3'} fill="none"/>)}
      {nodes.map((_,i)=>{
        const x=80+160*i;
        const d='M240 76 C240 152 '+x+' 96 '+x+' 190';
        return <g key={i} fill="none">
          <path d={d} stroke="#64594e" strokeWidth="1.4"/>
          {i===index && <>
            <path d={d} stroke="#ff6b1e" strokeWidth="2"/>
            <path className="packet" d={d} pathLength="100" stroke="#fff2cd" strokeWidth="4" strokeLinecap="round" strokeDasharray="7 93"/>
          </>}
        </g>;
      })}
    </svg>
    <span className="hub"><Hub aria-hidden/></span>
    {nodes.map((Icon,i)=><Button key={i} variant="ghost" className="endpoint" style={{left:(i+.5)*100/3+'%'}}
      aria-label={'Show '+labels[i]} aria-pressed={active===i} onPointerEnter={()=>preview(i)}
      onClick={()=>{select(i);preview(null)}}><Icon aria-hidden/></Button>)}
  </div>;
}
