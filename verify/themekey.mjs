// themekey.mjs ROOT [OLDKEY]: the light/dark choice is the program's, under "cwp:theme" (14 December 2026). Every page of one acronym
// site: a choice saved by another site arrives (dark, then light); pressing the button saves under "cwp:theme"; and, given OLDKEY, a
// choice saved under the site's old key is still honoured while "cwp:theme" holds nothing, and loses to a "cwp:theme" choice.
// Prints each check and THEME KEY FAILURES n.
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
const ROOT = process.argv[2] || '.';
// the site's old key, if its theme.js still reads one (var OLD_KEY = "..."), unless one is given
const OLD = process.argv[3] || ((() => { try { return (fs.readFileSync(path.join(ROOT, 'js/theme.js'), 'utf8').match(/var OLD_KEY = "([^"]+)"/) || [])[1] || null; } catch (e) { return null; } })());
const PAGES = ['index.html', 'pages/flashcards.html', 'pages/match.html', 'pages/memory.html', 'pages/test.html', 'pages/blitz.html'];
const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.json': 'application/json' };
const srv = http.createServer((q, r) => { const rel = decodeURIComponent(q.url.split('?')[0]).slice(1) || 'index.html'; fs.readFile(path.join(ROOT, rel), (e, b) => { r.writeHead(e ? 404 : 200, { 'content-type': T[path.extname(rel)] || 'application/octet-stream' }); r.end(e ? '' : b); }); }).listen(0);
const base = 'http://127.0.0.1:' + srv.address().port + '/';
const pw = await import('/opt/node22/lib/node_modules/playwright/index.mjs'); const { chromium } = pw.default || pw;
const B = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium', args: ['--headless=new', '--no-sandbox'] });
let fail = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) fail++; };
async function open(page, store, scheme = 'light') {
  const ctx = await B.newContext({ colorScheme: scheme }); await ctx.addInitScript(s => { try { if (!sessionStorage.getItem('__seeded')) { localStorage.clear(); for (const k in s) localStorage.setItem(k, s[k]); sessionStorage.setItem('__seeded', '1'); } } catch (e) {} }, store);
  const p = await ctx.newPage(); await p.goto(base + page); await p.waitForTimeout(300); return { ctx, p };
}
const theme = p => p.evaluate(() => document.documentElement.getAttribute('data-theme'));
for (const pg of PAGES) {
  for (const v of ['dark', 'light']) { const { ctx, p } = await open(pg, { 'cwp:theme': v }, v === 'dark' ? 'light' : 'dark'); ok(await theme(p) === v, `${pg}: "cwp:theme" ${v} from another site gives ${v} (device the other way)`); await ctx.close(); }
  { const { ctx, p } = await open(pg, {}); const had = await p.$('#theme-toggle'); if (had) { await p.click('#theme-toggle'); await p.waitForTimeout(150); }
    const st = await p.evaluate(() => ({ cwp: localStorage.getItem('cwp:theme'), all: Object.keys(localStorage) }));
    ok(!!had && st.cwp === 'dark', `${pg}: the button saves the choice under "cwp:theme" (saved: ${JSON.stringify(st.all)})`); await ctx.close(); }
  if (OLD) {
    { const { ctx, p } = await open(pg, { [OLD]: 'dark' }); ok(await theme(p) === 'dark', `${pg}: a choice under the old "${OLD}" alone is still honoured`); await ctx.close(); }
    { const { ctx, p } = await open(pg, { [OLD]: 'dark', 'cwp:theme': 'light' }); ok(await theme(p) === 'light', `${pg}: "cwp:theme" wins over the old key`); await ctx.close(); }
  }
}
console.log('THEME KEY FAILURES ' + fail); await B.close(); srv.close(); process.exit(fail ? 1 : 0);
