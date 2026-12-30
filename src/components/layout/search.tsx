import { useDeltaSignal, useDeltaValue } from '@joinbud/delta-react';
import { useEffect, useId, useMemo, useRef, type ComponentType, type KeyboardEvent } from 'react';
import {
  ArrowRight, ArrowUpRight, BookOpen, Building2, CodeXml, FileText,
  Layers, Search as SearchIcon,
} from 'lucide-react';
import { ProjectMark } from '@/components/brand';
import { DivisionGlyph } from '@/components/motion-mark';
import { linkProps } from '@/data/routes';
import { askAi } from '@/data/content';
import { searchSite } from '@/data/search-index';
import '@/styles/search.css';
import { Link } from '@/components/link';

type Icon = ComponentType<{ size?: number; strokeWidth?: number }>;
const research: Icon = ({ size }) => <DivisionGlyph name="research" size={size}/>;
const engineering: Icon = ({ size }) => <DivisionGlyph name="engineering" size={size}/>;
const ventures: Icon = ({ size }) => <DivisionGlyph name="ventures" size={size}/>;
const icons: Record<string, Icon> = {
  '/research/': research, '/engineering/': engineering, '/ventures/': ventures,
  Divisions: Layers, Projects: FileText, 'Product previews': Layers,
  Company: Building2, Engineering: CodeXml, Resources: BookOpen,
};

function highlight(text: string, match: RegExp | null) {
  if (!match) return text;
  return text.split(match).map((part, i) => i % 2 ? <mark key={i}>{part}</mark> : part);
}

export function Search({ base }: { base: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const pointer = useRef<{ x: number; y: number } | null>(null);
  const id = useId();
  const querySignal = useDeltaSignal('');
  const query = useDeltaValue(querySignal);
  const activeSignal = useDeltaSignal(0);
  const active = useDeltaValue(activeSignal);
  const modifierSignal = useDeltaSignal('Ctrl');
  const modifier = useDeltaValue(modifierSignal);
  const { groups, match, count } = useMemo(() => searchSite(query), [query]);

  function open() {
    if (!dialog.current?.open) {
      // A queued close event can arrive after a quick reopen and erase the new query.
      reset('');
      dialog.current?.showModal();
    }
    input.current?.focus();
    input.current?.select();
  }

  function reset(value: string) {
    querySignal.set(value);
    activeSignal.set(0);
    if (list.current) list.current.scrollTop = 0;
  }

  useEffect(() => {
    function shortcut(event: globalThis.KeyboardEvent) {
      if (event.isComposing || event.defaultPrevented || !(event.ctrlKey || event.metaKey)
          || event.key.toLowerCase() !== 'k') return;
      event.preventDefault();
      open();
    }
    if (/Mac|iPhone|iPad/.test(navigator.platform)) modifierSignal.set('⌘');
    // Safari's software keyboard shrinks the visual viewport only.
    const viewport = window.visualViewport;
    const fit = () => dialog.current?.style.setProperty('--visual-height', viewport!.height + 'px');
    if (viewport) fit();
    viewport?.addEventListener('resize', fit);
    document.addEventListener('keydown', shortcut);
    return () => {
      viewport?.removeEventListener('resize', fit);
      document.removeEventListener('keydown', shortcut);
    };
  }, []);

  function navigate(event: KeyboardEvent<HTMLInputElement>) {
    if (event.nativeEvent.isComposing || event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      dialog.current?.close();
      return;
    }
    if (!count || !['Enter', 'ArrowUp', 'ArrowDown'].includes(event.key)) return;
    event.preventDefault();
    const rows = list.current!.querySelectorAll<HTMLAnchorElement>('a');
    if (event.key === 'Enter') {
      if (!event.repeat) rows[active].click();
      return;
    }
    const next = (active + (event.key === 'ArrowDown' ? 1 : -1) + count) % count;
    activeSignal.set(next);
    rows[next].scrollIntoView({ block: 'nearest', behavior: 'instant' });
  }

  let position = 0;
  return <>
    <button className="find" aria-label="Search Knoxpo" title="Search Knoxpo (Ctrl or Command + K)"
      aria-haspopup="dialog" aria-keyshortcuts="Control+k Meta+k" onClick={open}>
      <SearchIcon size={19} strokeWidth={1.8} aria-hidden/>
      <span>Search</span><kbd aria-hidden>{modifier} K</kbd>
    </button>
    <dialog className="search-dialog" ref={dialog} aria-label="Search Knoxpo"
      onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
      <div className="search-box">
        <div className="search-bar">
          <SearchIcon size={20} strokeWidth={1.8} aria-hidden/>
          <input ref={input} type="search" role="combobox" autoComplete="off" spellCheck={false} maxLength={120}
            placeholder="Search Knoxpo" aria-label="Search pages and projects" aria-autocomplete="list"
            aria-controls={id} aria-expanded={count > 0} aria-activedescendant={count ? id + '-' + active : undefined}
            value={query} onChange={e => reset(e.target.value)} onKeyDown={navigate}/>
          <button type="button" aria-label="Close search" onClick={() => dialog.current?.close()}>
            <kbd>Esc</kbd><span>Close</span>
          </button>
        </div>
        <div className="sr-only" role="status">{count} {count === 1 ? 'result' : 'results'}</div>
        <nav aria-label="Search results">
          <div className="search-results" ref={list} id={id} role="listbox" aria-label="Destinations" hidden={!count}>
            {[...groups].map(([group, items]) =>
              <div key={group} role="group" aria-label={group}>
                <div className="search-group" aria-hidden>{group}</div>
                {items.map(({ title, path, context, brand }) => {
                  const index = position++;
                  const props = linkProps(base, path);
                  const external = 'target' in props;
                  const Arrow = external ? ArrowUpRight : ArrowRight;
                  const Icon = icons[path] ?? icons[group];
                  return <Link key={path} {...props} id={id + '-' + index} role="option" tabIndex={-1}
                    aria-selected={active === index}
                    onPointerMove={({ pointerType, clientX: x, clientY: y }) => {
                      // WebKit sends pointermove as keyboard navigation scrolls under a stationary cursor.
                      if (pointerType !== 'mouse' || (pointer.current?.x === x && pointer.current.y === y)) return;
                      pointer.current = { x, y };
                      activeSignal.set(index);
                    }}
                    onMouseDown={e => { if (e.button === 0) e.preventDefault(); }}
                    onClick={() => dialog.current?.close()}>
                    <span className="search-symbol">
                      {brand ? <ProjectMark base={base} id={brand}/> : <Icon size={18} strokeWidth={1.7}/>}
                    </span>
                    <span className="search-label">
                      <span>{highlight(title, match)}</span>
                      {context && <span className="search-context">{highlight(context, match)}</span>}
                      {external && <span className="sr-only">Opens in a new tab</span>}
                    </span>
                    <Arrow size={16} aria-hidden/>
                  </Link>;
                })}
              </div>
            )}
          </div>
          {!count && <div className="search-empty">
            <strong>No matching results</strong>
            <span>Try a project, service or technology, or ask an assistant:</span>
            <span className="search-ask">{askAi(base).map(([name,url])=>
              <Link key={name} {...linkProps(base,url)}>{name}<ArrowUpRight size={14} aria-hidden/></Link>)}</span>
          </div>}
        </nav>
      </div>
    </dialog>
  </>;
}
