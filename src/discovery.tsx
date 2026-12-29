import { Textarea } from './components/ui/textarea';
import { Button } from './components/ui/button';
import { Minus, Plus } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { pages, href } from './routes';
import { contacts, projects, publications, services } from './content';

const destinations = [
  ...pages.map(p=>({title:p.id==='home'?'Home':p.path.split('/').length>3?p.title:p.label==='Knoxpo'?p.title:p.label, text:p.title+' '+p.description,path:p.path})),
  {title:'Bidancer',text:'Knoxpo Ventures B2B commerce',path:'https://bidancer.com/'},
  ...projects.slice(1).map(p=>({title:p.name,text:p.description,path:p.url})),
  ...publications.slice(1).map(p=>({title:p.title,text:p.description,path:p.path})),
];

export function Search({base}:{base:string}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState('');
  const term = query.trim().toLowerCase();
  const hits = term ? destinations.filter(d=>(d.title+' '+d.text).toLowerCase().includes(term))
    .sort((a,b)=>Number(b.title.toLowerCase().startsWith(term))-Number(a.title.toLowerCase().startsWith(term))) :
    destinations.filter(item=>['/research/','/engineering/','/ventures/','/research/auris-micro-os/'].includes(item.path));
  useEffect(()=>{
    function shortcut(event:KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase()==='k') {
        event.preventDefault();
        dialog.current?.showModal();
      }
    }
    document.addEventListener('keydown',shortcut);
    return ()=>document.removeEventListener('keydown',shortcut);
  },[]);
  return <>
    <button className="find" aria-label="Search Knoxpo" title="Search Knoxpo (Ctrl or Command + K)" onClick={()=>dialog.current?.showModal()}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="M15 15l6 6"/></svg>
    </button>
    <dialog ref={dialog} aria-label="Search Knoxpo" onClose={()=>setQuery('')} onClick={e=>{if(e.target===e.currentTarget)dialog.current?.close()}}>
      <div className="search-box">
        <div><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><circle cx="10" cy="10" r="7"/><path d="M15 15l6 6"/></svg><input type="search" aria-label="Search pages and projects" placeholder="Search pages and projects" value={query} onChange={e=>setQuery(e.target.value)}
          onKeyDown={e=>{if(e.key==='Enter' && hits[0])location.assign(href(base,hits[0].path))}}/>
          <button onClick={()=>dialog.current?.close()} aria-label="Close search">×</button></div>
        <p className="eyebrow">{query.trim()?'Results':'Suggested'}</p>
        <nav aria-label="Search results">{hits.map(d=><a key={d.path} href={href(base,d.path)}>{['Research','Engineering','Ventures'].includes(d.title)?'Knoxpo ':''}{d.title}<span aria-hidden="true">{d.path.startsWith('/')?'→':'↗'}</span></a>)}
        {!hits.length && <p role="status">No matches. Try a project or team name.</p>}</nav>
      </div>
    </dialog>
  </>;
}

export function Brief() {
  const [index, select] = useState(0);
  const [drafts, setDrafts] = useState<Record<string,string>>({});
  useEffect(()=>{
    const id = new URLSearchParams(location.search).get('service');
    const service = services.find(item => item.id === id);
    if (service) setDrafts({engineering:service.brief});
  },[]);
  useEffect(()=>{
    const sync = () => {
      const next = contacts.findIndex(c=>location.hash==='#'+c.id);
      if (next>=0) select(next);
    };
    sync();
    window.addEventListener('hashchange',sync);
    return ()=>window.removeEventListener('hashchange',sync);
  },[]);
  const contact = contacts[index];
  const message = drafts[contact.id] ?? '';
  function write(value:string) {
    setDrafts(previous=>({...previous,[contact.id]:value}));
  }
  return <div className="brief">
    <label>Inquiry topic<select value={index} onChange={event=>select(Number(event.target.value))}>
      {contacts.map((item,i)=><option value={i} key={item.id}>{item.title}</option>)}
    </select></label>
    <label>Message <span className="counter">{message.length} / 700</span><Textarea value={message} maxLength={700} onChange={event=>write(event.target.value)} placeholder={contact.description}/></label>
    <div className="actions"><a className="button" href={'mailto:'+contact.email+'?subject='+encodeURIComponent(contact.subject)+'&body='+encodeURIComponent(message)}>Open email draft ↗</a>
    <span>{contact.email}</span></div>
  </div>;
}

export function Reading({html}:{html:string}) {
  const [size,resize] = useState(14);
  const [active,setActive] = useState(-1);
  const prose = useRef<HTMLElement>(null);
  useEffect(()=>{
    const sections = [...prose.current!.querySelectorAll('h2')];
    const sync = ()=>setActive(sections.findLastIndex(node=>node.getBoundingClientRect().top<=145));
    sync();
    window.addEventListener('scroll',sync,{passive:true});
    return ()=>window.removeEventListener('scroll',sync);
  },[size]);
  const headings:string[] = [];
  const content=html.replace(/<h2>(.*?)<\/h2>/g,(_,title:string)=>{
    headings.push(title);
    return '<h2 id="part-'+headings.length+'">'+title+'</h2>';
  });
  return <div className="frame article-wrap reading">
    <nav aria-label="On this page"><div className="type-tools">
        <Button variant="outline" size="icon" aria-label="Decrease text size" disabled={size<=14} onClick={()=>resize(size-2)}><Minus/></Button>
        <output aria-label="Text size">{size} px</output>
        <Button variant="outline" size="icon" aria-label="Increase text size" disabled={size>=22} onClick={()=>resize(size+2)}><Plus/></Button>
      </div>
      {!!headings.length && <strong>On this page</strong>}
      {headings.map((title,i)=><a key={title} aria-current={active===i?"location":undefined} href={'#part-'+(i+1)}>{title}</a>)}
    </nav>
    <article ref={prose} style={{fontSize:size}} className="prose" dangerouslySetInnerHTML={{__html:content}}/>
  </div>;
}
