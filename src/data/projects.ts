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
  { ...preview, id:'finopser', title:'Knoxpo Finopser', path:'/ventures/finopser/', domain:'Accounting',
    summary:'India-first accounting: invoices, bills, banking, GST and reports on one ledger.',
    description:'Knoxpo Finopser is India-first accounting software. Issue invoices, record bills and expenses, match bank statements, track GST and TDS, and read your reports from one double-entry ledger. Early beta starting soon.' },
  { ...preview, id:'planner', title:'Knoxpo Planner', path:'/ventures/planner/', domain:'Project management',
    summary:'Triage work, plan sprints and follow tasks across a Kanban board.',
    description:'Knoxpo Planner is project management for product teams. Triage incoming work, plan sprints against team capacity, follow tasks on a Kanban board and keep GitHub issues in sync. Early beta starting soon.' },
  { ...preview, id:'econtract', title:'Knoxpo eContract', path:'/ventures/econtract/', domain:'Contract creation',
    summary:'Write contracts from templates, review changes and finalise a fixed PDF version.',
    description:'Knoxpo eContract turns your agreements into templates. Fill in parties and terms, review with comments and tracked changes, then finalise a PDF version that cannot change. Early beta starting soon.' },
  { ...preview, id:'esign', title:'Knoxpo eSign', path:'/ventures/esign/', domain:'Electronic signatures',
    summary:'Send any PDF for signature. Signers verify by email code, no account needed.',
    description:'Knoxpo eSign collects electronic signatures on any PDF. Place the fields, send the request, and each signer verifies with a code sent by email. Every signed document keeps its evidence record. Early beta starting soon.' },
] as const;
export type Upcoming = typeof upcoming[number];
// The four previews are one suite. The flow is the order a client job moves through them.
export const suite = {
  title: 'Knoxpo Business Suite', path: '/ventures/#business-suite',
  description: 'Four connected tools for a service business: agree the work, sign it, deliver it and keep the books. One Knoxpo account signs you in to all of them.',
  flow: [['econtract','Agree the scope'],['esign','Sign the agreement'],['planner','Deliver the work'],['finopser','Bill it and keep the books']],
} as const;
export const projectPages = [...researchProjects, bidancer] as const;
export type Project = typeof projectPages[number];
export type ProjectId = Project['id'];
