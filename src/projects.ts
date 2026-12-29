// The internal paths are Knoxpo summaries. Each site URL belongs to the project itself.
export const auris = {
  id: 'auris', path: '/research/auris-micro-os/', title: 'Auris Micro OS', label: 'Research',
  division: 'research', domain: 'Embedded systems',
  url: 'https://auris.knoxpo.com/',
  repository: 'https://github.com/knoxpo/auris-micro-os',
  description: 'A real-time operating system written in Rust for small devices with limited memory.',
  example: 'Wake a pump and see why it takes priority over a sensor reading.',
} as const;

export const joinbud = {
  id: 'joinbud', path: '/research/joinbud/', title: 'JoinBud', label: 'Research',
  division: 'research', domain: 'Developer tools',
  url: 'https://joinbud.knoxpo.com/',
  repository: 'https://github.com/knoxpo/joinbud',
  description: 'A TypeScript framework and Rust toolchain for building React applications for the web and desktop.',
  example: 'Edit a line on an invoice and follow how JoinBud Delta updates the total.',
} as const;

export const unified = {
  id: 'unified-db', path: '/research/unified-db/', title: 'Unified DB', label: 'Research',
  division: 'research', domain: 'Database tools',
  url: 'https://unified-orm.knoxpo.com/',
  repository: 'https://github.com/knoxpo/unified-db',
  description: 'An experimental schema language and command-line tool for PostgreSQL and Redis.',
  example: 'Add an optional field to an order and preview the database change before applying it.',
} as const;

export const bidancer = {
  id: 'bidancer', path: '/ventures/bidancer/', title: 'Bidancer', label: 'Ventures',
  division: 'ventures', domain: 'Business marketplace',
  url: 'https://bidancer.com/',
  description: 'A B2B marketplace where verified buyers and suppliers exchange purchase requirements and decide when to share contact details.',
} as const;

export const researchProjects = [auris, joinbud, unified] as const;
// Upcoming products have no public sites or sign-ups yet.
export const businessSuite = [
  { id: 'finopsal', title: 'FinOpsal', category: 'Financial operations' },
  { id: 'planner', title: 'Knoxpo Planner', category: 'Project planning' },
  { id: 'e-contract', title: 'Knoxpo e-contract', category: 'Digital contracts' },
  { id: 'e-sign', title: 'Knoxpo e-sign', category: 'Electronic signatures' },
] as const;
export const projectPages = [...researchProjects, bidancer] as const;
export type Project = typeof projectPages[number];
export type ProjectId = Project['id'];
