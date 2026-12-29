// Render from the production preview after building. Rebuild to include the new images.
import { join } from 'node:path';
import { projectPages } from '../src/projects.ts';
const {chromium} = await import(process.env.PLAYWRIGHT_PATH || 'playwright-core');
const base = process.argv[2] || 'http://localhost:4173/';
const output = process.argv[3] || 'public/art';
const headlines = {
  'auris': 'A real-time OS in Rust\nfor small devices.',
  'joinbud': 'Build React apps for\nweb and desktop.',
  'unified-db': 'One schema for\nPostgreSQL and Redis.',
  'bidancer': 'A B2B marketplace for\nverified businesses.'
};
const cardCSS = `
  *, *::before, *::after {animation:none!important; transition:none!important}
  body,.project-hero {width:1200px;height:630px;margin:0;overflow:hidden}
  .share-parent {
    position:absolute;left:73px;top:64px;display:flex;align-items:center;gap:21px;
    font:500 29px/1.08 var(--font-display);letter-spacing:-.04em;color:var(--color-graphite)
  }
  .share-parent img {width:167px;height:auto}
  .share-parent span {padding-left:21px;border-left:2px solid #23253638}
  .share-copy {position:absolute;left:74px;top:53%;transform:translateY(-50%);z-index:1}
  .project-hero h1 {margin:0 0 35px;font-size:76px;line-height:1;gap:.25em}
  .project-hero .auris-wordmark {width:364px}
  .project-hero .bidancer-wordmark {width:451px}
  .share-title {
    font:500 46px/1.17 var(--font-display);letter-spacing:-.045em;color:var(--color-ink);
    white-space:pre;margin:0
  }
  .project-hero :is(.project-artwork,.device) {
    width:670px;max-width:none;position:absolute;top:50%;right:4px;transform:translateY(-50%)
  }
  .project-hero .assembly {max-height:560px}
`;
const browser = await chromium.launch({channel:process.env.CHROME_CHANNEL || 'chrome'});
try {
  const page = await browser.newPage({viewport:{width:1200,height:630},reducedMotion:'reduce',deviceScaleFactor:1});
  for (const {id,path} of projectPages) {
    const title = headlines[id];
    if (!title) throw new Error("Missing headline for " + id);
    const response = await page.goto(new URL(path.slice(1),base).href,{waitUntil:'load'});
    if (!response.ok()) throw new Error(path + ' returned ' + response.status());
    await page.locator('.project-page[data-project="'+id+'"]').waitFor({timeout:5000});
    await page.evaluate(title=>{
      const page = document.querySelector('.project-page').cloneNode(false);
      const hero = document.querySelector('.project-hero').cloneNode(true);
      const art = hero.querySelector('.project-artwork,.device');
      art.querySelectorAll('button').forEach(el=>el.remove());
      const parent = document.createElement('div');
      parent.className = 'share-parent';
      const label = document.createElement('span');
      label.textContent = hero.querySelector('.project-back').textContent.replace('Knoxpo ','');
      parent.append(document.querySelector('header .wordmark img').cloneNode(),label);
      const copy = document.createElement('div');
      copy.className = 'share-copy';
      const headline = document.createElement('p');
      headline.className = 'share-title';
      headline.textContent = title;
      copy.append(hero.querySelector('h1'),headline);
      hero.replaceChildren(parent,copy,art);
      page.append(hero);
      document.body.replaceChildren(page);
    },title);
    await page.addStyleTag({content:cardCSS});
    await page.evaluate(async()=>{
      await Promise.all([...document.images].map(img=>img.decode()));
      await Promise.all([...document.querySelectorAll('svg image')].map(el=>{
        const img = new Image();
        img.src = el.href.baseVal;
        return img.decode();
      }));
      await document.fonts.ready;
      await new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done)));
      if (document.querySelector('button,a,input')) throw new Error('Unexpected control');
      const box = document.querySelector('.share-copy').getBoundingClientRect();
      if (box.right>590 || box.bottom>580) throw new Error('Check type fit: '+JSON.stringify(box));
    });
    const filename = join(output,'share-'+id+'.jpg');
    const img = await page.screenshot({path:filename,type:'jpeg',quality:93});
    console.log(filename, img.length + ' bytes');
  }
} finally {await browser.close()}
