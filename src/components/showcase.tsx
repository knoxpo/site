import { useDeltaSignal, useDeltaValue } from '@joinbud/delta-react';
import { ArrowRight, ArrowUpRight, Pause, Play } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { DivisionArt } from '@/art/division-art';
import { divisions } from '@/data/content';
import { externalLink, href, linkProps } from '@/data/routes';
import { projectPages, researchProjects, upcoming } from '@/data/projects';
import { ProjectMark } from '@/components/brand';
import { Link } from '@/components/link';

const directory = [...projectPages, ...upcoming];

export function ProjectDirectory({base}:{base:string}) {
  const pausedSignal = useDeltaSignal(false);
  const paused = useDeltaValue(pausedSignal);
  const Control = paused ? Play : Pause;
  return <nav className="frame project-directory" aria-label="Projects and products" data-paused={paused}
    onFocus={event=>{
      if (event.target.matches('a:focus-visible')) event.target.scrollIntoView({inline:'nearest',block:'nearest'});
    }}>
    <div className="project-window">
      <div className="project-rail">
        {['original','copy'].map(row=><div key={row} className="project-row" aria-hidden={row==='copy' || undefined}>
          {directory.map(project=><Link key={project.id} href={href(base,project.path)}
            tabIndex={row==='copy' ? -1 : undefined}>
            <ProjectMark base={base} id={project.id}/>{project.title}<ArrowRight size={16} aria-hidden/>
          </Link>)}
        </div>)}
      </div>
    </div>
    <button type="button" className="rail-toggle" onClick={()=>pausedSignal.update(value=>!value)}
      aria-label={paused?'Resume project scrolling':'Pause project scrolling'}>
      <Control size={15} aria-hidden/>
    </button>
  </nav>;
}

const highlights = [
  [['All projects','/research/#projects'],['Publications','/publications/']],
  [['Services','/engineering/#services'],['How we work','/engineering/#process']],
  [['Meet Bidancer','/ventures/bidancer/'],['Business Suite','/ventures/#business-suite']],
];

export function Showcase({base}:{base:string}) {
  return <section id="work" className="divisions">
    <Tabs defaultValue="research" className="frame stacked-tabs">
      <TabsList aria-label="Knoxpo divisions" activateOnFocus>
        {divisions.map(item=><TabsTrigger value={item.icon} key={item.icon}>
          <span>Knoxpo </span>{item.name}
        </TabsTrigger>)}
      </TabsList>
      {divisions.map((item,i)=><TabsContent keepMounted value={item.icon} key={item.icon}>
        <div>
          <h2>Knoxpo <em>{item.name}</em></h2>
          <p>{item.description}</p>
          <Link className="button" href={href(base,item.path)}>{item.cta}<ArrowRight aria-hidden size={16}/></Link>
          <div className="actions">{highlights[i].map(([label,url])=>{
            const Icon = url.startsWith('/') ? ArrowRight : ArrowUpRight;
            return <Link key={label} {...linkProps(base,url)}>{label}<Icon size={14} aria-hidden/></Link>;
          })}</div>
        </div>
        <DivisionArt kind={item.icon}/>
      </TabsContent>)}
    </Tabs>
  </section>;
}

export function Portfolio({base}:{base:string}) {
  return <section className="frame portfolio" id="projects">
    <h2>Research projects</h2>
    <div>{researchProjects.map(project=><article key={project.id} data-project={project.id}>
      <Link className="project-cover" href={href(base,project.path)} aria-label={'Explore '+project.title}>
        <ProjectMark base={base} id={project.id}/>
      </Link>
      <p className="eyebrow">{project.domain}</p>
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      <p>{project.example}</p>
      <div>
        <Link className="text-link" href={href(base,project.path)} aria-label={project.title+' overview'}>Overview <ArrowRight size={15} aria-hidden/></Link>
        <a className="text-link" href={project.url} {...externalLink} aria-label={project.title+' project site'}>Project site <ArrowUpRight size={15} aria-hidden/></a>
      </div>
    </article>)}</div>
  </section>;
}
