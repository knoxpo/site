import { ArrowLeft, ArrowRight, Clock3 } from 'lucide-react';
import { bidancer, upcoming, type Upcoming } from './projects';
import { href } from './routes';
import { ProjectMark } from './brand';
import { DeskObject } from './upcoming';
import { EContractPreview, ESignPreview } from './document-previews';
import { FinopserPreview } from './finopser-preview';
import { PlanPreview } from './planner-preview';

const previews = {
  finopser: {
    Panel:FinopserPreview, heading:'Keep your books and tax payments in sync.',
    copy:'Manage bookkeeping, payroll and GST in one place. Check tax payments against your records and flag differences for your next compliance review.',
    hint:'Switch months to compare payments.',
  },
  planner: {
    Panel:PlanPreview, heading:'See who’s working on what.',
    copy:'Plan a sprint with your team, assign tasks and follow the work across a Kanban board. See what’s in progress and what’s ready to deliver.',
    hint:'Move a task to Done to update the sprint total.',
  },
  econtract: {
    Panel:EContractPreview, heading:'Build a contract around the work.',
    copy:'Create your own agreement. Define what you’ll deliver, set the terms and review the draft before you share it with a client.',
    hint:'Change the scope to update the draft.',
  },
  esign: {
    Panel:ESignPreview, heading:'Get a finished document signed.',
    copy:'Send a document for electronic signature. The signer can review the details and sign online without printing or scanning a copy.',
    hint:'Preview a signature on a design handover.',
  },
};

export function ProductPreview({product,base}:{product:Upcoming; base:string}) {
  const { Panel, heading, copy, hint } = previews[product.id];
  return <>
    <section className="preview-hero" data-product={product.id}>
      <div className="frame">
        <div className="preview-copy">
          <a className="project-back" href={href(base,'/ventures/')}><ArrowLeft size={16} aria-hidden/>Knoxpo Ventures</a>
          <h1>{product.title}</h1>
          <p className="preview-status"><Clock3 size={15} aria-hidden/>Early beta starting soon</p>
          <p className="preview-heading">{heading}</p>
          <p className="preview-intro">{copy}</p>
          <p className="preview-hint">{hint}</p>
        </div>
        <div className="preview-window">
          <div className="preview-bar">
            <span className="preview-lights" aria-hidden><i/><i/><i/></span>
            <span>{product.domain}</span>
            <span>Illustrative preview</span>
          </div>
          <Panel/>
        </div>
      </div>
    </section>
    <section className="frame division-section preview-links">
      <h2>More from Knoxpo Ventures</h2>
      <div>{[bidancer,...upcoming].filter(item=>item.id!==product.id).map(item=>
        <a key={item.id} href={href(base,item.path)} data-product={item.id}>
          <span className="product-tile">{item.id==='bidancer'
            ? <ProjectMark id={item.id} base={base}/>
            : <DeskObject product={item.id}/>}
          </span>
          {item.title}<ArrowRight aria-hidden size={16}/>
        </a>
      )}</div>
    </section>
  </>;
}
