import { expect, test } from 'bun:test';
import { currentLinkFor, localMenus } from '../src/components/layout/active-nav';
import { aiOverview, aiPages, aiServices } from '../src/data/ai-services';
import { bidancer, researchProjects, upcoming } from '../src/data/projects';
import { articles, pages, sections } from '../src/data/routes';

test('project pages select exactly one local navigation item', () => {
  for (const page of [...researchProjects, ...upcoming, bidancer]) {
    const current = currentLinkFor(page);
    const links = localMenus[page.division].filter(([, url]) => current(url));
    const expected = page.division === 'research' ? 'Projects' : page.title.replace(/^Knoxpo /,'');
    expect(links.map(([name]) => name)).toEqual([expected]);
    expect(current(links[0][1])).toBe(page.division === 'ventures' ? 'page' : 'location');
  }
});

test('every AI page selects only AI in the Engineering menu', () => {
  for (const page of aiPages) {
    const current = currentLinkFor(page);
    expect(localMenus.engineering.filter(([, url]) => current(url)).map(([name]) => name)).toEqual(['AI']);
    expect(current(aiOverview.path)).toBe(page.id === aiOverview.id ? 'page' : 'location');
  }
});

test('articles keep the relevant parent active, and exact routes have no false positives', () => {
  for (const page of articles) {
    const current = currentLinkFor(page);
    const matches = sections.filter(({ path }) => current(path));
    expect(matches).toHaveLength(1);
    expect(matches[0].label).toBe(page.label);
    expect(current(matches[0].path)).toBe('location');
  }
  for (const page of pages) {
    if ('division' in page || aiServices.some(item => item.id === page.id) || articles.some(item => item.id === page.id)) continue;
    const current = currentLinkFor(page);
    expect(pages.filter(item => current(item.path))).toEqual([page]);
    expect(current(page.path)).toBe('page');
  }
  expect(currentLinkFor()('/')).toBeUndefined();
});

test('a selected section replaces the division landing page as the current location', () => {
  const page = sections.find(item => item.id === 'engineering');
  for (const [, url] of localMenus.engineering) {
    const current = currentLinkFor(page, url);
    expect(current(url)).toBe('location');
    expect(current('/engineering/')).toBeUndefined();
  }
});
