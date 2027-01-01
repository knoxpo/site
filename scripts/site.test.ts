import { beforeAll, expect, test } from 'bun:test';
import { createServer } from 'vite';
import { pages } from '../src/data/routes';
import { suite, upcoming, projectPages } from '../src/data/projects';
import { industries, industryExamples, services, solutions, technologies } from '../src/data/engineering-catalog';
import { aiOverview, aiPages, aiServices } from '../src/data/ai-services';
import { arms, reach, sequences } from '../src/art/art-motion';
import { catalogAnimation } from '../src/art/catalog-animation';
import { industryArt } from '../src/art/industry-art';
import { serviceArt } from '../src/art/service-art';
import { solutionArt } from '../src/art/solution-art';
import { technologyMarks } from '../src/art/technology-marks';

const base = '/site/';
const origin = 'https://knoxpo.github.io';
let files: Map<string, string>;

beforeAll(async () => {
  const vite = await createServer({
    base, appType: 'custom', server: { middlewareMode: true, ws: false, watch: null },
  });
  try {
    const { documents } = await vite.ssrLoadModule('/src/app/render.tsx') as typeof import('../src/app/render');
    const template = (await Bun.file('index.html').text()).replaceAll('%BASE_URL%', base);
    files = await documents(template, base, origin);
  } finally {
    await vite.close();
  }
});

function html(path: string) {
  const file = files.get(path.slice(1) + 'index.html');
  if (!file) throw new Error('Missing static page ' + path);
  return file;
}

test('project summaries have crawlable links, local artwork and metadata for the correct division', async () => {
  const root = origin + base;
  const main = (path: string) => html(path).match(/<main\b.*?<\/main>/s)?.[0];
  for (const project of projectPages) {
    const { id, path, title, division, label, url } = project;
    const local = base + path.slice(1);
    const link = 'href="' + local + '"';
    expect(main('/')).toContain(link);
    expect(main('/' + division + '/')).toContain(link);
    expect(main(path)).toContain('href="' + url + '"');
    if ('repository' in project) expect(main(path)).toContain('href="' + project.repository + '"');
    const source = html(path);
    expect(source).toContain('<title>' + title + ' | Knoxpo ' + label + '</title>');
    expect(source.match(/<h1\b.*?<\/h1>/s)?.[0]).toContain(title);
    expect(source).toContain('<link rel="canonical" href="' + origin + local + '">');
    expect(files.get('sitemap.xml')).toContain('<loc>' + origin + local + '</loc>');
    const data = JSON.parse(source.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)![1]);
    expect(data.mainEntity.url).toBe(url);
    expect(data.breadcrumb.itemListElement.map((item: { item: string }) => item.item))
      .toEqual([root, root + division + '/', origin + local]);
    expect(data.image).toBe(root + 'art/share-' + id + '.jpg');
    expect(await Bun.file('public/art/share-' + id + '.jpg').exists()).toBe(true);
    expect(await Bun.file('public/brands/' + id + '.svg').exists()).toBe(true);
  }
});

test('the homepage strip has one keyboard stop per project and a pause control', () => {
  const strip = html('/').split('aria-label="Projects and products"')[1].split('</nav>')[0];
  const [main,copy] = strip.split('<div class="project-row" aria-hidden="true">');
  const entries = [...projectPages, ...upcoming];
  const urls = entries.map(item=>base+item.path.slice(1));
  for (const row of [main,copy]) {
    expect([...row.matchAll(/<a [^>]*?href="([^"]+)"/g)].map(result=>result[1])).toEqual(urls);
    const links = row.match(/<a [^>]*>.*?<\/a>/g) ?? [];
    entries.forEach(({id,title},index)=>{
      expect(links[index]).toContain('src="'+base+'brands/'+id+'.svg"');
      expect(links[index]).toContain(title);
    });
  }
  expect(main).not.toContain('tabindex="-1"');
  expect(copy.match(/tabindex="-1"/gi)).toHaveLength(urls.length);
  expect(strip).toContain('aria-label="Pause project scrolling"');
});

test('the site icon uses the opening X and resolves from nested pages', async () => {
  const svg = await Bun.file('public/knoxpo-x.svg').text();
  const openingPath = html('/').match(/class="opening"><svg[^>]*><path d="([^"]+)"/)?.[1];
  expect(openingPath).toBeDefined();
  expect(svg).toContain('d="' + openingPath + '"');
  for (const name of ['knoxpo-x.svg','favicon.ico','knoxpo-touch.png']) {
    expect(await Bun.file('public/'+name).exists()).toBe(true);
    for (const {path} of pages) expect(html(path)).toContain('href="'+base+name);
  }
});

test('all pages and redirects request a fixed 1× mobile viewport', () => {
  for (const [name, source] of files) {
    if (!name.endsWith('.html')) continue;
    const tags = source.match(/<meta name="viewport"[^>]*>/g) ?? [];
    expect(tags, name).toHaveLength(1);
    for (const value of ['width=device-width','initial-scale=1','minimum-scale=1','maximum-scale=1','user-scalable=no']) {
      expect(tags[0], name).toContain(value);
    }
  }
});

test('each static page includes a heading, the company CIN and a single Contact link in the header', () => {
  for (const { path } of pages) {
    const source = html(path);
    expect(source.match(/<h1\b/g)?.length, path).toBe(1);
    expect(source.match(/<footer\b.*?<\/footer>/s)?.[0], path).toContain('U72900MH2019PTC329210');
    const header = source.match(/<header\b.*?<\/header>/s)?.[0];
    expect(header?.match(/href="\/site\/contact\//g)?.length, path).toBe(1);
  }
});

test('all pages share the opening and text-only footer while division menus stay local', () => {
  for (const { path } of pages) {
    const source = html(path);
    const header = source.match(/<header\b.*?<\/header>/s)![0];
    const footer = source.match(/<footer\b.*?<\/footer>/s)![0];
    const isDivision = /^\/(research|engineering|ventures)\//.test(path);
    expect(source.match(/class="opening"/g), path).toHaveLength(1);
    expect(header, path).not.toContain('All Knoxpo');
    expect(header.includes('aria-label="Company menu"'), path).toBe(!isDivision);
    expect(header.includes('class="local-menu"'), path).toBe(isDivision);
    expect(header.includes('class="division-switch"'), path).toBe(isDivision);
    const logo = header.match(/<a [^>]*class="wordmark".*?<\/a>/s)![0];
    expect(logo.includes('class="x-mark'), path).toBe(isDivision);
    expect(logo.includes('class="x-trace"'), path).toBe(!isDivision);
    // Division dropdowns are switched off in navigation.tsx.
    expect(header, path).not.toContain('aria-label="Research menu"');
    expect(footer, path).not.toContain('project-mark');
    expect(footer, path).not.toContain('aria-current');
    if (path.startsWith('/ventures/')) {
      const menus = header.match(/<nav (?:class="desktop-nav"|aria-label="Mobile main").*?<\/nav>/gs) ?? [];
      expect(menus).toHaveLength(2);
      for (const menu of menus) {
        const [marketplace,...previews] = [...projectPages,...upcoming].filter(item=>item.division==='ventures');
        expect([...menu.matchAll(/href="([^"]+)"/g)].map(match=>match[1])).toEqual(
          [marketplace,suite,...previews].map(product=>base+product.path.slice(1))
        );
      }
      expect(header).not.toContain('Upcoming products');
      expect(header).not.toContain('>Partnerships');
    }
    for (const project of projectPages) expect(footer).toContain('>'+project.title+'</a>');
  }
});

test('Insights leads to company news and Publications leads to technical records', () => {
  const main = (path: string) => html(path).split('<main')[1].split('</main>')[0];
  const insights = main('/insights/');
  const publications = main('/publications/');
  expect(insights).not.toContain('slider');
  expect(insights).not.toContain('Exploded view');
  expect(insights).toContain('href="'+base+'insights/one-knoxpo/"');
  expect(insights).toContain('href="'+base+'publications/"');
  expect(publications).toContain('href="'+base+'publications/validating-embedded-systems/"');
  expect(publications).toContain('href="'+base+'insights/"');
});

test('external sites open separately and internal links keep the current tab', () => {
  for (const { path } of pages) {
    for (const [tag, link] of html(path).matchAll(/<a\b[^>]*\bhref="([^"]+)"[^>]*>/g)) {
      if (/^https?:\/\//.test(link)) {
        expect(tag, link).toContain('target="_blank"');
        expect(tag, link).toContain('rel="noopener noreferrer"');
      } else {
        expect(tag, link).not.toContain('target="_blank"');
      }
    }
  }
});

test('the Engineering catalogue and legacy redirects share the same destinations', () => {
  const engineering = html('/engineering/');
  const groups = {
    solutions: solutions.map(item => item.title),
    services: services.map(item => item.title),
    technologies: technologies.flatMap(group => group.items),
    industries,
  };
  for (const [section, entries] of Object.entries(groups)) {
    const target = base+'engineering/#'+section;
    expect(files.get(section+'/index.html')).toContain('url='+target);
    expect(engineering).toContain('href="'+target+'"');
    const body = engineering.split('<section id="'+section+'"')[1].split('</section>')[0];
    for (const name of entries) expect(body).toContain(name);
  }
});

test('each Engineering entry has an example and a distinct animated illustration', () => {
  const engineering = html('/engineering/');
  const entries = [
    ...solutions.map(({ title, example }) => ({ example, scene: solutionArt[title] })),
    ...services.map(({ title, example }) => ({ example, scene: serviceArt[title] })),
    ...industries.map(name => ({ example: industryExamples[name], scene: industryArt[name] })),
  ];
  const animations = new Set<string>();
  for (const { example, scene } of entries) {
    expect(engineering).toContain(example);
    const data = JSON.stringify(catalogAnimation(scene));
    expect(data).toContain('"a":1');
    // JSON serializes nonfinite coordinates as null.
    expect(data).not.toContain('null');
    animations.add(data);
  }
  expect(animations.size).toBe(entries.length);
});

test('hero drawings contain every part their sequences move, and arms return to rest', () => {
  const heroes = [...aiPages, ...(['engineering', 'research', 'ventures'] as const).map(id => ({ id, path: `/${id}/` }))];
  for (const { id, path } of heroes) {
    const parts = new Set([...html(path).split('division-hero')[1].split('</section>')[0].matchAll(/data-part="([^"]+)"/g)].flatMap(match => match[1].split(' ')));
    expect(sequences[id].length).toBeGreaterThanOrEqual(3);
    for (const { part } of sequences[id].flat()) expect(parts).toContain(part);
  }
  for (const joints of Object.values(arms)) for (const angle of reach(joints, 0, 0)) expect(angle).toBeCloseTo(0);
});

test('AI services have a sample run, a contact brief and a place under Engineering', () => {
  const root = origin + base;
  for (const page of aiPages) {
    expect(html('/engineering/')).toContain('href="' + base + page.path.slice(1) + '"');
    expect(html(aiOverview.path)).toContain('href="' + base + page.path.slice(1) + '"');
    expect(html(page.path).split('ai-hero')[1].split('</section>')[0]).toContain('data-art="' + page.id + '"');
    const data = JSON.parse(html(page.path).match(/<script type="application\/ld\+json">(.*?)<\/script>/s)![1]);
    expect(data.mainEntity['@type']).toBe('Service');
    expect(data.breadcrumb.itemListElement.map((item: { item: string }) => item.item)).toEqual(
      [...new Set(['', 'engineering/', 'engineering/ai/', page.path.slice(1)])].map(path => root + path));
  }
  for (const { id, path, run, brief } of aiServices) {
    const source = html(path);
    expect(source).toContain('Illustrative example with sample data');
    for (const step of run.steps) expect(source).toContain(step.title);
    expect(source).toContain('href="' + base + 'contact/?service=' + id + '#engineering"');
    expect(brief.length).toBeLessThanOrEqual(700);
  }
});

test('the technology marquee uses local logos for every category', async () => {
  const engineering = html('/engineering/');
  expect(engineering).toContain('Browse by category');
  expect(engineering).toContain('Pause technology scrolling');
  for (const { items } of technologies) {
    for (const item of items) {
      const path = 'technologies/'+technologyMarks[item]+'.svg';
      expect(engineering).toContain('src="'+base+path+'"');
      expect(await Bun.file('public/'+path).exists()).toBe(true);
    }
  }
});

test('upcoming products link directly to their own Ventures previews', async () => {
  const ventures = html('/ventures/');
  const listings = ventures.split('id="upcoming"')[1].split('</section>')[0];
  expect(listings).toContain(suite.title);
  expect(suite.flow.map(([id])=>id).sort()).toEqual(upcoming.map(p=>p.id).sort());
  for (const anchor of ['business-suite','finopsal','planner','e-contract','e-sign']) {
    expect(listings).toContain('id="'+anchor+'"');
  }
  expect(upcoming.map(p=>p.title)).toEqual(['Knoxpo Finopser','Knoxpo Planner','Knoxpo eContract','Knoxpo eSign']);
  for (const { id, title, path, summary, description } of upcoming) {
    const listing = listings.split('id="'+id+'"')[1].split('</li>')[0];
    const url = base+path.slice(1);
    expect(listing).toContain('href="'+url+'"');
    expect(listing).toContain('Early beta starting soon');
    expect(listing).toContain(title);
    expect(listing).toContain(summary);
    const preview = html(path);
    const logo = 'src="'+base+'brands/'+id+'.svg"';
    expect(await Bun.file('public/brands/'+id+'.svg').exists()).toBe(true);
    expect(listing).toContain(logo);
    const heading = preview.match(/<h1\b.*?<\/h1>/s)?.[0];
    expect(heading).toContain(logo);
    expect(heading).toContain(title);
    const related = preview.split('class="frame division-section preview-links"')[1];
    for (const other of [...upcoming,...projectPages.filter(item=>item.division==='ventures')]) {
      if (other.id===id) continue;
      expect(related).toContain('src="'+base+'brands/'+other.id+'.svg"');
    }
    expect(preview).toContain('Early beta starting soon');
    expect(preview).toContain('Illustrative preview');
    expect(preview).toContain('href="'+base+'contact/?product='+id+'#partnerships"');
    expect(preview).toContain('href="'+base+'ventures/#business-suite"');
    expect(preview).toContain('href="'+base+'ventures/"');
    expect(preview).toContain('<link rel="canonical" href="'+origin+url+'">');
    const data = JSON.parse(preview.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)![1]);
    expect(data.image).toBe(origin+base+'art/share-'+id+'.jpg');
    expect(data.description).toBe(description);
    expect(data.mainEntity).toBeUndefined();
    expect(files.get('sitemap.xml')).toContain('<loc>'+origin+url+'</loc>');
    expect(await Bun.file('public/art/share-'+id+'.jpg').exists()).toBe(true);
  }
});

test('each Ventures preview demonstrates its own workflow in the static page', () => {
  const books = html('/ventures/finopser/');
  for (const term of ['Monthly books','Payroll','Tax withheld','GST','In books','Paid']) {
    expect(books).toContain(term);
  }
  const planner = html('/ventures/planner/');
  for (const term of ['Sprint 3','To do','In progress','Done','assigned to']) {
    expect(planner).toContain(term);
  }
  const builder = html('/ventures/econtract/');
  expect(builder).toContain('Project scope');
  expect(builder).toContain('Draft contract');
  expect(builder).toContain('Include a clickable prototype');
  const signing = html('/ventures/esign/');
  expect(signing).toContain('Design handover');
  expect(signing).toContain('Preview signature');
});

test('Contact offers an accessible topic picker and Auris shows the build scene', () => {
  const trigger = html('/contact/').match(/<button\b[^>]*id="inquiry-topic"[^>]*>/)?.[0];
  expect(trigger).toContain('role="combobox"');
  expect(trigger).toContain('data-slot="select-trigger"');
  const auris = html('/research/auris-micro-os/');
  expect(auris).toContain('id="scene"');
  expect(auris).toContain('aria-label="Play the scene"');
  expect(auris).not.toContain('device-toggle');
  expect(html('/research/')).not.toContain('boot-preview');
});

test('visitor addresses and map queries use the same locations', () => {
  const contact = html('/contact/');
  const addresses = [...contact.matchAll(/<address>(.*?)<\/address>/g)]
    .map(match => match[1].replace(/<br\s*\/?>/, ', '));
  const queries = [...contact.matchAll(/href="https:\/\/www.google.com\/maps\/search\/\?api=1&amp;query=([^"]+)"/g)]
    .map(match => decodeURIComponent(match[1]));
  expect(addresses).toHaveLength(2);
  expect(addresses[0]).toMatch(/802, Homeland City.*Surat, Gujarat 395007/);
  expect(addresses[1]).toMatch(/Marol MIDC.*Andheri East.*Mumbai, Maharashtra 400093/);
  expect(queries).toEqual(addresses);
});

test('links between static pages point to existing pages and sections', () => {
  const missing: string[] = [];
  for (const { path } of pages) {
    const url = origin + base + path.slice(1);
    for (const [, link] of html(path).matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)) {
      const target = new URL(link, url);
      if (target.origin !== origin) continue;
      const destination = files.get(target.pathname.slice(base.length) + 'index.html');
      if (!target.pathname.startsWith(base) || !destination ||
        (target.hash && !destination.includes('id="' + target.hash.slice(1) + '"'))) {
        missing.push(path + ' → ' + link);
      }
    }
  }
  expect(missing).toEqual([]);
});

test('llms.txt lists every page once and the footer links to each social profile', async () => {
  const { socials } = await import('../src/data/content');
  const llms = files.get('llms.txt')!;
  for (const { path } of pages) {
    expect(llms.split('(' + origin + base + path.slice(1) + ')'), path).toHaveLength(2);
  }
  const home = html('/');
  const footer = home.match(/<footer\b.*?<\/footer>/s)![0];
  const menu = home.match(/class="menu-tools".*?<\/details>/s)![0];
  for (const block of [footer, menu]) {
    for (const [, url] of socials) expect(block).toContain('href="' + url + '"');
    expect(block).toContain('href="mailto:');
    expect(block).toContain('class="theme-switch"');
  }
  for (const path of ['/', '/research/']) expect(html(path), path).toContain('href="https://github.com/sponsors/knoxpo"');
  expect(footer).toContain(encodeURIComponent(origin + base + 'llms.txt'));
  const data = JSON.parse(home.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)![1]);
  expect(data.sameAs).toEqual(socials.map(([, url]) => url));
});

test('every page is indexable with its own title, description and structured data', () => {
  const seen = new Set<string>();
  for (const { path } of pages) {
    const source = html(path);
    const title = source.match(/<title>(.*?)<\/title>/)![1];
    const description = source.match(/<meta name="description" content="(.*?)">/)![1];
    expect(seen.has(title) || seen.has(description)).toBe(false);
    seen.add(title).add(description);
    expect(source).toContain('content="index, follow, max-image-preview:large"');
    expect(() => JSON.parse(source.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)![1])).not.toThrow();
  }
  expect(html('/')).toContain('<title>Knoxpo | Software research, engineering and ventures</title>');
  expect(files.get('404.html')).toContain('noindex');
});
