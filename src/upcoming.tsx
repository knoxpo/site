import { useId } from 'react';
import { ArrowRight, Clock3 } from 'lucide-react';
import { ProjectMark } from './brand';
import { href } from './routes';
import { upcoming, type Upcoming } from './projects';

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
      {product==='finopser' && <>
        {[36,54,45,76].map((height,i)=>
          <g key={i} transform={'translate('+(57+i*26)+' '+(106-i*3)+')'}>
            <path d={'M-10 0v-'+height+'l20 5v'+height+'z'} fill={paint(i===3?'enamel':'ink')}/>
            <path d={'M10 5v-'+height+'l9-5v'+height+'z'} fill={i===3?'var(--shade)':'#131416'}/>
            <path d={'M-10 -'+height+'l9-5 20 5-9 5z'} fill={i===3?'var(--light)':'#888e91'}/>
          </g>
        )}
        {[111,105,99,93].map(y=><g key={y} transform={'translate(145 '+y+')'}>
          <path d="M-24-5V0a24 9 0 0 0 48 0v-5" fill={paint('metal')} stroke="#635739" strokeWidth=".5"/>
          <ellipse cy="-5" rx="24" ry="9" fill={paint('paper')} stroke="#8a8b85"/>
          <ellipse cy="-5" rx="19" ry="6.5" fill={paint('enamel')} stroke="#fff"/>
        </g>)}
      </>}
      {product==='planner' && <g transform="translate(108 75) skewY(-9)">
        <rect x="-49" y="-38" width="109" height="82" rx="10" fill={paint('ink')}/>
        <rect x="-53" y="-40" width="109" height="82" rx="9" fill={paint('metal')}/>
        <rect x="-56" y="-42" width="109" height="82" rx="8" fill={paint('paper')}/>
        <path d="M-56 -20v-14q0-8 8-8h93q8 0 8 8v14z" fill={paint('enamel')}/>
        {[-34,30].map(x=><g key={x}>
          <circle cx={x} cy="-31" r="5" fill="#1e2428"/>
          <rect x={x-3} y="-50" width="6" height="21" rx="3" fill={paint('metal')}/>
        </g>)}
        {Array.from({length:15},(_,i)=><rect key={i} x={-44+i%5*18} y={-11+Math.floor(i/5)*15} width="13" height="10" rx="2"
          fill={i===4 || i===7?'var(--accent)':'#c4c6ca'}/>)}
        <circle cx="40" cy="28" r="19" fill={paint('enamel')} stroke="white" strokeWidth="2"/>
        <path d="m31 28 6 6 12-14" stroke="white" strokeWidth="4"/>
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
  finopser: ['Compare the GST recorded in your books with the amount paid and spot a difference before your next compliance review.', 'Compare monthly payments'],
  planner: ['Move a task from development to review, see who owns the next step and track how much of the sprint is complete.', 'Try the sprint board'],
  econtract: ['Turn a project brief into an agreement. Change the scope of a website project and see how the deliverables and dates change with it.', 'Build a sample contract'],
  esign: ['See what a client receives when a design handover is ready. Review the document, add a signature and check the signed copy.', 'Try a sample signature'],
} as const;

export function UpcomingProducts({base}:{base:string}) {
  return <section className="frame upcoming" id="upcoming" aria-label="Product previews">
    <span id="business-suite" aria-hidden/>
    <ul>
      {upcoming.map(product=>{
        const [example,action] = examples[product.id];
        return <li id={product.id} key={product.id} data-product={product.id}>
          <a id={previousAnchors[product.id]} href={href(base,product.path)}>
            <div className="product-tile"><DeskObject product={product.id}/></div>
            <div className="venture-copy">
              <p className="eyebrow"><span/>{product.domain}</p>
              <h2><ProjectMark base={base} id={product.id}/>{product.title}</h2>
              <span className="upcoming-status"><Clock3 size={15} aria-hidden/>Early beta starting soon</span>
              <p>{product.summary} {example}</p>
              <span className="text-link">{action}<ArrowRight size={16} aria-hidden/></span>
            </div>
          </a>
        </li>;
      })}
    </ul>
  </section>;
}
