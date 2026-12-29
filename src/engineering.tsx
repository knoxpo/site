import { useRef, useState } from 'react';
import {
  Banknote, Building2, Factory, Film, GraduationCap, HeartPulse, Megaphone, MessagesSquare,
  Plane, Plus, ShoppingCart, Trophy, Utensils,
} from 'lucide-react';
import { Button } from './components/ui/button';
import { industries, services, solutions, technologies } from './engineering-catalog';

const industryIcons = {
  Healthcare: HeartPulse,
  Fintech: Banknote,
  'Food and beverage': Utensils,
  Manufacturing: Factory,
  'E-commerce': ShoppingCart,
  'Travel and hospitality': Plane,
  Entertainment: Film,
  'Real estate': Building2,
  'Social media and communication': MessagesSquare,
  Education: GraduationCap,
  Sports: Trophy,
  Marketing: Megaphone,
};

const offerings = {
  solutions: { title: 'Solutions', label: 'What we build', items: solutions },
  services: { title: 'Services', label: 'How we can help', items: services },
};

function OfferingList({ id }: { id: keyof typeof offerings }) {
  const { title, label, items } = offerings[id];
  const list = useRef<HTMLDivElement>(null);
  const [allOpen, setAllOpen] = useState(false);

  // Individual disclosures also work without JavaScript and support find-in-page.
  function toggleAll() {
    list.current?.querySelectorAll('details').forEach(item => { item.open = !allOpen; });
  }

  return <section id={id} aria-labelledby={id + '-heading'}>
    <p className="eyebrow"><span/>{label}</p>
    <div className="division-head">
      <h2 id={id + '-heading'}>{title}</h2>
      <Button variant="link" aria-controls={id + '-list'} onClick={toggleAll}>
        {allOpen ? 'Collapse all' : 'Expand all'}<span className="sr-only"> {id}</span>
      </Button>
    </div>
    <div ref={list} id={id + '-list'}>
      {items.map(({ title, description }, index) =>
        <details key={title} open={index === 0}
          onToggle={() => setAllOpen(!list.current?.querySelector('details:not([open])'))}>
          <summary>{title}<Plus aria-hidden size={18}/></summary>
          <p>{description}</p>
        </details>
      )}
    </div>
  </section>;
}

export function EngineeringCatalog() {
  return <>
    <div className="feature-ink">
      <div className="frame division-section engineering-offers">
        <OfferingList id="solutions"/>
        <OfferingList id="services"/>
      </div>
    </div>
    <div className="frame division-section engineering-fields">
      <section id="technologies" aria-labelledby="technologies-heading">
        <h2 id="technologies-heading">Technologies</h2>
        {technologies.map(({ title, items }) =>
          <div className="technology-group" key={title}>
            <h3>{title}</h3>
            <ul>{items.map(item => <li key={item}>{item}</li>)}</ul>
          </div>
        )}
      </section>
      <section id="industries" aria-labelledby="industries-heading">
        <h2 id="industries-heading">Industries</h2>
        <ul>
          {industries.map(industry => {
            const Icon = industryIcons[industry];
            return <li key={industry}><Icon aria-hidden size={18} strokeWidth={1.65}/>{industry}</li>;
          })}
        </ul>
      </section>
    </div>
  </>;
}
