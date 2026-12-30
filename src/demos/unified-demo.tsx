import { useDeltaSignal, useDeltaValue } from '@joinbud/delta-react';
import { Database, FileCode2, Play, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';

// A small, illustrative subset of the store example. No database connection.
export function UnifiedDemo() {
  const previewSignal = useDeltaSignal(false);
  const preview = useDeltaValue(previewSignal);
  const Action = preview ? RotateCcw : Play;

  return <figure className="udb-demo" data-preview={preview}>
    <figcaption>
      <code>udb diff</code>
      <span>PostgreSQL example</span>
    </figcaption>
    <div className="udb-map">
      <div className="udb-node">
        <strong><FileCode2 size={17} aria-hidden/>Order model</strong>
        <dl>
          <div><dt>id</dt><dd>Int</dd></div>
          <div><dt>total</dt><dd>Int</dd></div>
          <div className="udb-change"><dt>note</dt><dd>Text?</dd></div>
        </dl>
      </div>
      <div className="udb-lines" aria-hidden>
        {[0, 1, 2].map(i => <svg key={i} viewBox="0 0 80 18" preserveAspectRatio="none">
          <path d="M0 9H74" stroke="currentColor" strokeWidth="1.5" />
          <path d="M65 4L74 9L65 14" stroke="currentColor" strokeWidth="1.5" fill="none" />
        </svg>)}
      </div>
      <div className="udb-node">
        <strong><Database size={17} aria-hidden/>orders table</strong>
        <dl>
          <div><dt>id</dt><dd>integer</dd></div>
          <div><dt>total</dt><dd>integer</dd></div>
          {preview ? <div className="udb-change"><dt>note</dt><dd>text</dd></div> :
            <div className="udb-empty"><dt className="sr-only">note</dt><dd>No column</dd></div>}
        </dl>
      </div>
    </div>
    <div className="udb-result">
      <div role="status" aria-atomic="true">
        <div className="udb-before" inert={preview}>
          <code>note Text?</code>
          <p>The question mark makes the new field optional.</p>
        </div>
        <div className="udb-after" inert={!preview}>
          <code>ALTER TABLE orders<br/>ADD COLUMN note text;</code>
          <p>The note would be null for existing orders.</p>
        </div>
      </div>
      <Button type="button" size="lg" onClick={() => previewSignal.update(value => !value)}>
        <Action data-icon="inline-start" aria-hidden/>
        {preview ? 'Reset' : 'Preview SQL'}
      </Button>
    </div>
  </figure>;
}
