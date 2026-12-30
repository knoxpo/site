import { useDeltaSignal, useDeltaValue } from '@joinbud/delta-react';
import { useEffect } from 'react';
import { ArrowDown, ArrowUpRight, Check, Copy, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { CityArt } from '@/art/city-art';
import { ProjectMark } from '@/components/brand';
import { projectPages } from '@/data/projects';
import { contacts } from '@/data/content';
import { Brief } from '@/pages/discovery';
import { externalLink } from '@/data/routes';

// Use Knoxpo's visitor addresses. Keep each directions link in sync with its text.
const offices = [
  {city:'Surat', address:'802, Homeland City, near J. H. Ambani, Udhna Magdalla Road', region:'Surat, Gujarat 395007, India'},
  {city:'Mumbai', address:'Marol MIDC Industrial Estate, Andheri East', region:'Mumbai, Maharashtra 400093, India'},
] as const;

function ContactAddress({ email, subject }: {email:string; subject:string}) {
  const messageSignal = useDeltaSignal('Copy address');
  const message = useDeltaValue(messageSignal);
  useEffect(() => {
    if (message === 'Copy address') return;
    const timer = setTimeout(() => messageSignal.set('Copy address'), 3000);
    return () => clearTimeout(timer);
  }, [message]);
  return <div className="email-address">
    <a className="text-link" href={'mailto:' + email + '?subject=' + encodeURIComponent(subject)}>{email} <ArrowUpRight size={15} aria-hidden/></a>
    <Button variant="outline" className="copy" aria-label={message+' '+email} title={message} onClick={async () => {
      try {
        await navigator.clipboard.writeText(email);
        messageSignal.set('Copied');
      } catch {
        messageSignal.set('Select the address to copy');
      }
    }}>{message==='Copied'?<Check aria-hidden/>:<Copy aria-hidden/>}</Button>
    <span role="status" className={message==='Copied'?'sr-only':undefined}>
      {message==='Copy address'?'':message}
    </span>
  </div>;
}

function MailFlight() {
  return <svg className="mail-flight" aria-hidden viewBox="0 0 296 116" fill="none">
    <path d="M6 88C78 126 139 67 95 56C52 45 81 139 201 56" stroke="#888983" strokeDasharray="4 6" strokeWidth="1.5" strokeLinecap="round"/>
    <g>
      <path d="M176 34L279 7L227 91L216 55Z" fill="#ff7829"/>
      <path d="M199 46L279 7L216 55L210 76Z" fill="#bd460d"/>
      <path d="M210 76L227 64L216 55Z" fill="#68280b"/>
      <path d="M176 34L279 7L199 46Z" fill="#ff9b57"/>
      <path d="M216 55L279 7L227 91Z" fill="#ff6822"/>
    </g>
  </svg>;
}

export function Contact({base}:{base:string}) {
  return <>
    <section className="frame reach-us">
      <div>
        <MailFlight/>
        <p className="eyebrow"><span/>Contact Knoxpo</p>
        <h1>Let’s talk<span className="hero-period">.</span></h1>
        <p>Send us a question, describe a project or introduce yourself. Choose a topic and we’ll address the email to the right team.</p>
        <dl>
          <div><dt>Projects and partnerships</dt><dd><ContactAddress email={contacts[0].email} subject="Knoxpo inquiry"/></dd></div>
          <div><dt>Careers</dt><dd><ContactAddress email={contacts.find(c=>c.id==='careers')!.email} subject="Career inquiry"/></dd></div>
        </dl>
        <a className="text-link" href="#offices">Our offices in India <ArrowDown size={16} aria-hidden/></a>
      </div>
      <Brief/>
    </section>
    <section className="feature-ink" id="offices">
      <div className="frame division-section">
        <p className="eyebrow"><span/>India</p>
        <h2>Our offices</h2>
        <div className="office-list">
          {offices.map(({city,address,region})=><article key={city}>
            <CityArt city={city}/>
            <div>
              <h3>{city}</h3>
              <address>{address}<br/>{region}</address>
              <a className="text-link" aria-label={'View '+city+' office on Google Maps'}
                href={'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(address+', '+region)} {...externalLink}>
                <MapPin size={16} aria-hidden/> View on Google Maps <ArrowUpRight size={15} aria-hidden/>
              </a>
            </div>
          </article>)}
        </div>
      </div>
    </section>
    <section className="frame division-section division-split product-support">
      <div>
        <p className="eyebrow"><span/>Product support</p>
        <h2>Need help with a product?</h2>
        <p>Find documentation, examples and support on the project’s own site.</p>
      </div>
      <div>
        {projectPages.map(({id,title,url})=>
          <a key={id} href={url} {...externalLink}><ProjectMark id={id} base={base}/>{title} <ArrowUpRight size={17} aria-hidden/></a>)}
      </div>
    </section>
  </>;
}
