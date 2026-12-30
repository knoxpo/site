import { useDeltaSignal, useDeltaValue } from '@joinbud/delta-react';
import { useId } from 'react';
import { CalendarDays, EyeOff, PenLine } from 'lucide-react';
import { Button } from '@/components/ui/button';

function DocumentHeading({ title }: { title: string }) {
  return <div className="doc-heading">
    <svg width="48" height="52" viewBox="0 0 48 52" aria-hidden>
      <rect x="8" y="6" width="34" height="44" rx="4" transform="rotate(8 25 28)" fill="var(--light)" opacity=".45"/>
      <path d="M7 2H27L39 14V42Q39 46 35 46H7Q3 46 3 42V6Q3 2 7 2Z" fill="var(--accent)"/>
      <path d="M27 2V11Q27 14 30 14H39Z" fill="var(--light)"/>
      <path d="M27 12L39 23V14H30Q28 14 27 12Z" fill="var(--shade)" opacity=".28"/>
      <path d="M11 21H29M11 27H29M11 33H21" stroke="white" strokeWidth="2.6" strokeLinecap="round"/>
    </svg>
    <div>
      <h2>{title}</h2>
      <span>Website redesign</span>
    </div>
  </div>;
}

export function EContractPreview() {
  const scope = useId();
  const pagesSignal = useDeltaSignal(3);
  const pages = useDeltaValue(pagesSignal);
  const includePrototypeSignal = useDeltaSignal(true);
  const includePrototype = useDeltaValue(includePrototypeSignal);
  const day = (pages === 3 ? 12 : 19) + (includePrototype ? 2 : 0);

  return <div className="doc-preview doc-builder">
    <fieldset>
      <legend>Project scope</legend>
      <div className="doc-options">
        {[3, 5].map(count => <label key={count}>
          <input type="radio" name={scope} value={count} checked={pages === count}
            onChange={() => pagesSignal.set(count)}/>
          {count} pages
        </label>)}
      </div>
      <label className="doc-prototype">
        <input type="checkbox" checked={includePrototype}
          onChange={event => includePrototypeSignal.set(event.target.checked)}/>
        Include a clickable prototype
      </label>
    </fieldset>
    <div className="doc-draft doc-page" role="status" aria-atomic="true">
      <div className="doc-meta"><span>Draft contract</span><span>Version 3 · Autosaved</span></div>
      <h2>Website redesign agreement</h2>
      <p>Between <mark>Asha Design Studio</mark> and <mark>Kiran Traders</mark>.</p>
      <h3>1. Scope</h3>
      <p>The designer will deliver <mark>{pages} page layouts</mark> for desktop and mobile
        {includePrototype && <>, plus <mark>a clickable prototype</mark></>}.</p>
      <h3>2. Delivery</h3>
      <div className="doc-date">
        <CalendarDays size={18} aria-hidden/>Delivery by <strong key={day}>{day} May</strong>
      </div>
    </div>
  </div>;
}

// An original sample flourish. No user signature or document is collected.
function Signature() {
  return <svg className="doc-signature" viewBox="0 0 242 82" width="242" height="82"
    fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path pathLength="1" d="M62 25C87 -8 23 13 24 32C24 46 75 37 59 54C46 67 3 68 9 57C14 48 47 43 76 35"/>
    <path pathLength="1" d="M78 54L76 56"/>
    <path pathLength="1" d="M111 23C108 31 89 71 96 59C107 41 124 10 118 15C102 28 79 26 99 16C123 5 166 6 144 26C131 38 102 44 106 36C108 32 120 34 132 43"/>
    <path pathLength="1" d="M147 39C143 29 125 49 132 52C138 55 152 32 148 37C136 58 153 53 170 24C184 -1 154 50 159 52C167 56 189 32 178 36C169 39 164 59 184 48C203 37 222 -4 204 18C194 30 179 64 205 48L226 38"/>
    <path pathLength="1" d="M148 34L196 27M50 76Q101 59 231 56"/>
  </svg>;
}

export function ESignPreview() {
  const visibleSignal = useDeltaSignal(false);
  const visible = useDeltaValue(visibleSignal);
  return <div className="doc-preview doc-handover">
    <DocumentHeading title="Design handover"/>
    <p>This handover covers five page layouts and a clickable prototype.</p>
    <div className="doc-signer">
      <span aria-hidden>SP</span>
      <div><strong>Sam Patel</strong><span>Verified by email code</span></div>
      <span className="doc-status" data-signed={visible}>{visible ? 'Signed' : 'Awaiting signature'}</span>
    </div>
    <div className="doc-field" role="status" aria-atomic="true">
      <span>{visible ? 'Signature preview' : 'Signature field'}</span>
      <span className="sr-only">{visible ? 'Showing' : 'Awaiting'} the sample signature for Sam Patel.</span>
      {visible && <Signature/>}
      <span className="doc-line" aria-hidden/>
    </div>
    <div className="doc-actions">
      <span>Page 1 of 1</span>
      <Button size="lg" onClick={() => visibleSignal.set(!visible)}>
        {visible ? <><EyeOff aria-hidden data-icon="inline-start"/>Hide signature</>
          : <><PenLine aria-hidden data-icon="inline-start"/>Preview signature</>}
      </Button>
    </div>
  </div>;
}
