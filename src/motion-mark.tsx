import { useEffect, useRef } from 'react';
import type { AnimationItem } from 'lottie-web';
import { observeAfterOpening } from './opening';

type SymbolName = 'research' | 'engineering' | 'ventures' | 'spark';
type Point = [number, number];

// One set of paths for the static artwork and the Lottie shape layers.
const marks: Record<SymbolName, Point[][]> = {
  research: [0,60,120].map(angle => Array.from({length:33}, (_,i) => {
    const x = Math.cos(i*Math.PI/16)*15;
    const y = Math.sin(i*Math.PI/16)*6;
    const a = angle*Math.PI/180;
    return [x*Math.cos(a)-y*Math.sin(a), x*Math.sin(a)+y*Math.cos(a)] as Point;
  })),
  engineering: [
    [[-15,-7],[0,-15],[15,-7],[0,1],[-15,-7]],
    [[-15,0],[0,8],[15,0]],
    [[-15,7],[0,15],[15,7]],
  ],
  ventures: [
    [[-12,13],[-12,6]], [[-4,13],[-4,-1]], [[4,13],[4,-8]], [[12,13],[12,-15]],
  ],
  spark: Array.from({length:8},(_,i) => {
    const a=i*Math.PI/4;
    return [5,15].map(r=>[r*Math.cos(a),r*Math.sin(a)] as Point);
  }),
};

const fixed = (k:number|number[]) => ({a:0,k});
function bounce(start:number, peak:number, delay:number) {
  return {a:1,k:[start, peak, start-(peak-start)*.14, start].map((value,i)=>({
    t:delay+[0,10,18,27][i], s:[value], i:{x:[.3],y:[1]}, o:{x:[.3],y:[0]},
  }))};
}

function animation(name:SymbolName) {
  return {
    v:'5.13.0',fr:36,ip:0,op:40,w:40,h:40,assets:[],
    layers:marks[name].map((points,index)=>{
      // Lottie converts relative tangents to absolute coordinates in place.
      const tangents=()=>points.map(()=>[0,0]);
      const turn=name==='research'||name==='spark';
      return {
        ty:4,ind:index+1,ip:0,op:40,st:0,sr:1,
        ks:{
          o:fixed(100),a:fixed([0,0,0]),s:fixed([100,100,100]),
          r:turn?bounce(0, name==='spark'?32:52,index):fixed(0),
          p:turn?fixed([20,20,0]):{s:true,x:fixed(20),y:bounce(20,16,index*3)},
        },
        shapes:[
          {ty:'sh',ks:{a:0,k:{i:tangents(),o:tangents(),v:points,c:false}}},
          {ty:'st',c:fixed([1,.418,.115,1]),o:fixed(100),w:fixed(name==='spark'||name==='ventures'?4:2.6),lc:2,lj:2},
        ],
      };
    }),
  };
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

export function MotionMark({name='spark'}:{name?:SymbolName}) {
  const host = useMotionArt(name,animation);
  return <span className="motion-mark" aria-hidden>
    <svg viewBox="-20 -20 40 40" fill="none" stroke="#ff6b1e" strokeLinecap="round" strokeLinejoin="round"
      strokeWidth={name==='spark'||name==='ventures'?4:2.6}>
      {marks[name].map((points,i)=><polyline key={i} points={points.join(' ')}/>)}
    </svg>
    <span ref={host}/>
  </span>;
}
