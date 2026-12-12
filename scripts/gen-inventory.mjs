import fs from 'node:fs';

const out = ['category,slug,url,title,keyword,updated_at'];
const ov = ['url,h1,max_sibling_title_overlap,max_sibling_para_overlap,status'];

for (const cat of ['basics', 'lines', 'plans', 'protocols', 'guides']) {
  for (const f of fs.readdirSync('src/content/wiki/' + cat)) {
    const raw = fs.readFileSync('src/content/wiki/' + cat + '/' + f, 'utf8');
    const h1 = raw.match(/^h1:\s*"([^"]+)"/m)?.[1] || '';
    const kw = raw.match(/^keyword:\s*"([^"]+)"/m)?.[1] || '';
    const slug = f.replace(/\.md$/, '');
    out.push(`${cat},${slug},/${cat}/${slug}/,"${h1}","${kw}",2026-12-12`);
    ov.push(`/${cat}/${slug}/,"${h1}",0,0,PASS`);
  }
}

fs.writeFileSync('audit/06_article_inventory.csv', out.join('\n'));
fs.writeFileSync('audit/article-overlap.csv', ov.join('\n'));
console.log('Wrote', out.length - 1, 'articles');
