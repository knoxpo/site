import { useId } from 'react';
import { useMotion } from '@/art/use-motion';

type Kind = 'engineering' | 'research' | 'ventures';
export type Paint = { id: string; fill: (name: string) => string };
// Parts that scale or turn do so around their own middle.
const centred = {transformBox:'fill-box',transformOrigin:'center'} as const;
const sequence = (count: number) => Array.from({ length: count }, (_, i) => i);

// All three plates use the same light and material palette.
const finishes = {
  carbon: ['#62676b','#393d41','#27292c','#1a1b1d','#363a3e','#151617'],
  steel: ['#4a4b4d','#b3b8bd','#fdfdfb','#959a9e','#eff1f1','#6e7279','#eceeed'],
  porcelain: ['#ffffff','#f4f5f4','#e0e1df'],
  ink: ['#35383d','#111214','#202123'],
  fire: ['#ffb15d','#ff862d','#ff6b1e','#f64c0a'],
  copper: ['#ffcc8f','#ff7627','#ad3104','#ffb26e','#ff8735'],
};

export function Background({ id, fill }: Paint) {
  return <>
    <defs>
      {Object.entries(finishes).map(([name, colors])=>
        <linearGradient key={name} id={id+name} x2={name==='steel' ? '1' : '.68'} y2={name==='steel' ? '.08' : '.94'}>
          {colors.map((color,i)=><stop key={color} offset={i/(colors.length-1)} stopColor={color}/>)}
        </linearGradient>
      )}
      <radialGradient id={id+'fade'}>
        <stop offset=".22" stopColor="white"/><stop offset="1" stopColor="white" stopOpacity="0"/>
      </radialGradient>
      <mask id={id+'mask'}><rect width="620" height="496" fill={fill('fade')}/></mask>
      <radialGradient id={id+'shadow'}>
        <stop stopColor="#221b15" stopOpacity=".32"/><stop offset="1" stopColor="#4c4138" stopOpacity="0"/>
      </radialGradient>
      <pattern id={id+'grain'} width="2.2" height="2.2" patternUnits="userSpaceOnUse">
        <path d="M0 0V2.2" stroke="white" strokeWidth=".55" opacity=".24"/>
      </pattern>
      <pattern id={id+'grid'} width="90" height="44" patternUnits="userSpaceOnUse" x="40" y="6">
        <path d="M0 0L90 44M0 44L90 0" stroke="#b5b2ab" strokeWidth=".7" strokeDasharray="2 3"/>
        <path d="M41 22h8m-4 -4v8" stroke="#9d9b97" strokeWidth=".85"/>
      </pattern>
    </defs>
    <rect width="620" height="496" fill={fill('grid')} mask={fill('mask')}/>
  </>;
}

function Code({part}:{part:string}) {
  return <g strokeLinecap="round" strokeWidth="4">{sequence(5).map(i=><g key={i} transform={`translate(${i%3*15} ${i*13})`}>
    <path data-part={part} pathLength="1" d="M0 0h25" stroke={i%2 ? '#ff9045' : '#dbdcdf'}/>
    <path data-part={part} pathLength="1" d={`M36 0h${[38,62,22,38,49][i]}`} stroke="#84878c"/>
  </g>)}</g>;
}

// The picture on both previews. The sun sets behind the hills while a page reloads.
function Scene({id,fill,part}:Paint & {part:string}) {
  return <g clipPath={fill('frame')}>
    <rect width="220" height="124" fill="#ffe4ca"/>
    <ellipse data-part={part} cx="149" cy="42" rx="24" ry="32" fill={fill('fire')}/>
    <use href={'#'+id+'hills'}/>
  </g>;
}

// Three projections of one project, from editor to desktop and handheld preview.
function Engineering({ id, fill }: Paint) {
  return <>
    <defs>
      <clipPath id={id+'frame'}><rect width="220" height="124" rx="6"/></clipPath>
      <g id={id+'hills'}>
        <path d="M0 72l55 -40 54 48 22 -24 22 25 33 -38 34 28v45H0Z" fill="#ffa053"/>
        <path d="M0 95l55 -50 59 47 51 -30 55 28v29H0Z" fill={fill('fire')}/>
        <path d="M0 86l30 -18 53 34 69 -24 28 9 40 -32v63q0 6 -6 6H6q-6 0 -6 -6Z" fill="#602d1f"/>
        <path d="M0 94l58 16 54 -15 23 4 85 -26v45q0 6 -6 6H6q-6 0 -6 -6Z" fill={fill('ink')}/>
      </g>
    </defs>
    <ellipse cx="215" cy="357" rx="215" ry="42" fill={fill('shadow')} transform="rotate(-23 215 357)"/>
    <ellipse cx="324" cy="398" rx="202" ry="44" fill={fill('shadow')} transform="rotate(-23 324 398)"/>
    <ellipse cx="488" cy="445" rx="100" ry="28" fill={fill('shadow')} transform="rotate(-23 488 445)"/>
    <g transform="matrix(.94 -.4 0 1 62 178)">
      {[-10,-7,-2].map(x=><rect key={x} x={x} y={x*.78} width="350" height="242" rx="16"
        fill={fill('carbon')} stroke={x===-7 ? '#93979b' : '#191b1f'}/>)}
      <rect width="350" height="242" rx="16" fill={fill('ink')} stroke={fill('steel')} strokeWidth="2"/>
      <rect width="350" height="242" rx="16" fill={fill('grain')}/>
      <path d="M1 33H349M46 33V241" stroke="#76797c"/>
      <path d="M12 34H46V77H2" fill="#f5f5f5" fillOpacity=".06"/>
      <path d="M1.5 34V76M89 33h88" stroke="#ff7928" strokeWidth="3"/>
      {[0,1,2].map(i=><circle key={i} cx={18+i*14} cy="17" r="3.5" fill={i===0 ? '#ff711e' : '#aaaeb1'}/>)}
      <path d="M105 18h54M198 18h43M301 18h12m9 0h10" stroke="#b5b7ba" strokeWidth="4" strokeLinecap="round"/>
      <g fill="none" strokeWidth="2" stroke="#d0d1d3">
        <path d="M17 50h12v14H17zM20 47h12v14M17 134v-10q0-5 6-5h1q6 0 6-6M17 126v-13"/>
        <circle cx="22" cy="89" r="6"/><path d="M26 93l7 7"/>
        <circle cx="23" cy="218" r="7"/><circle cx="23" cy="218" r="1.5"/>
      </g>
      <g transform="translate(68 51)">
        {sequence(13).map(i=><path key={i} data-part="gutter" d={`M0 ${i*14}h6`} stroke="#81858a" strokeWidth="2"/>)}
        <g transform="translate(23 -6) scale(.91)"><path data-part="mark" style={centred} d="M25 35l-20 16 20 16M77 35l20 16 -20 16M62 21L40 82"
          fill="none" stroke={fill('fire')} strokeWidth="10" strokeLinejoin="round"/></g>
        <g transform="translate(26 104)"><Code part="code"/></g>
        <g transform="translate(153 7)" opacity=".6"><Code part="call"/></g>
      </g>
    </g>
    <g className="division-art__lift">
      <g transform="matrix(.94 -.4 0 1 202 237)"><g data-part="desktop">
        {[-7,-4].map(x=><rect key={x} x={x} y={x*.78} width="286" height="201" rx="13"
          fill={fill('steel')} stroke="#86878b"/>)}
        <rect width="286" height="201" rx="13" fill={fill('porcelain')} stroke="white" strokeWidth="2"/>
        <path d="M0 28H286" stroke="#b7b7b7"/>
        <path data-part="load" d="M1 28H285" stroke="#ff6b1e" strokeWidth="3.4" pathLength="1" opacity="0"/>
        {[0,1,2].map(i=><circle key={i} cx={14+i*11} cy="14" r="3" fill={i===0 ? '#ff6b1e' : '#97989b'}/>)}
        <rect x="77" y="9" width="128" height="10" rx="5" fill="#dbdcde"/>
        <path d="M16 45h49" stroke="#24262a" strokeWidth="7" strokeLinecap="round"/>
        <path d="M158 45h24m13 0h24m13 0h24" stroke="#a7a9ac" strokeWidth="4" strokeLinecap="round"/>
        <g transform="translate(14 58) scale(1.17 .85)"><Scene id={id} fill={fill} part="sun"/></g>
        <path d="M16 180h53m15 0h26m15 0h33" stroke="#8c8e90" strokeWidth="5" strokeLinecap="round"/>
      </g></g>
      <g className="division-art__lead">
        <g transform="matrix(.94 -.4 0 1 425 223)"><g data-part="phone">
          {[-10,-7,-3,0].map(x=><rect key={x} x={x} y={x*.8} width="135" height="238" rx="25"
            fill={fill(x===-7?'steel':'carbon')} stroke={x===0?'#a7a9ac':'#202124'} strokeWidth="1.4"/>)}
          <path d="M-10 44l5 4v21l-5 -4zM-10 73l5 4v21l-5 -4z" fill="#494d51" stroke="#bfc2c9"/>
          <rect x="3" y="3" width="129" height="232" rx="22" fill="#030405"/>
          <rect x="8" y="8" width="119" height="222" rx="18" fill={fill('porcelain')}/>
          <rect x="46" y="13" width="43" height="9" rx="5" fill="#111214"/>
          <path d="M19 39h47" stroke="#191b1e" strokeWidth="6" strokeLinecap="round"/>
          <path d="M101 35h15m-15 4h15m-15 4h15" stroke="#191b1e" strokeWidth="1.7"/>
          <path data-part="phone-load" d="M19 47.5h97" stroke="#ff6b1e" strokeWidth="2.6" pathLength="1" opacity="0"/>
          <g transform="translate(16 53) scale(.47 .58)"><Scene id={id} fill={fill} part="phone-sun"/></g>
          <path data-part="text" pathLength="1" d="M19 140h62" stroke="#18191b" strokeWidth="6" strokeLinecap="round"/>
          <path data-part="text" pathLength="1" d="M19 154h95" stroke="#a3a4a6" strokeWidth="4" strokeLinecap="round"/>
          <path data-part="text" pathLength="1" d="M19 163h69" stroke="#a3a4a6" strokeWidth="4" strokeLinecap="round"/>
          <g data-part="button" style={centred}><rect x="16" y="182" width="103" height="26" rx="13" fill={fill('fire')}/>
          <path data-part="arrow" d="M56 195h23m-6 -6 6 6 -6 6" stroke="#18191b" fill="none" strokeWidth="2.3"/></g>
          <path d="M47 223h41" stroke="#18191b" strokeWidth="3" strokeLinecap="round"/>
        </g></g>
      </g>
    </g>
  </>;
}

// The Research plate: one object per project. A device board for Auris Micro OS,
// a dependency graph for JoinBud and a database for Unified DB.
const graphNodes = [[34,-118],[92,-84],[34,-48],[150,-118],[150,-48]] as const;

function Research({ fill }: Paint) {
  const top = 'matrix(.909 -.417 .909 .417 70 300)';
  return <>
    <ellipse cx="310" cy="392" rx="279" ry="92" fill={fill('shadow')}/>
    <path d="M70 300L310 410V440L70 330Z" fill={fill('carbon')}/>
    <path d="M310 410L550 300V330L310 440Z" fill={fill('ink')}/>
    <path d="M70 300L310 190L550 300L310 410Z" fill={fill('carbon')} stroke="#74797d"/>
    <path d="M70 300L310 190L550 300L310 410Z" fill={fill('grain')}/>
    <path d="M70 300L310 410L550 300" fill="none" stroke={fill('fire')} strokeWidth="3"/>
    <g className="division-art__lift"><g transform="matrix(.909 -.417 0 1 130 314)">
      <rect x="-5" y="-146" width="184" height="150" rx="9" fill={fill('ink')}/>
      <rect y="-150" width="184" height="150" rx="9" fill={fill('porcelain')} stroke="#c9cccd"/>
      {['M34 -118L92 -84','M34 -48L92 -84','M92 -84L150 -118','M92 -84L150 -48'].map(d=>
        <path key={d} data-part="edge" d={d} pathLength="1" fill="none" stroke="#9aa0a5" strokeWidth="3"/>)}
      <path data-part="route" d="M92 -84L150 -48" fill="none" stroke={fill('fire')} strokeWidth="4" pathLength="1" className="division-art__check"/>
      {graphNodes.map(([x,y],i)=>
        <circle key={i} data-part={['node','node hub','node','node','node end'][i]} style={centred} cx={x} cy={y} r={i===1?15:11} fill={i===1||i===4?fill('fire'):fill('steel')} stroke="white" strokeWidth="2.5"/>)}
      <circle data-part="packet" cx="34" cy="-118" r="6.5" fill="#ff6b1e" stroke="white" strokeWidth="2.5" opacity="0"/>
      <path d="M22 -20h62M96 -20h34" stroke="#a5a8ac" strokeWidth="6" strokeLinecap="round"/>
    </g></g>
    <g className="division-art__lead">
      {[0,1,2].map(level=>{
        const y = 318-level*30;
        return <g key={level} data-part={level===2?'disk-top':'disk'}>
          <path d={`M400 ${y-24}V${y}a50 21 0 0 0 100 0V${y-24}Z`} fill={fill('steel')} stroke="#5d6166" strokeWidth=".8"/>
          <ellipse cx="450" cy={y-24} rx="50" ry="21" fill={level===2?fill('fire'):fill('porcelain')} stroke={level===2?'#ffbd83':'#a9adae'}/>
          {level<2 && <circle data-part="record" cx="414" cy={y-4} r="3" fill="#ff6b1e"/>}
        </g>;
      })}
    </g>
    <g transform={'translate(0 8) '+top}><rect x="36" y="152" width="92" height="92" rx="12" fill="#0f1011"/></g>
    <g transform={top}>
      {['M48 144v108M66 144v108M84 144v108M102 144v108M116 144v108','M28 164h108M28 182h108M28 200h108M28 218h108M28 232h108'].map(d=>
        <path key={d} data-part="trace" d={d} stroke={fill('copper')} strokeWidth="5" strokeLinecap="round"/>)}
      <rect x="36" y="152" width="92" height="92" rx="12" fill={fill('ink')} stroke="#74797d"/>
      <rect x="56" y="172" width="52" height="52" rx="7" fill="#0b0c0d" stroke="#74797d"/>
      <circle data-part="pin" cx="48" cy="164" r="3.5" fill="#cdd0d2"/>
    </g>
    <g data-part="core">
      {[6,3].map(y=><g key={y} transform={`translate(0 ${y-6}) `+top}><rect x="56" y="172" width="52" height="52" rx="7" fill={fill('copper')}/></g>)}
      <g transform={'translate(0 -6) '+top}><rect x="56" y="172" width="52" height="52" rx="7" fill={fill('fire')} stroke="#ffbd83"/></g>
    </g>
  </>;
}

// The Ventures plate: a buyer and a supplier trading on Bidancer, with the four suite products in front.
const suiteTiles = [
  ['#fd620a','#b33a04','white','M16 18h24M16 28h24M16 38h14'],
  ['#f6f5f1','#b9bbbd','#fd620a','M12 36c8-16 12-18 12-6s8-10 10-2 6 2 10 0'],
  ['#f6f5f1','#b9bbbd','#fd620a','M15 29l9 9 17-20'],
  ['#fd620a','#b33a04','white','M16 40V28M28 40V16M40 40V22'],
] as const;

function Ventures({ fill }: Paint) {
  const top = 'matrix(.909 -.417 .909 .417 70 300)';
  return <>
    <ellipse cx="310" cy="392" rx="279" ry="92" fill={fill('shadow')}/>
    <path d="M70 300L310 410V440L70 330Z" fill={fill('carbon')}/>
    <path d="M310 410L550 300V330L310 440Z" fill={fill('ink')}/>
    <path d="M70 300L310 190L550 300L310 410Z" fill={fill('carbon')} stroke="#74797d"/>
    <path d="M70 300L310 190L550 300L310 410Z" fill={fill('grain')}/>
    <path d="M70 300L310 410L550 300" fill="none" stroke={fill('fire')} strokeWidth="3"/>
    <g className="division-art__lift"><g transform="matrix(.909 -.417 0 1 115 321)">
      {[10,150].map((x,i)=><g key={x} transform={`translate(${x} -150)`}><g data-part={i?'seller':'buyer'}>
        <rect x="-5" y="4" width="100" height="146" rx="8" fill={fill('ink')}/>
        <rect width="100" height="146" rx="8" fill={fill('porcelain')} stroke="#c9cccd"/>
        <circle cx="26" cy="28" r="12" fill={i ? fill('fire') : fill('steel')}/>
        <path d="M46 23h36M46 34h22" stroke="#52565a" strokeWidth="6" strokeLinecap="round"/>
        {['M14 62h72','M14 78h72','M14 94h50'].map(d=>
          <path key={d} data-part={i?'reply-terms':'ask-terms'} d={d} pathLength="1" stroke="#a5a8ac" strokeWidth="6" strokeLinecap="round"/>)}
        <rect data-part={i?'reply':'ask'} style={centred} x="14" y="112" width="72" height="20" rx="10" fill={i ? '#ffc397' : '#dfe1e2'}/>
      </g></g>)}
      <g data-part="offer" opacity="0">
        <rect x="38" y="-41" width="44" height="26" rx="6" fill={fill('fire')} stroke="white" strokeWidth="2"/>
        <path d="M47 -31h26M47 -24h16" stroke="white" strokeWidth="3.4" strokeLinecap="round"/>
      </g>
      <g transform="translate(130 -78)"><g data-part="coin">
        <circle r="25" cy="3" fill={fill('copper')}/>
        <circle r="25" fill={fill('fire')} stroke="#ffbd83" strokeWidth="1.8"/>
        <path data-part="swap" d="M-11 -6h22l-6 -6M11 7h-22l6 6" fill="none" stroke="white" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round"/>
      </g></g>
    </g></g>
    <g className="division-art__lead">
      {suiteTiles.map(([colour,shade,ink,glyph],i)=>{
        const place = `translate(${72+i%2*70} ${124+Math.floor(i/2)*70})`;
        return <g key={glyph} data-part={i===2?'tile approval':'tile'}>
          <g transform={'translate(0 9) '+top}><rect transform={place} width="56" height="56" rx="12" fill={shade}/></g>
          <g transform={top}><g transform={place}>
            <rect width="56" height="56" rx="12" fill={colour} stroke="#ffffff66"/>
            <path data-part={i===2?'glyph approval-mark':'glyph'} pathLength="1" d={glyph} fill="none" stroke={ink} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>
          </g></g>
        </g>;
      })}
    </g>
  </>;
}

export function DivisionArt({kind}:{kind:Kind}) {
  const id = useId(), svg = useMotion(kind);
  const paint = {id, fill: (name:string)=>`url(#${id}${name})`};
  const Drawing = {engineering:Engineering,research:Research,ventures:Ventures}[kind];
  return <svg ref={svg} className="division-art" data-art={kind} viewBox="0 0 620 496" aria-hidden="true" focusable="false">
    <Background {...paint}/>
    <Drawing {...paint}/>
  </svg>;
}
