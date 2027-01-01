import { expect, test } from 'bun:test';
import { searchSite } from '../src/data/search-index';

function results(query: string) {
  return [...searchSite(query).groups.values()].flat();
}

test('search keeps division and project suggestions concise before typing', () => {
  expect([...searchSite('  ').groups.keys()]).toEqual(['Divisions', 'Projects']);
});

test('product searches return the branded preview and a matching excerpt', () => {
  for (const [term, id] of [['GST', 'finopser'], ['Kanban', 'planner'], ['e-sign', 'esign'], ['e contract', 'econtract']] as const) {
    const [hit] = results(term);
    expect(hit.brand).toBe(id);
    expect(hit.path).toBe('/ventures/' + id + '/');
    if (term === 'GST' || term === 'Kanban') expect(hit.context).toContain(term);
  }
  expect(results('Auris Micro OS')[0].brand).toBe('auris');
  expect(results('Knoxpo Join Bud')[0].brand).toBe('joinbud');
  expect(results('UnifiedDB')[0].brand).toBe('unified-db');
  expect(results('B2B marketplace')[0].brand).toBe('bidancer');
});

test('rank named destinations before mentions and return relevant engineering sections', () => {
  expect(results('engineering')[0].path).toBe('/engineering/');
  expect(results('Engineering services')[0].path).toBe('/engineering/#services');
  expect(results('mobile apps')[0].path).toBe('/engineering/#solutions');
  expect(results('project planner')[0].path).toBe('/engineering/#capabilities');
  expect(results('Docker')[0].path).toBe('/engineering/#technologies');
  expect(results('Fintech')[0].path).toBe('/engineering/#industries');
  expect(results('Auris measurement records')[0].path).toStartWith('https://github.com/');
});

test('AI searches lead to the matching service page', () => {
  expect(results('RAG')[0].path).toBe('/engineering/ai/rag-development/');
  expect(results('agentic')[0].path).toBe('/engineering/ai/agentic-development/');
  expect(results('business intelligence')[0].path).toBe('/engineering/ai/business-intelligence/');
  expect(results('evaluation')[0].path).toBe('/engineering/ai/evaluation/');
  expect(results('BI').map(item => item.path)).toContain('/engineering/ai/business-intelligence/');
});

test('company announcements and technical publications stay in their own search groups', () => {
  expect(results('company news')[0]).toMatchObject({ group: 'Company', path: '/insights/' });
  expect(results('one knoxpo')[0]).toMatchObject({ group: 'Company', path: '/insights/one-knoxpo/' });
  expect(results('publications')[0]).toMatchObject({ group: 'Resources', path: '/publications/' });
  expect(results('validate embedded')[0].group).toBe('Resources');
});

test('search handles punctuation and literal special characters in partial queries', () => {
  expect(results('.NET')[0].context).toContain('.NET');
  expect(results(' node JS ')[0].path).toBe('/engineering/#technologies');
  expect(results('[.*(')).toEqual([]);
  expect(results('z'.repeat(10000))).toEqual([]);
});
