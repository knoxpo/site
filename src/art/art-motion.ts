// What each hero and card drawing can do. Every sequence ends on the pose it started from, so they can play in any order.
import { observeAfterOpening } from '@/app/opening';
import type { aiPages } from '@/data/ai-services';

// The isometric projection shared with the drawings: x runs up and right, y down and right, z straight up.
export const A = .909, B = .417;
export type Joint = readonly [number, number, number];
export type Joints = readonly [Joint, Joint, Joint];
export const arms:{line:Joints;agentic:Joints} = {
  line: [[175.5,244,19],[197,140,15],[281,166,11]],
  agentic: [[139,247,24],[196,112,19],[314,166,13]],
};

type Step = { part:string; at:number; for:number; frames:Keyframe[] | ((index:number)=>Keyframe[]); stagger?:number; easing?:string };
type Sequence = Step[];

const shift = (x:number, y=0, z=0) => `translate(${(A*(x+y)).toFixed(2)}px,${(B*(y-x)-z).toFixed(2)}px)`;
const smooth = 'cubic-bezier(.45,0,.3,1)';
// Move a part through points in the drawing's own x, y, z.
const move = (part:string, at:number, time:number, ...points:(readonly number[])[]):Step =>
  ({part,at,for:time,frames:points.map(([x,y,z])=>({transform:shift(x,y,z),easing:smooth}))});
// Move a flat detail within its own face.
const slide = (part:string, at:number, time:number, ...points:(readonly [number,number])[]):Step =>
  ({part,at,for:time,frames:points.map(([x,y])=>({transform:`translate(${x}px,${y}px)`,easing:smooth}))});
const fade = (part:string, at:number, time:number, ...opacity:number[]):Step => ({part,at,for:time,frames:opacity.map(value=>({opacity:value}))});
const blink = (part:string, at:number, time=.7, stagger=0):Step => ({...fade(part,at,time,1,.15,1),stagger});
const press = (part:string, at:number):Step => ({part,at,for:.5,frames:[1,.78,1].map(scale=>({transform:`scale(${scale})`,easing:smooth}))});
const draw = (part:string, at:number, time:number):Step =>
  ({part,at,for:time,frames:[{strokeDasharray:'1 1',strokeDashoffset:1},{strokeDasharray:'1 1',strokeDashoffset:0}]});

// Clear a set of lines together, then write them back one after another.
const write = (part:string, at:number, time:number, stagger=0):Step[] => [
  fade(part,at,.3,1,0),
  {part,at:at+.4,for:time,stagger,frames:[{opacity:1,strokeDasharray:'1 1',strokeDashoffset:1},{opacity:1,strokeDasharray:'1 1',strokeDashoffset:0}]},
];
// A loading bar: run along the edge, then disappear.
const load = (part:string, at:number, time:number):Step[] => [fade(part,at,.01,0,1), draw(part,at,time), fade(part,at+time,.3,1,0)];

// Turn both joints so the wrist reaches a point, and keep the gripper upright.
export function reach([s,e,w]:Joints, dx:number, dy:number) {
  const upper=Math.hypot(e[0]-s[0],e[1]-s[1]), fore=Math.hypot(w[0]-e[0],w[1]-e[1]);
  const x=w[0]+dx-s[0], y=w[1]+dy-s[1], far=Math.min(Math.hypot(x,y),upper+fore-.01);
  const lean=Math.acos((upper**2+far**2-fore**2)/(2*upper*far));
  const one=Math.atan2(y,x)-lean;
  const two=Math.atan2(y-upper*Math.sin(one),x-upper*Math.cos(one));
  const shoulder=one-Math.atan2(e[1]-s[1],e[0]-s[0]);
  const elbow=two-Math.atan2(w[1]-e[1],w[0]-e[0])-shoulder;
  return [shoulder,elbow,-shoulder-elbow] as const;
}
// The wrist follows straight lines between the points, slowing at each one.
function arm(joints:Joints, at:number, time:number, ...points:(readonly [number,number])[]):Step[] {
  const path=points.slice(1).flatMap(([x,y],i)=>Array.from({length:10},(_,n)=>{
    const t=(n+1)/10, eased=t*t*(3-2*t), [fromX,fromY]=points[i];
    return reach(joints,fromX+(x-fromX)*eased,fromY+(y-fromY)*eased);
  }));
  path.unshift(reach(joints,...points[0]));
  return ['shoulder','elbow','wrist'].map((part,i)=>({part,at,for:time,frames:path.map(angles=>({transform:`rotate(${angles[i].toFixed(4)}rad)`}))}));
}

// Belts: the last item leaves the end as the next one arrives, so the line looks the same after one step.
const belt = (at:number, time:number, pitch:number, parts:string[], enters?:string, leaves?:string):Step[] => [
  ...parts.map(part=>move(part,at,time,[0,0,0],[pitch,0,0])),
  ...(enters ? [{part:enters,at,for:time,easing:smooth,frames:[
    {transform:shift(0),opacity:0},{opacity:0,offset:.58},{opacity:1,offset:.85},{transform:shift(pitch),opacity:1}]}] : []),
  ...(leaves ? [{part:leaves,at,for:time,easing:smooth,frames:[
    {transform:shift(0),opacity:1},{opacity:1,offset:.12},{opacity:0,offset:.42},{transform:shift(pitch),opacity:0}]}] : []),
];

const chart=[[18,112],[50,100],[80,82],[112,86],[142,52],[172,60],[204,28]];
const lengths=chart.map(([x,y],i)=>i ? Math.hypot(x-chart[i-1][0],y-chart[i-1][1]) : 0);
const total=lengths.reduce((sum,n)=>sum+n,0);
const trace:Keyframe[]=chart.map(([x,y],i)=>({
  transform:`translate(${x-204}px,${y-28}px)`,offset:i===chart.length-1 ? 1 : lengths.slice(0,i+1).reduce((sum,n)=>sum+n,0)/total,
}));
const quarter=[-30,24,-20,20,-40,30,-34,16,-50,34,28,-30];

const below=[0,80] as const, home=[0,0] as const;

export type ArtId = (typeof aiPages)[number]['id'] | 'engineering' | 'research' | 'ventures';
export const sequences:Record<ArtId,Sequence[]> = {
  engineering: [
    [ // Write the code, then see it appear on the desktop and the phone.
      ...write('code',0,.28,.15), press('mark',2), ...load('load',2.2,1.1), ...load('phone-load',2.7,1.1),
      slide('sun',2.3,.7,home,below), slide('sun',3.3,1,below,home), slide('phone-sun',2.8,.7,home,below), slide('phone-sun',3.8,1,below,home),
      ...write('text',3.2,.35,.1),
    ],
    [ // Tap the phone and follow the request back to the code that answers it.
      press('button',.2), slide('arrow',.3,.8,home,[9,0],home), {...blink('gutter',.8,.4),stagger:.07}, {...blink('call',1.2,.5),stagger:.13},
      press('mark',1.8), ...load('phone-load',2.3,1), ...write('text',2.6,.35,.1),
    ],
    [ // Lift the two previews and check that one change looks right on both.
      slide('desktop',0,4.2,home,[0,-9],[0,-9],home), slide('phone',0,4.2,home,[0,-20],[0,-20],home),
      {...blink('call',.5,.5),stagger:.13}, slide('sun',1.1,2.6,home,[-96,-2],[-96,-2],home), slide('phone-sun',1.1,2.6,home,[-96,-2],[-96,-2],home),
    ],
  ],
  research: [
    [ // One request passes through the graph, the processor and the database.
      fade('packet',0,.15,0,1), slide('packet',.1,1.9,home,[58,34],[58,34],[116,70]), fade('packet',2,.2,1,0),
      press('hub',.75), draw('route',1.2,.8), press('end',1.9), blink('trace',2.2,.6), blink('core',2.4,.6),
      {...blink('record',3,.5),stagger:.15}, move('disk-top',3.2,1.2,[0,0,0],[0,0,18],[0,0,0]),
    ],
    [ // Open the database, read each layer and close it.
      {part:'disk',at:0,for:3.6,frames:index=>[0,1,1,0].map(open=>({transform:shift(0,0,open*index*17),easing:smooth}))},
      {part:'disk-top',at:0,for:3.6,frames:[0,34,34,0].map(z=>({transform:shift(0,0,z),easing:smooth}))},
      {...blink('record',1.2,.5),stagger:.3}, {...blink('record',2,.5),stagger:.3}, {...press('node',.6),stagger:.12},
    ],
    [ // Lift the processor core, seat it again and start it.
      move('core',0,2.8,[0,0,0],[0,0,30],[0,0,30],[0,0,0]), {...blink('trace',2.7,.5),stagger:.15}, blink('pin',3,.5),
      ...write('edge',2.9,.5,.12), {...press('node',3.3),stagger:.1},
    ],
  ],
  ventures: [
    [ // A buyer asks, a supplier answers and the deal is approved.
      press('ask',.1), fade('offer',.3,.15,0,1), slide('offer',.4,1.5,home,[0,-52],[140,-52],[140,0]), fade('offer',1.9,.15,1,0),
      press('reply',2), {part:'swap',at:2.3,for:1.3,frames:[0,180,360].map(angle=>({transform:`rotate(${angle}deg)`,easing:smooth}))},
      move('approval',3.2,1,[0,0,0],[0,0,14],[0,0,0]), draw('approval-mark',3.4,.6),
    ],
    [ // Each suite product takes its turn.
      {...move('tile',0,1,[0,0,0],[0,0,15],[0,0,0]),stagger:.28}, {...draw('glyph',.15,.7),stagger:.28}, press('coin',1.9),
    ],
    [ // Both sides revise their terms until they agree.
      ...write('ask-terms',0,.35,.15), press('ask',1), ...write('reply-terms',1.3,.35,.15), press('reply',2.3),
      slide('buyer',2.7,1.2,home,[7,0],home), slide('seller',2.7,1.2,home,[-7,0],home), press('coin',3.1),
    ],
  ],
  'ai-engineering': [
    [ // Work moves along. The arm picks up the next case as the gate clears the last one.
      ...belt(0,2.2,74,['first','second','third'],'next','last'),
      {...fade('beam',.5,1.3,1,2.4,1),easing:'ease-in-out'}, fade('third-turn',1.1,.6,0,1), blink('lamp',1.5,.5),
      ...arm(arms.line,1.9,2.8,[0,0],[7,0],[7,54],[7,54],[7,0],[0,0]),
      fade('first-turn',3.25,.35,0,1), press('approve',1.7),
    ],
    [ // The gate inspects the case in front of it.
      {...move('scan',.2,2.6,[0,0,0],[0,0,54],[0,0,0],[0,0,54],[0,0,0])}, blink('lamp',.2,.6), blink('lamp',1.4,.6),
      draw('plot',.5,1.5), press('approve',2.5), blink('light',.2,.5,.09),
    ],
    [ // The server works while the arm checks the case below it.
      blink('light',0,.45,.13), ...arm(arms.line,.4,3.2,[0,0],[7,18],[7,52],[7,52],[-16,-14],[0,0]),
      slide('dial-a',.5,2.6,[0,0],[0,11],[0,4],[0,0]), slide('dial-b',.8,2.3,[0,0],[0,-14],[0,-6],[0,0]),
      draw('plot',1.2,1.4), press('approve',3),
    ],
  ],
  'agentic-development': [
    [ // Fit the change, run it against everything around it, lift it out again.
      ...arm(arms.agentic,0,1.5,[0,0],[0,0],[0,88]),
      fade('held',1.5,.01,1,0), fade('seated',1.5,.01,0,1),
      ...arm(arms.agentic,1.6,.7,[0,88],[0,48]),
      blink('trace',1.7,.6), blink('trace',2.9,.6),
      {...move('tile',1.9,.8,[0,0,0],[0,0,9],[0,0,0]),stagger:.11},
      ...arm(arms.agentic,3.5,.7,[0,48],[0,88]),
      fade('held',4.2,.01,0,1), fade('seated',4.2,.01,1,0),
      ...arm(arms.agentic,4.3,1.5,[0,88],[0,0]),
    ],
    [ // Each module runs its tests.
      {...move('tile',.1,.9,[0,0,0],[0,0,12],[0,0,0]),stagger:.16}, {...blink('status',.3,.6),stagger:.16}, blink('slot',1.6,.9),
    ],
    [ // Look across the board for the right place.
      ...arm(arms.agentic,0,4,[0,0],[48,24],[48,24],[-46,22],[-46,22],[0,0]), blink('slot',3,.8), blink('trace',.8,.8),
    ],
  ],
  'rag-development': [
    [ // File the page, then find it again.
      move('page',.1,.9,[0,0,0],[0,0,-46]), fade('page',1,.01,1,0), fade('filed',1,.01,0,1),
      move('drawer',1.1,1.1,[0,0,0],[0,-94,0]), {...fade('search',2,.6,0,1,0),stagger:.08},
      move('drawer',2.9,1.1,[0,-94,0],[0,0,0]),
      fade('page',4.1,.01,0,1), fade('filed',4.1,.01,1,0), move('page',4.1,.9,[0,0,-46],[0,0,0]),
    ],
    [ // Search every drawer, then every page in the right one.
      {...fade('search',0,.7,0,1,0),stagger:.14}, {...move('sheet',1.1,.6,[0,0,0],[0,0,15],[0,0,0]),stagger:.1},
      move('page',1.8,1,[0,0,0],[0,0,14],[0,0,0]),
    ],
    [ // Read the passage.
      move('page',0,3.4,[0,0,0],[0,0,22],[0,0,22],[0,0,22],[0,0,0]), draw('passage',.9,1.5), blink('handle',2.6,.6),
    ],
  ],
  'workflow-automation': [
    [ // A mismatch: the sorter sends it to a person, who clears the case already waiting.
      ...belt(0,1.2,58,['near','case'],'next'),
      move('waiting',.2,.9,[0,0,0],[0,24,0]), press('approve',1.2), fade('waiting-turn',1.35,.35,0,1),
      {part:'waiting',at:1.9,for:.6,frames:[{opacity:1,transform:shift(0,24)},{opacity:0,transform:shift(0,24,14)}]},
      draw('read',1.3,.9), blink('signal',1.3,.5), fade('case-turn',2.1,.35,0,1), blink('arrow',2.3,.6),
      move('case',2.7,1.5,[58,0,0],[61,80,0]),
    ],
    [ // A match: it goes straight through.
      ...belt(0,1.2,58,['near','case'],'next'), draw('read',1.2,.7), blink('signal',1.3,.5),
      move('case',2,1.3,[58,0,0],[116,0,0]), ...belt(2,1.3,58,['after'],undefined,'last'),
    ],
    [ // The person at the desk works through the decision.
      draw('notes',.1,1.3), press('reject',1.4), press('approve',2.1), blink('arrow',.4,.8), draw('read',1.1,1), blink('signal',2.1,.5),
    ],
  ],
  'business-intelligence': [
    [ // A question runs through the records.
      {...move('column',0,.9,[0,0,0],[0,0,-24],[0,0,0]),stagger:.09}, draw('plot',.5,1.6),
      {part:'point',at:.5,for:1.6,frames:trace},
    ],
    [ // Another period, then back.
      {part:'column',at:0,for:3.8,stagger:.03,frames:index=>[0,quarter[index],quarter[index],0].map((z,i)=>({transform:shift(0,0,z),offset:[0,.3,.7,1][i],easing:smooth}))},
      draw('compare',.3,1.2), draw('plot',2.4,1.3), {part:'point',at:2.4,for:1.3,frames:trace},
    ],
    [ // Single out the figure behind the answer.
      move('answer',.2,2.8,[0,0,0],[0,0,34],[0,0,34],[0,0,0]), fade('others',.2,2.8,1,.45,.45,1), draw('plot',.6,1.6),
      {part:'point',at:.6,for:1.6,frames:trace},
    ],
  ],
  'ai-evaluation': [
    [ // Measure one part, then its neighbour.
      move('probe',0,.5,[0,0,0],[0,0,20]), move('head',.5,1,[0,0,0],[74,0,0]), move('probe',1.5,.6,[0,0,20],[0,0,-31]),
      blink('tip',2.1,.4), press('lamp-last',2.2), move('probe',2.5,.6,[0,0,-31],[0,0,20]),
      move('head',3.1,1,[74,0,0],[0,0,0]), move('probe',4.1,.5,[0,0,20],[0,0,0]), blink('tip',4.6,.4),
    ],
    [ // Touch the same part at several points.
      move('head',0,3.6,[0,0,0],[0,0,0],[20,0,0],[20,0,0],[9,0,0],[9,0,0],[0,0,0]),
      move('probe',0,3.6,[0,0,0],[0,0,16],[0,0,16],[0,0,0],[0,0,16],[0,0,0],[0,0,16],[0,0,16],[0,0,0]), blink('tip',1.3,.3), blink('tip',2.15,.3), blink('tip',3.6,.3),
    ],
    [ // Score the saved cases one by one.
      {...fade('lamp',0,1.8,1,.12,.12,1),stagger:.35}, {part:'rail',at:0,for:3,frames:[{strokeDashoffset:0},{strokeDashoffset:-48}]},
      move('probe',.3,2.4,[0,0,0],[0,0,18],[0,0,18],[0,0,0]), blink('tip',2.7,.4),
    ],
  ],
};

export function playSequence(svg:Element, sequence:Sequence) {
  return sequence.flatMap(({part,at,for:time,frames,stagger=0,easing='linear'})=>
    [...svg.querySelectorAll(`[data-part~="${part}"]`)].map((node,index)=>
      node.animate(typeof frames==='function' ? frames(index) : frames,
        {delay:(at+index*stagger)*1000,duration:time*1000,easing,fill:'forwards'})));
}

// In a hero the drawing keeps working while it is on screen. Inside a link or a tab panel it waits for the pointer or keyboard focus.
export function animateArt(svg:SVGSVGElement, id:ArtId) {
  const card=svg.closest('a,[role=tabpanel]');
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  let running:Animation[]=[], timer:ReturnType<typeof setTimeout>|undefined, last=-1;
  let wanted=false;
  const active=()=>wanted && !reduce.matches;
  function stop() {
    clearTimeout(timer);
    running.forEach(animation=>animation.cancel());
    running=[];
  }
  function play() {
    clearTimeout(timer);
    if (!active() || running.length) return;
    const choices=sequences[id].map((_,i)=>i).filter(i=>i!==last);
    // Open a hero with its main sequence. After that, pick any but the last one.
    last=!card && last<0 ? 0 : choices[Math.floor(Math.random()*choices.length)];
    const current=running=playSequence(svg,sequences[id][last]);
    Promise.all(current.map(animation=>animation.finished)).then(()=>{
      if (running!==current) return;
      stop();
      timer=setTimeout(play,card?350:900);
    },()=>{}); // Cancelled.
  }
  function sync() {
    if (reduce.matches) return stop();
    if (card) running.forEach(animation=>animation.updatePlaybackRate(active()?1:2.5)); // Settle quickly after the pointer leaves.
    else running.forEach(animation=>{if (animation.playState!=='finished') animation[active()?'play':'pause']()});
    if (active()) { if (!running.length) timer=setTimeout(play,card||last>=0?0:1800); } // Let the hero finish arriving first.
    else clearTimeout(timer);
  }
  const want=(value:boolean)=>{if (wanted!==value) {wanted=value;sync()}};
  const check=()=>want(card!.matches(':hover,:focus-visible'));
  const events=['pointerenter','pointerleave','focus','blur'] as const;
  let unobserve=()=>{};
  if (card) events.forEach(name=>card.addEventListener(name,check));
  else unobserve=observeAfterOpening(new IntersectionObserver(([entry])=>want(entry.isIntersecting)),svg);
  reduce.addEventListener('change',sync);
  return () => {
    unobserve();
    reduce.removeEventListener('change',sync);
    events.forEach(name=>card?.removeEventListener(name,check));
    stop();
  };
}
