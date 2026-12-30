import { useMotionArt } from '@/components/motion-mark';
import { catalogAnimation } from '@/art/catalog-animation';
import type { Scene, Shape } from '@/art/catalog-art';

function still(part:Shape, index:number) {
  const paint={fill:part.fill,stroke:part.stroke,strokeWidth:part.width};
  switch (part.kind) {
    case 'rect': return <rect key={index} {...paint} x={part.x} y={part.y} width={part.w} height={part.h} rx={part.r}/>;
    case 'oval': return <ellipse key={index} {...paint} cx={part.cx} cy={part.cy} rx={part.rx} ry={part.ry}/>;
    case 'path': return <path key={index} {...paint} d={part.d}/>;
  }
}

export function CatalogIllustration({scene}:{scene:Scene}) {
  const host = useMotionArt(scene,catalogAnimation);
  return <span className="catalog-art" aria-hidden>
    <svg viewBox="0 0 160 112" strokeLinecap="round" strokeLinejoin="round">
      {scene.map((part,index)=>part.kind==='group'
        ? <g key={index}>{part.shapes.map(still)}</g> : still(part,index))}
    </svg>
    <span ref={host}/>
  </span>;
}
