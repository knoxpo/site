import { createRouteMatcher, defineRoutes } from '@joinbud/router';
import { aiPages } from '@/data/ai-services';
import { projectPages, upcoming } from '@/data/projects';

export const sections = [
  { id: 'home', path: '/', title: 'Knowledge into power.', seoTitle: 'Knoxpo | Software research, engineering and ventures', label: 'Home', description: 'Knoxpo is a software company in Surat and Mumbai, India: computing research, custom software development with AI integration, and business products.' },
  { id: 'research', path: '/research/', title: 'Knoxpo Research', seoTitle: 'Knoxpo Research | Embedded systems, developer and database tools', label: 'Research', description: 'Explore embedded systems, reactive software and database tools through Auris Micro OS, JoinBud and Unified DB.' },
  { id: 'engineering', path: '/engineering/', title: 'Knoxpo Engineering', seoTitle: 'Knoxpo Engineering | Software development and AI integration', label: 'Engineering', description: 'Custom software development from Knoxpo: web, mobile, cloud and IoT, plus AI agents, RAG and workflow automation. Plan a first release with our team.' },
  { id: 'ventures', path: '/ventures/', title: 'Knoxpo Ventures', seoTitle: 'Knoxpo Ventures | B2B marketplace and business software', label: 'Ventures', description: 'Explore Bidancer and preview Knoxpo’s upcoming products for bookkeeping, project management, contract creation and electronic signatures.' },
  { id: 'publications', path: '/publications/', title: 'Research notes and benchmarks.', label: 'Publications', description: 'See how we test Auris Micro OS, inspect the measurements and read the design decisions behind JoinBud.' },
  { id: 'about', path: '/about/', title: 'Where Knoxpo began.', label: 'About', description: 'We started by building software for clients. Today we also investigate the systems underneath that software and run a business platform of our own.' },
  { id: 'contact', path: '/contact/', title: 'Contact Knoxpo', label: 'Contact', description: 'Reach our teams in Surat and Mumbai about a software project, a research question, a partnership or a career at Knoxpo.' },
  { id: 'open-source', path: '/open-source/', title: 'Explore the code.', label: 'Open Source', description: 'Read the source, reproduce a test or bring a question to the maintainers. Each project has its own tools and contribution process.' },
  { id: 'insights', path: '/insights/', title: 'News from Knoxpo.', label: 'Insights', description: 'Read company news, product announcements and stories from the teams behind our work.' },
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

export const pages = [...sections, ...aiPages, ...articles, ...projectPages, ...upcoming, ...policies];
export type Page = (typeof pages)[number];

export const legacy = {
  '/services/': '/engineering/#services',
  '/solutions/': '/engineering/#solutions',
  '/technologies/': '/engineering/#technologies',
  '/industries/': '/engineering/#industries',
  '/contact-us/': '/contact/',
  '/vendor-partners/': '/partnerships/',
  '/privacy-policy-2/': '/privacy-policy/',
  '/terms-and-conditions-v2/': '/terms-and-conditions/',
  '/home/': '/',
  '/blog/': '/insights/',
  '/career/': '/careers/',
  '/faq/': '/contact/',
  '/software-development-service/': '/engineering/#services',
  '/full-stack-development/': '/engineering/#services',
  '/web-development/': '/engineering/#services',
  '/mobile-development/': '/engineering/#services',
  '/cloud-solution/': '/engineering/#services',
  '/ui-ux-design-development/': '/engineering/#services',
  '/data-science-analytics-service/': '/engineering/#services',
  '/generative-ai-integration-service/': '/engineering/ai/',
  '/iot-development/': '/engineering/#services',
  '/qa-testing/': '/engineering/#services',
  '/mvp-acceleration/': '/engineering/#solutions',
  '/enterprise-modernization/': '/engineering/#solutions',
} as const;

// Every page is one JoinBud route under the deployment base; anything else is the 404 page.
export function createMatcher(base: string, load?: (page?: Page) => Promise<unknown>) {
  const route = (id: string, path: string, page?: Page) =>
    ({ id, path: path.replace(/^\/|\/$/g, ''), loadComponent: load && (() => load(page)) });
  return createRouteMatcher(
    defineRoutes([...pages.map((page) => route(page.id, base + page.path.slice(1), page)), route('not-found', '**')]),
    { rootId: 'knoxpo' },
  );
}

export function documentTitle(page?: Page) {
  if (!page) return 'Page unavailable | Knoxpo';
  if ('seoTitle' in page) return page.seoTitle;
  if (page.title.startsWith('Knoxpo ')) return page.title;
  return page.title + ' | ' + ('division' in page ? 'Knoxpo ' + page.label : 'Knoxpo');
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
