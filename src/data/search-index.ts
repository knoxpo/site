import { publications } from '@/data/content';
import { services, solutions, technologies, industries } from '@/data/engineering-catalog';
import { suite, upcoming, type ProjectId, type Upcoming } from '@/data/projects';
import { pages } from '@/data/routes';

type Group = 'Divisions' | 'Projects' | 'Product previews' | 'Engineering' | 'Resources' | 'Company';
type Destination = {
  path: string;
  title: string;
  group: Group;
  details: readonly string[];
  brand?: ProjectId | Upcoming['id'];
};

const destinations: Destination[] = [
  ...pages.map((page): Destination => {
    const { id, title, path, label, description } = page;
    if ('division' in page) {
      const preview = 'preview' in page;
      return {
        title, path, brand: page.id, group: preview ? 'Product previews' : 'Projects',
        details: [page.domain, ...('example' in page ? [page.example] : []),
          ...(preview ? [page.summary,'Upcoming products'] : []), description, label],
      };
    }
    if ('parent' in page) {
      return { title, path, group: 'Engineering', details: [description,
        ...('run' in page ? page.builds.map(([name, text]) => name + ' · ' + text) : ['Artificial intelligence and AI agents'])] };
    }
    if (['research', 'engineering', 'ventures'].includes(id)) {
      return { title, path, group: 'Divisions', details: [description] };
    }
    const resource = ['Publications', 'Open Source'].includes(label);
    return {
      path, group: resource ? 'Resources' : 'Company',
      title: label === 'Knoxpo' || path.split('/').length > 3 ? title : label,
      details: [description, title, label],
    };
  }),
  ...publications.slice(1).map(({ title, path, description, type }): Destination =>
    ({ title, path, group: 'Resources', details: [type, description, 'GitHub'] })),
  { title: suite.title, path: suite.path, group: 'Product previews',
    details: [suite.description, upcoming.map(item => item.title).join(', '), 'SaaS platform'] },
  { title: 'Solutions', path: '/engineering/#solutions', group: 'Engineering',
    details: solutions.map(item => item.title + ' · ' + item.description) },
  { title: 'Services', path: '/engineering/#services', group: 'Engineering',
    details: services.map(item => item.title + ' · ' + item.description) },
  { title: 'Technologies', path: '/engineering/#technologies', group: 'Engineering',
    details: technologies.map(item => item.title + ' · ' + item.items.join(', ')) },
  { title: 'Industries', path: '/engineering/#industries', group: 'Engineering', details: industries },
  { title: 'Project planner', path: '/engineering/#capabilities', group: 'Engineering',
    details: ['Plan a first release with Knoxpo Engineering.'] },
];

// Keep the small index in memory. An empty search lists the divisions and their products.
const index = destinations.map(item => ({
  ...item,
  name: item.title.toLowerCase(),
  text: [item.title, item.group, ...item.details].join(' ').toLowerCase(),
}));

function excerpt({ details, group, path }: Destination, terms: RegExp[]) {
  for (const detail of details) {
    const hit = terms.find(term => term.test(detail));
    if (!hit) continue;
    const position = detail.search(hit);
    if (position < 48) return detail;
    const start = detail.lastIndexOf(' ', position - 10) + 1;
    return start ? '…' + detail.slice(start) : detail;
  }
  return group === 'Engineering' && path.includes('#')
    ? details.map(detail => detail.split(' · ')[0]).join(', ')
    : details[0];
}

export function searchSite(query: string) {
  const phrase = query.trim().slice(0, 120).toLowerCase()
    .replace(/^knoxpo\s+/, '')
    .replace(/\be[ -](sign|contract)/g, 'e$1')
    .replace(/\bunifieddb\b/g, 'unified db')
    .replace(/\bjoin[ -]bud\b/g, 'joinbud');
  const words = [...new Set(phrase.split(/[\s/-]+/).filter(Boolean))];
  const escaped = words.map(word => word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const terms = escaped.map(word => new RegExp('(?<![a-z0-9])' + word, 'i'));
  const match = words.length ? new RegExp('(?<![a-z0-9])(' + escaped.join('|') + ')', 'i') : null;
  const hits = index.filter(item => terms.length
    ? terms.every(term => term.test(item.text))
    : item.group === 'Divisions' || item.group === 'Projects'
  ).map(item => {
    const shortName = item.name.replace(/^knoxpo /, '');
    const group = item.group.toLowerCase();
    const rank = !phrase ? 0
      : item.name === phrase || shortName === phrase || group + ' ' + item.name === phrase ? 6
      : item.name.startsWith(phrase) || shortName.startsWith(phrase) ? 5
      : terms.every(term => term.test(item.name)) ? 4
      : terms.every(term => term.test(group)) ? 3
      : terms.some(term => term.test(item.name)) ? 2
      : item.details.some(detail => detail.toLowerCase() === phrase) ? 1 : 0;
    const context = phrase ? excerpt(item, terms.filter(term => !term.test(item.name))) : '';
    return { ...item, context, rank };
  }).sort((a, b) => b.rank - a.rank);

  // The highest-ranked hit determines the first group and the default Enter target.
  const groups = new Map<Group, typeof hits>();
  for (const hit of hits) {
    const rows = groups.get(hit.group);
    if (rows) rows.push(hit);
    else groups.set(hit.group, [hit]);
  }
  return { groups, match, count: hits.length };
}
