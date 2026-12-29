import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';
import { Study } from './assembly';
import { divisions } from './content';
import { externalLink, href, linkProps } from './routes';
import { projectPages, researchProjects } from './projects';
import { ProjectMark } from './brand';

export function ProjectDirectory({base}:{base:string}) {
  return <nav className="frame project-directory" aria-label="Projects and products">
    {projectPages.map(project=><a key={project.id} href={href(base,project.path)}>
      <ProjectMark base={base} id={project.id}/>{project.title}<ArrowRight size={16} aria-hidden/>
    </a>)}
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
      <TabsList aria-label="Knoxpo divisions">
        {divisions.map(item=><TabsTrigger value={item.icon} key={item.icon}>
          <span>Knoxpo </span>{item.name}
        </TabsTrigger>)}
      </TabsList>
      {divisions.map((item,i)=><TabsContent keepMounted value={item.icon} key={item.icon}>
        <div>
          <h2>Knoxpo <em>{item.name}</em></h2>
          <p>{item.description}</p>
          <a className="button" href={href(base,item.path)}>{item.cta}<ArrowRight aria-hidden size={16}/></a>
          <div className="actions">{highlights[i].map(([label,url])=>{
            const Icon = url.startsWith('/') ? ArrowRight : ArrowUpRight;
            return <a key={label} {...linkProps(base,url)}>{label}<Icon size={14} aria-hidden/></a>;
          })}</div>
        </div>
        <Study kind={item.icon} step={i}/>
      </TabsContent>)}
    </Tabs>
  </section>;
}

export function Portfolio({base}:{base:string}) {
  return <section className="frame portfolio" id="projects">
    <h2>Research projects</h2>
    <div>{researchProjects.map(project=><article key={project.id} data-project={project.id}>
      <a className="project-cover" href={href(base,project.path)} aria-label={'Explore '+project.title}>
        <ProjectMark base={base} id={project.id}/>
      </a>
      <p className="eyebrow">{project.domain}</p>
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      <p>{project.example}</p>
      <div>
        <a className="text-link" href={href(base,project.path)} aria-label={project.title+' overview'}>Overview <ArrowRight size={15} aria-hidden/></a>
        <a className="text-link" href={project.url} {...externalLink} aria-label={project.title+' project site'}>Project site <ArrowUpRight size={15} aria-hidden/></a>
      </div>
    </article>)}</div>
  </section>;
}
