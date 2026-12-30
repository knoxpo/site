import { useDeltaSignal, useDeltaValue } from '@joinbud/delta-react';
import { LayoutGrid, ListTree, Pause, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { technologies } from '@/data/engineering-catalog';
import { technologyMarks } from '@/art/technology-marks';
import { href } from '@/data/routes';

// Keep categories intact in the two rows (22 and 23 technologies).
const rows = [technologies.slice(0, 3), technologies.slice(3)];

export function TechnologyShowcase({ base }: { base: string }) {
  const groupedSignal = useDeltaSignal(false);
  const grouped = useDeltaValue(groupedSignal);
  const pausedSignal = useDeltaSignal(false);
  const paused = useDeltaValue(pausedSignal);
  const ViewIcon = grouped ? LayoutGrid : ListTree;
  const MotionIcon = paused ? Play : Pause;
  const motionLabel = paused ? 'Resume technology scrolling' : 'Pause technology scrolling';

  return <section id="technologies" className="frame division-section technology-showcase"
    aria-labelledby="technologies-heading" data-grouped={grouped} data-paused={paused}>
    <div className="technology-heading">
      <div>
        <h2 id="technologies-heading">Technologies</h2>
        <p>We choose tools your team can maintain, based on the devices you support, the systems you already use and the traffic you expect.</p>
      </div>
      <div className="technology-controls">
        <Button variant="outline" size="lg" className="h-11 rounded-full" aria-controls="technology-list"
          onClick={() => groupedSignal.set(!grouped)}>
          <ViewIcon aria-hidden data-icon="inline-start"/>
          {grouped ? 'Show logo rows' : 'Browse by category'}
        </Button>
        {!grouped && <Button variant="outline" size="icon" className="size-11 rounded-full"
          aria-controls="technology-list" aria-label={motionLabel} title={motionLabel}
          onClick={() => pausedSignal.set(!paused)}>
          <MotionIcon aria-hidden/>
        </Button>}
      </div>
    </div>
    <div id="technology-list">
      {rows.map(groups =>
        <div className="technology-row" key={groups[0].title}>
          <div className="technology-track">
            {[false, true].map(copy =>
              <div className="technology-set" key={String(copy)} aria-hidden={copy || undefined}>
                {groups.map(({ title, items }) =>
                  <div className="technology-category" key={title}>
                    <h3>{title}</h3>
                    <ul>
                      {items.map(item =>
                        <li key={item}>
                          <img src={href(base, '/technologies/' + technologyMarks[item] + '.svg')}
                            alt="" width="34" height="34" loading="lazy"/>
                          {item}
                        </li>
                      )}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  </section>;
}
