import fs from 'node:fs';
import path from 'node:path';

const walk = (d) =>
  fs.readdirSync(d, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(path.join(d, e.name)) : e.name.endsWith('.html') ? [path.join(d, e.name)] : []
  );
const strip = (s) => s.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
const getFaqs = (d) => {
  const m = new Map();
  for (const f of walk(d)) {
    const h = fs.readFileSync(f, 'utf8');
    for (const x of h.matchAll(/<summary[^>]*>([\s\S]*?)<\/summary>/gi)) {
      const q = strip(x[1]);
      if (q.length >= 6) m.set(q, f);
    }
  }
  return m;
};
const self = getFaqs('dist');
for (const [name, d] of [
  ['tizipro.top', 'C:/Users/Administrator/Desktop/总博客/tizipro.top/dist'],
  ['clashtizi.mom', 'C:/Users/Administrator/Desktop/总博客/clashtizi-mom/dist'],
]) {
  const sib = getFaqs(d);
  for (const [q, f] of self) if (sib.has(q)) console.log(name, 'DUP:', q, 'in', f.replace(path.resolve('dist'), ''));
}
