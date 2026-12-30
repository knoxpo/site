import type { Motion, Scene, Shape } from '@/art/catalog-art';

type Point = [number, number];
const fixed = (k:number | number[] | object) => ({ a:0, k });
const color = (hex:string) => fixed([1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)/255).concat(1));

// Convert the single, absolute SVG paths used in the spot drawings to Lottie's
// vertices and relative Bézier handles. A quadratic is a cubic with two derived handles.
function curve(d:string) {
  const tokens = d.match(/[A-Za-z]|-?[\d.]+/g)!;
  const v:Point[] = [], i:Point[] = [], o:Point[] = [];
  let cursor = 0;
  const point = ():Point => [+tokens[cursor++],+tokens[cursor++]];
  const handle = (from:Point,to:Point,ratio:number):Point =>
    [(to[0]-from[0])*ratio,(to[1]-from[1])*ratio];
  while (cursor < tokens.length) {
    const command = tokens[cursor++];
    if (command === 'Z') break;
    if (command === 'M' || command === 'L') {
      v.push(point());
      i.push([0,0]);
    } else if (command === 'C' || command === 'Q') {
      const start = point(), finish = command==='C' ? point() : start;
      const end = point(), ratio = command==='C' ? 1 : 2/3;
      o[o.length-1] = handle(v[v.length-1],start,ratio);
      i.push(handle(end,finish,ratio));
      v.push(end);
    } else throw new Error('Unknown illustration command '+command);
    o.push([0,0]);
  }
  return fixed({v,i,o,c:tokens.at(-1)==='Z'});
}

function geometry(shape:Shape) {
  switch (shape.kind) {
    case 'path': return {ty:'sh',ks:curve(shape.d)};
    case 'oval': return {ty:'el',p:fixed([shape.cx,shape.cy]),s:fixed([2*shape.rx,2*shape.ry])};
    case 'rect': return {ty:'rc',p:fixed([shape.x+shape.w/2,shape.y+shape.h/2]),s:fixed([shape.w,shape.h]),r:fixed(shape.r)};
  }
}

function paint(shape:Shape) {
  return {
    ty:'gr',it:[
      geometry(shape),
      ...(shape.stroke==='none'?[]:[{ty:'st',c:color(shape.stroke),o:fixed(100),w:fixed(shape.width),lc:2,lj:2}]),
      ...(shape.fill==='none'?[]:[{ty:'fl',c:color(shape.fill),o:fixed(100)}]),
      {ty:'tr',p:fixed([0,0]),a:fixed([0,0]),s:fixed([100,100]),r:fixed(0),o:fixed(100)},
    ]
  };
}

function tween(from:number,peak:number|undefined,delay:number,draw=false) {
  if (peak===undefined) return fixed(from);
  return {a:1,k:(draw ? [from,peak] : [from,peak,from]).map((value,index)=>({
    t:delay+index*20,s:[value],i:{x:[.32],y:[1]},o:{x:[.35],y:[0]},
  }))};
}

function layer(shapes:Shape[],{ x, y, rotate, scale, origin=[80,56], delay=0, draw }:Motion) {
  const [cx,cy]=origin;
  const size=scale===undefined ? fixed([100,100,100]) : {
    a:1,k:[100,scale,100].map((value,index)=>({
      t:delay+index*20,s:[value,value,100],i:{x:[.32],y:[1]},o:{x:[.35],y:[0]},
    })),
  };
  return {
    ty:4,ip:0,op:54,st:0,sr:1,
    ks:{o:fixed(100),a:fixed([cx,cy,0]),s:size,r:tween(0,rotate,delay),
      p:{s:true,x:tween(cx,x===undefined ? undefined : cx+x,delay),y:tween(cy,y===undefined ? undefined : cy+y,delay)}},
    shapes:[
      ...shapes.map(paint).reverse(),
      ...(draw?[{ty:'tm',s:fixed(0),e:tween(0,100,delay,true),o:fixed(0),m:1}]:[]),
    ],
  };
}

export function catalogAnimation(scene:Scene) {
  // Merge adjacent still shapes, keeping the moving parts in their drawing order.
  const layers:ReturnType<typeof layer>[]=[];
  let still:Shape[]=[];
  function flush() {
    if (still.length) layers.push(layer(still,{}));
    still=[];
  }
  for (const part of scene) {
    if (part.kind!=='group') still.push(part);
    else {
      flush();
      layers.push(layer(part.shapes,part.motion));
    }
  }
  flush();
  return {v:'5.13.0',fr:30,ip:0,op:54,w:160,h:112,assets:[],
    layers:layers.reverse().map((data,index)=>({...data,ind:index+1}))};
}
