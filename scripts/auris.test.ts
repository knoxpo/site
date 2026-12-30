import { expect, test } from 'bun:test';
import { canAdvance, initialQueue, schedule } from '../src/demos/auris-queue';

test('Auris rotates equal priorities and preserves their order across preemption', () => {
  expect(canAdvance(initialQueue)).toBe(true);
  const screen = schedule(initialQueue, 'advance');
  expect(screen.ready).toEqual(['Screen', 'Sensor', 'Log']);
  const pump = schedule(screen, { wake: 'Pump' });
  expect(pump.ready).toEqual(['Pump', 'Screen', 'Sensor', 'Log']);
  expect(canAdvance(pump)).toBe(false);
  expect(schedule(pump, 'advance')).toBe(pump);
  const resumed = schedule(pump, 'sleep');
  expect(resumed.ready).toEqual(screen.ready);
  expect(schedule(resumed, 'advance').ready).toEqual(initialQueue.ready);
});

test('Auris falls back to idle and enqueues newly ready peers at the back', () => {
  const screen = schedule(initialQueue, 'sleep');
  const log = schedule(screen, 'sleep');
  expect(log.ready).toEqual(['Log']);
  const idle = schedule(log, 'sleep');
  expect(idle.reason).toContain('idle');
  expect(canAdvance(idle)).toBe(false);
  expect(schedule(idle, 'sleep')).toBe(idle);
  const first = schedule(idle, { wake: 'Screen' });
  const second = schedule(first, { wake: 'Sensor' });
  const third = schedule(second, { wake: 'Log' });
  expect(third.ready).toEqual(['Screen', 'Sensor', 'Log']);
  expect(schedule(third, { wake: 'Screen' })).toBe(third);
  expect(schedule(third, 'reset')).toEqual(initialQueue);
});
