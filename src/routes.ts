import { createRouteMatcher, defineRoutes, RouteError } from '@joinbud/router';
import { projectPages, upcoming } from './projects';

export const sections = [
  { id: 'home', path: '/', title: 'Knowledge into power.', label: 'Home', description: 'Knoxpo researches computing systems, builds software for clients and develops products for businesses.' },
  { id: 'research', path: '/research/', title: 'Knoxpo Research', label: 'Research', description: 'Explore embedded systems, reactive software and database tools through Auris Micro OS, JoinBud and Unified DB.' },
  { id: 'engineering', path: '/engineering/', title: 'Knoxpo Engineering', label: 'Engineering', description: 'Explore Knoxpo’s software solutions, engineering services, technologies and industries, then plan a first release with our team.' },
  { id: 'ventures', path: '/ventures/', title: 'Knoxpo Ventures', label: 'Ventures', description: 'Explore Bidancer and preview Knoxpo’s upcoming products for bookkeeping, project management, contract creation and electronic signatures.' },
  { id: 'publications', path: '/publications/', title: 'Inside the work.', label: 'Publications', description: 'Read the decisions behind JoinBud, inspect measurements from Auris and see how we interpret a test result.' },
  { id: 'about', path: '/about/', title: 'Where Knoxpo began.', label: 'About', description: 'We started by building software for clients. Today we also investigate the systems underneath that software and run a business platform of our own.' },
  { id: 'contact', path: '/contact/', title: 'Contact Knoxpo', label: 'Contact', description: 'Reach our teams in Surat and Mumbai about a software project, a research question, a partnership or a career at Knoxpo.' },
  { id: 'open-source', path: '/open-source/', title: 'Explore the code.', label: 'Open Source', description: 'Read the source, reproduce a test or bring a question to the maintainers. Each project has its own tools and contribution process.' },
  { id: 'insights', path: '/insights/', title: 'From inside Knoxpo.', label: 'Insights', description: 'Follow the people, projects and decisions shaping our research, engineering and commercial work.' },
  { id: 'careers', path: '/careers/', title: 'Work with us.', label: 'Careers', description: 'Our projects range from embedded software to business marketplaces. Explore the kind of problems you could work on at Knoxpo.' },
  { id: 'partnerships', path: '/partnerships/', title: 'Find a shared problem.', label: 'Partnerships', description: 'Collaborate on a research question, connect software across teams or explore a commercial opportunity with Bidancer.' },
] as const;

export const articles = [
  { id: 'embedded-validation', path: '/publications/validating-embedded-systems/', title: 'How we validate embedded systems', label: 'Publications', description: 'What hardware and emulator tests can tell us about an embedded operating system.' },
  { id: 'one-knoxpo', path: '/insights/one-knoxpo/', title: 'One Knoxpo, three ways to build', label: 'Insights', description: 'Introducing the Knoxpo corporate site and the work of Research, Engineering, and Ventures.' },
] as const;

const policies = [
  { id: 'privacy-policy', path: '/privacy-policy/', title: 'Privacy Policy', label: 'Knoxpo', description: 'Knoxpo’s privacy policy.' },
  { id: 'terms-and-conditions', path: '/terms-and-conditions/', title: 'Terms & Conditions', label: 'Knoxpo', description: 'Knoxpo’s terms and conditions.' },
] as const;

export const pages = [...sections, ...articles, ...projectPages, ...upcoming, ...policies];
export type Page = (typeof pages)[number];

export const legacy = {
  '/services/': '/engineering/#services',
  '/solutions/': '/engineering/#solutions',
  '/technologies/': '/engineering/#technologies',
  '/industries/': '/engineering/#industries',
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

export const externalLink = { target: '_blank', rel: 'noopener noreferrer' } as const;

export function linkProps(base: string, path: string) {
  return /^(?:https?:)?\/\//i.test(path)
    ? { href: path, ...externalLink }
    : { href: href(base, path) };
}
