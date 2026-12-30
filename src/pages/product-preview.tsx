import { ArrowLeft, ArrowRight, Check, Clock3 } from 'lucide-react';
import { bidancer, suite, upcoming, type Upcoming } from '@/data/projects';
import { href } from '@/data/routes';
import { ProjectMark } from '@/components/brand';
import { EContractPreview, ESignPreview } from '@/demos/document-previews';
import { FinopserPreview } from '@/demos/finopser-preview';
import { PlanPreview } from '@/demos/planner-preview';
import { Link } from '@/components/link';

const previews = {
  finopser: {
    Panel:FinopserPreview, heading:'Accounting that keeps itself up to date.',
    copy:'Issue invoices, record bills and match your bank statement. Every document posts to one ledger, so your reports and tax position are current without a month-end scramble.',
    hint:'Switch months to compare payments.',
  },
  planner: {
    Panel:PlanPreview, heading:'See who’s working on what.',
    copy:'Triage incoming work, plan a sprint against your team’s capacity and follow every task across a Kanban board. Connect GitHub to keep issues in step.',
    hint:'Move a task to Done to update the sprint total.',
  },
  econtract: {
    Panel:EContractPreview, heading:'Write it once. Reuse it for every client.',
    copy:'Turn your agreements into templates with fields for names, dates and amounts. Review the draft with comments and tracked changes, then finalise a version that cannot change.',
    hint:'Change the scope to update the draft.',
  },
  esign: {
    Panel:ESignPreview, heading:'Get a finished document signed.',
    copy:'Send any PDF for signature. Each signer verifies with a code sent by email and signs in the browser, and you keep the signed copy with its evidence record.',
    hint:'Preview a signature on a design handover.',
  },
};

// Written from each product's own documentation. Keep claims to what the product does today.
const details = {
  finopser: {
    about: 'Finopser is accounting software built for Indian businesses. A double-entry ledger sits underneath everyday documents, so each invoice, bill and payment reaches the books the moment you issue it.',
    audience: 'For Indian businesses and the accountants who keep their books.',
    features: [
      ['Sales and purchases', 'Quotes, orders, invoices, bills, expenses and credit notes, each with a PDF and email delivery.'],
      ['Double-entry ledger', 'Chart of accounts, manual journals, opening balances and period locks. Posted entries are reversed, never edited.'],
      ['Banking', 'Import bank and card statements, review the suggested matches and confirm each one.'],
      ['GST, TDS and TCS', 'Set the GST treatment on each customer and vendor, and record tax withheld when a payment is made.'],
      ['Reports', 'Profit and loss, balance sheet, trial balance and receivables and payables ageing, with drill-through to every entry.'],
      ['Currencies and recurring work', 'Dated exchange rates with realised gains and losses, plus recurring invoices, bills and journals.'],
    ],
    steps: [
      ['Set up your books', 'Create your organisation, choose the fiscal year and currency, and enter opening balances.'],
      ['Run the day-to-day', 'Issue invoices, record bills and expenses, and match them against your bank statement.'],
      ['Close the period', 'Lock the month, read the reports and check each tax payment against the books.'],
    ],
  },
  planner: {
    about: 'Planner is where a team decides what to work on and follows it through to done. Work arrives in triage, is planned into sprints and moves across a board that matches your own workflow.',
    audience: 'For software and product teams that plan in sprints.',
    features: [
      ['Tasks', 'Every task has a short key such as WEB-42, an owner, labels, custom fields and its own discussion.'],
      ['Triage', 'Review incoming work and decide what to accept before it reaches the backlog.'],
      ['Sprints', 'Plan against the team’s capacity and see scope, started and completed work day by day.'],
      ['Boards', 'A Kanban board for each project, grouped by your workflow statuses, and one across the organisation.'],
      ['Teams', 'Nested teams with leads, holidays and leave, so capacity reflects who is actually in.'],
      ['GitHub sync', 'Connect a repository and keep issues, comments and assignees in step in both directions.'],
    ],
    steps: [
      ['Triage', 'New work lands in one queue. Accept it, send it back or merge it with a task you already have.'],
      ['Plan the sprint', 'Pull accepted tasks into a sprint until the points match what the team can take on.'],
      ['Deliver and close', 'Move tasks across the board. Closing the sprint keeps what was committed and what was finished.'],
    ],
  },
  econtract: {
    about: 'eContract turns the agreements you write again and again into templates. Fill in the parties and terms, review the draft with your team, and finalise a version that can never change.',
    audience: 'For agencies, consultants and businesses that issue their own agreements.',
    features: [
      ['Templates', 'Ready-made starters for NDAs, service agreements, rental and lease agreements, or write your own.'],
      ['Fields', 'Names, dates and amounts are fields. Fill them once and every clause that uses them updates.'],
      ['Editor', 'Headings, tables, images, find and replace, and page layout for A4 and Letter.'],
      ['Review', 'Comments, replies and tracked changes. A contract cannot be finalised while a change is still pending.'],
      ['Versions', 'Finalising freezes the text, the parties and the letterhead into a PDF. Later edits start a new version.'],
      ['Letterheads and Word files', 'Put your logo, header and footer on every page, and import or export Word documents.'],
    ],
    steps: [
      ['Choose a template', 'Pick a starter or one of your own published templates.'],
      ['Fill and review', 'Add the parties and terms, then settle comments and tracked changes.'],
      ['Finalise and send', 'Freeze the version as a PDF and pass it to eSign for signature.'],
    ],
  },
  esign: {
    about: 'eSign collects signatures on any PDF. Place the fields, send the request, and each signer confirms who they are with a code sent to their email. They do not need an account.',
    audience: 'For anyone who needs a document signed without printing or scanning.',
    features: [
      ['Any PDF', 'Upload a PDF, or receive a finalised contract straight from eContract.'],
      ['Recipients and fields', 'Add the people who need to sign and place the fields each of them completes.'],
      ['Email code', 'Signers open the request from their inbox and verify with a one-time code.'],
      ['Evidence', 'Every completed request keeps a record of who signed, when and how they were verified.'],
      ['Back to the contract', 'The signed PDF and its evidence return to the contract in eContract.'],
      ['Certificate-based signing', 'Support for certificate-backed signatures through emSigner is being tested.'],
    ],
    steps: [
      ['Prepare', 'Open the PDF, add recipients and place their signature fields.'],
      ['Send', 'Each signer gets an email, verifies with a code and signs in the browser.'],
      ['Keep the record', 'Download the signed PDF together with its evidence.'],
    ],
  },
} as const;

function ProductDetails({product,base}:{product:Upcoming; base:string}) {
  const { about, audience, features, steps } = details[product.id];
  const name = product.title.replace('Knoxpo ','');
  const step = suite.flow.findIndex(([id])=>id===product.id);
  const neighbours = [[suite.flow[step-1],'Before'],[suite.flow[step+1],'Next']] as const;
  return <div data-product={product.id}>
    <section className="frame division-section product-details">
      <div>
        <p className="eyebrow"><span/>Inside the product</p>
        <h2>What {name} does</h2>
        <p>{about}</p>
        <p>{audience}</p>
        <Link className="button" href={href(base,'/contact/?product='+product.id+'#partnerships')}>Join the early beta <ArrowRight size={16} aria-hidden/></Link>
      </div>
      <ul>{features.map(([title,text])=><li key={title}><Check size={18} aria-hidden/><div><h3>{title}</h3><p>{text}</p></div></li>)}</ul>
    </section>
    <section className="frame division-section product-steps">
      <p className="eyebrow"><span/>How it works</p>
      <h2>From start to finish in three steps</h2>
      <ol>{steps.map(([title,text],i)=><li key={title}><span>{i+1}</span><h3>{title}</h3><p>{text}</p></li>)}</ol>
      <div className="suite-step">
        <p className="eyebrow">Step {step+1} of {suite.flow.length} in the <Link href={href(base,suite.path)}>{suite.title}</Link></p>
        <p>{suite.flow[step][1]}.</p>
        <div>{neighbours.map(([entry,label])=>{
          if (!entry) return null;
          const other = upcoming.find(item=>item.id===entry[0])!;
          return <Link key={label} className="text-link" href={href(base,other.path)}>{label}: {entry[1].toLowerCase()} with {other.title.replace('Knoxpo ','')} <ArrowRight size={15} aria-hidden/></Link>;
        })}</div>
      </div>
    </section>
  </div>;
}

export function ProductPreview({product,base}:{product:Upcoming; base:string}) {
  const { Panel, heading, copy, hint } = previews[product.id];
  return <>
    <section className="preview-hero" data-product={product.id}>
      <div className="frame">
        <div className="preview-copy">
          <Link className="project-back" href={href(base,'/ventures/')}><ArrowLeft size={16} aria-hidden/>Knoxpo Ventures</Link>
          <h1><ProjectMark id={product.id} base={base}/>{product.title}</h1>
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
    <ProductDetails product={product} base={base}/>
    <section className="frame division-section preview-links">
      <h2>More from Knoxpo Ventures</h2>
      <div>{[bidancer,...upcoming].filter(item=>item.id!==product.id).map(item=>
        <Link key={item.id} href={href(base,item.path)} data-product={item.id}>
          <span className="product-tile"><ProjectMark id={item.id} base={base}/></span>
          {item.title}<ArrowRight aria-hidden size={16}/>
        </Link>
      )}</div>
    </section>
  </>;
}
