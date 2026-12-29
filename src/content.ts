import validation from './content/embedded-validation.md?raw';
import relaunch from './content/one-knoxpo.md?raw';

export const projects = [
  {
    name: 'Auris Micro OS',
    domain: 'Embedded systems',
    description: 'A small real-time operating system in Rust for resource-constrained embedded systems.',
    evidence: 'Start with the ESP32 examples to see how the kernel schedules work and how a device can return to a previous firmware image.',
    url: 'https://auris.knoxpo.com/',
    repository: 'https://github.com/knoxpo/auris-micro-os',
  },
  {
    name: 'JoinBud',
    domain: 'Developer infrastructure',
    description: 'A TypeScript toolchain and React-based framework for building web and native applications.',
    evidence: 'Follow a route from a URL to a rendered screen, or inspect how Delta tracks the values a component reads.',
    url: 'https://joinbud.knoxpo.com/',
    repository: 'https://github.com/knoxpo/joinbud',
  },
  {
    name: 'Unified DB',
    domain: 'Data interoperability',
    description: 'Research into planning and managing schemas across database systems.',
    evidence: 'The project explores how teams can compare a proposed schema with an existing database before applying changes.',
    url: 'https://unified-orm.knoxpo.com/',
  },
] as const;

export const divisions = [
  { name: 'Research', path: '/research/', label: 'Computing systems', purpose: 'Software teams often have to make decisions before they know how a system will behave. We build small experiments that let other developers inspect the assumptions, run the code and challenge the results.', description: 'We study how embedded devices recover, how software reacts to change and how databases evolve. Our three research projects are Auris Micro OS, JoinBud and Unified DB.', cta: 'Explore research', icon: 'research' },
  { name: 'Engineering', path: '/engineering/', label: 'Client services', purpose: 'We work with product teams that need a first release, a way out of a design constraint or a connection between tools. Bring us a workflow your customers struggle with or a system your team needs to change.', description: 'We build web and mobile applications for clients, connect existing business systems and help teams modernize software they already run.', cta: 'Explore engineering', icon: 'engineering' },
  { name: 'Ventures', path: '/ventures/', label: 'Our products', purpose: 'When many companies face the same problem, we build a product they can use together. Knoxpo Ventures owns and operates Bidancer, where verified businesses find one another and discuss purchasing requirements.', description: 'We build and operate our own products. Our first venture, Bidancer, helps verified businesses find trading partners, exchange enquiries and describe what they sell.', cta: 'Explore ventures', icon: 'ventures' },
] as const;

export const publications = [
  {
    path: '/publications/validating-embedded-systems/',
    title: 'How we validate embedded systems',
    category: 'Systems',
    type: 'Research note',
    author: 'Knoxpo Research',
    date: '2026-12-29',
    version: '1.0',
    description: 'What hardware and emulator tests can tell us about an embedded operating system.',
    markdown: validation,
  },
  {
    path: 'https://github.com/knoxpo/auris-micro-os/tree/main/benchmarks',
    title: 'Auris measurement records',
    category: 'Systems',
    type: 'Benchmark records',
    description: 'Recorded measurements with build IDs and test settings from the Auris project.',
  },
  {
    path: 'https://github.com/knoxpo/joinbud/tree/main/docs/decisions',
    title: 'JoinBud architecture decisions',
    category: 'Developer tools',
    type: 'Architecture records',
    description: 'Design decisions behind JoinBud’s compiler, runtime, router, and reactive state.',
  },
] as const;

export const launchArticle = {
  path: '/insights/one-knoxpo/',
  title: 'One Knoxpo, three ways to build',
  type: 'Company update',
  author: 'Knoxpo',
  date: '2026-12-29',
  description: 'Introducing the Knoxpo corporate site and the work of Research, Engineering, and Ventures.',
  markdown: relaunch,
};

export const contacts = [
  { id: 'engineering', title: 'Engineering projects', description: 'Tell us what you’re building and where you need engineering support.', email: 'consult@knoxpo.com', subject: 'Engineering project inquiry' },
  { id: 'research', title: 'Research collaboration', description: 'Share the research question, project, or technical area you want to explore together.', email: 'consult@knoxpo.com', subject: 'Research collaboration inquiry' },
  { id: 'partnerships', title: 'Partnerships', description: 'Start a conversation about an institutional, technology, or commercial partnership.', email: 'consult@knoxpo.com', subject: 'Partnership inquiry' },
  { id: 'careers', title: 'Careers', description: 'Tell us about your experience and the kind of work you’re interested in.', email: 'hr@knoxpo.com', subject: 'Careers inquiry' },
  { id: 'general', title: 'General inquiries', description: 'Contact Knoxpo for company inquiries and help finding the right team.', email: 'consult@knoxpo.com', subject: 'General inquiry' },
] as const;

export const services = [
  {
    id: 'product-engineering', title: 'Product development',
    goal: 'Launch a web or mobile product',
    example: 'A field team records visits on paper. The office needs a way to review each visit without retyping notes.',
    milestone: 'Test a mobile visit form and a web review screen with one field worker and one reviewer.',
    deliverables: ['A prototype of the user journey', 'A working release with automated tests', 'Source code and deployment instructions'],
    brief: 'I’d like to build a web or mobile product.\nWho will use it?\nWhat should they be able to do?\nWhen do we need the first release?',
  },
  {
    id: 'architecture', title: 'Architecture review',
    goal: 'Modernize an existing application',
    example: 'Changing the billing rules means releasing the entire application. The team wants to update billing independently.',
    milestone: 'Trace one invoice from creation to payment and identify which parts of the application need to change together.',
    deliverables: ['A map of dependencies and risks', 'Options with costs and trade-offs', 'A phased migration and rollback plan'],
    brief: 'I’d like an architecture review.\nWhat does our application do today?\nWhich changes are difficult?\nWhat needs to keep working?',
  },
  {
    id: 'enterprise', title: 'Systems integration',
    goal: 'Connect business tools and data',
    example: 'Sales staff copy orders into a fulfillment system. A missed edit can send a shipment to an old address.',
    milestone: 'Pass a sample order between the two systems and test what happens when an address changes or a transfer repeats.',
    deliverables: ['A field map with ownership rules', 'A tested integration with retry handling', 'A guide for resolving failed transfers'],
    brief: 'I’d like to connect business systems.\nWhich tools do we use?\nWhat information moves between them?\nWhere does the process break down?',
  },
] as const;
