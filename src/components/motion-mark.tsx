import { useEffect, useRef } from 'react';
import type { AnimationItem } from 'lottie-web';
import { observeAfterOpening } from '@/app/opening';
import { cross } from '@/art/assembly';

type DivisionName = 'research' | 'engineering' | 'ventures';
type SymbolName = DivisionName | 'spark';
type Point = [number, number];

// One set of paths for the static spark and its Lottie shape layers.
const spark: Point[][] = Array.from({length:8},(_,i) => {
  const a=i*Math.PI/4;
  return [5,15].map(r=>[r*Math.cos(a),r*Math.sin(a)] as Point);
});

const fixed = (k:number|number[]) => ({a:0,k});
function bounce(start:number, peak:number, delay:number) {
  return {a:1,k:[start, peak, start-(peak-start)*.14, start].map((value,i)=>({
    t:delay+[0,10,18,27][i], s:[value], i:{x:[.3],y:[1]}, o:{x:[.3],y:[0]},
  }))};
}

function animation() {
  return {
    v:'5.13.0',fr:36,ip:0,op:40,w:40,h:40,assets:[],
    layers:spark.map((points,index)=>{
      // Lottie converts relative tangents to absolute coordinates in place.
      const tangents=()=>points.map(()=>[0,0]);
      return {
        ty:4,ind:index+1,ip:0,op:40,st:0,sr:1,
        ks:{o:fixed(100),a:fixed([0,0,0]),s:fixed([100,100,100]),r:bounce(0,32,index),p:fixed([20,20,0])},
        shapes:[
          {ty:'sh',ks:{a:0,k:{i:tangents(),o:tangents(),v:points,c:false}}},
          {ty:'st',c:fixed([1,.418,.115,1]),o:fixed(100),w:fixed(4),lc:2,lj:2},
        ],
      };
    }),
  };
}

// The division marks are the logo X at three stages: Research experiments with it in a flask,
// Engineering fits it together from two strokes and Ventures launches it as an arrow.
// Motion lives in styles.css under .x-mark.
// A flask with the logo X cut out of it.
const flask = 'M64 6H116V62L172 156Q182 176 160 176H20Q-2 176 8 156L64 62ZM55 94.5H75.2L90.2 111.4Q98.7 100.6 106.7 89.8L126.4 86Q110 102.9 98.2 120.3L124.5 149.4H103.9L90.7 134.9Q84.6 146.2 80.8 158.4L47.5 166.4L80.4 123.1Z';
const swoosh = 'M127 8L169 0Q134 36 109 73Q100 88 93 104Q80 128 72 154L1 171L71 79L92 54Q110 31 127 8Z';

export function XMark({name,color,size}:{name:DivisionName;color:string;size?:number}) {
  return <svg className={'x-mark x-'+name} width={size} height={size} viewBox="-18 -26 216 216" fill={color} aria-hidden>
    {name==='research' && <>
      <g className="x-flask">
        <path fillRule="evenodd" d={flask}/>
        <rect x="50" y="-8" width="80" height="20" rx="10"/>
      </g>
      <circle className="x-bubble" cx="76" cy="-16" r="9"/>
      <circle className="x-bubble" cx="104" cy="-14" r="6" style={{animationDelay:'.15s'}}/>
    </>}
    {/* The other stroke stops short on both sides, so the swoosh reads as passing through it. */}
    {name==='engineering' && <>
      <path className="x-upper" d="M17 18H60L85 46L64 72Z" fill="currentColor"/>
      <path className="x-lower" d="M116 81L165 135H121L100 112Z" fill="currentColor"/>
      <path d={swoosh}/>
    </>}
    {/* Two strokes, so the arrow can shoot up through the first one. */}
    {name==='ventures' && <>
      <path className="x-line" d="M17 18H60L165 135H121Z"/>
      <g className="x-launch">
        <path d={swoosh}/>
        <path d="M184 -26L112 -10L142 12L162 46Z" stroke={color} strokeWidth="4" strokeLinejoin="round"/>
      </g>
    </>}
  </svg>;
}

// The same mark as a one-colour icon that sits alongside Lucide icons.
export function DivisionGlyph({name,size=24}:{name:DivisionName;size?:number}) {
  return <XMark name={name} size={size} color="currentColor"/>;
}

export function useMotionArt<T>(source:T, build:(value:T)=>object) {
  const host = useRef<HTMLSpanElement>(null);
  useEffect(()=>{
    const node = host.current!;
    const target = node.closest<HTMLElement>('a,button,article,details,[data-art-trigger]') ?? node;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    let player:AnimationItem|undefined;
    let visible = false;
    let loading = false;
    let disposed = false;
    async function play(){
      if (!visible || disposed || reduce.matches || loading) return;
      if (player) {
        if (player.isPaused) player.goToAndPlay(0,true);
        return;
      }
      loading = true;
      try {
        const {default:lottie} = await import('lottie-web/build/player/lottie_light');
        if (!visible || disposed || reduce.matches) return;
        player = lottie.loadAnimation({container:node,renderer:'svg',loop:false,autoplay:true,animationData:build(source)});
      } catch {
        // The static SVG remains available if the optional player cannot load.
      } finally { loading = false; }
    }
    const sync = () => {
      if (visible && !reduce.matches) void play();
      else if (player) {
        player.destroy();
        player=undefined;
      }
    };
    const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()});
    const stopObserving = observeAfterOpening(observer, node);
    reduce.addEventListener('change',sync);
    target.addEventListener('pointerenter',play);
    target.addEventListener('focusin',play);
    return ()=>{
      disposed=true;
      stopObserving();
      reduce.removeEventListener('change',sync);
      target.removeEventListener('pointerenter',play);
      target.removeEventListener('focusin',play);
      player?.destroy();
    };
  },[source,build]);
  return host;
}

function Spark() {
  const host = useMotionArt('spark',animation);
  return <span className="motion-mark" aria-hidden>
    <svg viewBox="-20 -20 40 40" fill="none" stroke="#ff6b1e" strokeLinecap="round" strokeWidth="4">
      {spark.map((points,i)=><polyline key={i} points={points.join(' ')}/>)}
    </svg>
    <span ref={host}/>
  </span>;
}

export function MotionMark({name='spark'}:{name?:SymbolName}) {
  return name==='spark' ? <Spark/> : <span className="motion-mark" aria-hidden><XMark name={name} color="#ff6b1e"/></span>;
}
