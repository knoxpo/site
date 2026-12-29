import { Textarea } from './components/ui/textarea';
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from './components/ui/select';
import { Button } from './components/ui/button';
import {
  ArrowRight, ArrowUpRight, BookOpen, ChevronDown, FileText,
  List, Minus, Plus, Search as SearchIcon, X,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { externalLink, href, linkProps, pages } from './routes';
import { contacts, launchArticle, publications, services } from './content';
import { businessSuite, projectPages, researchProjects } from './projects';
import { services as engineeringServices, solutions, technologies, industries } from './engineering-catalog';
import { ProjectMark } from './brand';

const suggested = new Set(['/research/', '/engineering/', '/ventures/', ...projectPages.map(p => p.path)]);
const destinations = [
  ...pages.map(page => ({
    title: 'division' in page || page.label === 'Knoxpo' || page.path.split('/').length > 3 ? page.title : page.label,
    text: [page.title, page.description, 'domain' in page && page.domain, 'example' in page && page.example].filter(Boolean).join(' '),
    path: page.path,
  })),
  ...publications.slice(1).map(p=>({title:p.title,text:p.description,path:p.path})),
  { title: 'Solutions', text: solutions.map(s=>s.title).join(' '), path: '/engineering/#solutions' },
  { title: 'Services', text: engineeringServices.map(s=>s.title).join(' '), path: '/engineering/#services' },
  { title: 'Technologies', text: technologies.flatMap(t=>[t.title,...t.items]).join(' '), path: '/engineering/#technologies' },
  { title: 'Industries', text: industries.join(' '), path: '/engineering/#industries' },
  { title: 'Knoxpo Business Suite', text: 'Ventures early beta', path: '/ventures/#business-suite' },
  ...businessSuite.map(product=>({
    title: product.title, text: product.category+' Knoxpo Business Suite', path: '/ventures/#'+product.id,
  })),
];

export function Search({base}:{base:string}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState('');
  const term = query.trim().toLowerCase();
  function titleRank(item: typeof destinations[number]) {
    const title = item.title.toLowerCase();
    if (title === term) return 3;
    if (title.startsWith(term)) return 2;
    return title.includes(term) ? 1 : 0;
  }
  const hits = term ? destinations.filter(d=>(d.title+' '+d.text).toLowerCase().includes(term))
    .sort((a,b)=>titleRank(b)-titleRank(a)) :
    destinations.filter(item=>suggested.has(item.path));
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
  function navigate(event:React.KeyboardEvent<HTMLDivElement>) {
    if (event.altKey || event.metaKey || event.ctrlKey || !['ArrowDown','ArrowUp'].includes(event.key)) return;
    const items = Array.from(event.currentTarget.querySelectorAll<HTMLElement>('input, nav a'));
    const index = items.indexOf(event.target as HTMLElement);
    if(index < 0 || items.length < 2) return;
    event.preventDefault();
    const step = event.key==='ArrowDown' ? 1 : -1;
    items[(index + step + items.length) % items.length].focus();
  }

  return <>
    <button className="find" aria-label="Search Knoxpo" title="Search Knoxpo (Ctrl or Command + K)" onClick={()=>dialog.current?.showModal()}>
      <SearchIcon size={19} strokeWidth={1.8} aria-hidden/>
    </button>
    <dialog ref={dialog} aria-label="Search Knoxpo" onClose={()=>setQuery('')} onClick={e=>{if(e.target===e.currentTarget)dialog.current?.close()}}>
      <div className="search-box" onKeyDown={navigate}>
        <div>
          <SearchIcon size={18} aria-hidden/>
          <input type="search" aria-label="Search pages and projects" placeholder="Search Knoxpo" value={query} onChange={e=>setQuery(e.target.value)}
            onKeyDown={e=>{
              if(e.key==='Enter' && !e.nativeEvent.isComposing && !e.repeat) {
                e.preventDefault();
                dialog.current?.querySelector<HTMLAnchorElement>('nav a')?.click();
              }
            }}/>
          <button onClick={()=>dialog.current?.close()} aria-label="Close search"><X size={18} aria-hidden/></button>
        </div>
        <p className="eyebrow" role="status">{term ? hits.length+' '+(hits.length===1?'result':'results') : 'Suggested'}</p>
        <nav aria-label="Search results">
          {hits.map(d=>{
            const project = projectPages.find(p=>p.path===d.path);
            return <a key={d.path} {...linkProps(base,d.path)} onClick={()=>dialog.current?.close()}>
              {project && <ProjectMark id={project.id} base={base}/>}
              {['Research','Engineering','Ventures'].includes(d.title)?'Knoxpo ':''}{d.title}
              {d.path.startsWith('/')?<ArrowRight size={16} aria-hidden/>:<ArrowUpRight size={16} aria-hidden/>}
          </a>})}
          {!hits.length && <p>No matches. Try a project or team name.</p>}
        </nav>
      </div>
    </dialog>
  </>;
}

export function Brief() {
  const [contact, select] = useState<(typeof contacts)[number]>(contacts[0]);
  const [drafts, setDrafts] = useState<Record<string,string>>({});
  useEffect(()=>{
    const id = new URLSearchParams(location.search).get('service');
    const service = services.find(item => item.id === id);
    if (service) setDrafts({engineering:service.brief});
  },[]);
  useEffect(()=>{
    const sync = () => {
      const next = contacts.find(c=>location.hash==='#'+c.id);
      if (next) select(next);
    };
    sync();
    window.addEventListener('hashchange',sync);
    return ()=>window.removeEventListener('hashchange',sync);
  },[]);
  const topics = contacts.map(({id, title})=>({value:id, label:title}));
  const message = drafts[contact.id] ?? '';
  function write(value:string) {
    setDrafts(previous=>({...previous,[contact.id]:value}));
  }
  return <div className="brief">
    {contacts.map(item=><span className="topic-anchor" key={item.id} id={item.id} aria-hidden/>)}
    <h2>Start a conversation</h2>
    <label htmlFor="inquiry-topic">Inquiry topic</label>
    <Select items={topics} value={contact.id} onValueChange={id=>{
      const next = contacts.find(item=>item.id===id);
      if (!next) return;
      history.replaceState(history.state,'','#'+next.id);
      select(next);
    }}>
      <SelectTrigger id="inquiry-topic"><SelectValue/></SelectTrigger>
      <SelectContent alignItemWithTrigger={false} sideOffset={6} className="inquiry-topics">
        <SelectGroup>
          {topics.map(({value,label})=><SelectItem key={value} value={value}>{label}</SelectItem>)}
        </SelectGroup>
      </SelectContent>
    </Select>
    <label>Message <span className="counter">{message.length} / 700</span><Textarea value={message} maxLength={700} onChange={event=>write(event.target.value)} placeholder={contact.description}/></label>
    <p className="draft-note">You’ll review and send the message in your email app.</p>
    <div className="actions"><a className="button" href={'mailto:'+contact.email+'?subject='+encodeURIComponent(contact.subject)+'&body='+encodeURIComponent(message)}>Open email draft <ArrowUpRight size={16} aria-hidden/></a>
    <span>{contact.email}</span></div>
  </div>;
}

export const topicNames = ['All', 'Systems', 'Developer tools'] as const;

export function PublicationList({base, topic}:{base:string; topic:number}) {
  const records = publications.filter(item=>topic===0 || item.category===topicNames[topic]);
  return <section className="frame library" id="records">
    <h2>Browse publications</h2>
    <div aria-live="polite">
      {records.map(item=>{
        const external = item.path.startsWith('https:');
        return <a className="library-entry" key={item.path} {...linkProps(base,item.path)}>
          <div>
            <p className="eyebrow">{item.category}</p>
            <h3>{item.title}</h3>
          </div>
          <p>{item.description}</p>
          <span className="library-action">
            {external?'View':'Read'} {item.type.toLowerCase()}
            {external?<ArrowUpRight size={16} aria-hidden/>:<ArrowRight size={16} aria-hidden/>}
          </span>
        </a>;
      })}
    </div>
  </section>;
}

export function Repositories({base}:{base:string}) {
  return <section className="frame library">
    <h2>Projects and repositories</h2>
    <div className="repositories">
      {researchProjects.map(project=>{
        return <article key={project.id}>
          <div className="repository-label"><ProjectMark base={base} id={project.id}/>{project.domain}</div>
          <h3><a href={href(base,project.path)}>{project.title}<ArrowRight aria-hidden size={16}/></a></h3>
          <p>{project.description}</p>
          <div className="repository-links">
            <a href={project.repository} {...externalLink}>Browse source<ArrowUpRight aria-hidden size={15}/></a>
            <a href={project.repository+'/issues'} {...externalLink}>View issues<ArrowUpRight aria-hidden size={15}/></a>
            <a href={project.url} {...externalLink}>Project site<ArrowUpRight aria-hidden size={15}/></a>
          </div>
        </article>;
      })}
    </div>
  </section>;
}

export function Updates({base}:{base:string}) {
  const date = new Intl.DateTimeFormat('en', {dateStyle:'long',timeZone:'UTC'}).format(new Date(launchArticle.date));
  return <section className="frame library">
    <h2>Latest updates</h2>
    <a className="library-entry" href={href(base,launchArticle.path)}>
      <div>
        <p className="eyebrow">{launchArticle.type} <time dateTime={launchArticle.date}>{date}</time></p>
        <h3>{launchArticle.title}</h3>
      </div>
      <p>{launchArticle.description}</p>
      <span className="library-action">Read the announcement<ArrowRight size={16} aria-hidden/></span>
    </a>
    <a className="library-more" href={href(base,'/publications/')}>
      <BookOpen aria-hidden size={18}/> Browse research publications <ArrowRight size={16} aria-hidden/>
    </a>
  </section>;
}

// The terms document uses ordered clauses instead of section headings.
const clauseLabels = [
  'Availability and warranties', 'Content and copyright', 'Device liability',
  'Use of materials', 'External sites', 'Prohibited content', 'Revisions',
];

function indexDocument(html:string) {
  const sections:string[] = [];
  const content = html.includes('<h2>') ?
    html.replace(/<h2>(.*?)<\/h2>/g,(_,title:string)=>{
      sections.push(title.replaceAll('&amp;', '&'));
      return '<h2 id="part-'+sections.length+'">'+title+'</h2>';
    }) :
    html.replace(/<li>/g,()=>{
      sections.push(clauseLabels[sections.length] ?? 'Clause '+(sections.length+1));
      return '<li id="part-'+sections.length+'">';
    });
  return {sections, content};
}

export function Reading({html}:{html:string}) {
  const [size,resize] = useState(14);
  const [active,setActive] = useState(-1);
  const prose = useRef<HTMLElement>(null);
  const {sections, content} = indexDocument(html);
  useEffect(()=>{
    const targets = [...prose.current!.querySelectorAll('[id^="part-"]')];
    const sync = ()=>{
      // At the bottom, short final sections cannot scroll up to the sticky header.
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1;
      const anchor = atEnd ? targets.findIndex(node=>'#'+node.id===location.hash && node.getBoundingClientRect().top>=64) : -1;
      const latest = targets.findLastIndex(node=>node.getBoundingClientRect().top<=135);
      setActive(atEnd ? (anchor>=0 ? anchor : targets.length-1) : latest);
    };
    sync();
    window.addEventListener('scroll',sync,{passive:true});
    window.addEventListener('resize',sync);
    window.addEventListener('hashchange',sync);
    return ()=>{
      window.removeEventListener('scroll',sync);
      window.removeEventListener('resize',sync);
      window.removeEventListener('hashchange',sync);
    };
  },[size,html]);

  const index = sections.map((title,i)=><a key={i} aria-current={active===i?'location':undefined}
    href={'#part-'+(i+1)} onClick={event=>{
      const details = event.currentTarget.closest('details');
      if (details) details.open = false;
    }}>{title}</a>);

  return <div className="frame article-wrap reading">
    <nav aria-label="On this page">
      <div className="type-tools">
        <Button variant="ghost" size="icon" aria-label="Decrease text size" disabled={size<=14} onClick={()=>resize(size-2)}><Minus/></Button>
        <output aria-label="Text size">{size} px</output>
        <Button variant="ghost" size="icon" aria-label="Increase text size" disabled={size>=22} onClick={()=>resize(size+2)}><Plus/></Button>
      </div>
      <div className="reading-index">
        <h2><FileText size={16} aria-hidden/>On this page</h2>
        {index}
      </div>
      <details className="reading-dropdown">
        <summary><List size={16} aria-hidden/>Contents<ChevronDown size={14} aria-hidden/></summary>
        {index}
      </details>
    </nav>
    <article ref={prose} style={{fontSize:size}} className="prose" dangerouslySetInnerHTML={{__html:content}}/>
  </div>;
}
