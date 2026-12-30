import { useDeltaSignal, useDeltaValue } from '@joinbud/delta-react';
import { useRef } from 'react';
import { Cpu, Droplets, Logs, Monitor, Radio, RotateCcw, Timer } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { canAdvance, initialQueue, priorities, schedule, type Thread } from '@/demos/auris-queue';

const icons = { Pump: Droplets, Sensor: Radio, Screen: Monitor, Log: Logs };

export function AurisDemo() {
  const queue = useDeltaSignal(initialQueue);
  const state = useDeltaValue(queue);
  const dispatch = (action: Parameters<typeof schedule>[1]) => queue.update(current => schedule(current, action));
  const runningControl = useRef<HTMLButtonElement>(null);
  const [running] = state.ready;
  return <div className="auris-scheduler">
    <div className="auris-toolbar">
      <h3><Cpu aria-hidden size={22}/>Thread scheduler</h3>
      <Button variant="ghost" size="lg" onClick={() => dispatch('reset')}>
        <RotateCcw aria-hidden data-icon="inline-start"/>Reset
      </Button>
    </div>
    <ul>
      {(Object.keys(priorities) as Thread[]).map(name => {
        const Icon = icons[name];
        const asleep = !state.ready.includes(name);
        const active = running === name;
        const action = asleep ? 'Wake' : 'Sleep';
        return <li key={name} data-active={active}>
          <Icon className="auris-thread-icon" aria-hidden size={22} strokeWidth={1.7}/>
          <div><strong>{name}</strong><span>Priority {priorities[name]}</span></div>
          <span className="auris-state">
            {active && <span className="auris-signal" aria-hidden><i/><i/><i/></span>}
            {active ? 'Running' : asleep ? 'Asleep' : 'Ready'}
          </span>
          {(active || asleep) &&
            <Button ref={active ? runningControl : undefined} variant={asleep ? 'default' : 'outline'}
              size="lg" aria-label={action + ' ' + name} onClick={event => {
                // A thread waking behind another loses its Wake button.
                if (event.detail === 0 && asleep && priorities[name] <= priorities[running]) {
                  runningControl.current?.focus();
                }
                dispatch(asleep ? { wake: name } : 'sleep');
              }}>{action}</Button>}
        </li>;
      })}
    </ul>
    <div className="auris-result">
      <div role="status" aria-atomic="true">{state.reason}</div>
      <Button size="lg" disabled={!canAdvance(state)} onClick={() => dispatch('advance')}>
        <Timer data-icon="inline-start" aria-hidden/>Advance 10 ms
      </Button>
    </div>
  </div>;
}
