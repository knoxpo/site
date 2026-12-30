import { cross } from '@/art/assembly';
import { XMark } from '@/components/motion-mark';
import { href } from '@/data/routes';
import { Link } from '@/components/link';

// Inside a division, the logo's X gives way to that division's mark.
// Elsewhere the header redraws the X itself: traced, then filled, like the home opening.
export function Wordmark({ base, home, mark, trace }: { base: string; home?: boolean; mark?: 'research' | 'engineering' | 'ventures'; trace?: boolean }) {
  const logo = <img src={href(base, '/knoxpo.png')} width="764" height="190" alt="" />;
  return (
    <Link className="wordmark" href={base} aria-label="Knoxpo home" aria-current={home ? 'page' : undefined}>
      {mark ? <span className="wordmark-art">{logo}<XMark name={mark} color="#ff6b1e"/></span>
        : trace ? <span className="wordmark-art">{logo}<svg className="x-trace" viewBox="-359.5 -7 764 190" aria-hidden="true"><path d={cross} pathLength="1" fill="#ff6b1e" stroke="#ff6b1e" strokeWidth="0"/></svg></span>
        : logo}
    </Link>
  );
}
