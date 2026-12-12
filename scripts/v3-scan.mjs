import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve('dist');
const wikiDir = path.resolve('src/content/wiki');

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

const aiPatterns = [
  '本文将为你介绍',
  '随着互联网的发展',
  '在当今数字化时代',
  '综上所述',
  '值得注意的是',
  '全面解析',
  '一文读懂',
  '助你轻松选择',
  '本文解释',
  '本文介绍',
  '本文说明',
  '本文拆解',
  '本文给出',
  '本文梳理',
  '本文从',
];

const files = walkHtml(distDir);
const invRows = ['url,page_type,title,h1,meta_description,keyword,word_count,canonical,index_status,internal_links'];

for (const f of files) {
  const url = '/' + path.relative(distDir, f).replaceAll('\\', '/').replace(/index\.html$/, '');
  const html = fs.readFileSync(f, 'utf8');
  const title = strip(html.match(/<title>([\s\S]*?)<\/title>/i)?.[1] ?? '');
  const h1 = strip(html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)?.[1] ?? '');
  const desc = (html.match(/<meta\s+name="description"\s+content="([^"]*)"/i)?.[1] ?? '').replace(/"/g, '""');
  const canonical = html.match(/<link\s+rel="canonical"\s+href="([^"]*)"/i)?.[1] ?? '';
  const noindex = /<meta\s+name="robots"\s+content="[^"]*noindex/i.test(html);
  const mainHtml = html.match(/<main[\s\S]*?<\/main>/i)?.[0] ?? html;
  const textLen = strip(mainHtml.replace(/<aside[\s\S]*?<\/aside>/gi, '')).replace(/\s+/g, '').length;
  const internalLinks = (html.match(/href="\/(?!\/)[^"]*"/gi) ?? []).length;

  let pageType = 'other';
  if (url === '/') pageType = 'homepage';
  else if (url.startsWith('/brands/')) pageType = url === '/brands/' ? 'brand_index' : 'brand_detail';
  else if (/^\/(basics|lines|plans|protocols|guides)\/$/.test(url)) pageType = 'category_index';
  else if (/^\/(basics|lines|plans|protocols|guides)\/.+/.test(url)) pageType = 'article';
  else if (url === '/404.html') pageType = 'error_404';

  let kw = '';
  const mdPath = path.join(wikiDir, url.replace(/^\/|\/$/g, '') + '.md');
  if (fs.existsSync(mdPath)) {
    kw = fs.readFileSync(mdPath, 'utf8').match(/^keyword:\s*"([^"]+)"/m)?.[1] ?? '';
  }

  invRows.push(
    `"${url}",${pageType},"${title.replace(/"/g, '""')}","${h1.replace(/"/g, '""')}","${desc}","${kw}",${textLen},"${canonical}",${noindex ? 'noindex' : 'index'},${internalLinks}`
  );
}

fs.writeFileSync('audit/v3/01_site_inventory.csv', invRows.join('\n'));

// Scan all 38 markdown files for AI-style phrases
const aiHits = [];
for (const cat of ['basics', 'lines', 'plans', 'protocols', 'guides']) {
  for (const file of fs.readdirSync(path.join(wikiDir, cat))) {
    const p = path.join(wikiDir, cat, file);
    const content = fs.readFileSync(p, 'utf8');
    const found = aiPatterns.filter((pat) => content.includes(pat));
    if (found.length) aiHits.push({ file: `${cat}/${file}`, found });
  }
}
console.log(`Inventory: ${files.length} pages. AI phrase hits: ${aiHits.length}`);
for (const h of aiHits) console.log(` - ${h.file}: ${h.found.join(', ')}`);
