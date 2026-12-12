import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve('dist');
const siblings = [
  ['airportpro.pro', 'C:/Users/Administrator/Desktop/airportpro.pro/dist'],
  ['jichangvalue.blog', 'C:/Users/Administrator/Desktop/总博客/jichangvalue.blog/dist'],
  ['jiedianlab.cc', 'C:/Users/Administrator/Desktop/总博客/jiedianlab.cc/dist'],
  ['tizipro.top', 'C:/Users/Administrator/Desktop/总博客/tizipro.top/dist'],
  ['vpnrank.blog', 'C:/Users/Administrator/Desktop/总博客/vpnrank.blog/dist'],
  ['2027jichangtuijian.blog', 'C:/Users/Administrator/Desktop/总博客/2027jichangtuijian.blog/dist'],
  ['jichang-tuijian.co', 'C:/Users/Administrator/Desktop/jichang-tuijian.co/dist'],
  ['jichangfan.blog', 'C:/Users/Administrator/Desktop/总博客/jichangfan.blog/dist'],
  ['jichangmax.cc', 'C:/Users/Administrator/Desktop/总博客/jichangmax.cc/dist'],
  ['clashtizi.mom', 'C:/Users/Administrator/Desktop/总博客/clashtizi-mom/dist'],
];

function walkHtml(dir) {
  if (!fs.existsSync(dir)) return [];
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...walkHtml(p));
    else if (e.name.endsWith('.html')) out.push(p);
  }
  return out;
}

const strip = (s) =>
  s
    .replace(/<[^>]*>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, ' ')
    .trim();

const files = walkHtml(distDir);
const issues = [];
const titles = new Map();
const descs = new Map();
const h1s = new Map();
const selfParas = new Map();
let emojiCount = 0;

for (const f of files) {
  const url = '/' + path.relative(distDir, f).replaceAll('\\', '/').replace(/index\.html$/, '');
  const html = fs.readFileSync(f, 'utf8');
  if (url === '/404.html') continue;

  const title = strip(html.match(/<title>([\s\S]*?)<\/title>/i)?.[1] ?? '');
  const desc = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i)?.[1] ?? '';
  const h1Matches = html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi) ?? [];
  const h1 = strip(h1Matches[0] ?? '');

  if (!title) issues.push(`${url}: missing title`);
  else if (titles.has(title)) issues.push(`${url}: dup title with ${titles.get(title)}`);
  else titles.set(title, url);

  if (!desc) issues.push(`${url}: missing description`);
  else if (descs.has(desc)) issues.push(`${url}: dup description with ${descs.get(desc)}`);
  else descs.set(desc, url);

  if (h1Matches.length !== 1) issues.push(`${url}: expected 1 H1, got ${h1Matches.length}`);
  if (h1) h1s.set(h1, url);

  if (!/<link rel="canonical" href="https:\/\/airportlab\.mom\//.test(html)) {
    issues.push(`${url}: missing canonical`);
  }

  for (const m of html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      JSON.parse(m[1]);
    } catch {
      issues.push(`${url}: invalid JSON-LD`);
    }
  }

  for (const m of html.matchAll(/href="(\/(?!\/)[^"?#]*)(#[^"]*)?(?:\?[^"]*)?"/gi)) {
    const target = decodeURIComponent(m[1]);
    const dest = path.resolve(distDir, '.' + target);
    let linked = dest;
    if (!fs.existsSync(dest)) {
      issues.push(`${url}: broken link ${target}`);
      continue;
    }
    if (fs.statSync(dest).isDirectory()) linked = path.join(dest, 'index.html');
    if (!fs.existsSync(linked)) {
      issues.push(`${url}: broken link ${target}`);
    }
  }

  const mainHtml = html.replace(/<aside class="portal-right-rail"[\s\S]*?<\/aside>/gi, '');
  for (const m of mainHtml.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)) {
    const p = strip(m[1]);
    if (p.length >= 80) {
      if (selfParas.has(p) && selfParas.get(p) !== url) {
        issues.push(`${url}: duplicate long paragraph with ${selfParas.get(p)}`);
      }
      selfParas.set(p, url);
    }
  }

  const emojis = html.match(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu);
  if (emojis) emojiCount += emojis.length;
}

const sitemap = fs.readFileSync(path.join(distDir, 'sitemap-0.xml'), 'utf8');
const sitemapUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

const crossSite = [];
for (const [name, sibDist] of siblings) {
  const sibFiles = walkHtml(sibDist);
  const sibTitles = new Set();
  const sibH1s = new Set();
  const sibParas = new Set();
  for (const sf of sibFiles) {
    const h = fs.readFileSync(sf, 'utf8');
    sibTitles.add(strip(h.match(/<title>([\s\S]*?)<\/title>/i)?.[1] ?? ''));
    sibH1s.add(strip(h.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)?.[1] ?? ''));
    for (const m of h.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)) {
      const p = strip(m[1]);
      if (p.length >= 60) sibParas.add(p);
    }
  }
  let dupT = 0, dupH = 0, dupP = 0;
  for (const t of titles.keys()) if (sibTitles.has(t)) dupT++;
  for (const h of h1s.keys()) if (sibH1s.has(h)) dupH++;
  for (const p of selfParas.keys()) if (sibParas.has(p)) dupP++;
  crossSite.push({ name, pages: sibFiles.length, dupTitles: dupT, dupH1s: dupH, dupParas: dupP });
}

const result = {
  pages: files.length,
  sitemapUrls: sitemapUrls.length,
  emojiCount,
  issues,
  crossSite,
};

fs.writeFileSync('audit/site-audit.json', JSON.stringify(result, null, 2));
console.log(JSON.stringify(result, null, 2));
process.exitCode = issues.length ? 1 : 0;
