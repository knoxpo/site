import { Mail } from 'lucide-react';
import { ThemeSwitch } from '@/components/layout/theme-switch';
import { askAi, contacts, socials } from '@/data/content';
import { linkProps } from '@/data/routes';

// Shown in the footer and at the end of the phone menu.
export function SiteTools({ base }: { base: string }) {
  return <>
    <a href={'mailto:'+contacts[0].email}><Mail size={16} aria-hidden/>{contacts[0].email}</a>
    <div className="footer-tools">
      <p>Ask AI about Knoxpo</p>
      <div className="icon-row">{askAi(base).map(([name,url,logo])=>
        <a key={name} {...linkProps(base,url)} aria-label={'Ask '+name+' about Knoxpo'} title={'Ask '+name}>
          <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden><path d={logo}/></svg>
        </a>)}</div>
      <p>Follow</p>
      <div className="icon-row">{socials.map(([name,url,logo])=>
        <a key={name} {...linkProps(base,url)} aria-label={'Knoxpo on '+name} title={name}>
          <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden><path d={logo}/></svg>
        </a>)}</div>
      <p>Appearance</p>
      <ThemeSwitch/>
    </div>
  </>;
}
