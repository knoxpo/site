import { useDeltaSignal, useDeltaValue } from '@joinbud/delta-react';
import { useLayoutEffect, useEffect, useRef } from 'react';
import { ArrowRight, BookOpen, Building2, ChevronDown, FileText, GitBranch, Handshake, Layers, PanelsTopLeft, Users, Workflow, type LucideIcon } from 'lucide-react';
import { href } from '@/data/routes';
import { auris, bidancer, joinbud, unified, upcoming, type Project, type Upcoming } from '@/data/projects';
import { ProjectMark } from '@/components/brand';
import type { CurrentLink } from '@/components/layout/active-nav';
import { Link } from '@/components/link';

type Entry = [LucideIcon | Project | Upcoming,string,string,string];
function projectLink(project: Project | Upcoming, detail: string): Entry {
  return [project,project.title,detail,project.path];
}
type Group = { label:string; path:string; items:Entry[] };
const research:Group = {label:'Research',path:'/research/',items:[
  projectLink(auris,'See how a real-time system schedules work.'),
  projectLink(joinbud,'Build web and desktop apps with TypeScript.'),
  projectLink(unified,'Plan changes for PostgreSQL and Redis.'),
]};
const engineering:Group = {label:'Engineering',path:'/engineering/',items:[
  [PanelsTopLeft,'Solutions','Explore the software we build.','/engineering/#solutions'],
  [Workflow,'Services','From product design to testing and delivery.','/engineering/#services'],
  [Layers,'Technologies','Browse our tools, frameworks and platforms.','/engineering/#technologies'],
  [Building2,'Industries','See the sectors we work in.','/engineering/#industries'],
]};
const ventures:Group = {label:'Ventures',path:'/ventures/',items:[
  projectLink(bidancer,'Meet verified buyers and suppliers.'),
  ...upcoming.map(product=>projectLink(product,product.domain+' · Early beta soon')),
]};
const company:Group = {label:'Company',path:'/about/',items:[
  [FileText,'Insights','Company news and product announcements.','/insights/'],
  [Users,'Careers','See how to work with us.','/careers/'],
  [Handshake,'Partnerships','Explore ways to collaborate.','/partnerships/'],
]};
const resources:Group = {label:'Resources',path:'/publications/',items:[
  [BookOpen,'Publications','Research notes, benchmarks and technical decisions.','/publications/'],
  [GitBranch,'Open source','Browse projects and contribution guides.','/open-source/'],
]};
const corporateGroups = [research,engineering,ventures,resources,company];
// Research, Engineering and Ventures are plain links for now. Set to true to bring their dropdowns back.
const DIVISION_DROPDOWNS: boolean = false;
const divisionGroups = [research,engineering,ventures];

function highlight(tile:HTMLElement) {
  const menu=tile.parentElement!;
  menu.style.setProperty('--tile-y',tile.offsetTop+'px');
  menu.style.setProperty('--tile-h',tile.offsetHeight+'px');
  menu.dataset.tracking='true';
}

type DesktopNavProps = {
  base:string;
  local:readonly (readonly [string,string])[];
  currentLink:CurrentLink;
};

export function DesktopNav({base,local,currentLink}:DesktopNavProps) {
  const activeSignal = useDeltaSignal('');
  const active = useDeltaValue(activeSignal);
  const nav=useRef<HTMLElement>(null);
  const hoverOnly=useRef(false);
  const timer=useRef<number|undefined>(undefined);
  const groups=local.length ? [] : corporateGroups;
  const panel=useRef<HTMLDivElement>(null);
  const current=groups.find(group=>group.label===active);
  useLayoutEffect(()=>{
    if(!current || !panel.current || !nav.current) return;
    const menu=panel.current;
    const bar=nav.current;
    const trigger=bar.querySelector<HTMLElement>('[data-open=true]')!;
    const left=bar.getBoundingClientRect().left;
    const x=Math.min(trigger.offsetLeft,document.documentElement.clientWidth-left-menu.offsetWidth-16);
    menu.style.setProperty('--panel-x',x+'px');
    const content=menu.firstElementChild as HTMLElement;
    const measure=()=>menu.style.height=content.offsetHeight+2+'px';
    measure();
    const observer=new ResizeObserver(measure);
    observer.observe(content);
    menu.scrollTop=0;
    return ()=>observer.disconnect();
  },[current]);
  // One underline for the whole bar, so it slides when the current link changes.
  useLayoutEffect(()=>{
    const bar=nav.current!;
    const place=()=>{
      const item=[...bar.children].find(child=>child.matches('.local-link[aria-current],.nav-group:has(.nav-label [aria-current])')) as HTMLElement|undefined;
      if (item) bar.style.setProperty('--line-x',item.offsetLeft+item.offsetWidth/2-10+'px');
      bar.dataset.line=item?'on':'off';
    };
    place();
    const observer=new ResizeObserver(place);
    observer.observe(bar);
    return ()=>observer.disconnect();
  },[currentLink]);
  function track(item:HTMLElement) {
    const bar=nav.current!;
    // Current links already have an underline. Keep the hover fill off them.
    if (item.hasAttribute('aria-current') || item.querySelector('[aria-current]')) {
      bar.dataset.tracking='false';
      return;
    }
    bar.style.setProperty('--nav-x',item.offsetLeft+'px');
    bar.style.setProperty('--nav-w',item.offsetWidth+'px');
    bar.dataset.tracking='true';
  }
  function show(label:string,hover=false) {
    hoverOnly.current=hover;
    clearTimeout(timer.current);
    if (!label && nav.current) nav.current.dataset.tracking='false';
    activeSignal.set(label);
  }
  useEffect(()=>{
    if (local.length) return;
    const reset=()=>show('');
    window.addEventListener('resize',reset);
    const outside=(e:Event)=>{if(!nav.current?.contains(e.target as Node)) show('')};
    const dismissHover=(e:KeyboardEvent)=>{
      if(e.key==='Escape' && hoverOnly.current && !nav.current?.contains(e.target as Node)) show('');
    };
    document.addEventListener('keydown',dismissHover);
    document.addEventListener('pointerdown',outside);
    document.addEventListener('focusin',outside);
    return ()=>{
      clearTimeout(timer.current);
      document.removeEventListener('keydown',dismissHover);
      window.removeEventListener('resize',reset);
      document.removeEventListener('pointerdown',outside);
      document.removeEventListener('focusin',outside);
    };
  },[local.length]);
  return <nav className="desktop-nav" ref={nav} aria-label="Main"
    onPointerEnter={()=>clearTimeout(timer.current)}
    onFocusCapture={()=>clearTimeout(timer.current)}
    onBlur={event=>{
      if (local.length && !event.currentTarget.contains(event.relatedTarget)) show('');
    }}
    onPointerLeave={e=>{
      if(e.pointerType==='mouse' && !e.currentTarget.querySelector(':focus-visible')){
        clearTimeout(timer.current);
        timer.current=window.setTimeout(()=>show(''),160);
      }
    }}
    onKeyDown={e=>{
      const button=nav.current?.querySelector<HTMLButtonElement>('[aria-expanded=true]');
      const inside=panel.current?.contains(e.target as Node);
      if(e.key==='Escape' && active){
        button?.focus();
        show('');
      } else if(inside && (e.key==='ArrowDown'||e.key==='ArrowUp')){
        e.preventDefault();
        const links=Array.from(panel.current!.querySelectorAll('a'));
        const offset=e.key==='ArrowDown'?1:-1;
        links[(links.indexOf(e.target as HTMLAnchorElement)+offset+links.length)%links.length].focus();
      } else if(e.key==='Tab' && current && button){
        if(e.target===button && !e.shiftKey){
          e.preventDefault();
          panel.current?.querySelector('a')?.focus();
        } else if(inside && e.shiftKey && e.target===panel.current?.querySelector('a')){
          e.preventDefault();
          button.focus();
        } else if(inside && !e.shiftKey && e.target===panel.current?.querySelector('.nav-overview')){
          // After the last group, allow native Tab to leave the shared panel.
          const next=button.closest('.nav-group')?.nextElementSibling?.querySelector<HTMLAnchorElement>('.nav-label a');
          if(next){e.preventDefault();next.focus()}
        }
      }
    }}>
    {local.map(([name,url])=><Link className="local-link" key={name} href={href(base,url)}
      aria-current={currentLink(url)}
      onPointerEnter={e=>{if(e.pointerType==='mouse')track(e.currentTarget)}}
      onFocus={e=>{if(e.currentTarget.matches(':focus-visible'))track(e.currentTarget)}}>{name}</Link>)}
    {groups.map(({label,path,items})=>{
      const open=active===label;
      const dropdown=DIVISION_DROPDOWNS || !divisionGroups.some(group=>group.label===label);
      const selected=currentLink(path) ?? (items.some(([, , , url])=>currentLink(url)) ? 'location' : undefined);
      return <div className="nav-group" key={label} data-open={open}
        onPointerEnter={e=>{if(e.pointerType==='mouse'){if(!open)show(dropdown?label:'',true);track(e.currentTarget)}}}
        onFocus={e=>{if(active && !open)show('');track(e.currentTarget)}}
        onKeyDown={e=>{
          if(dropdown && (e.key==='ArrowDown' || e.key==='ArrowUp')){
            e.preventDefault();
            show(label);
            const selector=e.key==='ArrowDown'?'a':'.nav-overview';
            requestAnimationFrame(()=>panel.current?.querySelector<HTMLAnchorElement>(selector)?.focus());
          }
        }}>
        <div className="nav-label">
          <Link href={href(base,path)} aria-current={selected}>{label}</Link>
          {dropdown && <button aria-label={label+' menu'} aria-expanded={open} aria-controls="nav-panel"
            onClick={()=>show(open && !hoverOnly.current?'':label)}><ChevronDown size={14}/></button>}
        </div>
      </div>;
    })}
    {!local.length && <div ref={panel} className="flyout" id="nav-panel" hidden={!current}
      onClick={e=>{if((e.target as Element).closest('a'))show('')}}>
      {current && <div key={active} className="panel-body" role="group" aria-label={active}>
        <div className="menu-items" onPointerLeave={e=>{e.currentTarget.dataset.tracking='false'}}>
          {current.items.map(([Icon,name,detail,url])=><Link key={name} href={href(base,url)}
            aria-current={currentLink(url)}
            onPointerEnter={e=>highlight(e.currentTarget)} onFocus={e=>highlight(e.currentTarget)}>
            {'division' in Icon ? <ProjectMark id={Icon.id} base={base}/> : <Icon size={19} strokeWidth={1.7} aria-hidden/>}
            <span>{name}<small>{detail}</small></span>
            <ArrowRight size={15} aria-hidden/>
          </Link>)}
        </div>
        <Link className="nav-overview" href={href(base,current.path)}
          aria-current={current.items.some(([, , , url])=>url===current.path) ? undefined : currentLink(current.path)}>
          {active==='Company'?'About Knoxpo':active==='Resources'?'Browse publications':'Explore Knoxpo '+active}
          <ArrowRight size={15} aria-hidden/>
        </Link>
      </div>}
    </div>}
  </nav>;
}
