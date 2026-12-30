import { useId } from 'react';
import { href } from '@/data/routes';

const finishes = {
  graphite: ['#445253', '#223335', '#1b282a', '#0e191a'],
  glass: ['#fff', '#f2faf7', '#e4eeeb'],
  rim: ['#5f716d', '#c4d1ce', '#ffffff', '#748380', '#dce8e5', '#96a5a1', '#f3f9f8'],
  ink: ['#63716e', '#151c1e', '#0f191b', '#69817c', '#233436'],
  jade: ['#b5ffe0', '#40c99f', '#238565', '#a0f9dc', '#326b59', '#87efcd'],
  enamel: ['#fff', '#fff', '#f4faf7'],
};

type Paint = (name: string) => string;

function Materials({ id, fill }: { id: string; fill: Paint }) {
  return <defs>
    {Object.entries(finishes).map(([name, colors]) =>
      <linearGradient key={name} id={id+name} x2=".6" y2="1">
        {colors.map((color,i) => <stop key={i} offset={i/(colors.length-1)} stopColor={color}/>)}
      </linearGradient>
    )}
    <radialGradient id={id+'glow'}>
      <stop stopColor="#24d9a6" stopOpacity=".4"/><stop offset="1" stopColor="#24d9a6" stopOpacity="0"/>
    </radialGradient>
    <radialGradient id={id+'shade'}>
      <stop stopColor="#142522" stopOpacity=".32"/><stop offset="1" stopColor="#142522" stopOpacity="0"/>
    </radialGradient>
    <radialGradient id={id+'fade'}>
      <stop offset=".24" stopColor="white"/><stop offset="1" stopColor="white" stopOpacity="0"/>
    </radialGradient>
    <mask id={id+'mask'}><rect width="620" height="496" fill={fill('fade')}/></mask>
    <pattern id={id+'grid'} width="90" height="40" patternUnits="userSpaceOnUse" x="40" y="6">
      <path d="M0 0L90 40M0 40L90 0" stroke="#5a877d" strokeWidth=".7" strokeDasharray="2 3"/>
      <path d="M41 20h8m-4 -4v8" stroke="#487167"/>
    </pattern>
    <pattern id={id+'dots'} width="10" height="10" patternUnits="userSpaceOnUse">
      <circle cx="5" cy="5" r=".9" fill="#63968c"/>
    </pattern>
    <pattern id={id+'grain'} width="2" height="2" patternUnits="userSpaceOnUse">
      <path d="M0 0V2" stroke="#fff" strokeOpacity=".12" strokeWidth=".5"/>
    </pattern>
  </defs>;
}

// The same connected nodes appear inside a browser and a desktop window.
function Graph({ dark, fill }: { dark: boolean; fill: Paint }) {
  const accent = dark ? '#67f4d3' : '#087867';
  const text = dark ? '#d1e9e4' : '#37524d';
  const joint = dark ? '#163530' : '#f6fffc';
  const wire = 'M35 68C69 68 54 26 92 26S122 68 154 68H176';
  return <g transform="translate(24 46)">
    <circle cx="8" cy="8" r="8" fill={accent}/>
    <path d="M27 8h55M194 8h19" stroke={text} strokeWidth="5" strokeLinecap="round"/>
    <g transform="translate(0 29)">
      <rect width="222" height="135" rx="10" fill={dark ? '#091817' : '#d8f6ea'}/>
      <rect width="222" height="135" rx="10" fill={fill('dots')} opacity=".45"/>
      <ellipse cx="98" cy="68" rx="94" ry="66" fill={fill('glow')}/>
      <g fill="none" stroke={accent} strokeWidth="2.5">
        <path d="M35 68H176M35 68C65 68 58 109 92 109S120 68 154 68" opacity=".62"/>
        <path d={wire}/>
        <path className="joinbud-flow" d={wire} stroke={dark ? '#fff' : '#6bffd9'} pathLength="1" strokeLinecap="round"/>
      </g>
      <circle cx="35" cy="68" r="20" fill={accent} opacity=".14"/>
      <circle cx="35" cy="68" r="11" fill={accent}/>
      <circle cx="35" cy="68" r="5" fill={joint}/>
      {[26,68,109].map(y => <g key={y}>
        <rect x="80" y={y-12} width="24" height="24" rx="6" fill={joint} stroke={accent} strokeWidth="2"/>
        <circle cx="92" cy={y} r="4" fill={y === 26 ? '#fb7185' : accent}/>
      </g>)}
      <rect x="165" y="51" width="34" height="34" rx="10" fill={accent}/>
      <path d="M174 68l6 6 11 -12" fill="none" stroke={joint} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"/>
    </g>
    <path d="M3 182h45m15 0h24m92 0h39" stroke={text} strokeWidth="5" opacity=".62" strokeLinecap="round"/>
  </g>;
}

function Window({ browser, fill }: { browser: boolean; fill: Paint }) {
  const dark = browser;
  const rim = fill(dark ? 'ink' : 'rim');
  return <g transform={browser ? 'matrix(.92 -.4 0 1 54 155)' : 'matrix(.92 .4 0 1 318 47)'}>
    {[8,5,2].map(i =>
      <rect key={i} x={browser ? -i : i} y={-i*.7} width="270" height="248" rx="15" fill={rim}
        stroke={dark ? '#495b59' : '#a2b8b2'}/>
    )}
    <rect width="270" height="248" rx="15" fill={fill(dark ? 'graphite' : 'glass')} stroke={dark ? fill('rim') : '#fff'} strokeWidth="2"/>
    <rect width="270" height="248" rx="15" fill={fill('grain')}/>
    <path d="M1 33H269" stroke={dark ? '#69827a' : '#bdd2cf'}/>
    {browser ? <>
      {['#fb7185','#f6d37c','#5ed8b9'].map((color,i) =>
        <circle key={color} cx={16+i*13} cy="16" r="3.5" fill={color}/>
      )}
      <rect x="66" y="7" width="168" height="18" rx="9" fill="#0a1719" fillOpacity=".65"/>
      <g fill="none" stroke="#acc8c4" strokeWidth="1.5" strokeLinecap="round">
        <path d="M76 15h6v5h-6zM77 15v-2a2 2 0 0 1 4 0v2M248 12h10m-10 4h10m-10 4h10"/>
        <path d="M96 16h51" strokeWidth="3.5" opacity=".48"/>
      </g>
    </> : <>
      <rect x="14" y="10" width="13" height="13" rx="3" fill="#159776"/>
      <path d="M36 16h48" stroke="#78958f" strokeWidth="4" strokeLinecap="round"/>
      <path d="M209 17h9m9 -4h8v8h-8zM246 13l8 8m0 -8 -8 8" stroke="#344b49" strokeWidth="1.7" fill="none"/>
    </>}
    <Graph dark={dark} fill={fill}/>
  </g>;
}

function Terminal({ fill }: { fill: Paint }) {
  return <g transform="matrix(.92 -.4 0 1 75 351)">
    {[-6,-3].map(x => <rect key={x} x={x} y={x*.7} width="163" height="98" rx="11" fill={fill('ink')} stroke="#435452"/>)}
    <rect width="163" height="98" rx="11" fill={fill('graphite')} stroke={fill('rim')} strokeWidth="1.6"/>
    <path d="M0 21H163" stroke="#526461"/>
    {[14,23,32].map(x => <circle key={x} cx={x} cy="11" r="2.2" fill="#aed6c9"/>)}
    <g strokeLinecap="round" strokeWidth="3.5" fill="none">
      <path d="M16 36l6 5 -6 5M16 75l6 5 -6 5" stroke="#6cf0c5"/>
      <path d="M31 41h34m11 0h55M75 55h21" stroke="#e9f5f0"/>
      <path d="M31 55h33M46 68h32" stroke="#6b9d94"/>
      <path d="M107 55h31" stroke="#fb7185"/>
      <path className="joinbud-cursor" d="M30 85h10" stroke="#6cf0c5"/>
    </g>
  </g>;
}

export function JoinBudArt({ base }: { base: string }) {
  const id = useId();
  const fill = (name: string) => 'url(#' + id + name + ')';
  return <svg className="project-artwork" viewBox="0 0 620 496" aria-hidden>
    <Materials id={id} fill={fill}/>
    <rect width="620" height="496" fill={fill('grid')} mask={fill('mask')}/>
    <ellipse cx="181" cy="370" rx="181" ry="37" fill={fill('shade')} transform="rotate(-23 181 370)"/>
    <ellipse cx="445" cy="370" rx="181" ry="37" fill={fill('shade')} transform="rotate(23 445 370)"/>
    <ellipse cx="157" cy="425" rx="116" ry="24" fill={fill('shade')} transform="rotate(-23 157 425)"/>
    <ellipse cx="341" cy="413" rx="124" ry="29" fill={fill('shade')}/>
    <Window browser fill={fill}/>
    <Window browser={false} fill={fill}/>
    <ellipse cx="184" cy="336" rx="127" ry="52" fill={fill('shade')} transform="rotate(-23 184 336)"/>
    <g className="joinbud-terminal"><Terminal fill={fill}/></g>
    <g className="joinbud-tile">
      <ellipse cx="342" cy="340" rx="131" ry="85" fill={fill('shade')} transform="rotate(-10 342 340)"/>
      <g transform="matrix(.98 -.18 0 1 248 249)">
        {[-11,-7,-3].map(x => <rect key={x} x={x} y={x*.65} width="150" height="150" rx="36" fill={fill('jade')} stroke="#70b8a3"/>)}
        <rect width="150" height="150" rx="36" fill={fill('enamel')} stroke="white" strokeWidth="2"/>
        <image href={href(base, '/brands/joinbud.svg')} width="148" height="148" x="1" y="-2"/>
      </g>
    </g>
  </svg>;
}
