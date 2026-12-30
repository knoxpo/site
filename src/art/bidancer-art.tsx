import { href } from '@/data/routes';

export function BidancerArt({base}:{base:string}) {
  return <svg className="project-artwork" viewBox="0 0 620 496" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="bd-frame" x2="0.4" y2="1">
        <stop stopColor="#707077"/><stop offset=".12" stopColor="#27272c"/>
        <stop offset=".75" stopColor="#131418"/><stop offset="1" stopColor="#414148"/>
      </linearGradient>
      <linearGradient id="bd-card" x2=".6" y2="1">
        <stop stopColor="white"/><stop offset=".65" stopColor="#fffdf9"/><stop offset="1" stopColor="#f3eee7"/>
      </linearGradient>
      <linearGradient id="bd-box" x2=".2" y2="1"><stop stopColor="#ff9442"/><stop offset="1" stopColor="#fa5709"/></linearGradient>
      <linearGradient id="bd-side" x2=".8" y2=".8"><stop stopColor="#ef661c"/><stop offset="1" stopColor="#c83903"/></linearGradient>
      <linearGradient id="bd-tape"><stop stopColor="#ffcd88"/><stop offset="1" stopColor="#ffa24f"/></linearGradient>
      <filter id="bd-blur" x="-50%" y="-100%" width="200%" height="300%"><feGaussianBlur stdDeviation="11"/></filter>
      <pattern id="bd-print" width="4" height="4" patternUnits="userSpaceOnUse">
        <path d="M1 0v4" stroke="white" strokeOpacity=".12"/>
      </pattern>
    </defs>
    <g stroke="#bc764e" strokeDasharray="2 6" opacity=".45" strokeLinecap="round">
      {[0,1,2,3].map(i=><path key={i} d="M15 327l332 -140L601 301M75 318l224 102L598 290" transform={'translate(0 '+(i*20)+')'}/>)}
    </g>
    <path d="M83 322L350 215 551 342 272 453Z" fill="#332419" opacity=".23" filter="url(#bd-blur)"/>
    <g transform="matrix(1 -.35 0 1 118 126)">
      <rect x="-9" y="6" width="275" height="294" rx="22" fill="url(#bd-frame)"/>
      <rect width="275" height="294" rx="22" fill="#25262a" stroke="#656566" strokeWidth="1.8"/>
      <rect x="14" y="15" width="247" height="263" rx="12" fill="url(#bd-card)"/>
      <image href={href(base,'/brands/bidancer-wordmark.svg')} x="35" y="39" width="130" height="19"/>
      <path d="M36 78H239" stroke="#dfdcd6" strokeWidth="2"/>
      {[0,1,2].map(i=><g key={i} transform={'translate(35 '+(90+i*45)+')'}>
        <rect width="34" height="34" rx="7" fill="#fee4cc"/>
        <path d="M9 14l8 -4 8 4v8l-8 4-8-4ZM9 14l8 4 8-4M17 18v8" stroke="#b35324" strokeWidth="1.7" strokeLinejoin="round"/>
        <path d={'M49 10h'+(65+i%2*18)+'M180 10h19'} stroke="#313139" strokeLinecap="round" strokeWidth="6"/>
        <path d={'M49 24h'+(102-i*19)} stroke="#bbb8b3" strokeLinecap="round" strokeWidth="5"/>
      </g>)}
      <path d="M36 230H239" stroke="#dfdcd6" strokeWidth="2"/>
      <path d="M40 252h61" stroke="#ff7221" strokeWidth="9" strokeLinecap="round"/>
    </g>
    <g className="bd-stamp">
      <g transform="matrix(1 -.35 0 1 96 126)">
        <path d="M-5 -45L39 -28V4Q39 38 -5 57Q-49 38 -49 4V-28Z" fill="#b83e04"/>
        <path d="M0 -50L44 -33V0Q44 34 0 53Q-44 34 -44 0V-33Z" fill="url(#bd-box)" stroke="#ffb783" strokeWidth="2"/>
        <path d="M-19 0L-5 14 20 -14" pathLength="1" className="bd-tick" stroke="white" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round"/>
      </g>
    </g>
    <g transform="translate(412 307)" strokeLinejoin="round">
      <path d="M-137 -25L0 -89 137 -25 0 39Z" fill="#ffac64"/>
      <path d="M-137 -25V89L0 153V39Z" fill="url(#bd-box)"/>
      <path d="M0 39V153L137 89V-25Z" fill="url(#bd-side)"/>
      <path d="M-137 -25V89L0 153 137 89V-25L0 39Z" fill="url(#bd-print)"/>
      <path d="M-84 -50L-54 -64L83 0 53 14Z" fill="url(#bd-tape)"/>
      <path d="M53 14L83 0V42L78 41L73 47L68 46L63 52L58 51L53 56Z" fill="#faa558"/>
      <path d="M-137 -25L0 39 137 -25M0 39V153" stroke="#ffc888" strokeWidth="1.7"/>
      <g transform="matrix(1 .467 0 1 -118 14)">
        <rect width="96" height="63" rx="5" fill="#fffdf7"/>
        <image href={href(base,'/brands/bidancer.svg')} x="8" y="8" width="23" height="24"/>
        <path d="M40 14H83M40 23H69" stroke="#575352" strokeWidth="4" strokeLinecap="round"/>
        <path d="M10 46h75" stroke="#232226" strokeWidth="16" strokeDasharray="2 2 3 2 1 3 4 3 1 2 1 3"/>
      </g>
      <path d="M91 94l30 -14M98 85V65l-6 9M98 65l6 4M115 77V57l-6 9M115 57l6 4" stroke="#fff4e1" strokeWidth="3"/>
    </g>
  </svg>;
}
