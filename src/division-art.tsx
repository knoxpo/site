import { useId } from 'react';

type Kind = 'engineering' | 'research' | 'ventures';
type Paint = { id: string; fill: (name: string) => string };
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

function Background({ id, fill }: Paint) {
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

// Three projections of one project, from editor to desktop and handheld preview.
function Engineering({ id, fill }: Paint) {
  return <>
    <defs>
      <g id={id+'scene'}>
        <rect width="220" height="124" rx="6" fill="#ffe4ca"/>
        <ellipse cx="149" cy="42" rx="24" ry="32" fill={fill('fire')}/>
        <path d="M0 72l55 -40 54 48 22 -24 22 25 33 -38 34 28v45H0Z" fill="#ffa053"/>
        <path d="M0 95l55 -50 59 47 51 -30 55 28v29H0Z" fill={fill('fire')}/>
        <path d="M0 86l30 -18 53 34 69 -24 28 9 40 -32v63q0 6 -6 6H6q-6 0 -6 -6Z" fill="#602d1f"/>
        <path d="M0 94l58 16 54 -15 23 4 85 -26v45q0 6 -6 6H6q-6 0 -6 -6Z" fill={fill('ink')}/>
      </g>
      <g id={id+'code'} strokeLinecap="round" strokeWidth="4">
        {sequence(5).map(i=><g key={i} transform={`translate(${i%3*15} ${i*13})`}>
          <path d="M0 0h25" stroke={i%2 ? '#ff9045' : '#dbdcdf'}/>
          <path d={`M36 0h${[38,62,22,38,49][i]}`} stroke="#84878c"/>
        </g>)}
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
        {sequence(13).map(i=><path key={i} d={`M0 ${i*14}h6`} stroke="#81858a" strokeWidth="2"/>)}
        <path d="M25 35l-20 16 20 16M77 35l20 16 -20 16M62 21L40 82" transform="translate(23 -6) scale(.91)"
          fill="none" stroke={fill('fire')} strokeWidth="10" strokeLinejoin="round"/>
        <use href={'#'+id+'code'} x="26" y="104"/>
        <use href={'#'+id+'code'} x="153" y="7" opacity=".6"/>
      </g>
    </g>
    <g className="division-art__lift">
      <g transform="matrix(.94 -.4 0 1 202 237)">
        {[-7,-4].map(x=><rect key={x} x={x} y={x*.78} width="286" height="201" rx="13"
          fill={fill('steel')} stroke="#86878b"/>)}
        <rect width="286" height="201" rx="13" fill={fill('porcelain')} stroke="white" strokeWidth="2"/>
        <path d="M0 28H286" stroke="#b7b7b7"/>
        {[0,1,2].map(i=><circle key={i} cx={14+i*11} cy="14" r="3" fill={i===0 ? '#ff6b1e' : '#97989b'}/>)}
        <rect x="77" y="9" width="128" height="10" rx="5" fill="#dbdcde"/>
        <path d="M16 45h49" stroke="#24262a" strokeWidth="7" strokeLinecap="round"/>
        <path d="M158 45h24m13 0h24m13 0h24" stroke="#a7a9ac" strokeWidth="4" strokeLinecap="round"/>
        <use href={'#'+id+'scene'} transform="translate(14 58) scale(1.17 .85)"/>
        <path d="M16 180h53m15 0h26m15 0h33" stroke="#8c8e90" strokeWidth="5" strokeLinecap="round"/>
      </g>
      <g className="division-art__lead">
        <g transform="matrix(.94 -.4 0 1 425 223)">
          {[-10,-7,-3,0].map(x=><rect key={x} x={x} y={x*.8} width="135" height="238" rx="25"
            fill={fill(x===-7?'steel':'carbon')} stroke={x===0?'#a7a9ac':'#202124'} strokeWidth="1.4"/>)}
          <path d="M-10 44l5 4v21l-5 -4zM-10 73l5 4v21l-5 -4z" fill="#494d51" stroke="#bfc2c9"/>
          <rect x="3" y="3" width="129" height="232" rx="22" fill="#030405"/>
          <rect x="8" y="8" width="119" height="222" rx="18" fill={fill('porcelain')}/>
          <rect x="46" y="13" width="43" height="9" rx="5" fill="#111214"/>
          <path d="M19 39h47" stroke="#191b1e" strokeWidth="6" strokeLinecap="round"/>
          <path d="M101 35h15m-15 4h15m-15 4h15" stroke="#191b1e" strokeWidth="1.7"/>
          <use href={'#'+id+'scene'} transform="translate(16 53) scale(.47 .58)"/>
          <path d="M19 140h62" stroke="#18191b" strokeWidth="6" strokeLinecap="round"/>
          <path d="M19 154h95M19 163h69" stroke="#a3a4a6" strokeWidth="4" strokeLinecap="round"/>
          <rect x="16" y="182" width="103" height="26" rx="13" fill={fill('fire')}/>
          <path d="M56 195h23m-6 -6 6 6 -6 6" stroke="#18191b" fill="none" strokeWidth="2.3"/>
          <path d="M47 223h41" stroke="#18191b" strokeWidth="3" strokeLinecap="round"/>
        </g>
      </g>
    </g>
  </>;
}

const plane = 'matrix(.91 .46 -.91 .46 0 0)';
const turns = [0,90,180,270];

function Research({ id, fill }: Paint) {
  return <g transform="translate(310 0)">
    <defs>
      <g id={id+'pins'}>
        {sequence(22).map(i=><rect key={i} x={i*10-108} y="-139" width="6" height="19" rx="1"
          fill={fill('copper')} stroke="#ffe8b5" strokeWidth="1"/>)}
      </g>
      <g id={id+'leads'}>
        {sequence(13).map(i=><path key={i} d={`M${i*11-68} -99v-26h5v26`}
          fill={fill('steel')} stroke="#f5f4ee" strokeWidth=".8"/>)}
      </g>
      <g id={id+'wire'} fill="none" strokeWidth="1.2">
        {sequence(6).map(i=><g key={i}>
          <path d={`M${i*14-36} -98v-43l${i*17-43} -48v-${(i%3)*22}`}/>
          <circle cx={i*31-79} cy={-189-(i%3)*22} r="3"/>
        </g>)}
      </g>
      <g id={id+'bolt'}>
        <circle r="9" fill="#06090b" stroke="#6d737a"/>
        <circle cy="-2" r="7" fill={fill('steel')} stroke="#c8cccf"/>
        <path d="M-4 -2h8m-4 -4v8" stroke="#303336" strokeWidth="2.3"/>
      </g>
    </defs>
    <ellipse cy="337" rx="287" ry="137" fill={fill('shadow')}/>
    <g transform={`translate(0 309) ${plane}`}>
      {turns.map(angle=><use key={angle} href={'#'+id+'wire'} transform={`rotate(${angle})`} stroke="#b7b4ab"/>)}
    </g>
    {[17,14,8,6,0].map(y=><rect key={y} transform={`translate(0 ${y+292}) ${plane}`} x="-150" y="-150"
      width="300" height="300" rx="14" fill={fill(y===8?'fire':y===0?'carbon':'ink')} stroke={fill('steel')} strokeWidth="1.4"/>)}
    <g transform={`translate(0 292) ${plane}`}>
      <rect x="-146" y="-146" width="292" height="292" rx="13" fill={fill('grain')} stroke="#a3a6aa" strokeWidth=".7"/>
      {turns.map(angle=><g key={angle} transform={`rotate(${angle})`}>
        <use href={'#'+id+'bolt'} x="-130" y="-130"/>
        <use href={'#'+id+'pins'}/>
        <path d="M-77 -114h154l26 26v40" stroke="#fc7d34" fill="none"/>
      </g>)}
      <rect x="-100" y="-100" width="200" height="200" rx="12" fill={fill('ink')}/>
      <ellipse rx="160" ry="160" fill={fill('shadow')}/>
    </g>
    <g className="division-art__lift">
      {[19,15,6,0].map(y=><rect key={y} transform={`translate(0 ${y+222}) ${plane}`} x="-121" y="-121"
        width="242" height="242" rx="10" fill={fill(y===0?'fire':y===6?'copper':'carbon')}
        stroke={y===6?'#ffbf88':'#a9adb2'} strokeWidth="1.6"/>)}
      <g transform={`translate(0 222) ${plane}`}>
        <rect x="-117" y="-117" width="234" height="234" rx="8" fill={fill('grain')} stroke="#ffe1b8" strokeWidth="2"/>
        {turns.map(angle=><use key={angle} href={'#'+id+'wire'} transform={`rotate(${angle}) scale(.52)`} stroke="#fff6d6"/>)}
      </g>
      <g className="division-art__lead">
        <g transform={`translate(0 164) ${plane}`}>
          {turns.map(angle=><use key={angle} href={'#'+id+'leads'} transform={`rotate(${angle})`}/>)}
        </g>
        {[27,21,15,12,4,0].map(y=><rect key={y} transform={`translate(0 ${y+142}) ${plane}`} x="-105" y="-105"
          width="210" height="210" rx="10" fill={fill(y===0?'carbon':y===4?'steel':'ink')} stroke="#969b9f" strokeWidth="1.3"/>)}
        <g transform={`translate(0 142) ${plane}`}>
          {turns.map(angle=><g key={angle} transform={`rotate(${angle})`}>
            <circle cx="-90" cy="-90" r="5" fill="#1b1b1c" stroke="#aeb2b5"/>
            <path d="M-74 -96h45m6 0h5m6 0h27" stroke="#d6d9da" strokeWidth="2"/>
          </g>)}
          <rect x="-82" y="-82" width="164" height="164" rx="5" fill={fill('steel')} stroke="#dadbde" strokeWidth="1.4"/>
          <rect x="-77" y="-77" width="154" height="154" rx="4" fill={fill('ink')}/>
          <rect x="-77" y="-77" width="154" height="154" rx="4" fill={fill('grain')}/>
          <path d="M17 18H60L92 54Q110 31 127 8L169 0Q134 36 109 73L165 135H121L93 104Q80 128 72 154L1 171L71 79Z"
            transform="translate(-52 -53) scale(.62)" fill={fill('fire')} stroke="#ffb375" strokeWidth="1.3"/>
        </g>
      </g>
    </g>
  </g>;
}

function Ventures({ fill }: Paint) {
  return <>
    <ellipse cx="309" cy="377" rx="279" ry="103" fill={fill('shadow')}/>
    <path d="M130 213L310 125L490 213L310 301Z" fill={fill('ink')}/>
    <path d="M130 213L310 125V273L130 361Z" fill={fill('carbon')}/>
    <path d="M130 213L310 125L284 67L104 155Z" fill={fill('steel')} stroke="#727679" strokeLinejoin="round"/>
    <path d="M490 213L310 125L336 67L516 155Z" fill={fill('porcelain')} stroke="#a9adae" strokeLinejoin="round"/>
    <g className="division-art__lift">
      <g transform="matrix(.93 -.37 0 1 178 115)">
        <rect x="-5" y="-4" width="210" height="222" rx="9" fill={fill('ink')}/>
        <rect width="210" height="222" rx="9" fill={fill('carbon')} stroke="#91969b"/>
        <circle cx="26" cy="24" r="9" fill={fill('fire')}/>
        <path d="M46 24h73m23 0h24" stroke="#cbd0d2" strokeWidth="6" strokeLinecap="round"/>
      </g>
      <g className="division-art__lead">
        <g transform="matrix(.93 -.36 0 1 228 137)">
          <path d="M-7 5Q-7 -6 5 -6H172L210 32V229H-7Z" fill={fill('steel')} stroke="#d2d3d5"/>
          <path d="M0 5Q0 0 6 0H172L210 38V229H0Z" fill={fill('porcelain')} stroke="white" strokeWidth="2"/>
          <path d="M172 0V38H210" fill="#bfc2c4"/>
          <path d="M172 0L169 42L210 38" fill="#222" opacity=".07"/>
          <path d="M26 33h70" stroke="#292c2f" strokeWidth="12" strokeLinecap="round"/>
          <path d="M26 56h114m-114 17h79" stroke="#a5a8ac" strokeWidth="6" strokeLinecap="round"/>
          {[94,125,156].map(y=><g key={y} transform={`translate(24 ${y})`}>
            <rect width="18" height="18" rx="4" fill="#ffc397"/>
            <path d="M5 9l3 3 5 -6" fill="none" stroke="#6e300b" strokeWidth="2.3"/>
            <path d="M30 9h65" stroke="#777b7e" strokeWidth="7" strokeLinecap="round"/>
            <path d="M132 9h29" stroke="#b9bcc0" strokeWidth="6" strokeLinecap="round"/>
          </g>)}
        </g>
        <g transform="matrix(.93 -.36 0 1 435 146)">
          <circle cx="-7" cy="-5" r="46" fill={fill('copper')}/>
          <circle r="46" fill={fill('fire')} stroke="#ffbd83" strokeWidth="1.8"/>
          <circle r="38" stroke="#ffcf9f" strokeWidth="1.3" fill="none"/>
          <path d="M-18 0L-5 14L20 -14" stroke="white" fill="none" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round"
            pathLength="1" className="division-art__check"/>
        </g>
      </g>
    </g>
    <path d="M130 213L310 301V456L130 368Z" fill={fill('carbon')}/>
    <path d="M310 301L490 213V368L310 456Z" fill={fill('ink')}/>
    <path d="M130 213L310 301L490 213V368L310 456L130 368Z" fill={fill('grain')}/>
    <path d="M310 301V455" stroke="#8c8f91" strokeWidth="1.4"/>
    <g transform="matrix(1 .489 0 1 157 291)">
      <rect width="111" height="65" rx="5" fill={fill('porcelain')}/>
      <path d="M10 12h30m9 0h13m6 0h31M10 20h45" stroke="#56585a" strokeWidth="3"/>
      <path d="M10 43H99" stroke="#191a1e" strokeWidth="24" strokeDasharray="1 2 4 2 3 3 2 1 4 2 2 3"/>
    </g>
    <g transform="matrix(1 -.489 0 1 406 344)" fill="none" stroke="#cdced2" strokeWidth="5">
      <path d="M0 0l10 -10L20 0M10 -10V22M28 0l10 -10L48 0M38 -10V22M0 28H48"/>
    </g>
    <path d="M130 213L310 301L233 316L53 228Z" fill={fill('fire')} stroke="#f47525" strokeLinejoin="round"/>
    <path d="M310 301L490 213L567 228L387 316Z" fill={fill('fire')} stroke="#d75612" strokeLinejoin="round"/>
  </>;
}

export function DivisionArt({kind}:{kind:Kind}) {
  const id = useId();
  const paint = {id, fill: (name:string)=>`url(#${id}${name})`};
  const Drawing = {engineering:Engineering,research:Research,ventures:Ventures}[kind];
  return <svg className="division-art" viewBox="0 0 620 496" aria-hidden="true" focusable="false">
    <Background {...paint}/>
    <Drawing {...paint}/>
  </svg>;
}
