import fs from 'node:fs';
import path from 'node:path';

const HOST = 'airportlab.mom';
const KEY = 'e7627cc2453f4e0a991b21079b5f9a0c';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const ENDPOINT = 'https://api.indexnow.org/indexnow';

const sitemapCandidates = [
  path.resolve('dist/sitemap-0.xml'),
  path.resolve('dist/sitemap.xml'),
];

const sitemapPath = sitemapCandidates.find((p) => fs.existsSync(p));
if (!sitemapPath) {
  console.error('Sitemap not found in dist/. Please run "npm run build" first.');
  process.exit(1);
}

const xml = fs.readFileSync(sitemapPath, 'utf8');
const urlList = Array.from(xml.matchAll(/<loc>(.*?)<\/loc>/g), (m) => m[1].trim()).filter(Boolean);

if (urlList.length === 0) {
  console.error(`No <loc> URLs found in ${sitemapPath}.`);
  process.exit(1);
}

const payload = {
  host: HOST,
  key: KEY,
  keyLocation: KEY_LOCATION,
  urlList,
};

console.log(`Submitting ${urlList.length} URLs from ${path.basename(sitemapPath)} to IndexNow...`);

const res = await fetch(ENDPOINT, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload),
});

const text = await res.text();
console.log(`IndexNow response: HTTP ${res.status} ${res.statusText}`);
if (text) console.log(text);

if (!res.ok) {
  process.exitCode = 1;
}
