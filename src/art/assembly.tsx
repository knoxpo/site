import type { CSSProperties, PointerEvent } from 'react';
import { XMark } from '@/components/motion-mark';
import { taglines } from '@/data/content';

const range = (count: number) => Array.from({ length: count }, (_, i) => i);
// Use the same asymmetric strokes for the opening and every slice of the sculpture.
export const cross = 'M17 18H60L92 54Q110 31 127 8L169 0Q134 36 109 73L165 135H121L93 104Q80 128 72 154L1 171L71 79Z';

export function Opening({ page }: { page?: string }) {
  // A division's own page opens with its mark and line; everywhere else uses the company's.
  const division = page === 'research' || page === 'engineering' || page === 'ventures' ? page : undefined;
  return <div aria-hidden="true" className="opening">
    {division ? <XMark name={division} color="#ff6b1e"/> : <svg viewBox="-3 -3 178 178"><path d={cross} pathLength="1" /></svg>}
    {division ? <strong className="opening-division"><small>Knoxpo {division}</small>{taglines[division]}<span className="hero-period">.</span></strong>
      : <strong>Knowledge <span>into power<span className="hero-period">.</span></span></strong>}
  </div>;
}

function tilt(event: PointerEvent<SVGSVGElement>) {
  if(event.pointerType !== 'mouse') return;
  const canvas=event.currentTarget;
  const box=canvas.getBoundingClientRect();
  canvas.style.setProperty('--turn', ((event.clientX-box.left)/box.width-.5)*22+'deg');
  canvas.style.setProperty('--tip', (.5-(event.clientY-box.top)/box.height)*16+'deg');
}

export function Assembly() {
  return <svg className="sculpture" onPointerMove={tilt} onPointerLeave={e=>{
    e.currentTarget.style.removeProperty('--turn');
    e.currentTarget.style.removeProperty('--tip');
  }} viewBox="0 0 640 570" aria-hidden="true">
    <defs>
      <path id="slice" d={cross}/>
      <linearGradient id="graphite" x2=".72" y2=".88">
        {['#141619','#65696c','#212226','#08090b','#4a4d50','#151618'].map((color,i)=>
          <stop key={color} offset={i/5} stopColor={color}/>)}
      </linearGradient>
      <linearGradient id="amber" x2=".5" y2="1">
        <stop stopColor="#ffba76"/><stop offset=".34" stopColor="#ff7b24"/>
        <stop offset=".75" stopColor="#ff5400"/><stop offset="1" stopColor="#d64200"/>
      </linearGradient>
      <linearGradient id="rim" x2=".6" y2="1">
        <stop stopColor="#686969"/><stop offset=".25" stopColor="#f5f4f1"/>
        <stop offset=".58" stopColor="#858585"/><stop offset="1" stopColor="#eceae8"/>
      </linearGradient>
      <pattern id="grain" width="1.15" height="1.15" patternUnits="userSpaceOnUse" patternTransform="rotate(32)">
        <path d="M0 0V2" stroke="white" strokeOpacity=".14" strokeWidth=".35"/>
      </pattern>
      <radialGradient id="shadow"><stop stopColor="#33251c" stopOpacity=".26"/><stop offset="1" stopColor="#33251c" stopOpacity="0"/></radialGradient>
    </defs>
    <g className="guides" stroke="#bcbab5" strokeWidth=".8" fill="none">
      {range(8).map(i=><path key={i} d={`M${-150+i*110} 530l450 -500M${-50+i*110} 32l425 483`} strokeDasharray="2 5"/>)}
      <circle cx="324" cy="270" r="235" strokeDasharray="4 6"/>
      {[[89,270],[324,35],[559,270],[324,505]].map(([x,y])=><path key={x+'-'+y} d={`M${x-7} ${y}h14m-7 -7v14`} stroke="#777470"/>)}
    </g>
    <ellipse cx="310" cy="509" rx="250" ry="35" fill="url(#shadow)" />
    <g className="kinetic"><g transform="translate(213 54) skewY(-7) scale(2.02)">
      {range(21).map(i=><g key={i} transform={`translate(${-i*3.6} ${i*2.35})`}>
        <g className="slice-depth" style={{'--depth':i-10} as CSSProperties}><g className="lamina" style={{'--layer':i} as CSSProperties}>
          <use href="#slice" fill={i>=9 && i<=11 ? 'url(#amber)' : 'url(#graphite)'} stroke={i>=9 && i<=11 ? '#ffb57f':'url(#rim)'} strokeWidth=".48"/>
          {i===20 && <>
            <use href="#slice" fill="url(#grain)"/>
            <use href="#slice" fill="none" stroke="url(#rim)" strokeWidth=".8"/>
          </>}
        </g></g>
      </g>)}
    </g></g>
  </svg>;
}
