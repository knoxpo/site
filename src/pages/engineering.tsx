import { useDeltaSignal, useDeltaValue } from '@joinbud/delta-react';
import { useRef } from 'react';
import { Minus, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { industries, industryExamples, services, solutions } from '@/data/engineering-catalog';
import { AiCards } from '@/components/ai-cards';
import { Arrow, Link } from '@/components/link';
import { aiOverview } from '@/data/ai-services';
import { href } from '@/data/routes';
import { TechnologyShowcase } from '@/components/technology-showcase';
import { CatalogIllustration } from '@/art/catalog-illustration';
import { solutionArt } from '@/art/solution-art';
import { serviceArt } from '@/art/service-art';
import { industryArt } from '@/art/industry-art';

function useDisclosures(id:'solutions'|'services') {
  const list = useRef<HTMLDivElement>(null);
  const allOpenSignal = useDeltaSignal(false);
  const allOpen = useDeltaValue(allOpenSignal);
  const toggle = <Button variant="link" className="offer-toggle" aria-controls={id+'-list'}
    onClick={()=>list.current?.querySelectorAll('details').forEach(item=>{item.open=!allOpen})}>
    {allOpen ? <Minus aria-hidden/> : <Plus aria-hidden/>}
    {allOpen?'Collapse all':'Expand all'}<span className="sr-only"> {id}</span>
  </Button>;
  const sync = () => allOpenSignal.set(!list.current?.querySelector('details:not([open])'));
  return {list,toggle,sync};
}

function Solutions() {
  const selectedSignal = useDeltaSignal(0);
  const selected = useDeltaValue(selectedSignal);
  const {list,toggle,sync} = useDisclosures('solutions');
  const current=solutions[selected];
  return <section id="solutions" className="feature-ink engineering-solutions" aria-labelledby="solutions-heading">
    <div className="frame division-section">
      <div>
        <p className="eyebrow"><span/>What we build</p>
        <div className="division-head"><h2 id="solutions-heading">Solutions</h2>{toggle}</div>
        <div ref={list} id="solutions-list">
          {solutions.map(({title,description,example},i)=>
            <details key={title} open={i===0} onToggle={sync} data-selected={i===selected}>
              <summary onClick={()=>selectedSignal.set(i)} onFocus={()=>selectedSignal.set(i)}>
                <span aria-hidden>{String(i+1).padStart(2,'0')}</span>
                {title}<Plus aria-hidden size={19}/>
              </summary>
              <div className="solution-detail">
                <div className="inline-scene"><CatalogIllustration scene={solutionArt[title]}/></div>
                <p>{description}</p>
                <p className="inline-example">{example}</p>
              </div>
            </details>
          )}
        </div>
      </div>
      <figure className="solution-focus" data-art-trigger="" aria-hidden>
        <div className="solution-drawing">
          <CatalogIllustration scene={solutionArt[current.title]}/>
        </div>
        <figcaption key={current.title}>
          <span>{current.title}</span>
          <p>{current.example}</p>
        </figcaption>
      </figure>
    </div>
  </section>;
}

function Services() {
  const {list,toggle,sync} = useDisclosures('services');
  return <section id="services" className="frame division-section engineering-services" aria-labelledby="services-heading">
    <p className="eyebrow"><span/>How we can help</p>
    <div className="division-head"><h2 id="services-heading">Services</h2>{toggle}</div>
    <div ref={list} id="services-list">
      {services.map(({title,description,example})=>
        <details key={title} onToggle={sync}>
          <summary>
            <CatalogIllustration scene={serviceArt[title]}/>
            <span className="service-title">{title}<Plus aria-hidden size={19}/></span>
            <span className="service-description">{description}</span>
          </summary>
          <p className="service-example">{example}</p>
        </details>
      )}
    </div>
  </section>;
}

function Industries() {
  return <section id="industries" className="engineering-industries" aria-labelledby="industries-heading">
    <div className="frame division-section">
      <p className="eyebrow"><span/>Software in everyday use</p>
      <h2 id="industries-heading">Industries</h2>
      <div className="industry-grid">
        {industries.map(name=><article key={name}>
          <CatalogIllustration scene={industryArt[name]}/>
          <div><h3>{name}</h3><p>{industryExamples[name]}</p></div>
        </article>)}
      </div>
    </div>
  </section>;
}

function Ai({base}:{base:string}) {
  return <section id="ai" className="frame division-section" aria-labelledby="ai-heading">
    <p className="eyebrow"><span/>{aiOverview.title}</p>
    <div className="division-head">
      <h2 id="ai-heading">Put AI agents to work</h2>
      <Link className="text-link" href={href(base,aiOverview.path)}>Explore AI engineering <Arrow/></Link>
    </div>
    <AiCards base={base}/>
  </section>;
}

export function EngineeringCatalog({base}:{base:string}) {
  return <>
    <Ai base={base}/>
    <Solutions/>
    <Services/>
    <TechnologyShowcase base={base}/>
    <Industries/>
  </>;
}
