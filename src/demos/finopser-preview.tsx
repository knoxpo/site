import { useDeltaSignal, useDeltaValue } from '@joinbud/delta-react';
import { CheckCircle2, CircleAlert } from 'lucide-react';

// Each pair is a fictional ledger entry and the corresponding payment.
const months = [
  { name:'January', figures:[412000,376000,198000], payments:[ [82000,82000], [9200,9200], [13800,13800] ] },
  { name:'February', figures:[448000,405000,214000], payments:[ [88000,88000], [9700,9200], [15400,15400] ] },
  { name:'March', figures:[503000,461000,239000], payments:[ [95000,95000], [10500,10500], [18600,17400] ] },
] as const;
const entries = ['Payroll', 'Tax withheld', 'GST'];
const figureNames = ['Invoiced', 'Collected', 'Expenses'];
const currency = new Intl.NumberFormat('en-IN', {style:'currency', currency:'INR', maximumFractionDigits:0});

export function FinopserPreview() {
  const indexSignal = useDeltaSignal(2);
  const index = useDeltaValue(indexSignal);
  const { name, payments, figures } = months[index];
  const total = payments.reduce((sum,[,paid])=>sum+paid,0);
  const gaps = payments.flatMap(([recorded,paid],i) =>
    recorded===paid ? [] : [entries[i]+' differs by '+currency.format(Math.abs(recorded-paid))+'.']
  );
  return <div className="books">
    <div className="books-heading">
      <h2>Monthly books</h2>
      <div className="books-months" role="group" aria-label="Report month">
        {months.map((month,i)=><button key={month.name} type="button"
          aria-pressed={index===i} onClick={()=>indexSignal.set(i)}>{month.name.slice(0,3)}</button>)}
      </div>
    </div>
    <dl className="books-figures">
      {figures.map((value,i)=><div key={figureNames[i]}><dt>{figureNames[i]}</dt><dd>{currency.format(value)}</dd></div>)}
    </dl>
    <div className="books-summary">
      <p>Payments made in {name}</p>
      <strong>{currency.format(total)}</strong>
      <div className="books-bar" aria-hidden>
        {payments.map(([,paid],i)=><span key={entries[i]} style={{flexGrow:paid/total}}/>)}
      </div>
    </div>
    <table>
      <caption className="sr-only">Payment checks for {name}</caption>
      <thead><tr><th scope="col">Payment</th><th scope="col">In books</th><th scope="col">Paid</th></tr></thead>
      <tbody>{payments.map(([recorded,paid],i)=>
        <tr key={entries[i]}>
          <th scope="row"><span>{entries[i]}</span></th>
          <td>{currency.format(recorded)}</td>
          <td data-match={recorded===paid}>{currency.format(paid)}</td>
        </tr>
      )}</tbody>
    </table>
    <div className="books-check" role="status" aria-atomic="true" data-match={!gaps.length}>
      {gaps.length ? <CircleAlert size={19} aria-hidden/> : <CheckCircle2 size={19} aria-hidden/>}
      <span><b>{name} payment check</b>{gaps.length ? gaps.join(' ') : 'All payments match the books.'}</span>
    </div>
  </div>;
}
