import { useId, type ReactNode } from 'react';
import { A, B, arms, type Joint, type Joints } from '@/art/art-motion';
import { useMotion } from '@/art/use-motion';
import { Background, type Paint } from '@/art/division-art';
import type { aiPages } from '@/data/ai-services';

// A software production line, in the same isometric projection and materials as the division plates.
// x runs up and to the right, y down and to the right, z straight up. The plate's left corner is 0,0,0.
type Point = readonly [number, number, number];
const at = (x:number, y:number, z = 0) => [70+A*(x+y), 300+B*(y-x)-z] as const;
const poly = (...points:Point[]) => 'M'+points.map(point=>at(...point).map(n=>n.toFixed(1)).join(' ')).join('L')+'Z';
const plane = (matrix:string) => (x:number, y:number, z = 0) => `matrix(${matrix} ${at(x,y,z).join(' ')})`;
// Draw flat details on a face: u and v run along its edges.
const onTop = plane(`${A} ${-B} ${A} ${B}`);
const onLeft = plane(`${A} ${B} 0 1`);
const onRight = plane(`${A} ${-B} 0 1`);

type BoxProps = Paint & { from:Point; size:Point; top?:string; left?:string; right?:string; edge?:string };
function Box({fill,from:[x,y,z],size:[w,d,h],top='carbon',left='carbon',right='ink',edge='#777c81'}:BoxProps) {
  const X=x+w, Y=y+d, Z=z+h;
  return <>
    <path d={poly([x,y,z],[x,Y,z],[x,Y,Z],[x,y,Z])} fill={fill(left)}/>
    <path d={poly([x,Y,z],[X,Y,z],[X,Y,Z],[x,Y,Z])} fill={fill(right)}/>
    <path d={poly([x,y,Z],[X,y,Z],[X,Y,Z],[x,Y,Z])} fill={fill(top)} stroke={edge} strokeWidth=".9" strokeLinejoin="round"/>
  </>;
}
const light = { top:'porcelain', left:'steel', right:'porcelain', edge:'#ffffff' };
const hot = { top:'fire', left:'copper', right:'fire', edge:'#ffc08c' };

function Cylinder({fill,from:[x,y,z],r,h,side='steel',top='porcelain'}:Paint & {from:Point;r:number;h:number;side?:string;top?:string}) {
  const [cx,cy]=at(x,y,z), rx=r*1.285, ry=r*.59;
  return <>
    <path d={`M${cx-rx} ${cy-h}V${cy}A${rx} ${ry} 0 0 0 ${cx+rx} ${cy}V${cy-h}Z`} fill={fill(side)}/>
    <ellipse cx={cx} cy={cy-h} rx={rx} ry={ry} fill={fill(top)} stroke="#a9adb0" strokeWidth=".8"/>
  </>;
}

function Plate(paint:Paint) {
  return <>
    <ellipse cx="310" cy="392" rx="279" ry="92" fill={paint.fill('shadow')}/>
    <Box {...paint} from={[0,0,-26]} size={[264,264,26]}/>
    <path d={poly([0,0,0],[264,0,0],[264,264,0],[0,264,0])} fill={paint.fill('grain')}/>
    <path d={poly([10,10,0],[254,10,0],[254,254,0],[10,254,0])} fill="none" stroke="#ffffff1f"/>
    <path d={'M70 300L310 410L550 300'} fill="none" stroke={paint.fill('fire')} strokeWidth="2.4"/>
    {[[18,18],[246,18],[246,246],[18,246]].map(([x,y])=>{
      const [cx,cy]=at(x,y);
      return <g key={x+'-'+y}><ellipse cx={cx} cy={cy} rx="5" ry="2.5" fill={paint.fill('steel')}/><path d={`M${cx-2.6} ${cy}h5.2`} stroke="#303338"/></g>;
    })}
  </>;
}

// A tapered casting between two joints, shaded along its lower half.
function Casting({fill,a:[x1,y1,r1],b:[x2,y2,r2]}:Paint & {a:Joint;b:Joint}) {
  const length=Math.hypot(x2-x1,y2-y1);
  let nx=(y1-y2)/length, ny=(x2-x1)/length;
  if (ny<0) { nx=-nx; ny=-ny; }
  const sweep=x2>x1?0:1;
  const edge=(s:number)=>[[x1+nx*r1*s,y1+ny*r1*s],[x2+nx*r2*s,y2+ny*r2*s]].map(p=>p.map(n=>n.toFixed(1)).join(' '));
  const [a,b]=edge(1), [d,c]=edge(-1);
  return <>
    <path d={`M${a}L${b}A${r2} ${r2} 0 0 ${sweep} ${c}L${d}Z`} fill={fill('porcelain')} stroke="#84888c" strokeWidth="1"/>
    <path d={`M${x1} ${y1}L${x2} ${y2}L${b}L${a}Z`} fill="#50565c" opacity=".3"/>
  </>;
}
const pivot = (x:number, y:number) => ({transformOrigin:`${x}px ${y}px`});
function Pin({fill,at:[cx,cy,r]}:Paint & {at:Joint}) {
  return <>
    <circle cx={cx} cy={cy} r={r} fill={fill('steel')} stroke="#5d6267"/>
    <circle cx={cx} cy={cy} r={r*.68} fill={fill('ink')}/>
    <circle cx={cx} cy={cy} r={r*.36} fill={fill('fire')}/>
  </>;
}
// Each part hangs from the one before it, so turning a joint carries the rest.
function Arm({joints,children,...paint}:Paint & {joints:Joints;children?:ReactNode}) {
  const [shoulder,elbow,wrist]=joints, [x,y,r]=wrist, {fill}=paint;
  return <>
    <g data-part="shoulder" style={pivot(shoulder[0],shoulder[1])}>
      <Casting {...paint} a={shoulder} b={elbow}/>
      <path d={`M${shoulder[0]-shoulder[2]*.9} ${shoulder[1]+6}C${shoulder[0]-34} ${shoulder[1]-34} ${elbow[0]-34} ${elbow[1]+12} ${elbow[0]-elbow[2]*.7} ${elbow[1]}`}
        fill="none" stroke="#26292c" strokeWidth="3"/>
      <g data-part="elbow" style={pivot(elbow[0],elbow[1])}>
        <Casting {...paint} a={elbow} b={wrist}/>
        <g data-part="wrist" style={pivot(x,y)}>
          <path d={`M${x-5} ${y+r-1}h10v12h-10z`} fill={fill('steel')} stroke="#5d6267" strokeWidth=".7"/>
          <path d={`M${x-13} ${y+r+10}h26v6h-5v9h-5v-9h-6v9h-5v-9h-5z`} fill={fill('fire')} stroke="#ffc08c" strokeWidth=".7"/>
          {children}
        </g>
        <Pin {...paint} at={wrist}/>
      </g>
      <Pin {...paint} at={elbow}/>
    </g>
    <Pin {...paint} at={shoulder}/>
  </>;
}

// A belt along x (or along y) with rollers and a lit rail.
function Conveyor({from:[x,y,z],size:[w,d,h],along='x',...paint}:Paint & {from:Point;size:Point;along?:'x'|'y'}) {
  const run=along==='x'?w:d, across=along==='x'?d:w;
  const count=Math.floor((run-8)/11);
  return <>
    <Box {...paint} from={[x,y,z]} size={[w,d,h]} top="steel" left="steel" right="carbon"/>
    <g transform={onTop(x,y,z+h)}>
      <rect x={along==='x'?0:5} y={along==='x'?5:0} width={along==='x'?w:w-10} height={along==='x'?d-10:d} fill="#1b1d20"/>
      {Array.from({length:count},(_,i)=>{
        const p=9+i*11;
        return <path key={p} d={along==='x'?`M${p} 7V${across-7}`:`M7 ${p}H${across-7}`} stroke="#4a4e53" strokeWidth="2.6"/>;
      })}
    </g>
    <g transform={onRight(x,y+d,z+h)}>
      <path d={`M0 7H${w}`} stroke={paint.fill('steel')} strokeWidth="2.5"/><path d={`M0 7.1H${w}`} stroke="#ff7a2c" strokeWidth="1.2"/>
    </g>
  </>;
}

// A work item: a case or document on its way through the line. Orange marks the ones in progress.
// Its other colour waits on top, ready to fade in when its state changes.
function Item({from,hot:flagged,part,hidden,...paint}:Paint & {from:Point;hot?:boolean;part:string;hidden?:boolean}) {
  const [x,y,z]=from;
  const body=(orange?:boolean)=><>
    <Box {...paint} from={from} size={[32,28,18]} {...(orange?hot:light)}/>
    <g transform={onTop(x,y,z+18)} stroke={orange?'#4b1e08':'#8c9196'} strokeWidth="2.4">
      <path d="M7 8H20M7 14H25M7 20H17"/>
    </g>
    <path transform={onRight(x,y+28,z+18)} d="M6 9H15" stroke={orange?'#4b1e08':'#ff6b1e'} strokeWidth="3"/>
  </>;
  return <g data-part={part} opacity={hidden?0:undefined}>{body(flagged)}<g data-part={part+'-turn'} opacity="0">{body(!flagged)}</g></g>;
}

// An upright screen facing the viewer, standing along x.
function Screen({from:[x,y,z],w,h,children,...paint}:Paint & {from:Point;w:number;h:number;children:ReactNode}) {
  return <>
    <Box {...paint} from={[x,y,z]} size={[w,7,h]} top="steel" left="steel" right="ink"/>
    <g transform={onRight(x,y+7,z+h)}>
      <rect x="4" y="4" width={w-8} height={h-8} rx="3" fill="#17191b" stroke="#44484c"/>
      {children}
    </g>
  </>;
}

function Line(paint:Paint) {
  const {fill}=paint;
  return <>
    <Plate {...paint}/>
    <Box {...paint} from={[150,12,0]} size={[94,44,124]}/>
    <g transform={onRight(150,56,124)}>
      {[0,1,2,3,4].map(i=><g key={i} transform={`translate(7 ${8+i*22})`}>
        <rect width="80" height="17" rx="2" fill={fill('carbon')} stroke="#5c6165" strokeWidth=".8"/>
        <path d="M8 6h34M8 11h34" stroke="#85898d" strokeWidth="1.6" strokeDasharray="3 2"/>
        <circle data-part="light" cx="62" cy="8.5" r="2.3" fill={i===1?'#ff6b1e':'#b9bdc0'}/><circle data-part="light" cx="70" cy="8.5" r="2.3" fill="#696e73"/>
      </g>)}
    </g>
    <g transform={onLeft(150,12,124)}><path d="M8 12V112M16 12V112M24 12V112M32 12V112" stroke="#6a6f74" strokeWidth="1.5"/></g>
    <Cylinder {...paint} from={[54,62,0]} r={25} h={9} side="carbon" top="steel"/>
    <Cylinder {...paint} from={[54,62,9]} r={17} h={34}/>
    <Conveyor {...paint} from={[-16,112,0]} size={[296,48,32]}/>
    <g className="division-art__lift">
      <Box {...paint} from={[184,98,0]} size={[20,12,112]} {...light}/>
      <Item {...paint} part="last" from={[236,122,32]}/>
      <Item {...paint} part="third" from={[162,122,32]} hot/>
      <Item {...paint} part="second" from={[88,122,32]} hot/>
      <Item {...paint} part="first" from={[14,122,32]}/>
      <Item {...paint} part="next" from={[-60,122,32]} hidden/>
      <path data-part="beam" d={poly([194,110,34],[194,160,34],[194,160,92],[194,110,92])} fill="#ff6b1e" fillOpacity=".32"/>
      <path data-part="scan" d={poly([194,110,34],[194,160,34],[194,160,36],[194,110,36])} fill="#ffb077"/>
      <Box {...paint} from={[184,162,0]} size={[20,12,112]} {...light}/>
      <Box {...paint} from={[180,94,92]} size={[28,84,24]} {...light}/>
      <g transform={onLeft(180,94,116)}>
        <rect x="10" y="6" width="40" height="12" rx="2" fill="#17191b"/><path d="M15 12h21" stroke="#ff7a2c" strokeWidth="3"/><circle data-part="lamp" cx="66" cy="12" r="5" fill={fill('fire')}/>
      </g>
    </g>
    <g className="division-art__lead"><Arm {...paint} joints={arms.line}/></g>
    <Box {...paint} from={[92,204,0]} size={[112,42,22]} {...light}/>
    <g transform={onTop(92,204,22)}>
      <rect x="7" y="6" width="50" height="30" rx="3" fill="#17191b"/>
      <path data-part="plot" pathLength="1" d="M13 28l9-8 8 4 9-11 10 5" fill="none" stroke="#ff7a2c" strokeWidth="2.5"/>
      <path d="M66 9V33M76 9V33" stroke="#8d9296" strokeWidth="2.5"/><path data-part="dial-a" d="M62 17h8" stroke="#26292c" strokeWidth="5"/><path data-part="dial-b" d="M72 27h8" stroke="#26292c" strokeWidth="5"/>
      <g data-part="approve" style={pivot(96,21)}><circle cx="96" cy="21" r="10" fill={fill('fire')} stroke="#b64b12"/><path d="M91 21l4 4 7-8" fill="none" stroke="white" strokeWidth="2.6"/></g>
    </g>
  </>;
}

function Agentic(paint:Paint) {
  const module=(x:number,y:number,z:number)=><>
    <Box {...paint} from={[x,y,z]} size={[44,42,14]} {...hot}/>
    <g transform={onTop(x,y,z+14)} stroke="#4b1e08" strokeWidth="2.6"><path d="M8 10H21M14 18H36M14 26H30M8 34H17"/></g>
  </>;
  const cells=[0,1,2].flatMap(row=>[2,1,0].map(column=>[column,row] as const));
  return <>
    <Plate {...paint}/>
    <Cylinder {...paint} from={[36,40,0]} r={32} h={12} side="carbon" top="steel"/>
    <Cylinder {...paint} from={[36,40,12]} r={23} h={40}/>
    <Box {...paint} from={[34,84,0]} size={[162,150,16]} top="ink" left="steel" right="steel"/>
    <g transform={onTop(34,84,16)}><path data-part="trace" d="M6 50H156M6 100H156M54 6V144M108 6V144" stroke={paint.fill('copper')} strokeWidth="2.2"/></g>
    <g className="division-art__lift">
      {cells.map(([column,row])=>{
        const x=40+column*52, y=90+row*48;
        if (column===1 && row===1) return <g key="slot"><g transform={onTop(x,y,16)}><g data-part="slot">
          <rect width="44" height="42" fill="#0c0d0e" stroke="#ff7a2c" strokeWidth="2.5"/><path d="M14 21h16M22 13v16" stroke="#ff7a2c" strokeWidth="2"/>
        </g></g><g data-part="seated" opacity="0">{module(x,y,16)}</g></g>;
        const dark=(column+row)%2===1;
        return <g key={x+'-'+y} data-part="tile">
          <Box {...paint} from={[x,y,16]} size={[44,42,14]} {...(dark?{}:light)}/>
          <g transform={onTop(x,y,30)} stroke={dark?'#aeb3b7':'#565b60'} strokeWidth="2.6">
            <path d="M8 10H21M14 18H36M14 26H30"/><path data-part="status" d="M8 34H17" stroke="#ff6b1e"/>
          </g>
        </g>;
      })}
    </g>
    <g className="division-art__lead">
      <Arm {...paint} joints={arms.agentic}><g data-part="held">{module(92,138,104)}</g></Arm>
    </g>
  </>;
}

function Rag(paint:Paint) {
  const {fill}=paint;
  const drawer=(x:number,z:number)=><g key={x+'-'+z} transform={onRight(x,128,z+42)}>
    <rect width="68" height="38" rx="2" fill={fill('carbon')} stroke="#686d72"/>
    <rect x="20" y="8" width="28" height="10" fill={fill('porcelain')}/><path d="M24 13h15" stroke="#6b7075" strokeWidth="2"/>
    <rect data-part="search" x="20" y="8" width="28" height="10" fill={fill('fire')} opacity="0"/>
    <path d="M25 27h18" stroke={fill('steel')} strokeWidth="1"/><path d="M25 27.1h18" stroke="#c9cdd0" strokeWidth="4" strokeLinecap="round"/>
  </g>;
  const sheet=(i:number)=><g key={i} data-part="sheet">
    <Box {...paint} from={[146,134+i*10.5,56]} size={[56,2.5,38]} {...light}/>
    <path transform={onRight(146,136.5+i*10.5,94)} d="M7 7h18" stroke="#8b9095" strokeWidth="2.5"/>
  </g>;
  const page=(z:number)=><>
    <Box {...paint} from={[146,176,z]} size={[56,2.5,38]} {...hot}/>
    <path data-part="passage" pathLength="1" transform={onRight(146,178.5,z+38)} d="M7 9h26M7 17h42M7 25h34" stroke="#4b1e08" strokeWidth="3"/>
  </>;
  // The drawer slides behind the cabinet's face, so only the part in front of it shows.
  const inFront=`url(#${paint.id}drawer)`;
  return <>
    <defs><clipPath id={paint.id+'drawer'}>
      <path d={poly([136,128,49],[136,240,49],[212,240,49],[212,240,96],[212,128,96],[136,128,96])}/>
    </clipPath></defs>
    <Plate {...paint}/>
    <Box {...paint} from={[62,34,0]} size={[152,94,186]} top="steel"/>
    <g transform={onLeft(62,34,186)}><path d="M10 12H84V174H10Z" fill="none" stroke="#5f6469"/><path d="M26 30h42M26 38h42M26 46h42" stroke="#767b80" strokeWidth="2"/></g>
    {[4,49,94,139].flatMap(z=>[64,138].map(x=>x===138&&z===49?null:drawer(x+2,z)))}
    <g className="division-art__lift">
      <path d={poly([140,128,51],[208,128,51],[208,128,91],[140,128,91])} fill="#08090a"/>
      <g clipPath={inFront}><g data-part="drawer">
        <path d={poly([140,128,53],[208,128,53],[208,222,53],[140,222,53])} fill="#0c0d0e"/>
        <path d={poly([206,128,53],[206,222,53],[206,222,84],[206,128,84])} fill={fill('carbon')}/>
        {[0,1,2,3].map(sheet)}<g data-part="filed" opacity="0">{page(56)}</g>
      </g></g>
      <g className="division-art__lead"><g data-part="page">{page(102)}</g></g>
      <g clipPath={inFront}><g data-part="drawer">
        {[5,6,7].map(sheet)}
        <path d={poly([140,128,53],[140,222,53],[140,222,86],[140,128,86])} fill={fill('steel')} stroke="#747a7f" strokeWidth=".8"/>
        <Box {...paint} from={[138,222,51]} size={[72,5,40]} top="steel" left="steel" right="carbon"/>
        <g transform={onRight(138,227,91)}>
          <rect data-part="handle" x="22" y="8" width="28" height="10" fill={fill('fire')}/><path d="M27 27h18" stroke="#d5d8da" strokeWidth="4" strokeLinecap="round"/>
        </g>
      </g></g>
    </g>
  </>;
}

function Workflow(paint:Paint) {
  const {fill}=paint;
  return <>
    <Plate {...paint}/>
    <Conveyor {...paint} from={[-16,52,0]} size={[296,48,32]}/>
    <g className="division-art__lift">
      <Item {...paint} part="last" from={[232,62,32]}/><Item {...paint} part="after" from={[174,62,32]}/>
    </g>
    <Box {...paint} from={[104,36,0]} size={[62,16,94]} {...light}/>
    <g transform={onRight(104,52,94)}>
      <rect x="6" y="6" width="50" height="30" rx="3" fill="#17191b"/><path data-part="read" pathLength="1" d="M12 15h24M12 22h36M12 29h17" stroke="#b9bdc0" strokeWidth="2.2"/>
      <circle data-part="signal" cx="48" cy="15" r="3" fill="#ff6b1e"/>
    </g>
    <g transform={onTop(110,52,32)}>
      <rect y="2" width="50" height="46" fill={fill('steel')} stroke="#8b9095"/><path data-part="arrow" d="M25 8V36M15 27l10 10 10-10" fill="none" stroke="#ff6b1e" strokeWidth="5"/>
    </g>
    <Conveyor {...paint} from={[110,100,0]} size={[50,98,32]} along="y"/>
    <g className="division-art__lift"><Item {...paint} part="case" from={[58,62,32]}/><Item {...paint} part="near" from={[0,62,32]}/><Item {...paint} part="next" from={[-58,62,32]} hidden/></g>
    <g className="division-art__lead"><Item {...paint} part="waiting" from={[119,142,32]} hot/></g>
    <Box {...paint} from={[80,198,0]} size={[122,50,24]} {...light}/>
    <g transform={onTop(80,198,24)}>
      <path data-part="notes" pathLength="1" d="M12 12h42M12 20h30M12 28h36M12 36h20" stroke="#8b9095" strokeWidth="3"/>
      <g data-part="reject" style={pivot(76,25)}><circle cx="76" cy="25" r="11" fill="#2a2d30" stroke="#8b9095"/><path d="M72 21l8 8m0-8l-8 8" stroke="white" strokeWidth="2.4"/></g>
      <g data-part="approve" style={pivot(103,25)}><circle cx="103" cy="25" r="11" fill={fill('fire')} stroke="#b64b12"/><path d="M98 25l4 4 7-8" fill="none" stroke="white" strokeWidth="2.6"/></g>
    </g>
  </>;
}

const columns = [[46,62,50,68],[58,74,42,80],[70,54,88,98]];
function Intelligence(paint:Paint) {
  return <>
    <Plate {...paint}/>
    <Screen {...paint} from={[24,16,0]} w={222} h={158}>
      <path d="M18 40H204M18 70H204M18 100H204" stroke="#3b3f43"/>
      <path d="M18 18h54" stroke="#d7dadc" strokeWidth="5"/><path d="M84 18h26" stroke="#6b7075" strokeWidth="5"/>
      <path data-part="compare" pathLength="1" d="M18 104L50 88 80 94 112 62 142 74 172 46 204 38" fill="none" stroke="#8b9095" strokeWidth="3"/>
      <path data-part="plot" d="M18 112L50 100 80 82 112 86 142 52 172 60 204 28" fill="none" stroke="#ff7a2c" strokeWidth="4" pathLength="1" className="division-art__check"/>
      <circle data-part="point" cx="204" cy="28" r="5" fill="#ffc08c"/>
    </Screen>
    <g transform={onTop(24,70,0)}><path d="M0 0H216V172H0ZM0 57H216M0 114H216M54 0V172M108 0V172M162 0V172" fill="none" stroke="#ffffff30"/></g>
    <g className="division-art__lift">
      {columns.map((row,r)=>[3,2,1,0].map(c=>{
        const chosen=r===2&&c===2, h=row[c];
        const x=36+c*54, y=80+r*57, key=`${paint.id}${r}${c}`;
        // Columns run on below the floor and are cut off there, so they can rise out of it.
        return <g key={key} data-part={chosen?undefined:'others'}>
          <clipPath id={key}><path d={poly([x-1,y-1,0],[x-1,y+35,0],[x+32,y+35,0],[x+32,y+35,200],[x+32,y-1,200],[x-1,y-1,200])}/></clipPath>
          <g clipPath={`url(#${key})`}><g data-part={chosen?'column answer':'column'}>
            <Box {...paint} from={[x,y,-40]} size={[31,34,h+40]} {...(chosen?hot:(r+c)%2?light:{top:'steel'})}/>
          </g></g>
        </g>;
      }))}
    </g>
  </>;
}

function Evaluation(paint:Paint) {
  const {fill}=paint;
  return <>
    <Plate {...paint}/>
    <Box {...paint} from={[22,46,0]} size={[220,146,24]} top="ink" left="steel" right="steel"/>
    <g transform={onTop(22,46,24)}>
      <path d={Array.from({length:10},(_,i)=>`M${10+i*22} 8V138`).join('')+Array.from({length:7},(_,i)=>`M8 ${8+i*21.6}H212`).join('')} stroke="#ffffff1c"/>
    </g>
    <g transform={onRight(22,192,24)}><path d={Array.from({length:27},(_,i)=>`M${6+i*8} 3v${i%5?6:12}`).join('')} stroke="#3c4044" strokeWidth="1.5"/></g>
    <Box {...paint} from={[206,76,24]} size={[24,30,132]} {...light}/>
    <g className="division-art__lift">
      <Box {...paint} from={[150,126,24]} size={[46,46,22]} {...light}/>
      <Box {...paint} from={[96,104,24]} size={[66,58,24]} top="steel" left="carbon" right="steel"/>
      <Box {...paint} from={[106,112,48]} size={[44,40,16]} {...hot}/>
      <g transform={onTop(106,112,64)}><circle cx="22" cy="20" r="11" fill="#4b1e08"/><circle cx="22" cy="20" r="7" fill="#120a06"/></g>
    </g>
    <Box {...paint} from={[28,76,24]} size={[24,30,132]} {...light}/>
    <Box {...paint} from={[22,72,156]} size={[214,38,26]} {...light}/>
    <g transform={onRight(22,110,182)}><path d="M10 13H204" stroke="#2a2d30" strokeWidth="5"/><path data-part="rail" d="M10 13H204" stroke="#ff7a2c" strokeWidth="1.5" strokeDasharray="2 6"/></g>
    <g className="division-art__lead"><g data-part="head">
      <g data-part="probe">
        <path d="M289 128h12v81l-3 7v19h-6v-19l-3-7z" fill={fill('steel')} stroke="#5d6267" strokeWidth=".8"/>
        <circle data-part="tip" cx="295" cy="237" r="5" fill="#ff3d20" stroke="#ffd0b0"/>
      </g>
      <Box {...paint} from={[104,104,134]} size={[46,24,58]}/>
      <g transform={onRight(104,128,192)}><rect x="8" y="8" width="30" height="18" rx="2" fill="#090a0b" stroke="#62676b"/><path d="M13 17h12" stroke="#ff7a2c" strokeWidth="3"/><path d="M9 36h28M9 44h28" stroke="#62676b" strokeWidth="2"/></g>
    </g></g>
    <Box {...paint} from={[70,212,0]} size={[126,36,16]} {...light}/>
    <g transform={onTop(70,212,16)}>
      {[0,1,2,3].map(i=><g key={i} transform={`translate(${18+i*30} 18)`}><g data-part={i===3?'lamp lamp-last':'lamp'}>
        <circle r="10" fill={i===2?fill('fire'):'#2a2d30'}/><path d={i===2?'M-4 -4l8 8m0-8l-8 8':'M-5 0l4 4 6-8'} fill="none" stroke="white" strokeWidth="2.4"/>
      </g></g>)}
    </g>
  </>;
}

const drawings:Record<(typeof aiPages)[number]['id'],(paint:Paint)=>ReactNode> = {
  'ai-engineering':Line, 'agentic-development':Agentic, 'rag-development':Rag,
  'workflow-automation':Workflow, 'business-intelligence':Intelligence, 'ai-evaluation':Evaluation,
};

function usePaint():Paint {
  const id=useId();
  return {id,fill:name=>`url(#${id}${name})`};
}

export function AiArt({id}:{id:keyof typeof drawings}) {
  const paint=usePaint(), Drawing=drawings[id], svg=useMotion(id);
  return <svg ref={svg} className="division-art ai-art" data-art={id} viewBox="0 0 620 496" aria-hidden="true" focusable="false">
    <Background {...paint}/><Drawing {...paint}/>
  </svg>;
}

// The system taken apart, bottom layer first. The chosen layer is drawn out and lit.
const details:((paint:Paint)=>ReactNode)[] = [
  () => <>{[20,92,164].map(x=><g key={x} transform={`translate(${x} 22)`}><rect width="58" height="98" rx="4" fill="#33373b" stroke="#777c81"/><path d="M9 14h40M9 26h40M9 38h26M9 74h40M9 86h40" stroke="#9da2a6" strokeWidth="3"/></g>)}</>,
  () => <>{[0,1,2,3,4,5].map(i=><g key={i} transform={`translate(${20+i%3*72} ${20+Math.floor(i/3)*56})`}><rect width="58" height="46" rx="3" fill="#f3f4f3" stroke="#a9adb0"/><path d="M8 12h30M8 21h42M8 30h24" stroke={i===4?'#ff6b1e':'#7c8186'} strokeWidth="3.4"/></g>)}</>,
  () => <><path d="M58 71H122M122 71L190 34M122 71L190 108M122 71H190" fill="none" stroke="#bd5a20" strokeWidth="4"/>{[[58,71],[190,34],[190,71],[190,108]].map(([x,y],i)=><g key={i}><circle cx={x} cy={y} r="17" fill="#26292c" stroke="#d2d5d7" strokeWidth="3"/><circle cx={x} cy={y} r="6" fill="#ff7a2c"/></g>)}</>,
  ({fill}) => <><path d={Array.from({length:8},(_,i)=>`M${62+i*17} 8V134`).join('')+Array.from({length:5},(_,i)=>`M14 ${31+i*20}H228`).join('')} stroke="#c8793f" strokeWidth="4"/><rect x="52" y="22" width="138" height="98" rx="8" fill="#17191b" stroke="#8b9095"/><rect x="86" y="42" width="70" height="58" rx="5" fill={fill('fire')} stroke="#ffc08c"/></>,
  ({fill}) => <><rect x="20" y="20" width="118" height="100" rx="5" fill="#17191b"/><path d="M34 98L58 72 80 84 122 44" fill="none" stroke="#ff7a2c" strokeWidth="5"/><circle cx="184" cy="48" r="23" fill={fill('fire')}/><path d="M173 48l8 8 14-16" fill="none" stroke="white" strokeWidth="5"/><path d="M158 92h54M158 106h34" stroke="#767b80" strokeWidth="5"/></>,
];

export function SystemArt({selected}:{selected:number}) {
  const paint=usePaint();
  return <svg className="system-art" viewBox="30 -142 560 600" aria-hidden="true" focusable="false">
    <Background {...paint}/>
    {details.map((Detail,i)=>{
      const z=-36+i*88, pale=i===1||i===4;
      return <g key={i} className="system-layer" data-selected={i===selected || undefined}>
        <Box {...paint} from={[11,61,z]} size={[242,142,12]} {...(pale?light:{})}/>
        <g transform={onTop(11,61,z+12)}><Detail {...paint}/></g>
        <path className="system-edge" d={'M'+at(11,61,z+12).join(' ')+'L'+at(11,203,z+12).join(' ')+'L'+at(253,203,z+12).join(' ')}/>
      </g>;
    })}
  </svg>;
}
