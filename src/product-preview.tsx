import { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Circle, Clock3 } from 'lucide-react';
import { bidancer, upcoming, type Upcoming } from './projects';
import { href } from './routes';
import { ProjectMark } from './brand';
import { DeskObject } from './upcoming';
import { EContractPreview, ESignPreview } from './document-previews';

const months = [
  { name:'Jan', amounts:[48000,32000,12000] },
  { name:'Feb', amounts:[56000,34000,16000] },
  { name:'Mar', amounts:[62000,36000,14000] },
];
const rupees = new Intl.NumberFormat('en-IN', {style:'currency',currency:'INR',maximumFractionDigits:0});
const categories = ['Design', 'Development', 'Software'];

function SpendingPreview() {
  const [index, choose] = useState(2);
  const { name, amounts } = months[index];
  const total = amounts.reduce((sum,value)=>sum+value,0);
  return <div className="expense-report">
    <div className="example-head">
      <h2>Project spending</h2>
      <div className="expense-months" role="group" aria-label="Report month">
        {months.map((month,i)=><button key={month.name} type="button"
          aria-pressed={index===i} onClick={()=>choose(i)}>{month.name}</button>)}
      </div>
    </div>
    <div className="expense-body" aria-live="polite" aria-atomic="true">
      <p>{name} · Website redesign</p>
      <strong>{rupees.format(total)}</strong>
      <div className="expense-bar" aria-hidden>
        {amounts.map((value,i)=><span key={categories[i]} style={{width:100*value/total+'%'}}/>)}
      </div>
      <dl>{categories.map((category,i)=>
        <div key={category}>
          <dt>{category}</dt>
          <dd>{rupees.format(amounts[i])}</dd>
        </div>
      )}</dl>
    </div>
  </div>;
}

const tasks = [
  ['Approve the wireframes','Asha'], ['Write the homepage copy','Dev'],
  ['Review the mobile layout','Mira'], ['Test the contact form','Ravi'],
];

function PlanPreview() {
  const [done, setDone] = useState([true, true, false, false]);
  const count = done.filter(Boolean).length;
  return <div className="plan-example">
    <div className="example-head">
      <h2>Website redesign</h2>
      <span aria-live="polite">{count} of {tasks.length} done</span>
    </div>
    <div className="plan-progress" aria-hidden><span style={{width:100*count/tasks.length+'%'}}/></div>
    <ul>{tasks.map(([name,owner],i)=>
      <li key={name}>
        <button type="button" aria-pressed={done[i]} onClick={()=>setDone(current=>current.map((value,j)=>i===j?!value:value))}>
          {done[i] ? <CheckCircle2 aria-hidden size={20}/> : <Circle aria-hidden size={20}/>}
          <span>{name}</span>
          <span className="plan-owner"><i aria-hidden>{owner[0]}</i>{owner}</span>
        </button>
      </li>
    )}</ul>
  </div>;
}

const previews = {
  finopser: { Panel:SpendingPreview, heading:'Where did the budget go?', copy:'Switch between months to see how much a sample website project spent on design, development and software.' },
  planner: { Panel:PlanPreview, heading:'What’s left before launch?', copy:'Take a look at a website redesign in progress. Check off a task to see how the team’s progress changes.' },
  econtract: { Panel:EContractPreview, heading:'What changed in the proposal?', copy:'Compare two drafts of a website redesign proposal. See how the number of pages changed and what that means for the delivery date.' },
  esign: { Panel:ESignPreview, heading:'Where does the signature go?', copy:'Preview a signature on a sample design handover. You can show or hide the example without entering any personal information.' },
};

export function ProductPreview({product,base}:{product:Upcoming; base:string}) {
  const { Panel, heading, copy } = previews[product.id];
  return <>
    <section className="preview-hero" data-product={product.id}>
      <div className="frame">
        <div className="preview-copy">
          <a className="project-back" href={href(base,'/ventures/')}><ArrowLeft size={16} aria-hidden/>Knoxpo Ventures</a>
          <h1>{product.title}</h1>
          <p className="preview-status"><Clock3 size={15} aria-hidden/>Early beta starting soon</p>
          <p className="preview-heading">{heading}</p>
          <p className="preview-intro">{copy}</p>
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
