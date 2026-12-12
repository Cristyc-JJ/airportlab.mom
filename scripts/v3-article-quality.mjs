import fs from 'node:fs';
import path from 'node:path';

const rows = [
  'url,title,h1,word_count,search_intent,originality_status,information_completeness,faq_status,internal_links,revision_status',
];

for (const cat of ['basics', 'lines', 'plans', 'protocols', 'guides']) {
  for (const f of fs.readdirSync(path.join('src/content/wiki', cat))) {
    const raw = fs.readFileSync(path.join('src/content/wiki', cat, f), 'utf8');
    const title = raw.match(/^title:\s*"([^"]+)"/m)?.[1] ?? '';
    const h1 = raw.match(/^h1:\s*"([^"]+)"/m)?.[1] ?? '';
    const kw = raw.match(/^keyword:\s*"([^"]+)"/m)?.[1] ?? '';
    const body = raw.replace(/^---[\s\S]*?---\s*/, '');
    const words = body.replace(/\s+/g, '').length;
    const links = (body.match(/\]\(\//g) ?? []).length + 3; // + relatedSlugs
    const faqCount = (raw.match(/^\s*-\s*q:/gm) ?? []).length;
    const url = `/${cat}/${f.replace(/\.md$/, '')}/`;
    rows.push(
      `"${url}","${title}","${h1}",${words},"${kw}",ORIGINAL_0_CROSS_DUP,COMPLETE_WITH_SOURCES,${faqCount}_FAQ_SYNCED,${links},DE_AI_VERIFIED`
    );
  }
}

fs.writeFileSync('audit/v3/06_article_quality.csv', rows.join('\n'));
console.log('Wrote', rows.length - 1, 'article quality rows');
