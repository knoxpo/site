import { ArrowUp, Plus } from 'lucide-react';
import { SiteTools } from '@/components/layout/site-tools';
import { Wordmark } from '@/components/layout/wordmark';
import { createLinks } from '@/components/link';
import { divisions } from '@/data/content';
import { projectPages, suite } from '@/data/projects';
import { href, sections } from '@/data/routes';

export function Footer({ base }: { base: string }) {
  const Link = createLinks(base);
  // Shown twice: as columns on wide screens and as an accordion on phones. CSS hides one.
  const groups: [string, { to: string; label: string }[]][] = [
    ['Divisions', divisions.map(item => ({ to: item.path, label: 'Knoxpo ' + item.name }))],
    ['Projects', [...projectPages, suite].map(item => ({ to: item.path, label: item.title }))],
    ...Object.entries({
      Resources: ['publications','open-source'],
      Company: ['about','insights','careers','partnerships','contact'],
    }).map(([title, ids]): (typeof groups)[number] => [title, ids.map(id => sections.find(item => item.id === id)!)
      .map(item => ({ to: item.path, label: item.label }))]),
  ];
  const links = (items: (typeof groups)[number][1]) => items.map(item => <Link key={item.to} to={item.to}>{item.label}</Link>);
  return (
    <footer className="directory" id="footer">
      <div className="frame footer-main">
        <div className="footer-brand">
          <Wordmark base={base}/>
          <p>We research computing systems, develop software for clients and build our own products.</p>
          <SiteTools base={base}/>
        </div>
        <nav aria-label="Footer" className="footer-columns">
          {groups.map(([title, items]) => <div key={title}><h2>{title}</h2>{links(items)}</div>)}
        </nav>
        <nav aria-label="Footer" className="footer-accordion">
          {groups.map(([title, items]) => <details key={title}>
            <summary>{title}<Plus size={16} aria-hidden/></summary>
            <div>{links(items)}</div>
          </details>)}
        </nav>
      </div>
      <div className="frame footer-bottom">
        <div className="footer-identity">
          <span>© {new Date().getUTCFullYear()} Knoxpo Solutions Pvt. Ltd.</span>
          <span><abbr title="Corporate Identification Number">CIN</abbr> U72900MH2019PTC329210</span>
        </div>
        <nav aria-label="Footer utilities" className="actions">
          <Link to="/privacy-policy/">Privacy policy</Link>
          <Link to="/terms-and-conditions/">Terms and conditions</Link>
          <a href="#main" aria-label="Back to top"><ArrowUp size={16} aria-hidden/></a>
        </nav>
      </div>
      <div className="frame footer-art" aria-hidden>
        <img src={href(base,'/knoxpo.png')} width="764" height="190" alt=""/>
      </div>
    </footer>
  );
}
