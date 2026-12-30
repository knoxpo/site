import { useId } from 'react';
import { ArrowRight, Clock3 } from 'lucide-react';
import { ProjectMark } from '@/components/brand';
import { href } from '@/data/routes';
import { suite, upcoming, type Upcoming } from '@/data/projects';
import { Link } from '@/components/link';

type Product = Upcoming['id'];

// A set of desk objects, with shared paper, graphite and enamel finishes.
function DeskObject({ product }: { product: Product }) {
  const prefix = useId();
  const paint = (key: string) => 'url(#'+prefix+key+')';
  return <svg viewBox="0 0 220 144" fill="none" aria-hidden>
    <defs>
      {Object.entries({
        paper: ['#ffffff', '#f8f8f7', '#dfdfdf'],
        enamel: ['var(--light)', 'var(--accent)', 'var(--shade)'],
        metal: ['#373d43', '#f6f8fa', '#a5afb6', '#ffffff', '#383b41'],
        ink: ['#151719', '#474b53', '#1a1c20'],
      }).map(([name,colors])=>
        <linearGradient key={name} id={prefix+name} x2={name==='metal'?1:'.32'} y2={name==='metal'?0:1}>
          {colors.map((color,i)=><stop key={color} stopColor={color} offset={i/(colors.length-1)}/>)}
        </linearGradient>
      )}
    </defs>
    <g className="upcoming-object" strokeLinejoin="round" strokeLinecap="round">
      {product==='finopser' && <g transform="rotate(-6 110 74)">
        <rect x="104" y="14" width="76" height="98" rx="5" transform="rotate(13 142 63)" fill={paint('ink')}/>
        <rect x="46" y="18" width="112" height="108" rx="6" fill={paint('paper')} stroke="#c5c6ca"/>
        <path d="M46 40V24q0-6 6-6h100q6 0 6 6v16z" fill={paint('enamel')}/>
        <path d="M58 30h34" stroke="white" strokeWidth="4"/>
        {[54,68,82].map((y,i)=><g key={y}>
          <path d={'M58 '+y+'h'+(38-i*6)} stroke="#9ca2ac" strokeWidth="3"/>
          <path d={'M112 '+y+'h14M134 '+y+'h14'} stroke={i===1?'var(--accent)':'#c4c6ca'} strokeWidth="3"/>
        </g>)}
        <path d="M58 98h90" stroke="#d5d7da" strokeWidth="1.5"/>
        <path d="M58 110h24" stroke="#242630" strokeWidth="4"/>
        <path d="M112 110h14M134 110h14" stroke="var(--shade)" strokeWidth="4"/>
        <circle cx="160" cy="112" r="19" fill={paint('enamel')} stroke="white" strokeWidth="2"/>
        <text x="160" y="120" textAnchor="middle" fontSize="23" fontWeight="700" fill="white" stroke="none">₹</text>
      </g>}
      {product==='planner' && <g transform="translate(110 74) skewY(-7)">
        <rect x="-78" y="-46" width="162" height="100" rx="10" fill={paint('ink')}/>
        <rect x="-82" y="-50" width="162" height="100" rx="9" fill={paint('paper')} stroke="#c5c6ca"/>
        {[0,1,2].map(column=><g key={column} transform={'translate('+(-74+column*52)+' -42)'}>
          <rect width="46" height="84" rx="6" fill="#eceded"/>
          <path d="M7 9h20" stroke={column===2?'var(--accent)':'#7d838b'} strokeWidth="3.5"/>
          {Array.from({length:[3,2,2][column]},(_,card)=>
            <g key={card} transform={'translate(5 '+(18+card*21)+')'}>
              <rect width="36" height="17" rx="4" fill={column===1&&card===0?paint('enamel'):'white'} stroke="#d2d4d7"/>
              <path d="M5 6h18M5 11h11" stroke={column===1&&card===0?'white':'#b4b8bd'} strokeWidth="2"/>
            </g>)}
        </g>)}
        <circle cx="62" cy="38" r="17" fill={paint('enamel')} stroke="white" strokeWidth="2"/>
        <path d="m54 38 6 6 11-13" stroke="white" strokeWidth="3.6"/>
      </g>}
      {product==='econtract' && <g transform="rotate(-9 105 72)">
        <rect x="83" y="21" width="76" height="96" rx="5" transform="rotate(19 121 69)" fill={paint('enamel')}/>
        <rect x="74" y="24" width="76" height="96" rx="5" transform="rotate(8 112 72)" fill={paint('ink')}/>
        <rect x="65" y="21" width="76" height="96" rx="5" fill={paint('paper')} stroke="#c5c6ca"/>
        <path d="M78 39h24" stroke="#242630" strokeWidth="5"/>
        <path d="M78 53h48M78 60h48M78 67h38M78 80h48M78 87h30M78 100h17" stroke="#9ca2ac" strokeWidth="2.6"/>
        <path d="m116 95 -2 29 12-8 11 8-1-29" fill="var(--shade)"/>
        <circle cx="126" cy="94" r="18" fill={paint('enamel')} stroke="white" strokeWidth="1.6"/>
        <path d="m118 94 5 5 11-11" stroke="white" strokeWidth="3"/>
      </g>}
      {product==='esign' && <>
        <g transform="rotate(-7 110 91)">
          <rect x="43" y="67" width="128" height="49" rx="7" fill={paint('ink')}/>
          <rect x="43" y="63" width="128" height="49" rx="7" fill={paint('paper')} stroke="#b1b4b8"/>
          <path d="M56 102h100" stroke="#b7bbbf" strokeDasharray="2 2"/>
          <path d="M60 96c30-19 31-42 16-8s19-12 13 1 14-5 12 3 8 0 17-1" stroke="var(--shade)" strokeWidth="2.5"/>
        </g>
        <g transform="translate(119 90) rotate(39)">
          <path d="M0 0l-7-18H7z" fill={paint('metal')} stroke="#404246" strokeWidth=".6"/>
          <rect x="-7" y="-88" width="14" height="71" rx="4" fill={paint('ink')}/>
          <rect x="-7" y="-83" width="14" height="38" fill={paint('enamel')}/>
          <rect x="-7" y="-48" width="14" height="4" fill={paint('metal')}/>
          <rect x="3" y="-82" width="4" height="31" rx="2" fill={paint('metal')}/>
        </g>
      </>}
    </g>
  </svg>;
}

// Keep links shared from the previous Ventures search results working.
const previousAnchors: Partial<Record<Product,string>> = {
  finopser:'finopsal', econtract:'e-contract', esign:'e-sign',
};

const examples = {
  finopser: ['Every document posts to the books as you issue it, so the profit and loss, balance sheet and tax position are always current.', 'See a month in the books'],
  planner: ['Each task has a key, an owner and a discussion. Closing a sprint keeps a record of what the team committed to and what it finished.', 'Try the sprint board'],
  econtract: ['Start from a ready-made NDA, service agreement or lease, or write your own template with fields for names, dates and amounts.', 'Build a sample contract'],
  esign: ['Contracts finalised in eContract arrive ready to send, and the signed PDF returns to the contract with its evidence.', 'Try a sample signature'],
} as const;

export function UpcomingProducts({base}:{base:string}) {
  return <section className="frame upcoming" id="upcoming" aria-label="Product previews">
    <div className="suite-intro" id="business-suite">
      <p className="eyebrow"><span/>SaaS platform</p>
      <h2>{suite.title}</h2>
      <p>{suite.description} Each product works on its own. Together they follow one job from the first agreement to the final entry in the ledger.</p>
      <ol className="suite-flow">
        {suite.flow.map(([id,step],i)=>{
          const product = upcoming.find(item=>item.id===id)!;
          return <li key={id} data-product={id}>
            <Link href={href(base,product.path)}>
              <span>{i+1}. {step}</span>
              <strong><ProjectMark base={base} id={id}/>{product.title.replace('Knoxpo ','')}</strong>
            </Link>
          </li>;
        })}
      </ol>
    </div>
    <ul className="suite-products">
      {upcoming.map(product=>{
        const [example,action] = examples[product.id];
        return <li id={product.id} key={product.id} data-product={product.id}>
          <Link id={previousAnchors[product.id]} href={href(base,product.path)}>
            <div className="product-tile"><DeskObject product={product.id}/></div>
            <div className="venture-copy">
              <p className="eyebrow"><span/>{product.domain}</p>
              <h2><ProjectMark base={base} id={product.id}/>{product.title}</h2>
              <span className="upcoming-status"><Clock3 size={15} aria-hidden/>Early beta starting soon</span>
              <p>{product.summary} {example}</p>
              <span className="text-link">{action}<ArrowRight size={16} aria-hidden/></span>
            </div>
          </Link>
        </li>;
      })}
    </ul>
  </section>;
}
