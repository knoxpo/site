// Model the same events as knoxpo/auris-micro-os at a0197a8,
// apps/docs/src/demos/kernel-ready-queue.tsx and crates/kernel/src/sched.rs.
// With only four threads, one stable priority sort preserves FIFO within each level.
export const priorities = { Pump: 20, Sensor: 10, Screen: 10, Log: 5 };
export type Thread = keyof typeof priorities;
type State = { ready: readonly Thread[]; reason: string };
type Event = 'reset' | 'advance' | 'sleep' | { wake: Thread };

export const initialQueue: State = {
  ready: ['Sensor', 'Screen', 'Log'],
  reason: 'Sensor runs first. Screen has the same priority but joined the queue later.',
};

export function canAdvance({ ready }: State) {
  return ready.length > 1 && priorities[ready[0]] === priorities[ready[1]];
}

function enqueue(ready: readonly Thread[], thread: Thread) {
  return [...ready, thread].sort((a, b) => priorities[b] - priorities[a]);
}

export function schedule(state: State, event: Event): State {
  const [running, next] = state.ready;
  if (event === 'reset') return initialQueue;
  if (event === 'sleep') {
    if (!running) return state;
    return {
      ready: state.ready.slice(1),
      reason: next
        ? `${running} goes to sleep. ${next} runs next at priority ${priorities[next]}.`
        : 'All four threads are asleep. The processor runs the idle thread at priority 0.',
    };
  }
  if (event === 'advance') {
    if (!canAdvance(state)) return state;
    return {
      ready: enqueue(state.ready.slice(1), running),
      reason: `${running} finishes its 10 ms turn. ${next} has the same priority and runs next.`,
    };
  }
  const { wake } = event;
  if (state.ready.includes(wake)) return state;
  const priority = priorities[wake];
  const reason = !running
    ? `${wake} wakes up and takes over from the idle thread.`
    : priority > priorities[running]
      ? `${wake} takes over immediately. Its priority of ${priority} is higher than ${running}’s ${priorities[running]}.`
      : priority === priorities[running]
        ? `${wake} and ${running} share priority ${priority}. ${wake} waits for the next turn.`
        : `${wake} is ready, but ${running} has higher priority and keeps running.`;
  return { ready: enqueue(state.ready, wake), reason };
}
