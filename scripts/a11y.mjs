/**
 * Accessibility test for the whole site: `npm run a11y` (start `npm run dev` first).
 *
 * 1. axe-core (WCAG 2.0/2.1/2.2, Levels A and AA) on every page type, the windows, text lessons step by step
 *    and practice lessons step by step (with "Show me"), in the light, dark and high-contrast themes.
 * 2. Checks axe cannot do:
 *    - Reflow (WCAG 1.4.10): no sideways scrolling at 320 px; at 200 % zoom (1280 px window = 640 px).
 *    - Text spacing (1.4.12): line height 1.5, letter spacing 0.12 em, word spacing 0.16 em, paragraph spacing 2 em;
 *      no text may be cut off.
 *    - Reduced motion (2.3.3): with "reduce motion" on, no confetti and no endless animation.
 * The simulated phone and computer screens copy real apps (shortened chat previews, a computer screen that
 * scrolls sideways inside its own frame, allowed for two-dimensional content); findings inside them are listed
 * as notes, not failures.
 *
 * Options: --quick (light theme and pages only), --only=<text> (only matching addresses or windows, e.g. --only=block), --base=http://localhost:3000, --browser=chrome|msedge|<path>.
 * Results: a11y-results/report.json. Exit code 1 when anything fails, so it can also run in CI.
 * Uses the Chrome or Edge installed on this computer (playwright-core downloads no browser).
 */
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const require = createRequire(import.meta.url);
const AXE = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
const args = Object.fromEntries(process.argv.slice(2).map((a) => a.replace(/^--/, '').split('=')).map(([k, v]) => [k, v ?? true]));
const BASE = (args.base || process.env.A11Y_BASE || 'http://localhost:3000').replace(/\/$/, '');
const QUICK = !!args.quick;
// --only=block: only checks whose address or window name contains this text; skips the layout checks.
const ONLY = typeof args.only === 'string' ? args.only : '';
const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

const PAGES = ['/', '/topics', '/messaging', '/messaging?app=whatsapp', '/email', '/email?app=gmail', '/social', '/social?app=facebook', '/banks', '/banks?app=sparkasse',
  '/tutorials', '/safety', '/everyday-ai', '/progress', '/sign-in', '/register', '/forgot-password', '/about', '/search?q=photo', '/accessibility', '/privacy',
  '/glossary', '/glossary?word=chat', '/for-families', '/for-you?l=whatsapp-photo,safety-2fa&n=Karl', '/does-not-exist'];
const TEXT_LESSONS = ['phishing-erkennen', 'safety-account-code', 'ai-real-or-ai', 'ai-first-question', 'online-banking-grundlagen', 'messaging-privacy', 'social-fake-profiles'];
// One lesson per messaging app, email service, social network and bank: each has its own colours.
const PRACTICE = [
  ...['whatsapp', 'signal', 'telegram', 'messenger', 'imessage', 'sms', 'threema', 'viber', 'line', 'wechat', 'discord', 'teams'].map((a) => `${a}-photo`),
  'whatsapp-block', 'messenger-block', 'imessage-block', 'line-block', 'discord-block',
  ...['gmail', 'outlook', 'applemail', 'gmx', 'webde', 'tonline', 'yahoo', 'proton'].map((e) => `${e}-archive`),
  ...['facebook', 'instagram', 'youtube', 'tiktok', 'x', 'linkedin', 'pinterest', 'threads', 'reddit'].map((s) => `${s}-like`),
  ...['sparkasse', 'volksbank', 'deutschebank', 'commerzbank', 'postbank', 'ing', 'dkb', 'n26'].map((b) => `${b}-transfer`),
];
// "leave" uses a lesson this run never completes: leaving a lesson already completed does not ask.
const WINDOWS = ['settings', 'help', 'qr', 'word', 'leave'];
const LAYOUT_PAGES = ['/', '/topics', '/messaging?app=whatsapp', '/tutorials', '/glossary', '/for-families', '/accessibility', '/progress', '/lesson/phishing-erkennen', '/lesson/whatsapp-photo', '/lesson/gmail-desktop'];

// Runs inside the page.
export const HELPERS = `
window.__sleep = (ms) => new Promise((r) => setTimeout(r, ms));
window.__btn = (re) => [...document.querySelectorAll('button, a')].find((b) => re.test(b.textContent.trim()) && b.offsetParent !== null);
window.__axe = async (state) => {
  await __sleep(400); // pages move in for 0.22 s
  const res = await axe.run(document, { runOnly: { type: 'tag', values: ${JSON.stringify(TAGS)} }, resultTypes: ['violations'] });
  return res.violations.flatMap((v) => v.nodes.map((n) => ({ state, rule: v.id, wcag: v.tags.filter((t) => /^wcag\\d{3,}/.test(t)).join(' '), target: n.target.join(' '), html: n.html.slice(0, 160), message: (n.any[0] || n.all[0] || n.none[0] || {}).message || '' })));
};
window.__practice = async (scan) => {
  const out = [];
  const start = __btn(/^(Start practice|Übung starten)/); if (start) { out.push(...await scan('intro')); start.click(); await __sleep(900); }
  for (let i = 1; i <= 9; i++) {
    const done = !!document.querySelector('[aria-labelledby=celebration-title]');
    if (!done) { const s = __btn(/^(Show me|Zeig)/); if (s) { s.click(); await __sleep(350); } }
    out.push(...await scan(done ? 'completion window' : 'step ' + i));
    if (done) break;
    const t = document.querySelector('.practice-show-me'); if (!t) break;
    t.click(); await __sleep(1000);
  }
  return out;
};
window.__text = async (scan) => {
  const out = [...await scan('step 1')];
  for (let i = 2; i <= 8; i++) { const n = __btn(/^(Next step|Nächster Schritt)/); if (!n) break; n.click(); await __sleep(700); out.push(...await scan('step ' + i)); }
  return out;
};
window.__openWindow = async (name) => {
  if (name === 'settings') __btn(/Text, colours & sound/)?.click();
  if (name === 'help') __btn(/^Help$/)?.click();
  if (name === 'qr') __btn(/Open this page on a phone/)?.click();
  if (name === 'word' || name === 'leave') { __btn(/^Start practice/)?.click(); await __sleep(900); }
  if (name === 'word') [...document.querySelectorAll('button')].find((x) => x.textContent.trim() === 'Chat')?.click();
  if (name === 'leave') { document.querySelector('[data-practice-id="chat-family"]')?.click(); await __sleep(900); document.querySelector('header a[href="/"]')?.click(); }
  await __sleep(900);
  return name === 'settings' ? !!document.querySelector('[aria-expanded="true"]') : !!document.querySelector('[role=dialog]');
};
// Layout checks. Inside the simulated screens (.phone-sim) problems are notes, not failures.
window.__overflow = (limit) => {
  const fails = [];
  const docWidth = document.documentElement.scrollWidth;
  if (docWidth > limit + 1) {
    for (const el of document.querySelectorAll('body *')) {
      const r = el.getBoundingClientRect();
      if (r.right > limit + 1 && r.width > 0 && !el.closest('.overflow-x-auto, .phone-sim, [aria-hidden="true"]') && getComputedStyle(el).position !== 'fixed') {
        fails.push({ target: el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + '.' + [...el.classList].slice(0, 3).join('.'), text: el.textContent.trim().slice(0, 60), right: Math.round(r.right) });
        if (fails.length > 8) break;
      }
    }
    if (!fails.length) fails.push({ target: 'document', text: 'page wider than the screen', right: docWidth });
  }
  return fails;
};
window.__clipped = () => {
  const fails = []; let notes = 0;
  for (const el of document.querySelectorAll('body *')) {
    if (!el.childElementCount && !el.textContent.trim()) continue;
    const css = getComputedStyle(el);
    if (!/hidden|clip/.test(css.overflowX + css.overflowY) || css.display === 'none' || el.closest('[aria-hidden="true"]')) continue;
    const ownText = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
    if (!ownText && !el.querySelector('p, span, h1, h2, h3, label, a, button')) continue;
    if (el.scrollHeight > el.clientHeight + 2 || el.scrollWidth > el.clientWidth + 2) {
      if (el.closest('.sr-only') || el.matches('svg, img')) continue; // screen-reader-only text is clipped on purpose
      if (el.closest('.phone-sim')) { notes++; continue; }
      fails.push({ target: el.tagName.toLowerCase() + '.' + [...el.classList].slice(0, 4).join('.'), text: el.textContent.trim().slice(0, 60) });
      if (fails.length > 8) break;
    }
  }
  return { fails, notes };
};
`;
const SPACING_CSS = '* { line-height: 1.5 !important; letter-spacing: 0.12em !important; word-spacing: 0.16em !important; } p { margin-bottom: 2em !important; }';

async function launch() {
  const choice = args.browser || process.env.A11Y_BROWSER;
  const tries = choice ? [choice] : ['chrome', 'msedge'];
  for (const c of tries) {
    try {
      return await chromium.launch(c.includes('/') || c.includes('\\') ? { executablePath: c } : { channel: c });
    } catch (e) {
      if (choice) throw e;
    }
  }
  throw new Error('No Chrome or Edge found. Install one, or pass --browser=<path to chrome.exe>.');
}

async function newPage(browser, { theme = 'light', width = 1280, height = 900, scale = 1, reducedMotion = 'no-preference' } = {}) {
  const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: scale, isMobile: width < 600, hasTouch: width < 600, reducedMotion });
  await context.addInitScript(([t]) => {
    try {
      localStorage.setItem('digital-boomer-theme', t);
      localStorage.setItem('digital-boomer-phone', 'android');
      localStorage.setItem('digital-boomer-sound', 'off');
    } catch {}
  }, [theme]);
  const page = await context.newPage();
  return { page, close: () => context.close() };
}

async function open(page, url) {
  await page.goto(BASE + url, { waitUntil: 'networkidle' });
  await page.waitForTimeout(600);
  await page.addScriptTag({ content: AXE + ';' + HELPERS });
}

const failures = [];
const notes = [];
const log = (line) => process.stdout.write(line + '\n');

async function main() {
  try {
    await fetch(BASE + '/');
  } catch {
    console.error(`The site is not running at ${BASE}. Start it first with: npm run dev`);
    process.exit(2);
  }
  const browser = await launch();
  const themes = QUICK ? ['light'] : ['light', 'dark', 'high-contrast'];

  // 1. axe-core
  for (const theme of themes) {
    const { page, close } = await newPage(browser, { theme });
    const jobs = [
      ...PAGES.map((url) => ({ url, run: 'page' })),
      ...(QUICK ? [] : [...TEXT_LESSONS.map((l) => ({ url: `/lesson/${l}`, run: 'text' })), ...PRACTICE.map((l) => ({ url: `/lesson/${l}`, run: 'practice' }))]),
      ...(QUICK ? [] : WINDOWS.map((w) => ({ url: w === 'word' ? '/lesson/whatsapp-photo' : w === 'leave' ? '/lesson/whatsapp-voice' : '/', run: 'window', name: w }))),
    ];
    for (const job of jobs.filter((j) => !ONLY || j.url.includes(ONLY) || j.name === ONLY)) {
      // One retry when the page reloads mid-check (e.g. the dev server reloading after a file change).
      for (let attempt = 1; attempt <= 2; attempt++) {
      try {
      await open(page, job.url);
      let found = [];
      if (job.run === 'page') found = await page.evaluate(() => window.__axe('page'));
      if (job.run === 'text') found = await page.evaluate(() => window.__text(window.__axe));
      if (job.run === 'practice') found = await page.evaluate(() => window.__practice(window.__axe));
      if (job.run === 'window') {
        const shown = await page.evaluate((n) => window.__openWindow(n), job.name);
        if (!shown) notes.push({ check: 'axe', theme, url: job.url, note: `window "${job.name}" did not open, not scanned` });
        found = await page.evaluate((n) => window.__axe('window ' + n), job.name);
      }
      for (const f of found) failures.push({ check: 'axe', theme, url: job.url, ...f });
      log(`axe ${theme.padEnd(13)} ${(job.url + (job.name ? ' #' + job.name : '')).padEnd(42)} ${found.length ? found.length + ' problem(s)' : 'ok'}`);
      break;
      } catch (e) {
        if (attempt === 2 || !/context was destroyed|navigation/i.test(String(e.message))) throw e;
        log(`axe ${theme} ${job.url}: the page reloaded during the check, trying again`);
      }
      }
    }
    await close();
  }

  // 2. Reflow, zoom, text spacing, reduced motion
  if (ONLY) return finish(browser);
  const layout = [
    { check: 'reflow 320 px (1.4.10)', width: 320, height: 640, limit: 320 },
    { check: 'zoom 200 % (1.4.10)', width: 640, height: 450, scale: 2, limit: 640 },
  ];
  for (const l of layout) {
    const { page, close } = await newPage(browser, l);
    for (const url of LAYOUT_PAGES) {
      await open(page, url);
      const fails = await page.evaluate((lim) => window.__overflow(lim), l.limit);
      for (const f of fails) failures.push({ check: l.check, url, ...f });
      log(`${l.check.padEnd(24)} ${url.padEnd(34)} ${fails.length ? fails.length + ' problem(s)' : 'ok'}`);
    }
    await close();
  }
  {
    const { page, close } = await newPage(browser, {});
    for (const url of LAYOUT_PAGES) {
      await open(page, url);
      await page.addStyleTag({ content: SPACING_CSS });
      await page.waitForTimeout(300);
      const { fails, notes: n } = await page.evaluate(() => window.__clipped());
      for (const f of fails) failures.push({ check: 'text spacing (1.4.12)', url, ...f });
      if (n) notes.push({ check: 'text spacing (1.4.12)', url, note: `${n} shortened line(s) inside the simulated app screen (as in the real app)` });
      log(`${'text spacing (1.4.12)'.padEnd(24)} ${url.padEnd(34)} ${fails.length ? fails.length + ' problem(s)' : 'ok'}`);
    }
    await close();
  }
  {
    const { page, close } = await newPage(browser, { reducedMotion: 'reduce' });
    await open(page, '/lesson/whatsapp-photo');
    await page.evaluate(() => window.__practice(async () => []));
    await page.waitForTimeout(800);
    const result = await page.evaluate(() => ({
      confetti: [...document.querySelectorAll('.confetti-piece')].filter((c) => getComputedStyle(c).display !== 'none').length,
      endless: document.getAnimations().filter((a) => a.playState === 'running' && a.effect?.getTiming().iterations === Infinity).map((a) => a.animationName || 'animation'),
    }));
    if (result.confetti) failures.push({ check: 'reduced motion (2.3.3)', url: '/lesson/whatsapp-photo', message: `${result.confetti} confetti pieces still move` });
    if (result.endless.length) failures.push({ check: 'reduced motion (2.3.3)', url: '/lesson/whatsapp-photo', message: `endless animations: ${result.endless.join(', ')}` });
    log(`${'reduced motion (2.3.3)'.padEnd(24)} ${'/lesson/whatsapp-photo'.padEnd(34)} ${result.confetti || result.endless.length ? 'problem' : 'ok'}`);
    await close();
  }

  return finish(browser);
}

async function finish(browser) {
  await browser.close();
  const dir = path.resolve('a11y-results');
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'report.json'), JSON.stringify({ date: new Date().toISOString(), base: BASE, quick: QUICK, failures, notes }, null, 1));
  log('');
  for (const n of notes) log(`note: ${n.check} ${n.url}: ${n.note}`);
  if (failures.length) {
    log(`\n${failures.length} problem(s). Details: a11y-results/report.json`);
    const seen = new Set();
    for (const f of failures) {
      const key = `${f.check} ${f.rule || ''} ${f.target}`;
      if (seen.has(key)) continue;
      seen.add(key);
      log(`- ${f.check}${f.theme ? ' (' + f.theme + ')' : ''} ${f.url} ${f.state || ''}: ${f.rule ? f.rule + ' ' : ''}${f.target || ''} ${f.message || f.text || ''}`.slice(0, 260));
    }
    process.exit(1);
  }
  log('No problems found.');
}

// Only when run as a script (the helpers above can be imported by other tests).
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((e) => {
    console.error(e);
    process.exit(2);
  });
}
