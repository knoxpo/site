import { RouterLink } from '@joinbud/react/router';
import { ArrowRight } from 'lucide-react';
import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { linkProps } from '@/data/routes';

// Internal pages navigate through JoinBud. Fragments, mail and other sites stay plain anchors.
// aria-current is always passed, so only callers decide which link is marked.
export function Link({ href, 'aria-current': current, ...anchor }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  const Anchor = href.startsWith('/') && !href.startsWith('//') ? RouterLink : 'a';
  return <Anchor {...anchor} href={href} aria-current={current}/>;
}

export function createLinks(base: string) {
  return function PageLink({ to, children, className }: { to: string; children: ReactNode; className?: string }) {
    return <Link {...linkProps(base, to)} className={className}>{children}</Link>;
  };
}

export function Arrow() {
  return <ArrowRight size={16} aria-hidden/>;
}
