import { readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';

const dist = path.resolve('dist');
const base = process.env.DEPLOY_BASE_PATH || '/visitereboucas/';
const site = (process.env.DEPLOY_SITE_URL || 'https://mateusotto.github.io/visitereboucas/').replace(/\/?$/, '/');
const html = await readFile(path.join(dist, 'index.html'), 'utf8');
for (const route of ['sale', 'presentation']) {
  await mkdir(path.join(dist, route), { recursive: true });
  await writeFile(path.join(dist, route, 'index.html'), html);
}
await writeFile(path.join(dist, '404.html'), html);
await writeFile(path.join(dist, '.nojekyll'), '');
const manifest = JSON.parse(await readFile(path.join(dist, 'site.webmanifest'), 'utf8'));
manifest.start_url = base; manifest.scope = base;
manifest.icons = manifest.icons.map(icon => ({...icon, src: icon.src.startsWith(base) ? icon.src : base + icon.src.replace(/^\//, '')}));
await writeFile(path.join(dist, 'site.webmanifest'), JSON.stringify(manifest, null, 2));
const vendor = path.join(dist, 'vendor/sienna-2.2.333/sienna.js');
await writeFile(vendor, (await readFile(vendor, 'utf8')).replace(/(["'`])\/vendor\//g, `$1${base}vendor/`));
for (const file of ['robots.txt', 'sitemap.xml']) {
  let text = await readFile(path.join(dist, file), 'utf8');
  text = text.replaceAll('https://visite-reboucas-mvp.mateusottobr.chatgpt.site/', site);
  if (file === 'robots.txt') text = text.replace('Disallow: /presentation', `Disallow: ${base}presentation`);
  await writeFile(path.join(dist, file), text);
}
console.log('GitHub Pages artifact prepared for ' + site);
