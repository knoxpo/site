import { createRouteMatcher, defineRoutes, RouteError } from '@joinbud/router';

export const sections = [
  { id: 'home', path: '/', title: 'Knowledge into power.', label: 'Home', description: 'Knoxpo develops foundational technologies, engineers software and systems, and builds commercial products.' },
  { id: 'research', path: '/research/', title: 'Developing foundational technologies.', label: 'Research', description: 'Explore Knoxpo Research across embedded systems, developer infrastructure, and data interoperability.' },
  { id: 'engineering', path: '/engineering/', title: 'Engineering for real needs.', label: 'Engineering', description: 'Knoxpo Engineering designs and builds software products, architectures, and specialized solutions.' },
  { id: 'ventures', path: '/ventures/', title: 'Building products with purpose.', label: 'Ventures', description: 'Meet Knoxpo’s commercial ventures, starting with Bidancer.' },
  { id: 'publications', path: '/publications/', title: 'Research and evidence.', label: 'Publications', description: 'Read technical notes, architecture decisions, and measurement records from Knoxpo.' },
  { id: 'about', path: '/about/', title: 'One Knoxpo. Three mandates.', label: 'About', description: 'Learn how Knoxpo researches, engineers, and commercializes technology.' },
  { id: 'contact', path: '/contact/', title: 'Let’s get in touch.', label: 'Contact', description: 'Reach the right Knoxpo team for your project, research, partnership, or general inquiry.' },
  { id: 'open-source', path: '/open-source/', title: 'Build with our public work.', label: 'Open Source', description: 'Find public repositories, documentation, and contribution paths for Knoxpo projects.' },
  { id: 'insights', path: '/insights/', title: 'News from Knoxpo.', label: 'Insights', description: 'Company, engineering, and research updates from Knoxpo.' },
  { id: 'careers', path: '/careers/', title: 'Work with Knoxpo.', label: 'Careers', description: 'Explore research, engineering, and product work at Knoxpo.' },
  { id: 'partnerships', path: '/partnerships/', title: 'Let’s build together.', label: 'Partnerships', description: 'Work with Knoxpo on research, engineering, and commercial partnerships.' },
] as const;

export const primaryNav = sections.slice(1, 7);

export const articles = [
  { id: 'embedded-validation', path: '/publications/validating-embedded-systems/', title: 'How we validate embedded systems', label: 'Publications', description: 'What hardware and emulator tests can tell us about an embedded operating system.' },
  { id: 'one-knoxpo', path: '/insights/one-knoxpo/', title: 'One Knoxpo, three ways to build', label: 'Insights', description: 'Introducing the Knoxpo corporate site and the work of Research, Engineering, and Ventures.' },
] as const;

const policies = [
  { id: 'privacy-policy', path: '/privacy-policy/', title: 'Privacy Policy', label: 'Knoxpo', description: 'Knoxpo’s privacy policy.' },
  { id: 'terms-and-conditions', path: '/terms-and-conditions/', title: 'Terms & Conditions', label: 'Knoxpo', description: 'Knoxpo’s terms and conditions.' },
] as const;

export const pages = [...sections, ...articles, ...policies];
export type Page = (typeof pages)[number];

export const legacy = {
  '/services/': '/engineering/',
  '/solutions/': '/engineering/#capabilities',
  '/technologies/': '/engineering/#architecture',
  '/industries/': '/engineering/#capabilities',
  '/contact-us/': '/contact/',
  '/vendor-partners/': '/partnerships/',
  '/privacy-policy-2/': '/privacy-policy/',
} as const;

const matcher = createRouteMatcher(
  defineRoutes(pages.map(({ id, path }) => ({ id, path: path.replace(/^\/|\/$/g, '') }))),
  { rootId: 'knoxpo' },
);

export async function findPage(pathname: string, base: string): Promise<Page | undefined> {
  if (!pathname.startsWith(base)) return;
  const path = '/' + pathname.slice(base.length).replace(/index\.html$/, '').replace(/\/$/, '');
  try {
    const result = await matcher.recognize(path);
    return pages.find((page) => page.id === result.matches[0]?.route.id);
  } catch (error) {
    if (error instanceof RouteError) return;
    throw error;
  }
}

export function href(base: string, path: string) {
  return path.startsWith('/') ? base + path.slice(1) : path;
}
