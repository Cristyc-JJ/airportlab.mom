import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';

const distDir = path.resolve('dist');
const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.json': 'application/json',
  '.xml': 'application/xml',
};

const server = http.createServer((req, res) => {
  const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
  let filePath = path.join(distDir, urlPath === '/' ? 'index.html' : urlPath);
  if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
    filePath = path.join(filePath, 'index.html');
  } else if (!fs.existsSync(filePath) && fs.existsSync(filePath + '.html')) {
    filePath += '.html';
  }
  if (!fs.existsSync(filePath)) {
    res.writeHead(404);
    res.end('Not Found');
    return;
  }
  const ext = path.extname(filePath).toLowerCase();
  res.writeHead(200, { 'Content-Type': mimeTypes[ext] || 'application/octet-stream' });
  fs.createReadStream(filePath).pipe(res);
});

await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const { port } = server.address();
const baseUrl = `http://127.0.0.1:${port}`;

const widths = [320, 360, 375, 390, 414, 768, 1024, 1280, 1440, 1920];
const routes = ['/', '/basics/', '/lines/iplc/', '/plans/traffic-multiplier/', '/protocols/vless/', '/guides/how-to-read-airport-info/', '/brands/', '/brands/edgenova/', '/faq/', '/search/'];

const browser = await chromium.launch({ headless: true });
const report = { baseUrl, widths, routes, issues: [], checked: 0 };

for (const w of widths) {
  const ctx = await browser.newContext({ viewport: { width: w, height: 800 } });
  const page = await ctx.newPage();
  const pageErrors = [];
  const failedLocal = [];
  page.on('pageerror', (e) => pageErrors.push(e.message));
  page.on('response', (res) => {
    if (res.url().startsWith(baseUrl) && res.status() >= 400) {
      failedLocal.push(`${res.status()} ${res.url().replace(baseUrl, '')}`);
    }
  });

  for (const r of routes) {
    await page.goto(baseUrl + r, { waitUntil: 'domcontentloaded', timeout: 10000 });
    await page.waitForTimeout(150);
    const m = await page.evaluate(async () => {
      const imgs = [...document.querySelectorAll('img')];
      for (const i of imgs) i.loading = 'eager';
      await new Promise((res) => setTimeout(res, 100));
      const brokenImgs = imgs.filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.getAttribute('src'));
      return {
        overflow: document.documentElement.scrollWidth - window.innerWidth,
        scrollW: document.documentElement.scrollWidth,
        innerW: window.innerWidth,
        brokenImgs,
        h1Count: document.querySelectorAll('h1').length,
      };
    });
    report.checked += 1;
    if (m.overflow > 1) report.issues.push(`OVERFLOW ${w}px ${r}: ${m.scrollW} > ${m.innerW}`);
    if (m.brokenImgs.length) report.issues.push(`BROKEN_IMG ${w}px ${r}: ${m.brokenImgs.join(',')}`);
    if (m.h1Count !== 1) report.issues.push(`H1_COUNT ${w}px ${r}: ${m.h1Count}`);
    if ((w === 1280 || w === 1440) && (r === '/' || r === '/lines/iplc/')) {
      const rail = await page.evaluate(() => {
        const el = document.querySelector('.portal-right-rail');
        if (!el) return null;
        const cs = getComputedStyle(el);
        const before = el.scrollTop;
        el.scrollTop = 120;
        const after = el.scrollTop;
        el.scrollTop = 0;
        return { pos: cs.position, overflowY: cs.overflowY, overscroll: cs.overscrollBehaviorY || cs.overscrollBehavior, scrollH: el.scrollHeight, clientH: el.clientHeight, scrolled: after > before };
      });
      if (!rail || rail.pos !== 'sticky' || rail.overflowY !== 'auto' || !rail.scrolled) {
        report.issues.push(`SIDEBAR_SCROLL ${w}px ${r}: ${JSON.stringify(rail)}`);
      }
    }
    if (w === 375 && r === '/lines/iplc/') {
      const mob = await page.evaluate(() => {
        const el = document.querySelector('.portal-right-rail');
        const box = document.querySelector('.mobile-rail-box');
        return { pos: el ? getComputedStyle(el).position : null, open: box ? box.hasAttribute('open') : null };
      });
      if (!mob || mob.pos === 'sticky' || mob.open) {
        report.issues.push(`MOBILE_SIDEBAR ${w}px ${r}: ${JSON.stringify(mob)}`);
      }
    }
  }
  if (pageErrors.length) report.issues.push(`PAGE_ERROR ${w}px: ${pageErrors.join('; ')}`);
  if (failedLocal.length) report.issues.push(`FAILED_LOCAL ${w}px: ${failedLocal.join('; ')}`);
  await ctx.close();
}

await browser.close();
server.close();
fs.writeFileSync('audit/responsive-check.json', JSON.stringify(report, null, 2));
console.log(`Checked ${report.checked} viewport/route combinations. Issues: ${report.issues.length}`);
if (report.issues.length) console.log(report.issues.join('\n'));
