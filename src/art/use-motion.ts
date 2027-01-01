import { useEffect, useRef } from 'react';
import { animateArt, type ArtId } from '@/art/art-motion';

export function useMotion(id:ArtId) {
  const svg=useRef<SVGSVGElement>(null);
  useEffect(()=>animateArt(svg.current!,id),[id]);
  return svg;
}
