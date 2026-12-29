import { useEffect, useRef, useState } from 'react';
import { pages, href } from './routes';
import { contacts, projects, publications } from './content';

const destinations = [
  ...pages.map(p=>({title:p.id==='home'?'Home':p.path.split('/').length>3?p.title:p.label==='Knoxpo'?p.title:p.label, text:p.title+' '+p.description,path:p.path})),
  ...projects.slice(1).map(p=>({title:p.name,text:p.description,path:p.url})),
  ...publications.slice(1).map(p=>({title:p.title,text:p.description,path:p.path})),
];

export function Search({base}:{base:string}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState('');
  const hits = destinations.filter(d=>(d.title+' '+d.text).toLowerCase().includes(query.trim().toLowerCase()));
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
        <div><input type="search" aria-label="Search pages and projects" placeholder="Search pages and projects" value={query} onChange={e=>setQuery(e.target.value)}
          onKeyDown={e=>{if(e.key==='Enter' && hits[0])location.assign(href(base,hits[0].path))}}/>
          <button onClick={()=>dialog.current?.close()}>Close</button></div>
        <nav aria-label="Search results">{hits.map(d=><a key={d.path} href={href(base,d.path)}>{d.title}<span aria-hidden="true">{d.path.startsWith('/')?'→':'↗'}</span></a>)}
        {!hits.length && <p role="status">No matches. Try a project or team name.</p>}</nav>
      </div>
    </dialog>
  </>;
}

export function Brief() {
  const [index, select] = useState(0);
  const [message, write] = useState('');
  const contact = contacts[index];
  return <div className="brief">
    <label>Inquiry topic<select value={index} onChange={event=>select(Number(event.target.value))}>
      {contacts.map((item,i)=><option value={i} key={item.id}>{item.title}</option>)}
    </select></label>
    <label>Message<textarea value={message} maxLength={700} onChange={event=>write(event.target.value)} placeholder={contact.description}/></label>
    <div className="actions"><a className="button" href={'mailto:'+contact.email+'?subject='+encodeURIComponent(contact.subject)+'&body='+encodeURIComponent(message)}>Open email draft ↗</a>
    <span>{contact.email}</span></div>
  </div>;
}

export function Reading({html}:{html:string}) {
  const headings:string[] = [];
  const content=html.replace(/<h2>(.*?)<\/h2>/g,(_,title:string)=>{
    headings.push(title);
    return '<h2 id="part-'+headings.length+'">'+title+'</h2>';
  });
  return <div className="frame article-wrap reading">
    <nav aria-label="On this page"><strong>On this page</strong>
      {headings.map((title,i)=><a key={title} href={'#part-'+(i+1)}>{title}</a>)}
    </nav>
    <article className="prose" dangerouslySetInnerHTML={{__html:content}}/>
  </div>;
}
