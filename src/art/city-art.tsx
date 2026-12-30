import { useId } from 'react';

type City = 'Surat' | 'Mumbai';
const range = (length: number) => Array.from({ length }, (_, i) => i);

// The skyline is a set of stepped outlines with a second, sunlit face.
// All variation is deterministic so the static and hydrated drawings agree.
function Skyline({ hazy, shift, id }: { hazy?: boolean; shift: number; id: string }) {
  const blocks = range(hazy ? 56 : 32).map(i => {
    const x = i * (hazy ? 17 : 30) - 12;
    const w = hazy ? 11 + (i * 13) % 15 : 18 + (i * 7) % 23;
    const height = 18 + (i * 29 + shift) % (hazy ? 62 : 49)
      + (x < 165 || x > 720 ? 16 + (i * 13) % 45 : 0);
    const y = 218 - height;
    const roof = 4 + (i * 7) % 11;
    return {
      outline: `M${x} 218V${y}h4v-${roof}h${w-9}v${roof}h5V218Z`,
      face: `M${x+1} 218V${y}h${Math.round(w*.66)}V218Z`,
    };
  });
  return <g fill={hazy ? '#d4bca8' : '#807972'}>
    <path d={blocks.map(b=>b.outline).join('')}/>
    <path d={blocks.map(b=>b.face).join('')} fill={hazy ? '#e6cdb3' : '#a39a8d'}/>
    {!hazy && <path d={blocks.map(b=>b.face).join('')} fill={`url(#${id}-windows)`}/>}
  </g>;
}

function TapiBridge() {
  // The Tapi bridge has two pylons with ten fan stays on each side.
  const stays = range(10).map(i=>`M4 ${48+4*i}L${174-15*i} 170`).join('');
  return <g fill="#252629">
    {[250, 632].map(x=><g key={x} transform={`translate(${x} 0)`}>
      {[-1,1].map(side=><g key={side} transform={`scale(${side} 1)`}>
        <path d={stays} stroke="#fff5d9" strokeWidth="3" opacity=".5"/>
        <path d={stays} stroke="#383332" strokeWidth="1.6"/>
      </g>)}
      <path d="M-12 176L-7 38L0 33L7 38L12 176Z"/>
      <path d="M-4 38L0 33L7 38L12 176H-2Z" fill="#5e5b56"/>
      <path d="M-4 38L0 33L2 172H-2Z" fill="#e8d9bd"/>
      <path d="M4 45V82" stroke="#ff7228" strokeWidth="2"/>
      <path d="M-23 181L-12 194V227H12V194L23 181Z"/>
      <path d="M-9 188H-3V224H-9Z" fill="#797368"/>
      <path d="M-19 226H19V231H-19Z"/>
      <path stroke="#2b2c2c" strokeWidth="3" opacity=".6"
        d="M-16 232H22M-25 236H14M-12 240H12M-20 244H18M-9 249H15M-12 255H5M-3 261H12M-9 268H5M-2 279H7"/>
    </g>)}
    {[35, 848].map(x=><path key={x} transform={`translate(${x} 0)`} d="M-17 180L-7 193V225H7V193L17 180Z"/>)}
    <path d="M0 171H900V182H0Z"/>
    <path d="M0 173H900" stroke="#ed9662" strokeWidth="2"/>
    <path d="M0 165H900M0 167H900" stroke="#2c2c2d"/>
    <path d="M0 169H900" stroke="#252629" strokeWidth="6" strokeDasharray="1.3 6"/>
    <path d={range(14).map(i=>`M${22+i*66} 171v-22l-7 -3h-4m11 3l7 -3h4`).join('')}
      stroke="#333436" strokeWidth="1.45" fill="none"/>
    <path d="M114 162h23l3 4h-26ZM356 166l5-6h14l7 6ZM502 166v-8h32l3 8ZM767 166l3-5h15l6 5Z"/>
    <path d="M502 164h34M115 165h22" stroke="#e88140" strokeWidth="2"/>
  </g>;
}

function Gateway({ id }: { id: string }) {
  return <g transform="translate(600 222)" fill="#29282a">
    <defs>
      <g id={`${id}-tower`}>
        <path d="M-12 0V-113H12V0Z"/>
        <path d="M-15-112h30v-5h-30ZM-12-118v-12h24v12Z"/>
        <path d="M-10-119v-9M-5-119v-9M0-119v-9M5-119v-9M10-119v-9"
          stroke="#d7bc98" strokeWidth="2"/>
        <path d="M-14-130v-3h3q0-7 9-12l2-12 2 12q9 5 9 12h3v3Z"/>
        <path d="M-9-134q2-7 8-9q-4 3-4 9Z" fill="#dd9d69"/>
        <path d="M-9-111H-5V-6H-9ZM-2-111H6V-6H-2Z" fill="#554a44"/>
        <path d="M-12-114H12M-13-95H13M-12-36H12M-13-15H13" stroke="#d19a64" strokeWidth="1.6"/>
        <path d="M-13-91H13M-13-32H13M-13-11H13" stroke="#201e20" strokeWidth="4"/>
        <path d="M-12-92V-17" stroke="#e0aa70" strokeWidth="2"/>
      </g>
    </defs>
    <path d="M-126 0V-99H-54V-127H54V-99H126V0H40V-52Q40-76 0-96Q-40-76-40-52V0Z"
      fillRule="evenodd"/>
    <path d="M-51-9V-113H51V-9H45V-50Q45-82 0-102Q-45-82-45-50V-9Z" fill="#716252"/>
    <path d="M-46-13V-54Q-46-82 0-104Q46-82 46-54V-13M-51-8V-113H51V-8"
      fill="none" stroke="#e0ad76" strokeWidth="2"/>
    <path d="M-62-127H62V-134H-62Z"/>
    <path d="M-58-134H58" stroke="#312c2a" strokeWidth="9" strokeDasharray="6 3"/>
    <path d="M-54-121H54" stroke="#d1a779" strokeWidth="5" strokeDasharray="2 5"/>
    <path d="M-127-101H-60M60-101H127" stroke="#252629" strokeWidth="5" strokeDasharray="5 3"/>
    {[-1,1].map(side=><g key={side} transform={`scale(${side} 1)`}>
      <path d="M72-92H112V-12H72Z" fill="#796450"/>
      <path d="M76-16V-73L92-85L108-73V-16Z" stroke="#dbab76" strokeWidth="2"/>
      <path d="M81-24V-50Q81-56 92-63Q103-56 103-50V-24Z" fill="#cfaa7d"/>
      <path d="M85-20V-49Q85-54 92-58Q99-54 99-49V-20Z" fill="#423b36"/>
      <path d="M77-22H106M77-67H106" stroke="#b28354" strokeWidth="3"/>
      <circle cx="34" cy="-92" r="6" stroke="#d4a572" strokeWidth="2"/>
      <use href={`#${id}-tower`} transform="translate(120 0) scale(.82 .83)"/>
      <use href={`#${id}-tower`} x="60"/>
    </g>)}
    <path d="M-160-5H150V1H-160ZM-170 1H163V7H-170Z"/>
    <path stroke="#252629" strokeWidth="3" opacity=".54"
      d="M-148 9H140M-122 13H-64M-84 18H-45M-126 23H-59M-124 30H-74M-62 36H-38M39 14H128M52 19H114M44 23H86M64 28H130M49 35H81M94 40H117"/>
  </g>;
}

function Harbour({ id }: { id: string }) {
  return <g>
    <g fill="#585453">
      <path d="M14 216V149H43V132H64V147H88V119H127V147H160V132H175V148H207V216Z"/>
      <path d="M15 213V152H206V213Z" fill={`url(#${id}-hotel)`}/>
      <path d="M87 124v-10h41v10ZM92 113V99H123V113Z"/>
      <path d="M96 111V101M103 111V101M110 111V101M117 111V101" stroke="#eaca9a" strokeWidth="3"/>
      <path d="M89 99Q85 81 105 73L107 57L110 73Q129 81 126 99Z" fill="#a85131"/>
      <path d="M92 95Q92 83 105 76Q99 80 98 95Z" fill="#f68c48"/>
      <path d="M86 99H130M85 124H131M48 124H59M162 124H173" stroke="#393130" strokeWidth="4"/>
      {[53,168].map(x=><path key={x} transform={`translate(${x} 0)`}
        d="M-9 134V121Q-10 113-2 108L0 96L2 108Q10 113 9 121V134Z"/>)}
    </g>
    <path d="M0 208H236V214H403V211H439V208H454V211H900V225H0Z" fill="#323235"/>
    <path d="M0 215H900" stroke="#f0bd84" strokeDasharray="3 7" strokeWidth="2"/>
    <Gateway id={id}/>
    <g fill="#202226">
      <g className="city-sail">
        <path d="M168 254H262L251 264H183Z"/>
        <path d="M212 254V173" stroke="#252629" strokeWidth="2"/>
        <path d="M208 183V249H172Z" fill="#fff2d4"/>
        <path d="M217 196L250 249H217Z" fill="#b8a991"/>
        <path d="M211 171l-16 4 16 4Z" fill="#ff661a"/>
        <path d="M183 267h69M192 271h39M196 275h48M204 279h21M217 284h8" stroke="#24272a" strokeWidth="2.5"/>
      </g>
      <g className="city-ferry">
        <path d="M726 248H846L826 257H737ZM745 247V232H814L824 247ZM740 232H815V229H740Z"/>
        <path d="M748 239H815" stroke="#f2d5aa" strokeWidth="6" strokeDasharray="8 4"/>
        <path d="M770 229V211L790 228" fill="none" stroke="#252629" strokeWidth="2"/>
        <path d="M731 250H832" stroke="#ff7630" strokeWidth="2"/>
        <path d="M744 259h86M737 264h59M807 264h23M751 269h54M780 274h18" stroke="#24272a" strokeWidth="2.5"/>
      </g>
    </g>
  </g>;
}

export function CityArt({ city }: { city: City }) {
  const id = useId();
  const surat = city === 'Surat';
  const sun = surat ? 520 : 330;
  const paint = (name: string) => `url(#${id}-${name})`;
  return <svg className="city-art" viewBox="0 0 900 300" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id={`${id}-sky`} x2="0" y2="1">
        <stop stopColor="#f8f4eb"/><stop offset="1" stopColor="#f6d5b0"/>
      </linearGradient>
      <linearGradient id={`${id}-water`} x2="0" y2="1">
        <stop stopColor="#c2aba0"/><stop offset=".24" stopColor="#807c79"/><stop offset="1" stopColor="#363a3e"/>
      </linearGradient>
      <pattern id={`${id}-windows`} width="8" height="9" patternUnits="userSpaceOnUse">
        <path d="M1 0h4v5H1Z" fill="#6d6965"/>
      </pattern>
      <pattern id={`${id}-hotel`} width="11" height="14" patternUnits="userSpaceOnUse">
        <path d="M2 10V5Q2-1 8 4V10Z" fill="#dec198"/>
        <path d="M0 12H11" stroke="#b49572"/>
      </pattern>
    </defs>
    <path d="M0 0H900V222H0Z" fill={paint('sky')}/>
    <circle cx={sun} cy="119" r="71" fill="#ff671d"/>
    <g transform={`translate(${sun} 0)`}>
      <path fill="#fff8e5" opacity=".64" d="M-296 95L-119 91L-34 93L-96 95ZM-172 104L-61 100L-5 104ZM27 124L131 121L343 124ZM49 83L167 79L206 81Z"/>
      <path fill="#363332" d="M-131 44q8-3 14 1q7-6 16-5q-10 2-16 9q-4-4-14-5ZM-94 30q7-2 11 2q6-5 11-4q-5 1-11 7q-4-4-11-5ZM-81 54q5 0 8 2q4-3 9-3q-4 1-9 6q-4-4-8-5Z"/>
    </g>
    <Skyline hazy shift={surat?23:8} id={id}/>
    <Skyline shift={surat?10:37} id={id}/>
    <path d="M0 219V196Q16 184 29 194Q38 173 57 190Q71 185 79 199L128 203L143 193L155 202L175 198L214 203L260 201L281 205L318 199L338 201L374 195L422 203L442 200L474 205L510 200L560 208L613 200L681 196L711 204L741 191L775 200Q798 178 820 192Q846 167 866 187Q883 181 900 184V219Z" fill="#464546"/>
    <path d="M0 217H900V300H0Z" fill={paint('water')}/>
    <path d={range(124).map(i=>`M${(i*127)%938-46} ${219+(i*31)%83}h${5+(i*37)%56}`).join('')}
      stroke="#ffedcc" strokeWidth="1.5" opacity=".42"/>
    <path d={range(69).map(i=>`M${(i*177)%929-39} ${220+(i*37)%84}h${8+(i*27)%65}`).join('')}
      stroke="#25272a" strokeWidth="2" opacity=".56"/>
    <g transform={`translate(${sun} 0)`}>
      <path d="M-54 218H54L15 300H-20Z" fill="#ff8d45" opacity=".19"/>
      <path className="city-ripples" d={range(25).map(i=>`M${(i*13)%39-59+i} ${219+i*3.3}h${74-2*i}`).join('')}
        stroke="#ff8d45" strokeWidth="2.5" strokeDasharray="11 4 32 3 17 1 2 4"/>
      <path d="M-20 224h51M-36 235h42M-28 253h35M-3 264h22M-16 276h29M4 297h12" stroke="#ffedc5" strokeWidth="2"/>
    </g>
    {surat ? <TapiBridge/> : <Harbour id={id}/>}
  </svg>;
}
