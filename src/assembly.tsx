import { useState } from 'react';
import { Slider } from './components/ui/slider';
import type { CSSProperties, PointerEvent } from 'react';

const range = (count: number) => Array.from({ length: count }, (_, i) => i);
// Use the same asymmetric strokes for the opening and every slice of the sculpture.
const cross = 'M17 18H60L92 54Q110 31 127 8L169 0Q134 36 109 73L165 135H121L93 104Q80 128 72 154L1 171L71 79Z';

export function Opening() {
  return <div aria-hidden="true" className="opening">
    <svg viewBox="-3 -3 178 178"><path d={cross} pathLength="1" /></svg>
    <strong>Knowledge <span>into power<span className="hero-period">.</span></span></strong>
  </div>;
}

function tilt(event: PointerEvent<SVGSVGElement>) {
  if(event.pointerType !== 'mouse') return;
  const canvas=event.currentTarget;
  const box=canvas.getBoundingClientRect();
  canvas.style.setProperty('--turn', ((event.clientX-box.left)/box.width-.5)*22+'deg');
  canvas.style.setProperty('--tip', (.5-(event.clientY-box.top)/box.height)*16+'deg');
}

export function InsideMark() {
  const [spacing,spread] = useState(20);
  return <div className="inside-mark" style={{'--spread':spacing/100} as CSSProperties}>
    <Assembly/>
    <div className="scale"><span>Assembled</span><span>Exploded view</span></div>
    <Slider thumbLabel="Separate the layers of the Knoxpo X" value={[spacing]}
      onValueChange={value=>spread(Array.isArray(value)?value[0]:value)}/>
  </div>;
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

function Research({ step }: {step:number}) {
  return <g transform="translate(240 158)">
    {range(4).map(i=><circle key={i} r={36+i*31} strokeDasharray="2 6" stroke="#999" fill="none"/>)}
    <g className="orbit">{range(31).map(i=><ellipse key={i} rx={150-i*.95} ry={44+i*.7}
      transform={`rotate(${i*4+step*39})`} stroke={i%10===step ? '#ff6b1e':'currentColor'} strokeOpacity={i%10===step ? 1:.48} fill="none"/>)}
    </g><circle r="17" fill="#ff6b1e"/>
    <g transform={`rotate(${step*55-32})`}><path d="M-188 0H188" stroke="#ff6b1e"/>
      <circle cx="150" r="6" fill="#ff6b1e"/><circle cx="-150" r="5"/></g>
  </g>;
}

function Engineering({ step }: {step:number}) {
  return <g transform="translate(240 163)">
    {range(3).map(i=><g key={i} className={step===2-i?"lift":""}><g transform={`translate(0 ${59-i*59}) matrix(.93 .43 -.93 .43 0 0)`}>
      {range(5).map(j=><rect key={j} x={-78-j*2} y={-78-j*2} width="156" height="156" rx="7" fill={step===2-i?'#ff7024':'#222429'} stroke="#f9f7f2"/>)}
      {i===2 ? <path d="M-25 -25L-50 0L-25 25M15 -38L-15 38M25 -25L50 0L25 25" fill="none" stroke="white" strokeWidth="5"/> :
        range(7).map(j=><rect key={j} x={j*17-61} y="50" width="10" height="9" fill="#fff"/>)}
    </g></g>)}
  </g>;
}

function Ventures({ step }: {step:number}) {
  return <g transform="translate(240 160)">
    {range(3).map(i=><g key={i} transform={`translate(${(i-1)*126} ${step===i?-22:10}) skewY(-13)`}>
      <rect x="-55" y="-72" width="110" height="144" rx="6" fill={step===i?'#ff6b1e':'#232529'} stroke="#777"/>
      <g fill="none" stroke="white" strokeWidth="2">
        {i===0 && <path d="M-26 -45H26V5H-26ZM-16 -33H16M-16 -22H8M-16 -11H13"/>}
        {i===1 && <path d="M0 -51L28 -35V-4L0 12L-28 -4V-35ZM-28 -35L0 -19L28 -35M0 -19V12"/>}
        {i===2 && <path d="M0 -53L28 -43V-25Q28 0 0 12Q-28 0 -28 -25V-43ZM-14 -22L-3 -11L16 -32"/>}
        <path d="M-35 33H35M-35 45H9"/>
      </g>
    </g>)}
    <circle className="parcel" cy="110" r="7" fill="#ff6b1e"/>
    <path d="M-126 110H126" stroke="currentColor"/>
    {range(3).map(i=><circle key={i} cx={(i-1)*126} cy="110" r="5" fill={i===step?'#ff6b1e':'currentColor'}/>)}
  </g>;
}

export function Study({ kind, step=0 }: { kind: string; step?: number }) {
  const Drawing = kind==='research' ? Research : kind==='engineering' ? Engineering : Ventures;
  return <svg className="study" viewBox="0 0 480 320" aria-hidden="true">
    <g key={step} className="drawing"><Drawing step={step}/></g>
  </svg>;
}
