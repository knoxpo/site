import { useDeltaSignal, useDeltaValue } from '@joinbud/delta-react';
import { Monitor, Moon, Sun } from 'lucide-react';
import { useEffect } from 'react';

// Defined by the inline script in index.html.
declare function setTheme(choice: string): void;
declare function storedTheme(): string;

export function ThemeSwitch() {
  const choiceSignal = useDeltaSignal('light');
  const choice = useDeltaValue(choiceSignal);
  useEffect(() => choiceSignal.set(storedTheme()), []);
  return <div className="theme-switch" role="group" aria-label="Colour theme">
    {([['light',Sun],['dark',Moon],['system',Monitor]] as const).map(([name,Icon])=>
      <button key={name} type="button" aria-pressed={choice===name} title={name[0].toUpperCase()+name.slice(1)+' theme'}
        onClick={()=>{ setTheme(name); choiceSignal.set(name); }}>
        <Icon size={16} aria-hidden/><span>{name}</span>
      </button>)}
  </div>;
}
