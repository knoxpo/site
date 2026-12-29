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
// These are Knoxpo preview pages. The products have no public app URLs yet.
const preview = { label:'Ventures', division:'ventures', preview:true } as const;
export const upcoming = [
  { ...preview, id:'finopser', title:'Knoxpo Finopser', path:'/ventures/finopser/', domain:'Bookkeeping and tax',
    summary:'Keep your books, manage payroll and check GST payments.',
    description:'Knoxpo Finopser brings bookkeeping, payroll, GST and tax payment checks together for compliance reviews. Early beta starting soon.' },
  { ...preview, id:'planner', title:'Knoxpo Planner', path:'/ventures/planner/', domain:'Project management',
    summary:'Plan sprints, assign tasks and track work on a Kanban board.',
    description:'Manage projects and teams with Knoxpo Planner. Organize sprints, assign tasks and track progress on a Kanban board. Early beta starting soon.' },
  { ...preview, id:'econtract', title:'Knoxpo eContract', path:'/ventures/econtract/', domain:'Contract creation',
    summary:'Create a contract with your own scope, terms and deadlines.',
    description:'Create a contract in Knoxpo eContract. Define the scope, add terms and review the draft before sharing it. Early beta starting soon.' },
  { ...preview, id:'esign', title:'Knoxpo eSign', path:'/ventures/esign/', domain:'Electronic signatures',
    summary:'Request electronic signatures and sign documents online.',
    description:'Request and collect electronic signatures with Knoxpo eSign. Preview how a signer reviews and signs a document online. Early beta starting soon.' },
] as const;
export type Upcoming = typeof upcoming[number];
export const projectPages = [...researchProjects, bidancer] as const;
export type Project = typeof projectPages[number];
export type ProjectId = Project['id'];
