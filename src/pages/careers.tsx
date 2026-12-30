import { useEffect, useRef } from 'react';
import type { AnimationItem } from 'lottie-web';
import { observeAfterOpening } from '@/app/opening';
import { ArrowDown, ArrowRight, ArrowUpRight, ChevronDown, Cpu, GitBranch, Mail, MessagesSquare } from 'lucide-react';
import { contacts } from '@/data/content';
import { auris, joinbud } from '@/data/projects';
import { href, linkProps } from '@/data/routes';
import { Link } from '@/components/link';

// Each editor stroke has the same position in Lottie and the static SVG.
const code = [
  [4, 6, 25, true], [35, 6, 58], [99, 6, 18],
  [17, 20, 36], [59, 20, 24, true], [89, 20, 45],
  [17, 34, 24, true], [47, 34, 59],
  [29, 48, 50], [85, 48, 24, true], [115, 48, 27],
  [17, 62, 30], [4, 76, 15, true],
] as const;

function editorFrames() {
  const fixed = (k: number | number[]) => ({ a: 0, k });
  return {
    v: '5.13.0', fr: 30, ip: 0, op: 64, w: 150, h: 82, assets: [],
    layers: code.map(([x, y, length, accent], i) => ({
      ind: i + 1, ty: 4, ip: 0, op: 64, sr: 1, st: 0,
      ks: {
        p: fixed([x, y, 0]), a: fixed([0, 0, 0]), r: fixed(0), o: fixed(100),
        s: { a: 1, k: [0, 100].map((scale, step) => ({
          t: i * 4 + step * 8, s: [scale, 100, 100], i: { x: [.12], y: [.95] }, o: { x: [.23], y: [.15] },
        })) },
      },
      shapes: [
        { ty: 'rc', p: fixed([length / 2, 0]), s: fixed([length, 5]), r: fixed(2.5) },
        { ty: 'fl', c: fixed(accent ? [1, .42, .12, 1] : [.2, .21, .23, 1]), o: fixed(100) },
      ],
    })),
  };
}

function Editor() {
  const host = useRef<SVGGElement>(null);
  useEffect(() => {
    const node = host.current!;
    const desk = node.closest('.careers-desk')!;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    let player: AnimationItem | undefined;
    let disposed = false;
    let loading = false;
    let visible = false;

    async function play() {
      if (!visible || reduce.matches || loading || disposed) return;
      if (player) {
        if (player.isPaused) player.goToAndPlay(0, true);
        return;
      }
      loading = true;
      try {
        const { default: lottie } = await import('lottie-web/build/player/lottie_light');
        if (disposed || reduce.matches || !visible) return;
        player = lottie.loadAnimation({
          container: node, renderer: 'svg', animationData: editorFrames(), loop: false, autoplay: true,
        });
        node.setAttribute('data-ready', '');
      } catch {
        // The same vector illustration is usable without the optional animation.
      } finally {
        loading = false;
      }
    }
    function sync() {
      if (visible && !reduce.matches) void play();
      else player?.goToAndStop(63, true);
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    const stopObserving = observeAfterOpening(observer, node);
    reduce.addEventListener('change', sync);
    desk.addEventListener('pointerenter', play);
    return () => {
      disposed = true;
      stopObserving();
      desk.removeEventListener('pointerenter', play);
      reduce.removeEventListener('change', sync);
      player?.destroy();
    };
  }, []);

  return <g transform="matrix(.96 -.32 .115 .98 30 184)">
    <g className="desk-window">
      <rect width="186" height="132" rx="10" y="8" fill="#101214" opacity=".14"/>
      <rect width="186" height="132" rx="10" fill="#fffefa" stroke="#292a2c" strokeWidth="1.6"/>
      <path d="M0 29H186" stroke="#d6d4d0"/>
      {[15, 26, 37].map(x => <circle key={x} cx={x} cy="15" r="3" fill={x === 15 ? '#ff6b1e' : '#c9c7c3'}/>)}
      <path d="M147 10L141 15L147 20M163 10L169 15L163 20M157 8L153 22" stroke="#202226" strokeWidth="2" fill="none"/>
      <svg x="14" y="40" width="150" height="82" viewBox="0 0 150 82">
        <g ref={host} />
        <g>{code.map(([x, y, width, accent], i) =>
          <rect key={i} x={x} y={y - 2.5} width={width} height="5" rx="2.5" fill={accent ? '#ff6b1e' : '#33363b'}/>
        )}</g>
      </svg>
    </g>
  </g>;
}

const array = (n: number) => Array.from({ length: n }, (_, i) => i);
const keyboard = [
  [...array(13).map(() => 1), 1.5],
  [1.5, ...array(13).map(() => 1)],
  [1.8, ...array(11).map(() => 1), 1.7],
  [2.25, ...array(10).map(() => 1), 2.25],
  [1, 1, 1.3, 1.3, 5.3, 1.3, 1.3, 1, 1],
];

function Laptop() {
  return <>
    <g transform="matrix(.96 -.32 .115 .98 118 132)">
      <rect x="-5" y="-4" width="320" height="204" rx="12" fill="url(#desk-metal)" stroke="#535557"/>
      <rect width="320" height="204" rx="12" fill="#191b1e" stroke="#0b0c0e"/>
      <rect x="10" y="11" width="300" height="179" rx="5" fill="url(#desk-glass)"/>
      <circle cx="160" cy="6" r="2" fill="#575b5d"/>
      <g transform="translate(208 95)" stroke="#fff2de" fill="none" opacity=".6">
        {array(4).map(i => <circle key={i} r={38 + i * 14} strokeDasharray={i % 2 ? '2 4' : 'none'} strokeWidth=".8"/>)}
        <path d="M-155 0H92M0 -84V95M-91 74L91 -74M-91 -74L91 74" strokeWidth=".8" strokeDasharray="3 4"/>
      </g>
      <g transform="translate(166 52) scale(.5)">
        <path id="careers-logo" d="M17 18H60L92 54Q110 31 127 8L169 0Q134 36 109 73L165 135H121L93 104Q80 128 72 154L1 171L71 79Z" fill="#fffaf1"/>
      </g>
      <path d="M23 23H42M23 30H67" strokeWidth="3" stroke="#ffe1b8" strokeLinecap="round"/>
      <path d="M287 170H299M293 164V176" stroke="#fff"/>
    </g>
    <g transform="matrix(.96 -.32 .78 .49 141.5 332)">
      <rect x="-8" y="10" width="320" height="175" rx="12" fill="url(#desk-edge)" stroke="#1a1c21"/>
      <rect width="320" height="175" rx="12" fill="url(#desk-metal)" stroke="#dbdcdd" strokeWidth="1.5"/>
      <rect x="25" width="270" height="5" rx="2" fill="#121316"/>
      <rect x="22" y="13" width="276" height="104" rx="6" fill="#17181c"/>
      {keyboard.map((keys, row) => <g key={row} transform={`translate(26 ${17 + 19.5 * row})`}>
        {keys.map((width, i) => <rect key={i} x={keys.slice(0, i).reduce((a,b) => a+b, 0) * 18.6}
          rx="2.8" width={width * 18.6 - 2} height="16" fill={row === 2 && i === keys.length - 1 ? '#ff762b' : '#303339'}
          stroke="#8a8a8e" strokeWidth=".7"/>)}
      </g>)}
      <rect x="106" y="122" width="108" height="47" rx="4" stroke="#49494b" fill="#a3a5aa" strokeWidth="1.4"/>
      <path d="M128 175H192" stroke="#4f5154" strokeWidth="4" strokeLinecap="round"/>
      {[14, 306].map(x => <path key={x} d={`M${x} 19V114`} stroke="#26272a" strokeWidth="7" strokeDasharray="1 2"/>)}
    </g>
    <path d="M164 356L183 368M188 371L198 377" stroke="#181a1d" strokeWidth="3.5" strokeLinecap="round"/>
  </>;
}

function Desk() {
  return <svg className="careers-desk" viewBox="0 0 640 460" aria-hidden="true">
    <defs>
      <linearGradient id="desk-glass" x2=".38" y2="1">
        <stop stopColor="#ff9a45"/><stop offset=".68" stopColor="#ff6416"/><stop offset="1" stopColor="#ed4800"/>
      </linearGradient>
      <linearGradient id="desk-metal" x2=".8" y2=".7">
        <stop stopColor="#a7a7a9"/><stop offset=".36" stopColor="#eeeef0"/><stop offset=".65" stopColor="#c9cacf"/><stop offset="1" stopColor="#88898e"/>
      </linearGradient>
      <linearGradient id="desk-edge">
        <stop stopColor="#191a1c"/><stop offset=".04" stopColor="#56595f"/><stop offset=".92" stopColor="#72747a"/><stop offset="1" stopColor="#17191b"/>
      </linearGradient>
      <linearGradient id="desk-mug">
        <stop stopColor="#d44809"/><stop offset=".4" stopColor="#ff6b1e"/><stop offset="1" stopColor="#ffac60"/>
      </linearGradient>
      <pattern id="desk-grid" width="24" height="24" patternUnits="userSpaceOnUse">
        <circle cx="12" cy="12" r="1" fill="#b4afa8"/>
      </pattern>
      <radialGradient id="desk-fade"><stop offset=".4" stopColor="white"/><stop offset="1" stopColor="white" stopOpacity="0"/></radialGradient>
      <mask id="desk-mask"><rect width="640" height="460" fill="url(#desk-fade)"/></mask>
      <filter id="desk-blur" x="-30%" y="-50%" width="160%" height="200%"><feGaussianBlur stdDeviation="9"/></filter>
    </defs>
    <rect width="640" height="460" fill="url(#desk-grid)" mask="url(#desk-mask)"/>
    <g fill="none" stroke="#a29d95" strokeWidth="1.2" strokeDasharray="3 5">
      <path d="M74 308L570 142M202 436L601 303M34 263L288 423M359 172L625 339"/>
    </g>
    <g fill="#251a11" opacity=".21" filter="url(#desk-blur)">
      <path d="M111 345L446 232L560 324L261 435Z"/>
      <ellipse cx="519" cy="239" rx="52" ry="16"/>
    </g>
    <Laptop/>
    <Editor/>
    <g transform="translate(548 150)">
      <path d="M36 26C92 2 80 70 38 67" stroke="#da4a03" strokeWidth="12" fill="none"/>
      <path d="M36 23C92 -1 80 67 38 64" stroke="#ff8939" strokeWidth="8" fill="none"/>
      <path d="M-45 0L-40 78C-38 101 38 101 40 78L45 0" fill="url(#desk-mug)"/>
      <ellipse rx="45" ry="19" fill="#ffdfc2"/>
      <ellipse rx="41" ry="15" fill="#c95523"/>
      <ellipse cy="4" rx="38" ry="11" fill="#392016"/>
      <path d="M-30 5Q-8 -7 23 1" fill="none" stroke="#96542e" strokeWidth="3" strokeLinecap="round"/>
      <g stroke="#a6968d" strokeWidth="2.5" fill="none" strokeLinecap="round">
        <path className="desk-steam" d="M-11 -28C4 -45 -30 -51 -15 -69"/>
        <path className="desk-steam" d="M7 -26C22 -43 -12 -59 10 -84"/>
      </g>
    </g>
    <g transform="matrix(.86 -.46 .8 .42 15 383)">
      <rect width="101" height="135" rx="5" y="9" fill="#373738"/>
      <rect width="101" height="135" rx="5" y="5" fill="#c5c3c0"/>
      <rect width="101" height="135" rx="5" fill="#fffef9" stroke="#a9a8a4" strokeWidth="1.6"/>
      {array(9).map(i => <path key={i} d={`M8 ${10 + i * 14}h-12`} stroke="#303235" strokeWidth="3" strokeLinecap="round"/>)}
      <path d="M21 18H68M21 29H81M21 38H60M21 111H81M21 120H47" stroke="#989694" strokeWidth="3"/>
      <path d="M20 51H83V98H20ZM20 64H83M36 64V98" stroke="#4d5357" strokeWidth="2" fill="none"/>
      <path d="M43 72H75V90H43Z" fill="#ff6b1e"/>
      <path d="M85 9L67 118L71 134L79 120L97 11Z" fill="#292d30"/>
      <path d="M88 9L70 119" stroke="#ff6b1e" strokeWidth="6"/>
    </g>
  </svg>;
}

function Keycaps() {
  return <svg viewBox="0 0 440 222" className="careers-keys" aria-hidden>
    <defs>
      <g id="careers-key">
        <rect x="-6" y="-6" width="84" height="84" rx="10" fill="#1d1e21" stroke="#3c3e40"/>
        <path d="M0 9V64Q0 74 10 74H65L84 59L15 -9Z" stroke="currentColor" fill="#292b2e"/>
        <rect x="13" y="-13" width="74" height="74" rx="9" stroke="currentColor"/>
      </g>
    </defs>
    <g transform="matrix(.88 -.4 .88 .4 25 120)" strokeWidth="1.4" fill="#202124" color="#606164">
      {array(6).map(i => <g key={i} transform={`translate(${i%3 * 92} ${Math.floor(i/3) * 92})`}>
        <use href="#careers-key" fill={i===1 ? '#ff7024' : undefined} color={i===1 ? '#ff9c65' : undefined}/>
      </g>)}
      <g transform="translate(26 0)" stroke="#d3d3d4" strokeWidth="3.3" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 11L5 24L17 37M32 11L44 24L32 37"/>
        <path d="M190 23L207 8L226 23H217V39H198V23Z"/>
        <path d="M9 116H40M24 101V131"/>
        <path d="M100 123H131M100 110H131"/>
        <path d="M224 101V119H192M201 110L192 119L201 128"/>
      </g>
      <use href="#careers-logo" transform="translate(123 6) scale(.22)" />
    </g>
  </svg>;
}

const examples = [
  {
    icon: Cpu, title: 'Scheduling work on a device',
    copy: 'A pump needs to start while a device is updating its screen. See how the Auris Micro OS scheduler decides which task gets the processor.',
    action: 'Try the scheduler', url: auris.path + '#scheduler',
  },
  {
    icon: GitBranch, title: 'Following a change through an app',
    copy: 'When a value changes, which parts of a screen need to update? Explore how JoinBud tracks what components read and review the decisions behind its design.',
    action: 'Explore JoinBud', url: joinbud.path+'#delta',
  },
  {
    icon: MessagesSquare, title: 'Getting an order right',
    copy: 'A buyer needs custom packaging. Follow the conversation on Bidancer to see how a supplier checks the dimensions, finish and deadline before quoting.',
    action: 'Follow the sample enquiry', url: '/ventures/#bidancer',
  },
];

const questions = [
  ['What should I include in my introduction?', 'Tell us what kind of work you want to do and why it interests you. Pick one project and share a decision you made, the constraints you faced and what happened next.'],
  ['What if my previous work is confidential?', 'Describe the problem in general terms and explain your contribution. Leave out client names, private code, internal documents and any sensitive data.'],
  ['Where can I find Knoxpo’s code?', 'The open source directory brings together public repositories, documentation and issue trackers. Start with an example in Auris Micro OS or JoinBud to see how the projects fit together.'],
] as const;

export function Careers({ base }: { base: string }) {
  const email = contacts.find(item => item.id === 'careers')!.email;
  return <div className="careers-page">
    <section className="frame careers-hero">
      <div>
        <p className="eyebrow"><span/>Careers at Knoxpo</p>
        <h1>Work with us<span className="hero-period">.</span></h1>
        <p>We build software for embedded devices, develop apps with clients and run Bidancer, our business marketplace. If you enjoy figuring out how things work and how to make them better, we’d like to hear from you.</p>
        <div className="actions">
          <Link className="button" href={href(base, '/contact/#careers')}>Introduce yourself <ArrowRight size={16} aria-hidden/></Link>
          <a className="text-link" href="#roles">Open roles <ArrowDown size={16} aria-hidden/></a>
        </div>
      </div>
      <Desk/>
    </section>

    <section className="careers-work" aria-labelledby="careers-work-title">
      <div className="frame">
        <div>
          <p className="eyebrow"><span/>Inside Knoxpo</p>
          <h2 id="careers-work-title">A closer look at the work</h2>
          <p>Try an experiment, read the code or follow a customer’s journey. Each gives you a different way to see the decisions behind our software.</p>
          <Keycaps/>
        </div>
        <ul>
          {examples.map(({icon: Icon, title, copy, action, url}) => {
            const Arrow = url.startsWith('/') ? ArrowRight : ArrowUpRight;
            return <li key={title}>
              <Link {...linkProps(base, url)}>
                <Icon size={23} strokeWidth={1.6} aria-hidden/>
                <div>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                  <span>{action} <Arrow size={15} aria-hidden/></span>
                </div>
              </Link>
            </li>;
          })}
        </ul>
      </div>
    </section>

    <section className="frame careers-roles" id="roles">
      <div>
        <p className="eyebrow"><span/>Opportunities</p>
        <h2>Open roles</h2>
        <p>We don’t have any openings listed right now. You’re welcome to introduce yourself and tell us about a problem you’d like to work on.</p>
        <a href={'mailto:' + email + '?subject=Careers%20at%20Knoxpo'} className="text-link">
          <Mail size={17} aria-hidden/>{email}
        </a>
      </div>
      <div className="careers-notes">
        <h3>Before you write</h3>
        {questions.map(([question, answer], i) => <details key={question} open={i === 0}>
          <summary>{question}<ChevronDown size={17} aria-hidden/></summary>
          <p>{answer}</p>
          {i === 2 && <Link href={href(base,'/open-source/')} className="text-link">Browse open source <ArrowRight size={16} aria-hidden/></Link>}
        </details>)}
      </div>
    </section>
  </div>;
}
