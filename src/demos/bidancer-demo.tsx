import { useDeltaSignal, useDeltaValue } from '@joinbud/delta-react';
import { BadgeCheck, Check, LockKeyhole, LockKeyholeOpen, RotateCcw, X } from 'lucide-react';
import { useRef } from 'react';
import { BidancerWordmark } from '@/components/brand';
import { Button } from '@/components/ui/button';

function TeaCarton() {
  return <svg className="bd-carton" viewBox="0 0 84 84" aria-hidden>
    <rect width="84" height="84" rx="14" fill="#f7eee1"/>
    <path d="M10 64L40 76L78 64L49 54Z" fill="#a55823" opacity=".15"/>
    <path d="M19 17L50 24V73L19 65Z" fill="#ff914b"/>
    <path d="M50 24L65 17V65L50 73Z" fill="#cb5216"/>
    <path d="M19 17L34 10L65 17L50 24Z" fill="#ffbf82"/>
    <path d="M19 17L50 24L65 17" fill="none" stroke="#ffdea7"/>
    <g transform="translate(19 17) skewY(14)">
      <circle cx="15.5" cy="18" r="10.5" fill="#fff5d9"/>
      <path d="M16 24C16 18 10 18 8 15Q9 23 16 24M16 23Q14 15 23 12Q23 20 16 23" fill="#1d533a"/>
      <path d="M7 34H24M10 38H21" stroke="#6d3014" strokeWidth="1.6"/>
      <path d="M0 41L10 44L22 42L31 45V48H0Z" fill="#1d533a"/>
    </g>
    <path d="M53 32L62 28M53 35L62 31M53 38L60 35" stroke="#ffbc87" strokeWidth="1.3"/>
    <path d="M53 59L62 55V63L53 67Z" fill="#fff5d9"/>
    <path d="M55 60V65M57 59V64M60 58V63" stroke="#71330e"/>
  </svg>;
}

const outcomes = {
  pending: 'Contact details are private until you accept.',
  accepted: 'Accepted. Both sides can see contact details.',
  declined: 'Declined. Contact details stay private.',
};

export function BidancerDemo({ base }: { base: string }) {
  const decisionSignal = useDeltaSignal<keyof typeof outcomes>('pending');
  const decision = useDeltaValue(decisionSignal);
  const primary = useRef<HTMLButtonElement>(null);
  const pending = decision === 'pending';
  const Privacy = decision === 'accepted' ? LockKeyholeOpen : LockKeyhole;

  return <article className="bd-enquiry" data-decision={decision} aria-label="Sample supplier enquiry">
    <div className="bd-heading">
      <BidancerWordmark base={base}/>
      <span>Sample enquiry</span>
    </div>
    <div className="bd-order">
      <TeaCarton/>
      <div>
        <span><BadgeCheck size={17} aria-hidden/>Verified buyer</span>
        <h3>2,000 tea cartons</h3>
      </div>
    </div>
    <dl>
      <div><dt>Carton size</dt><dd>80 × 50 × 140 mm</dd></div>
      <div><dt>Print</dt><dd>Two colours, matte</dd></div>
      <div><dt>Delivery</dt><dd>Within four weeks</dd></div>
    </dl>
    <div className="bd-privacy" role="status" aria-atomic="true">
      <Privacy size={17} aria-hidden/>
      <span>{outcomes[decision]}</span>
    </div>
    <div className="bd-response">
      <Button size="lg" ref={primary} onClick={() => decisionSignal.set(pending ? 'accepted' : 'pending')}>
        {pending ? <><Check data-icon="inline-start" aria-hidden/>Accept</>
          : <><RotateCcw data-icon="inline-start" aria-hidden/>Reset</>}
      </Button>
      {pending && <Button size="lg" variant="outline" onClick={() => {
        // Keep keyboard focus on Reset when the second button disappears.
        primary.current?.focus({ preventScroll: true });
        decisionSignal.set('declined');
      }}><X data-icon="inline-start" aria-hidden/>Decline</Button>}
    </div>
  </article>;
}
