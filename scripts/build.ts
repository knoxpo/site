import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { build, createServer } from 'vite';

const base = process.env.SITE_BASE ?? '/';
if (!/^\/(?:[\w-]+\/)*$/.test(base)) throw new Error('SITE_BASE must be / or a slash-delimited path ending in /.');
const origin = new URL(process.env.SITE_ORIGIN ?? 'https://knoxpo.github.io').origin;

await build({ base });
const template = await readFile('dist/index.html', 'utf8');
const vite = await createServer({
  base,
  appType: 'custom',
  server: { middlewareMode: true, ws: false, watch: null },
});

try {
  const { documents } = await vite.ssrLoadModule('/src/app/render.tsx') as typeof import('../src/app/render');
  const files = await documents(template, base, origin);
  await Promise.all([...files].map(async ([path, html]) => {
    const target = join('dist', path);
    await mkdir(dirname(target), { recursive: true });
    await writeFile(target, html);
  }));
  console.log('Wrote ' + files.size + ' static site files.');
} finally {
  await vite.close();
}
