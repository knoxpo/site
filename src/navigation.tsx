import { useLayoutEffect, useEffect, useRef, useState } from 'react';
import { ArrowRight, BookOpen, BriefcaseBusiness, Building2, ChevronDown, FileText, GitBranch, Handshake, Layers, Microscope, Package, PanelsTopLeft, Users, Workflow, type LucideIcon } from 'lucide-react';
import { href } from './routes';
import { auris, bidancer, joinbud, unified, type Project } from './projects';
import { ProjectMark } from './brand';

type Entry = [LucideIcon | Project,string,string,string];
function projectLink(project: Project, detail: string): Entry {
  return [project,project.title,detail,project.path];
}
type Group = { label:string; path:string; items:Entry[] };
const research:Group = {label:'Research',path:'/research/',items:[
  projectLink(auris,'Explore embedded systems and firmware recovery.'),
  projectLink(joinbud,'Build web and desktop apps with TypeScript.'),
  projectLink(unified,'Plan changes for PostgreSQL and Redis.'),
]};
const engineering:Group = {label:'Engineering',path:'/engineering/',items:[
  [PanelsTopLeft,'Product development','Design and build web and mobile apps.','/engineering/#product-engineering'],
  [Layers,'Architecture','Review an existing system and plan changes.','/engineering/#architecture'],
  [Workflow,'Integration','Connect enterprise software and data.','/engineering/#enterprise'],
]};
const ventures:Group = {label:'Ventures',path:'/ventures/',items:[
  projectLink(bidancer,'Meet verified buyers and suppliers.'),
  [Handshake,'Partnerships','Discuss a commercial collaboration.','/partnerships/'],
]};
const company:Group = {label:'Company',path:'/about/',items:[
  [Building2,'About Knoxpo','Our origins and how the divisions work together.','/about/'],
  [FileText,'Insights','Company news and updates.','/insights/'],
  [Users,'Careers','See how to work with us.','/careers/'],
  [Handshake,'Partnerships','Explore ways to collaborate.','/partnerships/'],
]};
const resources:Group = {label:'Resources',path:'/publications/',items:[
  [BookOpen,'Publications','Research notes, tests and design decisions.','/publications/'],
  [GitBranch,'Open source','Browse projects and contribution guides.','/open-source/'],
]};
const all:Group = {label:'All Knoxpo',path:'/',items:[
  [Microscope,'Knoxpo Research','Computing systems and developer tools.',research.path],
  [BriefcaseBusiness,'Knoxpo Engineering','Software development for clients.',engineering.path],
  [Package,'Knoxpo Ventures','Products built and operated by Knoxpo.',ventures.path],
  [Building2,'Company','Learn about Knoxpo’s origins.',company.path],
]};

function highlight(tile:HTMLElement) {
  const menu=tile.parentElement!;
  menu.style.setProperty('--tile-y',tile.offsetTop+'px');
  menu.style.setProperty('--tile-h',tile.offsetHeight+'px');
  menu.dataset.tracking='true';
}

export function DesktopNav({base,division,local}:{base:string;division?:string;local:string[][]}) {
  const [active,setActive]=useState('');
  const nav=useRef<HTMLElement>(null);
  const hoverOnly=useRef(false);
  const timer=useRef<number|undefined>(undefined);
  const groups=division ? [all,company] : [research,engineering,ventures,resources,company];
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
  function track(item:HTMLElement) {
    const bar=nav.current!;
    bar.style.setProperty('--nav-x',item.offsetLeft+'px');
    bar.style.setProperty('--nav-w',item.offsetWidth+'px');
    bar.dataset.tracking='true';
  }
  function show(label:string,hover=false) {
    hoverOnly.current=hover;
    clearTimeout(timer.current);
    if (!label && nav.current) nav.current.dataset.tracking='false';
    setActive(label);
  }
  useEffect(()=>{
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
  },[]);
  return <nav className="desktop-nav" ref={nav} aria-label="Main"
    onPointerEnter={()=>clearTimeout(timer.current)}
    onFocusCapture={()=>clearTimeout(timer.current)}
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
    {local.map(([name,url])=><a className="local-link" key={name} href={href(base,url)} onPointerEnter={e=>{show('');track(e.currentTarget)}} onFocus={e=>{show('');track(e.currentTarget)}}>{name}</a>)}
    {groups.map(({label,path})=>{
      const open=active===label;
      return <div className="nav-group" key={label} data-open={open}
        onPointerEnter={e=>{if(e.pointerType==='mouse'){track(e.currentTarget);if(!open)show(label,true)}}}
        onFocus={e=>{if(active && !open)show('');track(e.currentTarget)}}
        onKeyDown={e=>{
          if(e.key==='ArrowDown' || e.key==='ArrowUp'){
            e.preventDefault();
            show(label);
            const selector=e.key==='ArrowDown'?'a':'.nav-overview';
            requestAnimationFrame(()=>panel.current?.querySelector<HTMLAnchorElement>(selector)?.focus());
          }
        }}>
        <div className="nav-label">
          <a href={href(base,path)}>{label}</a>
          <button aria-label={label+' menu'} aria-expanded={open} aria-controls="nav-panel"
            onClick={()=>show(open && !hoverOnly.current?'':label)}><ChevronDown size={14}/></button>
        </div>
      </div>;
    })}
    <div ref={panel} className="flyout" id="nav-panel" hidden={!current}
      onClick={e=>{if((e.target as Element).closest('a'))show('')}}>
      {current && <div key={active} className="panel-body">
        <div className="menu-items" onPointerLeave={e=>{e.currentTarget.dataset.tracking='false'}}>
          {current.items.map(([Icon,name,detail,url])=><a key={name} href={href(base,url)}
            onPointerEnter={e=>highlight(e.currentTarget)} onFocus={e=>highlight(e.currentTarget)}>
            {'division' in Icon ? <ProjectMark id={Icon.id} base={base}/> : <Icon size={19} strokeWidth={1.7} aria-hidden/>}
            <span>{name}<small>{detail}</small></span>
            <ArrowRight size={15} aria-hidden/>
          </a>)}
        </div>
        <a className="nav-overview" href={href(base,current.path)}>{active==='All Knoxpo'?'Knoxpo home':active==='Company'?'About Knoxpo':active==='Resources'?'Browse publications':'Explore Knoxpo '+active}<ArrowRight size={15}/></a>
      </div>}
    </div>
  </nav>;
}
