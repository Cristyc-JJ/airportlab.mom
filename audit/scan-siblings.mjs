import fs from 'node:fs';
import path from 'node:path';

const projects = [
  { id: 1, name: 'airportpro.pro', path: 'C:/Users/Administrator/Desktop/airportpro.pro' },
  { id: 2, name: 'jichangvalue.blog', path: 'C:/Users/Administrator/Desktop/总博客/jichangvalue.blog' },
  { id: 3, name: 'jiedianlab.cc', path: 'C:/Users/Administrator/Desktop/总博客/jiedianlab.cc' },
  { id: 4, name: 'tizipro.top', path: 'C:/Users/Administrator/Desktop/总博客/tizipro.top' },
  { id: 5, name: 'vpnrank.blog', path: 'C:/Users/Administrator/Desktop/总博客/vpnrank.blog' },
  { id: 6, name: '2027jichangtuijian.blog', path: 'C:/Users/Administrator/Desktop/总博客/2027jichangtuijian.blog' },
  { id: 7, name: 'jichangqingdan.blog', path: 'C:/Users/Administrator/Desktop/总博客/jichangqingdan.blog' },
  { id: 8, name: 'jichang-tuijian.co', path: 'C:/Users/Administrator/Desktop/jichang-tuijian.co' },
  { id: 9, name: 'jcdy.blog', path: 'C:/Users/Administrator/Desktop/总博客/jcdy.blog' },
  { id: 10, name: 'jichang-k.blog', path: 'C:/Users/Administrator/Desktop/总博客/jichang-k.blog' },
  { id: 11, name: 'jichangsho.blog', path: 'C:/Users/Administrator/Desktop/总博客/jichangsho.blog' },
  { id: 12, name: 'jichangriji.cc', path: 'C:/Users/Administrator/Desktop/总博客/jichangriji.cc' },
  { id: 13, name: 'jichangfan.blog', path: 'C:/Users/Administrator/Desktop/总博客/jichangfan.blog' },
  { id: 14, name: 'jichangmax.cc', path: 'C:/Users/Administrator/Desktop/总博客/jichangmax.cc' },
  { id: 15, name: 'clashtizi.mom', path: 'C:/Users/Administrator/Desktop/总博客/clashtizi-mom' },
  { id: 16, name: 'tizishouce.blog', path: 'C:/Users/Administrator/Desktop/总博客/tizishouce.blog' },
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

const strip = (s) => s.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();

const results = [];
for (const proj of projects) {
  if (!fs.existsSync(proj.path)) {
    results.push({ ...proj, status: 'NOT ACCESSIBLE / NOT SCANNED', pages: 0 });
    console.log(`${proj.id}. ${proj.name}: NOT ACCESSIBLE / NOT SCANNED`);
    continue;
  }
  const distDir = path.join(proj.path, 'dist');
  const hasDist = fs.existsSync(distDir);
  const files = hasDist ? walkHtml(distDir) : [];
  let homeTitle = '';
  let homeH1 = '';
  const idx = path.join(distDir, 'index.html');
  if (fs.existsSync(idx)) {
    const html = fs.readFileSync(idx, 'utf8');
    homeTitle = strip(html.match(/<title>([\s\S]*?)<\/title>/i)?.[1] ?? '');
    homeH1 = strip(html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)?.[1] ?? '');
  }
  const hasPkg = fs.existsSync(path.join(proj.path, 'package.json'));
  let framework = 'unknown';
  if (hasPkg) {
    const pkg = fs.readFileSync(path.join(proj.path, 'package.json'), 'utf8');
    if (pkg.includes('astro')) framework = 'Astro';
  }
  const status = hasDist ? 'SCANNED' : 'ACCESSIBLE_NO_DIST';
  results.push({ ...proj, status, framework, pages: files.length, homeTitle, homeH1 });
  console.log(`${proj.id}. ${proj.name}: ${status} | ${framework} | pages=${files.length} | H1=${homeH1.slice(0, 40)}`);
}

fs.writeFileSync('C:/Users/Administrator/Desktop/airportlab.mom/audit/sibling-scan.json', JSON.stringify(results, null, 2));
