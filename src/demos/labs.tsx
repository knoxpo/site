import { useDeltaSignal, useDeltaValue } from '@joinbud/delta-react';
import { ArrowRight, Check, Layers, Package, PanelsTopLeft, Workflow } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { services } from '@/data/content';
import { useEffect } from 'react';
import { BidancerWordmark } from '@/components/brand';
import { bidancer } from '@/data/projects';
import { href } from '@/data/routes';
import { Link } from '@/components/link';

const serviceIcons = { 'product-engineering': PanelsTopLeft, architecture: Layers, enterprise: Workflow };

export function ProjectPlanner({base}:{base:string}) {
  const indexSignal = useDeltaSignal(0);
  const index = useDeltaValue(indexSignal);
  useEffect(()=>{
    const sync = () => {
      const next = services.findIndex(item => location.hash === '#'+item.id);
      if (next >= 0) indexSignal.set(next);
    };
    sync();
    window.addEventListener('hashchange',sync);
    return () => window.removeEventListener('hashchange',sync);
  },[]);
  return <section className="frame planner" id="capabilities">
    {services.map(item=><span key={item.id} id={item.id} aria-hidden/>)}
    <div>
      <p className="eyebrow"><span/>Project planning</p>
      <h2>What would a first release look like?</h2>
      <p className="planner-intro">Choose a project to see an example problem, a first milestone and what your team would take away.</p>
      <div role="group" aria-label="Project type">
        {services.map((item,i)=>{
          const Icon = serviceIcons[item.id];
          return <Button key={item.id} variant="ghost" aria-pressed={i===index}
            onClick={()=>{
              history.replaceState(history.state,'','#'+item.id);
              indexSignal.set(i);
            }}>
            <Icon aria-hidden/>{item.goal}<ArrowRight aria-hidden/>
          </Button>;
        })}
      </div>
    </div>
    <div className="scope" aria-live="polite">
      {services.map((service,i)=><article key={service.id} inert={i!==index}>
        <p className="eyebrow"><span/>Example project</p>
        <h3>{service.title}</h3>
        <p>{service.example}</p>
        <h4>First milestone</h4>
        <p>{service.milestone}</p>
        <h4>What you receive</h4>
        <ul>{service.deliverables.map(text=><li key={text}><Check size={16} aria-hidden/>{text}</li>)}</ul>
      </article>)}
      <Link className="button" href={href(base,'/contact/?service='+services[index].id+'#engineering')}>Start a project brief <ArrowRight size={16} aria-hidden/></Link>
    </div>
  </section>;
}

const enquiry = [
  {
    label: 'Enquiry', author: 'Buyer', title: 'Custom packaging for a product launch',
    message: 'We need 2,000 folding cartons for a new range of tea. Can you print our design and deliver within four weeks?',
    details: [['Carton size', '80 × 50 × 140 mm'], ['Finish', 'Matte'], ['Print', 'Two colours']],
  },
  {
    label: 'Reply', author: 'Supplier', title: 'A sample before production',
    message: 'We can supply that size and finish. If you share the artwork this week, we can send a sample for approval.',
    details: [['Capacity', '2,000 cartons'], ['Sample', 'Five working days'], ['Next step', 'Share artwork']],
  },
  {
    label: 'Follow-up', author: 'Buyer', title: 'Confirming the details',
    message: 'We can send the artwork today. Could you quote the total cost including printing, the sample and delivery?',
    details: [['Artwork', 'Ready to send'], ['Quantity', '2,000 cartons'], ['Next step', 'Review quote']],
  },
] as const;

export function VentureStory({base}:{base:string}) {
  return <section className="frame venture-story" id="bidancer">
    <div>
      <p className="eyebrow"><span/>Marketplace</p>
      <h2><Link href={href(base,bidancer.path)}><BidancerWordmark base={base} inverse/></Link></h2>
      <p className="lede">Who can make the right packaging, in the right quantity, before launch day? Bidancer lets a buyer put those questions to a verified supplier in one enquiry.</p>
      <p className="lede">Follow a sample conversation between a tea retailer and a packaging supplier.</p>
      <Link className="text-link" href={href(base,bidancer.path)}>Explore Bidancer <ArrowRight size={16} aria-hidden/></Link>
    </div>
    <Tabs className="enquiry stacked-tabs" defaultValue="Enquiry">
      <TabsList aria-label="Sample conversation">
        {enquiry.map(step=><TabsTrigger key={step.label} value={step.label}>{step.label}</TabsTrigger>)}
      </TabsList>
      {enquiry.map(({label,author,title,message,details})=><TabsContent keepMounted key={label} value={label}>
        <p className="eyebrow"><Package size={18} aria-hidden/>Sample message · {author}</p>
        <h3>{title}</h3>
        <p>{message}</p>
        <dl>{details.map(([name,value])=><div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl>
      </TabsContent>)}
    </Tabs>
  </section>;
}
