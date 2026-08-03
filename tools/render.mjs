// Rend chaque slide du deck HTML en image 1920x1080 et extrait les notes orateur.
import { chromium } from 'playwright';
import { createServer } from 'http';
import { readFileSync, writeFileSync, mkdirSync } from 'fs';
import { join } from 'path';

const DIR  = '/home/user/Presentation-IJC-Esport';
const FILE = 'presentation-esport-ijc.html';
const OUT  = '/tmp/claude-0/-home-user-Presentation-IJC-Esport/68c82a91-7ba5-5862-a78f-1678c034699f/scratchpad/export/slides';
mkdirSync(OUT, { recursive: true });

const server = createServer((q, r) => {
  let d;
  try { d = readFileSync(join(DIR, q.url === '/' ? FILE : decodeURIComponent(q.url))); }
  catch { r.writeHead(404); return r.end('x'); }
  r.writeHead(200, { 'Content-Type': 'text/html' });
  r.end(d);
});
const port = await new Promise(r => server.listen(0, () => r(server.address().port)));

const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1194/chrome-linux/chrome' });
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
await page.goto(`http://localhost:${port}/`, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(1500);

// L'interface de présentation ne doit pas apparaître dans l'export
await page.addStyleTag({ content: `
  .hud, .progress, .notes-panel { display: none !important; }
  .reveal, .reveal-l, .reveal-s, .cascade > * { opacity: 1 !important; transform: none !important; transition: none !important; }
  html { scroll-snap-type: none !important; }
` });

const notes = await page.evaluate(() =>
  Array.from(document.querySelectorAll('.slide')).map(s => {
    const t = document.createElement('div');
    t.innerHTML = s.dataset.notes || '';
    return (t.textContent || '').replace(/\s+/g, ' ').trim();
  })
);
const total = notes.length;
console.log('slides a rendre :', total);

for (let i = 0; i < total; i++) {
  await page.evaluate((n) => {
    document.querySelectorAll('.slide').forEach((x, j) => {
      x.style.display = j === n ? '' : 'none';
      x.classList.add('visible');
    });
    window.scrollTo(0, 0);
  }, i);
  await page.waitForTimeout(260);
  await page.screenshot({
    path: join(OUT, `s${String(i + 1).padStart(3, '0')}.jpg`),
    type: 'jpeg', quality: 90, fullPage: false,
  });
  if ((i + 1) % 10 === 0) console.log('  ', i + 1, '/', total);
}

writeFileSync(join(OUT, '..', 'notes.json'), JSON.stringify(notes, null, 1));
await browser.close();
server.close();
console.log('rendu termine :', total, 'images + notes.json');
