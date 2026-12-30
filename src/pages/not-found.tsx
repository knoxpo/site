import { Arrow, createLinks } from '@/components/link';

export function NotFound({ base }: { base: string }) {
  const Link = createLinks(base);
  return <section className="frame intro">
    <h1>Page unavailable.</h1>
    <p className="lede">This link may have changed.</p>
    <Link to="/" className="button">Back to Knoxpo <Arrow /></Link>
  </section>;
}
