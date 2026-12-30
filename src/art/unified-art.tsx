import { useId } from 'react';
import { href } from '@/data/routes';

const finishes = {
  graphite: ['#383739','#7d7b7b','#47464a','#303034','#222225','#17171a','#272729','#101012'],
  bronze: ['#943820','#ed7640','#ffba77','#ff9253','#ef6932','#bc4728','#90341d','#db6238'],
  metal: ['#817c78','#e8e1d8','#fffdf8','#b3aba3','#eee9e0','#a59f9a','#716c69','#cfc8be'],
  lid: ['#555357','#2e2d30','#151518'],
  clay: ['#f8a276','#e37851','#b74527'],
  amber: ['#ffe0a9','#ffb96d','#ec7e39'],
  enamel: ['#ffffff','#fffcf8','#eee6dc'],
};

type Paint = (name: string) => string;

function Materials({ id, paint }: { id: string; paint: Paint }) {
  return <defs>
    {Object.entries(finishes).map(([key, stops]) =>
      <linearGradient key={key} id={id + key} x2="1" y2={stops.length > 3 ? 0 : 1}>
        {stops.map((color, i) => <stop key={i} offset={i / (stops.length - 1)} stopColor={color}/>)}
      </linearGradient>
    )}
    <linearGradient id={id+'edge'} x2="0" y2="1">
      <stop stopColor="#fffdf5" stopOpacity=".48"/>
      <stop offset=".33" stopColor="#fffdf5" stopOpacity="0"/>
      <stop offset=".78" stopOpacity="0"/>
      <stop offset="1" stopOpacity=".28"/>
    </linearGradient>
    <radialGradient id={id+'shade'}>
      <stop stopColor="#311c13" stopOpacity=".36"/>
      <stop offset="1" stopColor="#311c13" stopOpacity="0"/>
    </radialGradient>
    <radialGradient id={id+'fade'}>
      <stop offset=".22" stopColor="white"/>
      <stop offset="1" stopColor="white" stopOpacity="0"/>
    </radialGradient>
    <mask id={id+'mask'}><rect width="620" height="496" fill={paint('fade')}/></mask>
    <pattern id={id+'grid'} width="90" height="40" x="27" y="2" patternUnits="userSpaceOnUse">
      <path d="M0 0L90 40M0 40L90 0" stroke="#bfa897" strokeDasharray="2 4"/>
      <path d="M41 20h8m-4 -4v8" stroke="#ac8f7c"/>
    </pattern>
    <pattern id={id+'grain'} width="2" height="2" patternUnits="userSpaceOnUse">
      <path d="M0 0H2" stroke="white" strokeWidth=".5" opacity=".17"/>
    </pattern>
  </defs>;
}

// Each disk shares the same projection, with the grooves following the front arc.
const body = 'M-150 0V51A150 64 0 0 0 150 51V0Z';
const rim = 'M-150 0A150 64 0 0 0 150 0';

function Disk({ paint, kind }: { paint: Paint; kind: 'base' | 'middle' | 'top' }) {
  const copper = kind === 'middle';
  return <>
    <path d={body} fill={paint(copper ? 'bronze' : 'graphite')}/>
    <path d={body} fill={paint('edge')}/>
    <path d={body} fill={paint('grain')}/>
    <g fill="none">
      <path d={rim} transform="translate(0 49)" stroke={paint('metal')} strokeWidth="1.4"/>
      <path d={rim} transform="translate(0 45)" stroke="#170f0b" opacity=".42" strokeWidth="1.4"/>
      <path d={rim} transform="translate(0 5)" stroke="#fff9ec" opacity=".38"/>
      <path d={rim} transform="translate(0 8)" stroke="#170f0b" opacity=".32"/>
    </g>
    <g transform="translate(-76 82) skewY(12)">
      {Array.from({length: 5}, (_, i) =>
        <g key={i} transform={`translate(${i*13} ${-i*i*.21})`}>
          <circle r="3.8" fill="#100f10" stroke="#fffbef" strokeOpacity=".46"/>
          <circle r="2.4" fill={i < 3 ? copper ? '#fff3c3' : '#ff9351' : '#464344'}/>
        </g>
      )}
    </g>
    <g transform="translate(0 26)">
      <path d="M18 63.5A150 64 0 0 0 115 41" stroke="#110e0d" strokeOpacity=".66"
        strokeWidth="18" strokeDasharray="2.2 3.6" fill="none"/>
      <path d="M18 63.5A150 64 0 0 0 115 41" stroke="white" strokeOpacity=".26"
        strokeWidth="17" strokeDasharray=".9 4.9" transform="translate(2.2 0)" fill="none"/>
    </g>
    <ellipse rx="150" ry="64" fill={paint(copper ? 'clay' : 'lid')}
      stroke={paint(copper ? 'amber' : 'metal')} strokeWidth="2"/>
    <ellipse rx="145" ry="61.5" fill="none" stroke="#ffefd9" opacity=".48"/>
    {kind !== 'top' && <>
      <ellipse rx="141" ry="59" fill={paint('shade')}/>
      <path d="M-123 -37V-4A123 52 0 0 0 123 -4V-37Z" fill={paint('graphite')}/>
      <path d="M-123 -12A123 52 0 0 0 123 -12" stroke="#ffb262" strokeWidth="3" fill="none"/>
    </>}
  </>;
}

function Cover({paint}: {paint: Paint}) {
  return <>
    <ellipse rx="137" ry="58" fill="none" stroke="#151413" strokeWidth="2.4"/>
    <ellipse rx="128" ry="54" fill="none" stroke="#aaa39a" strokeDasharray="1 4" strokeWidth="6"/>
    <ellipse rx="118" ry="50" fill={paint('metal')}/>
    <ellipse rx="115" ry="48" fill="#221713"/>
    {/* The two halves echo the two data stores in Unified DB’s mark. */}
    <g transform="scale(1 .424) rotate(-28)">
      <path d="M-3 -109A109 109 0 0 0 -3 109Z" fill={paint('clay')} stroke="#ffb689" strokeWidth="2"/>
      <path d="M3 -109A109 109 0 0 1 3 109Z" fill={paint('amber')} stroke="#ffdcaa" strokeWidth="2"/>
      {[86,92,98].map(r=><circle key={r} r={r} fill="none" stroke="#fff4db" opacity=".36"/>)}
      <path d="M-46 -22L-70 0L-46 22M46 -22L70 0L46 22M32 -28L-32 28"
        fill="none" stroke="white" strokeWidth="8" strokeLinejoin="round" strokeLinecap="round"/>
    </g>
  </>;
}

function Schema({paint}: {paint: Paint}) {
  return <g transform="matrix(.94 -.4 0 1 57 189)">
    <rect x="-10" y="-6" width="222" height="209" rx="16" fill={paint('graphite')}/>
    <rect x="-6" y="-4" width="222" height="209" rx="16" fill={paint('metal')}/>
    <rect width="222" height="209" rx="16" fill={paint('enamel')} stroke="white" strokeWidth="2"/>
    <path d="M1 30H221" stroke="#d8ccc0"/>
    {[0,1,2].map(i=><circle key={i} cx={16+i*11} cy="15" r="3" fill={i===0?'#d46540':'#c2b8b1'}/>)}
    <g strokeLinecap="round">
      <path d="M93 15h40M189 15h16" stroke="#c8bdb5" strokeWidth="4"/>
      <path d="M21 54h58M90 54h34" stroke="#3c3432" strokeWidth="8"/>
      <path d="M189 47l-7 7 7 7M201 47l7 7 -7 7" fill="none" stroke="#da6d48" strokeWidth="3"/>
    </g>
    <rect x="11" y="154" width="200" height="38" rx="6" fill="#ffdfc9"/>
    <path d="M14 74H208M14 114H208" stroke="#dbd2c9"/>
    <g fill="none" strokeLinecap="round" strokeWidth="5">
      <path d="M53 94h27M53 134h49M53 173h35" stroke="#554741"/>
      <path d="M146 94h25M146 134h25M146 173h38" stroke="#ad583a"/>
    </g>
    <g fill="none" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M28 128l-3 13M35 128l-3 13M23 132H37M22 137H36" stroke="#706561"/>
      <circle cx="32" cy="91" r="4.5" stroke="#706561"/>
      <path d="M29 94l-7 7h4m-1 -3h4" stroke="#706561"/>
      <path d="M23 173h13M29.5 166.5v13" stroke="#bd4e23" strokeWidth="3.5"/>
    </g>
    <circle cx="219" cy="173" r="6" fill="#d75d2c" stroke="#ffe8c8" strokeWidth="2"/>
  </g>;
}

export function UnifiedArt({base}: {base:string}) {
  const id = useId();
  const paint = (name: string) => `url(#${id}${name})`;
  return <svg className="project-artwork" viewBox="0 0 620 496" aria-hidden focusable="false">
    <Materials id={id} paint={paint}/>
    <rect width="620" height="496" fill={paint('grid')} mask={paint('mask')}/>
    <ellipse cx="375" cy="371" rx="220" ry="96" fill={paint('shade')}/>
    <ellipse cx="380" cy="357" rx="186" ry="77" fill={paint('shade')}/>
    <ellipse cx="164" cy="369" rx="155" ry="34" transform="rotate(-19 164 369)" fill={paint('shade')}/>
    <ellipse cx="488" cy="428" rx="105" ry="26" transform="rotate(-14 488 428)" fill={paint('shade')}/>
    <g transform="translate(379 338)">
      <Disk kind="base" paint={paint}/>
      <g className="udb-art-middle">
        <g transform="translate(0 -100)"><Disk kind="middle" paint={paint}/></g>
        <g className="udb-art-lid">
          <g transform="translate(0 -200)">
            <Disk kind="top" paint={paint}/>
            <Cover paint={paint}/>
          </g>
        </g>
      </g>
    </g>
    <g className="udb-art-wire" fill="none">
      <path d="M263 274C298 261 267 312 303 320" stroke="#463830" strokeWidth="7"/>
      <path d="M263 273C298 260 267 311 303 319" stroke="#f9eadd" strokeWidth="3"/>
      <circle cx="303" cy="320" r="5" fill="#ffecbb" stroke="#462f21" strokeWidth="2"/>
    </g>
    <Schema paint={paint}/>
    <g className="udb-art-tile">
      <g transform="matrix(.95 -.32 0 1 461 307)">
        <rect x="-9" y="-6" width="123" height="124" rx="25" fill={paint('metal')} stroke="#b8a492"/>
        <rect x="-4" y="-3" width="123" height="124" rx="25" fill={paint('enamel')}/>
        <rect width="123" height="124" rx="25" fill={paint('enamel')} stroke="white" strokeWidth="2"/>
        <image href={href(base,'/brands/unified-db.svg')} x="-1" y="-7" width="125" height="125"/>
      </g>
    </g>
  </svg>;
}
