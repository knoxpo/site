import { useDeltaSignal, useDeltaValue } from '@joinbud/delta-react';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import {
  ArrowRight, ArrowUpRight, BookOpen, ChevronDown, FileText,
  List, Minus, Plus,
} from 'lucide-react';
import { useEffect, useRef } from 'react';
import { externalLink, href, linkProps } from '@/data/routes';
import { contacts, launchArticle, publications, services } from '@/data/content';
import { aiServices } from '@/data/ai-services';
import { researchProjects, upcoming } from '@/data/projects';
import { ProjectMark } from '@/components/brand';
import { Link } from '@/components/link';
export { Search } from '@/components/layout/search';

export function Brief() {
  const contactSignal = useDeltaSignal<(typeof contacts)[number]>(contacts[0]);
  const contact = useDeltaValue(contactSignal);
  const draftsSignal = useDeltaSignal<Record<string,string>>({});
  const drafts = useDeltaValue(draftsSignal);
  useEffect(()=>{
    const id = new URLSearchParams(location.search).get('service');
    const service = [...services, ...aiServices].find(item => item.id === id);
    if (service) draftsSignal.set({engineering:service.brief});
    const product = upcoming.find(item => item.id === new URLSearchParams(location.search).get('product'));
    if (product) draftsSignal.set({partnerships:'I’d like to join the early beta for '+product.title+'.\nWhat does our business do?\nHow do we handle this today?'});
  },[]);
  useEffect(()=>{
    const sync = () => {
      const next = contacts.find(c=>location.hash==='#'+c.id);
      if (next) contactSignal.set(next);
    };
    sync();
    window.addEventListener('hashchange',sync);
    return ()=>window.removeEventListener('hashchange',sync);
  },[]);
  const topics = contacts.map(({id, title})=>({value:id, label:title}));
  const message = drafts[contact.id] ?? '';
  function write(value:string) {
    draftsSignal.update(previous=>({...previous,[contact.id]:value}));
  }
  return <div className="brief">
    {contacts.map(item=><span className="topic-anchor" key={item.id} id={item.id} aria-hidden/>)}
    <h2>Start a conversation</h2>
    <label htmlFor="inquiry-topic">Inquiry topic</label>
    <Select items={topics} value={contact.id} onValueChange={id=>{
      const next = contacts.find(item=>item.id===id);
      if (!next) return;
      history.replaceState(history.state,'','#'+next.id);
      contactSignal.set(next);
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
        return <Link className="library-entry" key={item.path} {...linkProps(base,item.path)}>
          <div>
            <p className="eyebrow">{item.category}</p>
            <h3>{item.title}</h3>
          </div>
          <p>{item.description}</p>
          <span className="library-action">
            {external?'View':'Read'} {item.type.toLowerCase()}
            {external?<ArrowUpRight size={16} aria-hidden/>:<ArrowRight size={16} aria-hidden/>}
          </span>
        </Link>;
      })}
    </div>
    <Link className="library-more" href={href(base,'/insights/')}>
      <FileText aria-hidden size={18}/> Read company news in Insights <ArrowRight size={16} aria-hidden/>
    </Link>
  </section>;
}

export function Repositories({base}:{base:string}) {
  return <section className="frame library">
    <h2>Projects and repositories</h2>
    <div className="repositories">
      {researchProjects.map(project=>{
        return <article key={project.id}>
          <div className="repository-label"><ProjectMark base={base} id={project.id}/>{project.domain}</div>
          <h3><Link href={href(base,project.path)}>{project.title}<ArrowRight aria-hidden size={16}/></Link></h3>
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
  return <section className="frame library" aria-label="Latest updates">
    <Link className="latest-story" href={href(base,launchArticle.path)}>
      <div>
        <p className="eyebrow">{launchArticle.type} <time dateTime={launchArticle.date}>{date}</time></p>
        <h2>{launchArticle.title}</h2>
        <p>{launchArticle.description}</p>
        <span className="library-action">Read the announcement<ArrowRight size={16} aria-hidden/></span>
      </div>
      <img src={href(base,'/art/planes-768.webp')} alt="" width="768" height="512"/>
    </Link>
    <Link className="library-more" href={href(base,'/publications/')}>
      <BookOpen aria-hidden size={18}/> Explore technical reports in Publications <ArrowRight size={16} aria-hidden/>
    </Link>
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
  const sizeSignal = useDeltaSignal(14);
  const size = useDeltaValue(sizeSignal);
  const activeSignal = useDeltaSignal(-1);
  const active = useDeltaValue(activeSignal);
  const prose = useRef<HTMLElement>(null);
  const {sections, content} = indexDocument(html);
  useEffect(()=>{
    const targets = [...prose.current!.querySelectorAll('[id^="part-"]')];
    const sync = ()=>{
      // At the bottom, short final sections cannot scroll up to the sticky header.
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1;
      const anchor = atEnd ? targets.findIndex(node=>'#'+node.id===location.hash && node.getBoundingClientRect().top>=64) : -1;
      const latest = targets.findLastIndex(node=>node.getBoundingClientRect().top<=135);
      activeSignal.set(atEnd ? (anchor>=0 ? anchor : targets.length-1) : latest);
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
        <Button variant="ghost" size="icon" aria-label="Decrease text size" disabled={size<=14} onClick={()=>sizeSignal.set(size-2)}><Minus/></Button>
        <output aria-label="Text size">{size} px</output>
        <Button variant="ghost" size="icon" aria-label="Increase text size" disabled={size>=22} onClick={()=>sizeSignal.set(size+2)}><Plus/></Button>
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
