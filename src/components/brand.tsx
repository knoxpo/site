import { href } from '@/data/routes';
import type { ProjectId, Upcoming } from '@/data/projects';

// Decorative alongside the project name. Use a real alt when the wordmark stands alone.
export function ProjectMark({ base, id }: { base: string; id: ProjectId | Upcoming['id'] }) {
  return <img className="project-mark" data-brand={id} alt="" width="36" height="36"
    src={href(base, '/brands/' + id + '.svg')}/>;
}

export function BidancerWordmark({ base, alt = 'Bidancer', inverse = false }: { base: string; alt?: string; inverse?: boolean }) {
  return <img className="bidancer-wordmark" src={href(base, inverse ? '/brands/bidancer-inverse.svg' : '/brands/bidancer-wordmark.svg')}
    width="2209" height="313" alt={alt}/>;
}
