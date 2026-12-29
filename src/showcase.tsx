import { ArrowRight, ArrowUpRight, Atom, Braces, Route, Server, Wind, Zap } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';
import { Study } from './assembly';
import { divisions, projects } from './content';
import { auris, href } from './routes';

const stack = [
  [Route,'JoinBud Router'],[Zap,'Delta'],[Atom,'React'],[Braces,'TypeScript'],
  [Wind,'Tailwind CSS'],[Server,'Bun'],
] as const;

export function Stack() {
  return <div className="toolstrip">
    <div className="frame">
      <span className="eyebrow" id="stack-label">Behind this site</span>
      <ul aria-labelledby="stack-label">
        {stack.map(([Icon,name])=><li key={name}><Icon aria-hidden size={17}/>{name}</li>)}
      </ul>
    </div>
  </div>;
}

const highlights = [
  [['Auris Micro OS',auris.path],['JoinBud',projects[1].url],['Unified DB',projects[2].url]],
  [['Services','/engineering/#capabilities'],['How we work','/engineering/#process']],
  [['Visit Bidancer','https://bidancer.com/'],['Partnerships','/partnerships/']],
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
            return <a key={label} href={href(base,url)}>{label}<Icon size={14} aria-hidden/></a>;
          })}</div>
        </div>
        <Study kind={item.icon} step={i}/>
      </TabsContent>)}
    </Tabs>
  </section>;
}

function ProjectDrawing({index}:{index:number}) {
  return <svg className="project-art" viewBox="0 0 360 174" fill="none" stroke="currentColor" aria-hidden>
    {index===0 ? <>
      {Array.from({length:8},(_,i)=><path key={i} transform={'translate(0 '+(i*7-21)+')'}
        d="M0 94H54L73 75H112L128 29L152 129L177 60L190 94H253L268 79H360"
        opacity={i===3?1:.18} stroke={i===3?'#ff762b':'currentColor'} strokeWidth={i===3?3:1}/>)}
      <circle cx="128" cy="29" r="5" fill="#ff762b" stroke="none"/>
      <path className="scan" d="M0 0V174" stroke="#ff762b"/>
    </> : index===1 ? <>
      {[28,87,146].map(y=><g key={y}>
        <path d={'M42 87 C130 87 100 '+y+' 180 '+y+' S230 87 318 87'} opacity=".5"/>
        <path className="packet" pathLength="100" strokeDasharray="15 85" strokeWidth="3" stroke="#ff762b"
          d={'M42 87 C130 87 100 '+y+' 180 '+y+' S230 87 318 87'}/>
        <rect x="166" y={y-14} width="28" height="28" rx="7" fill="#252627"/>
      </g>)}
      {[42,318].map(x=><circle key={x} cx={x} cy="87" r="11" fill="#ff762b" stroke="none"/>)}
    </> : <>
      {Array.from({length:6},(_,i)=><g key={i} transform={'translate(180 '+(43+18*i)+')'}>
        <path d="M-96 0L0 -35L96 0L0 35Z" stroke={i===2?'#ff762b':'currentColor'} opacity=".72" fill={i===2?'#ff762b':'#191a1c'}/>
        <path d="M-64 12L32 -23M-32 23L64 -12M-64 -12L32 23M-32 -23L64 12" opacity=".42"/>
      </g>)}
    </>}
  </svg>;
}

export function Portfolio({base}:{base:string}) {
  return <section className="frame portfolio" id="projects">
    <h2>Research projects</h2>
    <div>{projects.map((project,index)=><article key={project.name}>
      <ProjectDrawing index={index}/>
      <p className="eyebrow">{project.domain}</p>
      <h3>{project.name}</h3>
      <p>{project.description}</p>
      <p>{project.evidence}</p>
      <div>
        {index===0 && <a className="text-link" href={href(base,auris.path)}>Explore research <ArrowRight size={15} aria-hidden/></a>}
        <a className="text-link" href={project.url} aria-label={project.name+' project site'}>Project site <ArrowUpRight size={15} aria-hidden/></a>
        {index===1 && <a className="text-link" href={projects[1].repository}>View source <ArrowUpRight size={15} aria-hidden/></a>}
      </div>
    </article>)}</div>
  </section>;
}
