// اختبار تلقائي لتدفق الكاشير كامل، يشتغل قبل كل نشر.
// التشغيل: npm i -D playwright && npx playwright install chromium && node tests/cashier.e2e.mjs
// ما يطلع للنت: كل طلب لبرّا الجهاز ينقطع، فما يكتب على Supabase أبداً.
import { chromium } from 'playwright';
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = process.env.ROOT || fileURLToPath(new URL('..', import.meta.url));
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.woff2': 'font/woff2', '.webp': 'image/webp', '.svg': 'image/svg+xml' };
const srv = http.createServer(async (q, r) => {
  try {
    let p = normalize(decodeURIComponent(new URL(q.url, 'http://x').pathname));
    if (p.includes('..')) throw 0;
    if (p.endsWith('/')) p += 'index.html';
    const b = await readFile(join(ROOT, p));
    r.writeHead(200, { 'Content-Type': MIME[extname(p)] || 'application/octet-stream' }); r.end(b);
  } catch { r.writeHead(404); r.end(); }
}).listen(0, '127.0.0.1');
await new Promise(r => srv.once('listening', r));
const BASE = `http://127.0.0.1:${srv.address().port}`;

let fails = 0;
const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) fails++; };
const b = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME, args: ['--no-sandbox'] } : {});
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
await ctx.route('**/*', r => r.request().url().startsWith(BASE) ? r.continue() : r.abort());
const p = await ctx.newPage();
const errs = [];
p.on('pageerror', e => errs.push(e.message));
p.on('dialog', d => d.dismiss());
const pin = async s => { for (const c of s) await p.click(`.keys button[data-k="${c}"]`); };
const tap = async i => { await (await p.$$('[data-m]:not([hidden])'))[i].click(); await p.waitForTimeout(80); };

await p.goto(BASE + '/cashier/');
// قفل المحاولات
for (let i = 0; i < 5; i++) { await pin('99' + i + i); await p.waitForTimeout(150); }
ok((await p.textContent('#lerr')).includes('انتظر'), 'بعد 5 محاولات غلط يتقفل');
await p.evaluate(() => localStorage.removeItem('alqama-lock'));
await p.reload();
// الرمز الافتراضي لازم يتغيّر
await pin('1234'); await p.waitForTimeout(900);
ok(await p.isVisible('.modal #n1'), 'الرمز الافتراضي يطلب تغيير');
await p.keyboard.press('Escape');
ok(await p.isVisible('.modal #n1'), 'نافذة تغيير الرمز ما تنسد بـ Esc');
await p.fill('#n1', '5821'); await p.fill('#n2', '5821'); await p.click('.modal #ok'); await p.waitForTimeout(400);
await p.keyboard.press('Escape');
// فتح شفت + طلب + دفع
await p.click('#go'); await p.fill('#op', '10000'); await p.click('#go'); await p.waitForTimeout(250);
await p.click('.tbl[data-t="1"]'); await p.waitForTimeout(200);
await tap(0); await tap(0); await tap(5);
await p.fill('#iq', 'موز'); await p.waitForTimeout(150);
ok((await p.$$('[data-m]:not([hidden])')).length === 3, 'بحث الأصناف يشتغل (موز = 3 أصناف)');
await p.fill('#iq', ''); await p.dispatchEvent('#iq', 'input'); await p.waitForTimeout(150);
await p.click('.phonebar [data-act=pay]'); await p.waitForTimeout(250);
ok((await p.textContent('#dueb')).includes('8,000'), 'المطلوب 8,000');
await p.fill('#got', '10000'); await p.dispatchEvent('#got', 'input');
ok((await p.textContent('#chg')).includes('2,000'), 'الباقي 2,000');
await p.uncheck('#prt'); await p.click('.modal #ok'); await p.waitForTimeout(400);
// إلغاء طلب ثاني من «المزيد»
await p.click('.tbl[data-t="2"]'); await p.waitForTimeout(150); await tap(1);
await p.click('#showcart'); await p.click('.modal [data-act=more]'); await p.click('.modal [data-mm=void]');
await p.fill('.modal #r', 'اختبار'); await p.click('.modal #ok'); await p.waitForTimeout(300);
// زر الرجوع
await p.click('.tbl[data-t="4"]'); await p.waitForTimeout(150); await p.goBack(); await p.waitForTimeout(250);
ok(await p.isVisible('.grid .tbl'), 'زر الرجوع يرجع للطاولات');
// غلق الشفت: افتتاحي 10,000 + نقد 8,000 = 18,000، معدود 15,000 = نقص 3,000
await p.click('nav.tabs button[data-v=shift]'); await p.waitForTimeout(200);
await p.fill('[data-d="10000"]', '1'); await p.fill('[data-d="5000"]', '1'); await p.dispatchEvent('[data-d="5000"]', 'input');
await p.click('#close'); await p.click('.modal #ok'); await p.waitForTimeout(600);
const db = await p.evaluate(() => JSON.parse(localStorage.getItem('alqama-pos-v1')));
ok(db.shifts[0].expected === 18000 && db.shifts[0].variance === -3000, 'التسوية: المفروض 18,000 والفرق −3,000');
ok(db.orders.filter(o => o.status === 'void').length === 1, 'الطلب الملغي انسجل');
ok(db.settings.users.every(u => String(u.pin).startsWith('p2:')), 'الرموز محفوظة PBKDF2');
ok(errs.length === 0, 'ماكو أخطاء جافاسكربت ' + errs.join(' | '));
await b.close(); srv.close();
console.log(fails ? `\n${fails} فشل` : '\nكلشي نجح');
process.exit(fails ? 1 : 0);
