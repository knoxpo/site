import { useDeltaSignal, useDeltaValue } from '@joinbud/delta-react';
import { useEffect, useRef } from 'react';
import { Pause, Play } from 'lucide-react';
import { finished, frames, steps, type Frame } from '@/demos/auris-scene';

// Colours only what the board file and the program use.
const token = /(\/\/.*)|("[^"]*")|(#!?\[[^\]]*\]|^\[[^\]]*\]|\w+!)|\b(use|fn|let|mut|loop|if)\b|\b([A-Z]\w*)/g;
const kinds = ['comment', 'string', 'attribute', 'keyword', 'type'];

function highlight(line:string) {
  const parts:React.ReactNode[] = [];
  let end = 0;
  for (const match of line.matchAll(token)) {
    const kind = kinds[match.slice(1).findIndex(group => group !== undefined)];
    parts.push(line.slice(end, match.index), <span key={match.index} data-token={kind}>{match[0]}</span>);
    end = match.index + match[0].length;
  }
  parts.push(line.slice(end));
  return parts;
}

const boardState = {empty:'No program yet', resets:'Restarting', runs:'Running'};

/** The board with what is connected to it. A button closes its line, and the lamp follows. */
function Bench({board, wired, pressed}:Pick<Frame, 'board'|'wired'|'pressed'>) {
  return <svg viewBox="0 0 240 132" className="bench" data-wired={wired || undefined}
    data-pressed={pressed || undefined} data-board={board} aria-hidden>
    <path d="M43 66H80" className="line"/>
    <path d="M160 66H199" className="line"/>
    {[0, 1, 2, 3, 4, 5].map(i => <g key={i} className="pins">
      <rect x={84.5 + i * 13} y="21" width="7" height="8"/>
      <rect x={84.5 + i * 13} y="103" width="7" height="8"/>
    </g>)}
    <rect x="80" y="28" width="80" height="76" rx="9" className="chip"/>
    <rect x="108" y="54" width="24" height="24" rx="6" className="core"/>
    <g className="part">
      <rect x="13" y="51" width="30" height="30" rx="7" className="case"/>
      <circle cx="28" cy="66" r="8" className="cap"/>
      <text x="28" y="100">start</text>
    </g>
    <g className="part">
      <circle cx="212" cy="66" r="24" className="glow"/>
      <circle cx="212" cy="66" r="13" className="lamp"/>
      <text x="212" y="100">lamp</text>
    </g>
  </svg>;
}

export function AurisCli() {
  // The page is prerendered with a finished step, so it reads without JavaScript or motion.
  const atSignal = useDeltaSignal(finished(0));
  const playingSignal = useDeltaSignal(false);
  const at = useDeltaValue(atSignal);
  const playing = useDeltaValue(playingSignal);
  const root = useRef<HTMLDivElement>(null);
  const screen = useRef<HTMLDivElement>(null);
  const {step, lines, typed, wait, file, board, wired, pressed} = frames[at];
  const [, title, text] = steps[step];

  // Starts from the first command once seen, and waits while nobody can see it.
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !root.current) return;
    let started = false;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started) { started = true; atSignal.set(0); }
      playingSignal.set(entry.isIntersecting);
    }, {threshold:.3});
    observer.observe(root.current);
    return () => observer.disconnect();
  }, [atSignal, playingSignal]);
  useEffect(() => {
    if (screen.current) screen.current.scrollTop = screen.current.scrollHeight;
    if (!playing) return;
    const timer = setTimeout(() => atSignal.set((at + 1) % frames.length), wait);
    return () => clearTimeout(timer);
  }, [at, playing, wait, atSignal]);

  const Action = playing ? Pause : Play;
  return <div ref={root} className="scene">
    <div className="scene-layout">
    <div className="term">
    <div className="term-bar">
      <code>{file?.name ?? 'auris'}</code>
      <span>Emulation</span>
      <button type="button" aria-label={playing ? 'Pause the scene' : 'Play the scene'} onClick={() => playingSignal.set(!playing)}>
        <Action size={15} aria-hidden/>
      </button>
    </div>
    <div className="term-screen" ref={screen}>
      {file ? <pre className="scene-file">{file.text.split('\n').map((line, i) => <span key={i}>{highlight(line)}{'\n'}</span>)}</pre> : <>
        {lines.map((line, i) => <pre key={i} data-kind={line.startsWith('$') ? 'command' : undefined}>{line}</pre>)}
        {typed !== undefined && <pre data-kind="command">$ {typed}<span className="term-cursor"/></pre>}
      </>}
    </div>
    <ol className="term-steps">
      {steps.map(([name], i) => <li key={name}>
        <button type="button" aria-current={i === step ? 'step' : undefined} onClick={() => {
          // Shows the chosen step finished, and stays there until played.
          playingSignal.set(false);
          atSignal.set(finished(i));
        }}>{name}</button>
      </li>)}
    </ol>
    </div>
    <div className="scene-board">
      <Bench board={board} wired={wired} pressed={pressed}/>
      <p className="scene-state" data-board={board}>{boardState[board]}</p>
      <div>
        <h3>{title}</h3>
        <p>{text}</p>
      </div>
    </div>
    </div>
  </div>;
}
