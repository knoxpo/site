import { batch, signal } from '@joinbud/delta';
import { collection } from '@joinbud/delta/collections';
import { useDeltaRow, useDeltaScope, useDeltaSignal, useDeltaValue } from '@joinbud/delta-react';
import { Minus, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { href } from '@/data/routes';

const items = [
  { name: 'Notebook', price: 120, quantity: 2, edited: false },
  { name: 'Pencil', price: 20, quantity: 3, edited: false },
];
type Edit = { previous: number; removed: number; added: number };

// Delta maintains the running sum. Each line subscribes only to its own key.
function createInvoice() {
  const lines = collection({ key: item => item.name, initial: items });
  const total = lines.sum(item => item.price * item.quantity);
  const edit = signal<Edit | null>(null);
  function change(name: string, step: number) {
    const { quantity, price } = lines.get(name)!;
    const next = quantity + step;
    batch(() => {
      edit.set({ previous: total.peek(), removed: quantity * price, added: next * price });
      lines.patch(name, { quantity: next, edited: true });
    });
  }
  return { lines, total, edit, change };
}

type Invoice = ReturnType<typeof createInvoice>;
const currency = new Intl.NumberFormat('en-IN', {
  style: 'currency', currency: 'INR', maximumFractionDigits: 0,
});

function Stationery({ name }: { name: string }) {
  return <svg className="jb-stationery" width="54" height="54" viewBox="0 0 64 64" aria-hidden>
    {name === 'Notebook' ? <g transform="rotate(-12 32 32)">
      <rect x="14" y="10" width="39" height="49" rx="5" fill="#162b23" opacity=".12"/>
      <rect x="12" y="8" width="39" height="49" rx="5" fill="#11574b"/>
      <rect x="13" y="8" width="37" height="47" rx="4" fill="#fff3cd"/>
      <path d="M17 53H49" stroke="#dfca96"/>
      <rect x="12" y="5" width="39" height="46" rx="5" fill="#38bd94"/>
      <path d="M18 5H17Q12 5 12 10V54Q12 51 18 51Z" fill="#177966"/>
      <path d="M19 6V50" stroke="#99f3d0"/>
      <rect x="23" y="13" width="17" height="9" rx="1" fill="#fdf6d8"/>
      <path d="M26 16H37M26 19H32" fill="none" stroke="#5c7669"/>
      <path d="M43 5H46V55H43Z" fill="#124f47"/>
      <path d="M35 51V61L32 58L29 61V51" fill="#dd4568"/>
    </g> : <g transform="rotate(39 32 32)">
      <rect x="27" y="6" width="15" height="47" rx="3" fill="#162b23" opacity=".1"/>
      <rect x="24" y="2" width="16" height="12" rx="4" fill="#fb7185"/>
      <path d="M24 13H40V46L32 62L24 46Z" fill="#edbd84"/>
      <path d="M24 14H40V46L36 43L32 46L28 43L24 46Z" fill="#f8b728"/>
      <path d="M24 14H29V44L28 43L24 46Z" fill="#ffdb76"/>
      <path d="M35 14H40V46L36 43L35 44Z" fill="#d68622"/>
      <rect x="23" y="9" width="18" height="7" rx="1" fill="#59867b"/>
      <path d="M24 11H40M24 14H40" stroke="#c0e4d9"/>
      <path d="M29 56L32 62L35 56Q32 53 29 56" fill="#183733"/>
    </g>}
  </svg>;
}

function Line({ invoice, name }: { invoice: Invoice; name: string }) {
  const { price, quantity, edited } = useDeltaRow(invoice.lines, name)!;
  return <li className="jb-line">
    <Stationery name={name}/>
    <div className="jb-item"><strong>{name}</strong><span>{currency.format(price)} each</span></div>
    <div className="jb-stepper" role="group" aria-label={name + ' quantity'}>
      <Button variant="ghost" size="icon-lg" aria-label={'Decrease ' + name.toLowerCase() + ' quantity'}
        disabled={quantity === 0} onClick={() => invoice.change(name, -1)}><Minus aria-hidden/></Button>
      <span>{quantity}</span>
      <Button variant="ghost" size="icon-lg" aria-label={'Increase ' + name.toLowerCase() + ' quantity'}
        disabled={quantity === 9} onClick={() => invoice.change(name, 1)}><Plus aria-hidden/></Button>
    </div>
    <strong className="jb-amount" key={quantity} data-edited={edited}>{currency.format(price * quantity)}</strong>
  </li>;
}

function Total({ invoice }: { invoice: Invoice }) {
  const total = useDeltaValue(invoice.total);
  const edit = useDeltaValue(invoice.edit);
  return <div className="jb-total" role="status" aria-atomic="true">
    <div>
      <strong>Invoice total</strong>
      <span>{edit
        ? <>{currency.format(edit.previous)} − {currency.format(edit.removed)} + {currency.format(edit.added)}</>
        : 'Change either quantity'}</span>
    </div>
    <strong className="jb-amount" key={total} data-edited={!!edit}>{currency.format(total)}</strong>
  </div>;
}

export function JoinBudDemo({ base = import.meta.env.BASE_URL }: { base?: string } = {}) {
  const scope = useDeltaScope();
  const held = useDeltaSignal<Invoice | undefined>(undefined);
  // Built once, on the first render. Nothing subscribes to this signal, so filling it here is safe.
  if (!held.peek()) held.set(scope.run(createInvoice));
  const invoice = held.peek()!;
  return <div className="jb-invoice">
    <div className="jb-invoice-head">
      <h3>Sample invoice</h3>
      <span><img width="32" height="30" src={href(base, '/brands/joinbud-delta.svg')} alt=""/>Delta</span>
    </div>
    <ul>{items.map(item => <Line key={item.name} name={item.name} invoice={invoice}/>)}</ul>
    <Total invoice={invoice}/>
  </div>;
}
