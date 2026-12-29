// The horizontal faces share one isometric projection. Heights stay in screen space.
const face = 'matrix(.86 .48 -.86 .48 0 0)';
const sides = [0, 90, 180, 270];
const sequence = (count: number) => Array.from({ length: count }, (_, index) => index);

function Materials() {
  return <defs>
    <linearGradient id="alloy">
      {['#888d94','#f8fafb','#b3b6ba','#eceef2','#878b91','#fff','#c3c5c7'].map((color,i) =>
        <stop key={i} offset={i/6} stopColor={color} />)}
    </linearGradient>
    <linearGradient id="edge">
      <stop stopColor="#555960"/><stop offset=".02" stopColor="#d8dbdd"/>
      <stop offset=".44" stopColor="#a7a9ae"/><stop offset=".497" stopColor="#fff"/>
      <stop offset=".51" stopColor="#62636a"/><stop offset=".85" stopColor="#a7a9ad"/>
      <stop offset="1" stopColor="#47484e"/>
    </linearGradient>
    <linearGradient id="glass" x2=".85" y2=".55">
      <stop stopColor="#fff" stopOpacity=".94"/><stop offset=".32" stopColor="#b9c7d3" stopOpacity=".2"/>
      <stop offset=".33" stopColor="#fff" stopOpacity=".53"/><stop offset=".56" stopColor="#fff" stopOpacity=".08"/>
      <stop offset=".87" stopColor="#bac1cf" stopOpacity=".32"/><stop offset="1" stopColor="white" stopOpacity=".85"/>
    </linearGradient>
    <linearGradient id="carbon" x2=".3" y2="1">
      <stop stopColor="#585b65"/><stop offset=".52" stopColor="#22242a"/><stop offset="1" stopColor="#101114"/>
    </linearGradient>
    <radialGradient id="light">
      <stop stopColor="#fffad4"/><stop offset=".34" stopColor="#ffbd53"/>
      <stop offset=".74" stopColor="#ff6b1e"/><stop offset="1" stopColor="#e54909"/>
    </radialGradient>
    <radialGradient id="shade">
      <stop stopColor="#332f32" stopOpacity=".45"/><stop offset="1" stopColor="#524a46" stopOpacity="0"/>
    </radialGradient>
    <pattern id="mesh" width="6" height="6" patternUnits="userSpaceOnUse">
      <circle cx="3" cy="3" r="1" fill="#9296a3" opacity=".5"/>
    </pattern>
    <filter id="bloom" x="-80%" y="-80%" width="260%" height="260%">
      <feGaussianBlur stdDeviation="10"/>
    </filter>
    <g id="socket">
      <circle r="8" fill="#555760"/><circle cy="-1" r="7" fill="url(#alloy)" stroke="white"/>
      <path d="M-4 0H4M0 -4V4" stroke="#4a4c51" strokeWidth="2"/>
    </g>
    <g id="contacts">
      {sequence(24).map(i => <rect key={i} x={i*10-118} y="-149" width="5" height="17" rx="1" fill="#d9aa69" stroke="#fff0cc" strokeWidth=".7"/>)}
    </g>
    <g id="dial">
      {sequence(90).map(i => <path key={i} transform={'rotate('+i*4+')'} d={i%5 ? 'M0 -105v4' : 'M0 -105v9'} stroke="currentColor" strokeWidth={i%5 ? 1 : 2}/>)}
    </g>
    <g id="lane" fill="none" strokeWidth="1.4">
      {sequence(10).map(i => {
        const x = i*12-55;
        const end = 280+(i*59)%190;
        const turn = 178+Math.abs(i-5)*6;
        const shift = (i-4)*18;
        return <g key={i}>
          <path d={`M${x} -135V-${turn}l${shift} -82V-${end}`}/>
          <circle cx={x+shift} cy={-end} r="3.4"/>
        </g>;
      })}
    </g>
  </defs>;
}

function Plate({ width, depth, material }: { width: number; depth: number; material: string }) {
  return <>
    {[depth,0].map(offset => <g key={offset} className={offset ? "rim" : "surface"} transform={`translate(0 ${offset}) ${face}`}>
      <rect x={-width/2} y={-width/2} width={width} height={width} rx="14"
        fill={offset ? 'url(#edge)' : material} stroke={offset ? '#71757d' : 'white'} strokeWidth="1.6"/>
    </g>)}
  </>;
}

function Foundation() {
  return <g transform="translate(0 110)">
    <g className="foundation">
      <Plate width={318} depth={10} material="url(#alloy)"/>
      <g className="surface" transform={face}>
        <rect x="-149" y="-149" width="298" height="298" rx="9" fill="#eceef0" stroke="#82858c"/>
        {sides.map(angle => <g key={angle} transform={`rotate(${angle})`}>
          <use href="#contacts"/><use href="#socket" x="-136" y="-136"/>
        </g>)}
        <rect x="-126" y="-126" width="252" height="252" rx="9" fill="url(#carbon)"/>
        <rect x="-124" y="-124" width="248" height="248" rx="8" fill="url(#mesh)"/>
        <circle r="93" fill="#25262a" stroke="#929399" strokeWidth="2"/>
        <circle r="83" fill="none" stroke="#ff8a40" strokeWidth="3"/>
      </g>
    </g>
  </g>;
}

function Engine() {
  return <g className="engine">
    {sequence(5).map(i => <g className="rim" key={i} transform={`translate(0 ${32-i*7}) ${face}`}>
      <rect x="-132" y="-132" width="264" height="264" rx="10" fill="url(#carbon)" stroke={i === 2 ? '#ff7527' : '#878995'} strokeWidth={i === 2 ? 3 : 1}/>
    </g>)}
    <g className="surface" transform={face}>
      <rect x="-131" y="-131" width="262" height="262" rx="10" fill="url(#carbon)" stroke="#91949b"/>
      <rect x="-127" y="-127" width="254" height="254" fill="url(#mesh)"/>
      <circle r="112" fill="#24262e" stroke="#85878c"/>
      <use href="#dial" color="#c9cbd0"/>
      {sides.map(angle => <g key={angle} transform={`rotate(${angle})`}>
        <use href="#socket" x="-112" y="-112"/>
        <path d="M-104 -95h26l14 -14h34" fill="none" stroke="#e2a975"/>
        <circle cx="-104" cy="-95" r="2.3" fill="#ff8037"/>
      </g>)}
      <circle r="86" fill="url(#alloy)"/><circle r="80" fill="#17191d"/>
      <circle r="69" fill="#ff6517" filter="url(#bloom)"/>
      <circle r="63" fill="url(#light)" stroke="#ffdfa6" strokeWidth="2"/>
      <circle r="51" fill="none" stroke="#ffead2" strokeDasharray="1 3" strokeWidth="9"/>
      <circle r="33" fill="none" stroke="#fff4c1" strokeWidth="2"/>
    </g>
  </g>;
}

function Lens() {
  return <g transform="translate(0 -102)">
    <g className="lens">
      <g className="surface" transform={face}>
        {sides.map(angle => <g key={angle} transform={`rotate(${angle})`}>
          <path d="M-142 -142H142" stroke="#888c95" strokeWidth="5"/>
          <path d="M-142 -142H142" stroke="white" strokeWidth="2"/>
        </g>)}
        <rect x="-145" y="-145" width="290" height="290" rx="13" fill="url(#glass)" stroke="#a9adb5" strokeWidth="2"/>
        <rect x="-141" y="-141" width="282" height="282" rx="10" fill="none" stroke="white" strokeWidth="3"/>
        <circle r="112" fill="#fff" fillOpacity=".18" stroke="#90959d"/>
        <use href="#dial" color="#969aa2"/>
        {sides.map(angle => <g key={angle} transform={`rotate(${angle})`}>
          <use href="#socket" x="-125" y="-125"/>
          <path d="M0 -134v51" stroke="#ff6b1e" strokeWidth="2"/>
        </g>)}
        <circle r="72" fill="url(#glass)" stroke="#fff" strokeWidth="3"/>
        <circle r="68" fill="none" stroke="#9a9ea4"/>
        <circle r="19" fill="url(#light)" stroke="white" strokeWidth="3"/>
      </g>
    </g>
  </g>;
}

export function Assembly() {
  return <svg viewBox="-340 -310 680 660" className="assembly" aria-hidden="true">
    <Materials/>

    <g className="traces" transform={`translate(0 125) ${face}`}>
      {sides.map(angle => <use key={angle} href="#lane" transform={`rotate(${angle})`} stroke="#bbb6b2"/>)}
    </g>
    <g className="instrument">
      <ellipse cy="160" rx="343" ry="162" fill="url(#shade)"/>
      <Foundation/>
      <Engine/>
      <g className="beam">
        <path d="M-42 0L-13 -102H13L42 0Z" fill="#ff9b45" opacity=".65" filter="url(#bloom)"/>
        <path d="M0 -102V0" stroke="#ff7828" strokeWidth="6"/>
        <path d="M0 -102V0" stroke="#fff7ce" strokeWidth="2"/>
      </g>
      <Lens/>
    </g>
  </svg>;
}

export function Study({ kind }: { kind: string }) {
  return <svg className="study" aria-hidden="true" viewBox="-160 -85 320 170" fill="none">
    <g stroke="#81848c">
      {sequence(11).map(i => <path key={i} d={`M-160 ${i*16-80}h320`} opacity=".14"/>)}
      {sequence(21).map(i => <path key={i} d={`M${i*16-160} -85v170`} opacity=".14"/>)}
    </g>
    {kind === 'research' ? <g transform="rotate(-22)">
      {sequence(8).map(i => <ellipse key={i} rx="117" ry="36" transform={`rotate(${i*22.5})`} stroke={i===1 ? '#ff8036' : '#b2b7c1'} strokeOpacity={i===1 ? 1 : .68}/>)}
      <circle r="9" fill="#ff7527"/><circle cx="117" r="4" fill="white"/>
    </g> : kind === 'engineering' ? <g>
      {sequence(5).map(i => <g key={i} transform={`translate(0 ${36-i*18}) scale(1 .42) rotate(45)`}>
        <rect x="-62" y="-62" width="124" height="124" rx="5" fill={i===2 ? '#ff7022' : '#272a30'} stroke={i===2 ? '#ffb675' : '#ced0d5'} strokeWidth="2"/>
        <rect x="-46" y="-46" width="92" height="92" stroke="#9da2af" strokeDasharray="4 4"/>
      </g>)}
    </g> : <g>
      {sequence(9).map(i => <ellipse key={i} rx={22+i*5} ry="65" stroke="#aeb3bd" transform={`translate(${i*13-52} 0) skewX(-18)`}/>)}
      <path d="M-129 37L120 -37" stroke="#ff7527" strokeWidth="2"/>
      <circle cx="120" cy="-37" r="5" fill="#ff7527"/>
    </g>}
  </svg>;
}
