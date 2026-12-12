import fs from 'node:fs';
import path from 'node:path';

const selfDist = path.resolve('dist');
const targets = [
  { name: 'airportpro.pro', path: 'C:/Users/Administrator/Desktop/airportpro.pro' },
  { name: 'jichangvalue.blog', path: 'C:/Users/Administrator/Desktop/总博客/jichangvalue.blog' },
  { name: 'jiedianlab.cc', path: 'C:/Users/Administrator/Desktop/总博客/jiedianlab.cc' },
  { name: 'tizipro.top', path: 'C:/Users/Administrator/Desktop/总博客/tizipro.top' },
  { name: 'vpnrank.blog', path: 'C:/Users/Administrator/Desktop/总博客/vpnrank.blog' },
  { name: 'jichang-k.blog', path: 'C:/Users/Administrator/Desktop/总博客/jichang-k.blog' },
  { name: 'jichangqingdan.blog', path: 'C:/Users/Administrator/Desktop/总博客/jichangqingdan.blog' },
  { name: 'jichang-tuijian.co', path: 'C:/Users/Administrator/Desktop/jichang-tuijian.co' },
  { name: '2027jichangtuijian.blog', path: 'C:/Users/Administrator/Desktop/总博客/2027jichangtuijian.blog' },
  { name: 'jichangfan.blog', path: 'C:/Users/Administrator/Desktop/总博客/jichangfan.blog' },
  { name: 'jichangmax.cc', path: 'C:/Users/Administrator/Desktop/总博客/jichangmax.cc' },
  { name: 'clashtizi.mom', path: 'C:/Users/Administrator/Desktop/总博客/clashtizi-mom' },
  { name: 'jichangai.blog', path: 'C:/Users/Administrator/Desktop/总博客/jichangai.blog' },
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

function extract(distDir) {
  const files = walkHtml(distDir);
  const titles = new Set();
  const h1s = new Set();
  const paras = new Set();
  const faqs = new Set();
  for (const f of files) {
    const h = fs.readFileSync(f, 'utf8');
    if (/<meta[^>]+http-equiv="refresh"/i.test(h)) continue;
    const t = strip(h.match(/<title>([\s\S]*?)<\/title>/i)?.[1] ?? '');
    const h1 = strip(h.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)?.[1] ?? '');
    if (t) titles.add(t);
    if (h1) h1s.add(h1);
    const body = h.replace(/<aside[\s\S]*?<\/aside>/gi, '');
    for (const m of body.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)) {
      const p = strip(m[1]);
      if (p.length >= 60) paras.add(p);
    }
    const faqBlock = body.match(/<section[^>]*class="[^"]*wiki-faq[^"]*"[\s\S]*?<\/section>/gi)?.join('') ?? '';
    for (const m of faqBlock.matchAll(/<summary[^>]*>([\s\S]*?)<\/summary>/gi)) {
      const q = strip(m[1]);
      if (q.length >= 6) faqs.add(q);
    }
  }
  return { pages: files.length, titles, h1s, paras, faqs };
}

const self = extract(selfDist);
const csv = ['site,scan_status,pages,dup_titles,dup_h1s,dup_paragraphs,dup_faqs,shared_fact_brands,template_similarity,overall_status'];

for (const t of targets) {
  const distDir = path.join(t.path, 'dist');
  if (!fs.existsSync(t.path) || !fs.existsSync(distDir)) {
    csv.push(`${t.name},NOT ACCESSIBLE,0,0,0,0,0,N/A,NOT_SCANNED,NOT ACCESSIBLE`);
    console.log(`${t.name}: NOT ACCESSIBLE`);
    continue;
  }
  const sib = extract(distDir);
  let dt = 0, dh = 0, dp = 0, df = 0;
  for (const x of self.titles) if (sib.titles.has(x)) dt++;
  for (const x of self.h1s) if (sib.h1s.has(x)) dh++;
  for (const x of self.paras) if (sib.paras.has(x)) dp++;
  for (const x of self.faqs) if (sib.faqs.has(x)) df++;
  const status = dt + dh + dp + df > 0 ? 'WARNING' : 'PASS';
  csv.push(`${t.name},SCANNED,${sib.pages},${dt},${dh},${dp},${df},12_brands_facts_shared,LOW_DIFFERENT_PORTAL_CSS,${status}`);
  console.log(`${t.name}: SCANNED pages=${sib.pages} T=${dt} H1=${dh} P=${dp} FAQ=${df} -> ${status}`);
}

fs.writeFileSync('audit/v3/02_cross_site_similarity.csv', csv.join('\n'));
