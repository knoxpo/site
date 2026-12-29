import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ArrowRight, BookOpen, BriefcaseBusiness, Building2, ChevronDown, CodeXml, Cpu, Database, FileText, GitBranch, Handshake, Layers, Microscope, Package, PanelsTopLeft, ShoppingBag, Users, Workflow, type LucideIcon } from 'lucide-react';
import { auris, href } from './routes';
import { projects } from './content';

type Entry = [LucideIcon,string,string,string];
type Group = { label:string; path:string; items:Entry[] };
const research:Group = {label:'Research',path:'/research/',items:[
  [Cpu,'Auris Micro OS','Explore embedded systems and firmware recovery.',auris.path],
  [CodeXml,'JoinBud','Build web and native apps with TypeScript.',projects[1].url],
  [Database,'Unified DB','Plan schema changes across databases.',projects[2].url],
]};
const engineering:Group = {label:'Engineering',path:'/engineering/',items:[
  [PanelsTopLeft,'Product development','Design and build web and mobile apps.','/engineering/#product-engineering'],
  [Layers,'Architecture','Review an existing system and plan changes.','/engineering/#architecture'],
  [Workflow,'Integration','Connect enterprise software and data.','/engineering/#enterprise'],
]};
const ventures:Group = {label:'Ventures',path:'/ventures/',items:[
  [ShoppingBag,'Bidancer','Find verified buyers and suppliers.','https://bidancer.com/'],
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
    document.addEventListener('pointerdown',outside);
    document.addEventListener('focusin',outside);
    return ()=>{
      clearTimeout(timer.current);
      window.removeEventListener('resize',reset);
      document.removeEventListener('pointerdown',outside);
      document.removeEventListener('focusin',outside);
    };
  },[]);
  return <nav className="desktop-nav" ref={nav} aria-label="Main"
    onPointerLeave={e=>{if(e.pointerType==='mouse' && !nav.current?.matches(':focus-within :focus-visible')) timer.current=window.setTimeout(()=>show(''),160)}}
    onKeyDown={e=>{
      if(e.key==='Escape' && active){
        nav.current?.querySelector<HTMLButtonElement>('[aria-expanded=true]')?.focus();
        show('');
      }
    }}>
    {local.map(([name,url])=><a className="local-link" key={name} href={href(base,url)} onPointerEnter={e=>{show('');track(e.currentTarget)}} onFocus={e=>{show('');track(e.currentTarget)}}>{name}</a>)}
    {groups.map(({label,path,items})=>{
      const open=active===label;
      return <div className="nav-group" key={label} data-open={open}
        onPointerEnter={e=>{if(e.pointerType==='mouse'){track(e.currentTarget);if(!open)show(label,true)}}}
        onFocus={e=>{if(active && !open)show('');track(e.currentTarget)}}
        onKeyDown={e=>{
          if(e.key==='ArrowDown' || e.key==='ArrowUp'){
            e.preventDefault();
            const links=Array.from(e.currentTarget.querySelectorAll<HTMLAnchorElement>('.flyout a'));
            const i=links.indexOf(e.target as HTMLAnchorElement);
            const next=e.key==='ArrowDown'?(i+1)%links.length:i<=0?links.length-1:i-1;
            show(label);
            if(open) links[next]?.focus();
            else requestAnimationFrame(()=>links[next]?.focus());
          }
        }}>
        <div className="nav-label">
          <a href={href(base,path)}>{label}</a>
          <button aria-label={label+' menu'} aria-expanded={open} aria-controls={'panel-'+label.replaceAll(' ','-')}
            onClick={()=>show(open && !hoverOnly.current?'':label)}><ChevronDown size={14}/></button>
        </div>
        <div className="flyout" id={'panel-'+label.replaceAll(' ','-')} hidden={!open}
          onClick={e=>{if((e.target as Element).closest('a'))show('')}}>
          <div className="menu-items" onPointerLeave={e=>{e.currentTarget.dataset.tracking='false'}}>
            {items.map(([Icon,name,detail,url])=><a key={name} href={href(base,url)}
              onPointerEnter={e=>highlight(e.currentTarget)} onFocus={e=>highlight(e.currentTarget)}>
              <Icon size={19} strokeWidth={1.7} aria-hidden/>
              <span>{name}<small>{detail}</small></span>
              {url.startsWith('https')?<ArrowUpRight size={15}/>:<ArrowRight size={15}/>}
            </a>)}
          </div>
          <a className="nav-overview" href={href(base,path)}>{label==='All Knoxpo'?'Knoxpo home':label==='Company'?'About Knoxpo':label==='Resources'?'Browse publications':'Explore Knoxpo '+label}<ArrowRight size={15}/></a>
        </div>
      </div>;
    })}
  </nav>;
}
