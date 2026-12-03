// Accessibility audit that goes beyond axe: opens every story at six settings (desktop, 320px wide,
// reduced motion, forced colours, WCAG text spacing, 200% text) and checks reflow, clipped text,
// text size, target size, focus indicators, heading order, nesting and console errors.
// Usage: pnpm build-storybook && pnpm audit:a11y
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const http = require('http');
const dir = path.join(__dirname, '..', 'storybook-static');
// Language of the stories: `node scripts/audit.cjs ja`. English when omitted.
const LOCALE = process.argv[2] || 'en';
const PORT = 6107;
const types = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.png': 'image/png',
};
const server = http
  .createServer((q, r) => {
    const f = path.join(dir, decodeURIComponent(q.url.split('?')[0]));
    fs.readFile(f, (e, b) => {
      if (e) {
        r.writeHead(404);
        r.end();
        return;
      }
      r.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' });
      r.end(b);
    });
  })
  .listen(PORT);
const idx = JSON.parse(fs.readFileSync(path.join(dir, 'index.json'), 'utf8'));
// Optional third argument: only stories whose id matches, e.g. `node scripts/audit.cjs en banner`.
const ONLY = new RegExp(process.argv[3] || '.');
const stories = Object.values(idx.entries).filter((e) => e.type === 'story' && ONLY.test(e.id));
const axe = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
const inPage = () => {
  const root = document.querySelector('dialog[open]') || document.getElementById('storybook-root');
  const vis = (el) => {
    const r = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    return r.width > 1 && r.height > 1 && cs.visibility !== 'hidden' && cs.display !== 'none';
  };
  const hidden = (el) => !!el.closest('[aria-hidden="true"]');
  const out = {};
  out.overflow =
    document.documentElement.scrollWidth > window.innerWidth + 1
      ? `scrollWidth ${document.documentElement.scrollWidth} > ${window.innerWidth}`
      : null;
  const inter = [
    ...root.querySelectorAll(
      'a[href],button,input,select,textarea,[tabindex]:not([tabindex="-1"])',
    ),
  ].filter(vis);
  // What can be pressed. A link whose `::after` covers its card is pressed anywhere on the card.
  const coversItsBox = (el) => {
    const cover = getComputedStyle(el, '::after');
    if (cover.content === 'none') return false;
    if (cover.position !== 'absolute') return false;
    return [cover.top, cover.right, cover.bottom, cover.left].every((side) => side === '0px');
  };
  const pressBox = (el) => {
    if (!el.offsetParent) return el.getBoundingClientRect();
    if (!coversItsBox(el)) return el.getBoundingClientRect();
    return el.offsetParent.getBoundingClientRect();
  };
  out.smallTargets = inter
    .map((el) => {
      const r = pressBox(el);
      return {
        t: el.tagName + ':' + (el.getAttribute('aria-label') || el.textContent.trim().slice(0, 20)),
        w: Math.round(r.width),
        h: Math.round(r.height),
      };
    })
    .filter((o) => Math.min(o.w, o.h) < 24);
  out.sub44 = inter
    .map((el) => {
      const r = pressBox(el);
      return {
        t: el.tagName + ':' + (el.getAttribute('aria-label') || el.textContent.trim().slice(0, 20)),
        w: Math.round(r.width),
        h: Math.round(r.height),
      };
    })
    .filter((o) => Math.min(o.w, o.h) < 44 && Math.min(o.w, o.h) >= 24);
  const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const small = new Set();
  while (tw.nextNode()) {
    const n = tw.currentNode;
    if (!n.textContent.trim()) continue;
    const p = n.parentElement;
    if (!vis(p) || hidden(p)) continue;
    const fs = parseFloat(getComputedStyle(p).fontSize);
    if (fs < 14) small.add(`${fs}px "${n.textContent.trim().slice(0, 20)}"`);
  }
  out.smallText = [...small];
  const phrasing = new Set([
    'SPAN',
    'A',
    'BUTTON',
    'P',
    'LABEL',
    'H1',
    'H2',
    'H3',
    'H4',
    'H5',
    'H6',
    'TIME',
    'FIGCAPTION',
  ]);
  const block = new Set([
    'DIV',
    'P',
    'UL',
    'OL',
    'SECTION',
    'TABLE',
    'H1',
    'H2',
    'H3',
    'H4',
    'H5',
    'H6',
    'HEADER',
    'FOOTER',
    'FIGURE',
    'NAV',
    'MAIN',
    'DIALOG',
  ]);
  out.nesting = [...root.querySelectorAll('*')]
    .filter(
      (el) =>
        el.parentElement &&
        phrasing.has(el.parentElement.tagName) &&
        block.has(el.tagName) &&
        !(el.parentElement.tagName === 'A' || el.parentElement.tagName === 'FIGCAPTION'),
    )
    .map(
      (el) => `<${el.tagName.toLowerCase()}> inside <${el.parentElement.tagName.toLowerCase()}>`,
    );
  out.nestedInteractive = [
    ...root.querySelectorAll('a a,a button,button a,button button,label button'),
  ].map((el) => el.outerHTML.slice(0, 60));
  const ids = {};
  [...document.querySelectorAll('[id]')].forEach((e) => (ids[e.id] = (ids[e.id] || 0) + 1));
  out.dupIds = Object.keys(ids).filter((k) => ids[k] > 1);
  out.hiddenFocusable = [
    ...root.querySelectorAll(
      '[aria-hidden="true"] a[href],[aria-hidden="true"] button,[aria-hidden="true"] input',
    ),
  ]
    .filter(vis)
    .map((el) => el.outerHTML.slice(0, 60));
  const hs = [...root.querySelectorAll('h1,h2,h3,h4,h5,h6')].map((h) => +h.tagName[1]);
  out.headingSkip = hs.some((l, i) => i && l > hs[i - 1] + 1) ? hs.join('>') : null;
  out.unnamed = inter
    .filter(
      (el) =>
        !(
          el.getAttribute('aria-label') ||
          el.getAttribute('aria-labelledby') ||
          el.textContent.trim() ||
          (el.labels && el.labels.length) ||
          el.getAttribute('title')
        ),
    )
    .map((el) => el.outerHTML.slice(0, 60));
  // text cut off by an ancestor that hides overflow
  const clipped = new Set();
  const tw2 = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  while (tw2.nextNode()) {
    const n = tw2.currentNode;
    if (!n.textContent.trim()) continue;
    const p = n.parentElement;
    if (!vis(p) || hidden(p)) continue;
    const rg = document.createRange();
    rg.selectNodeContents(n);
    const r = rg.getBoundingClientRect();
    // Text that a part cuts off on purpose (a card of a set height), with the whole of it in
    // `title`, is marked `data-cut="intended"` and is not a finding.
    if (p.closest('[data-cut="intended"]')) continue;
    for (let a = p; a && a !== document.body; a = a.parentElement) {
      const cs = getComputedStyle(a);
      if (cs.overflow === 'hidden' || cs.overflowX === 'hidden' || cs.overflowY === 'hidden') {
        const ar = a.getBoundingClientRect();
        if (r.right > ar.right + 1 || r.bottom > ar.bottom + 1 || r.left < ar.left - 1)
          clipped.add('"' + n.textContent.trim().slice(0, 24) + '"');
      }
    }
  }
  out.clipped = [...clipped];
  out.running = document.getAnimations().filter((a) => a.playState === 'running').length;
  return out;
};
(async () => {
  const b = await chromium.launch();
  let total = 0;
  const seen = {};
  const note = (k, s, v) => {
    const key = k + ' | ' + JSON.stringify(v);
    if (!seen[key]) {
      seen[key] = [];
    }
    seen[key].push(s);
    total++;
  };
  for (const mode of [
    { name: 'desktop', w: 1280, h: 900 },
    { name: 'mobile320', w: 320, h: 800 },
    { name: 'reduced-motion', w: 1280, h: 900, media: { reducedMotion: 'reduce' } },
    { name: 'forced-colors', w: 1280, h: 900, media: { forcedColors: 'active' } },
    {
      name: 'text-spacing',
      w: 320,
      h: 800,
      css: '*{line-height:1.5!important;letter-spacing:.12em!important;word-spacing:.16em!important}p{margin-bottom:2em!important}',
    },
    { name: 'zoom200', w: 640, h: 450 },
  ]) {
    const ctx = await b.newContext({ viewport: { width: mode.w, height: mode.h } });
    const p = await ctx.newPage();
    if (mode.media) await p.emulateMedia(mode.media);
    const cons = [];
    p.on('console', (m) => {
      if (
        ['error', 'warning'].includes(m.type()) &&
        !/fonts\.g|Failed to load resource|net::ERR|preload assets/.test(m.text())
      )
        cons.push(m.text().slice(0, 140));
    });
    p.on('pageerror', (e) => cons.push('pageerror ' + e.message.slice(0, 140)));
    for (const s of stories) {
      cons.length = 0;
      await p.goto(
        `http://localhost:${PORT}/iframe.html?id=${s.id}&viewMode=story&globals=locale:${LOCALE}`,
      );
      await p.waitForTimeout(450);
      if (mode.css) await p.addStyleTag({ content: mode.css });
      if (mode.name === 'zoom200')
        await p.evaluate(() => {
          document.documentElement.style.fontSize = '200%';
        });
      await p.waitForTimeout(mode.css || mode.name === 'zoom200' ? 150 : 0);
      const r = await p.evaluate(inPage);
      for (const k of ['overflow', 'headingSkip'])
        if (r[k]) note(`[${mode.name}] ${k}`, s.id, r[k]);
      for (const k of [
        'clipped',
        'smallTargets',
        'smallText',
        'nesting',
        'nestedInteractive',
        'dupIds',
        'hiddenFocusable',
        'unnamed',
      ])
        for (const v of r[k]) note(`[${mode.name}] ${k}`, s.id, v);
      if (mode.name === 'desktop')
        for (const v of r.sub44) note('[info] target under 44px', s.id, v);
      if (mode.name === 'reduced-motion' && r.running)
        note('[reduced-motion] animations still running', s.id, r.running);
      for (const c of cons) note(`[${mode.name}] console`, s.id, c);
      if (mode.name !== 'reduced-motion') {
        await p.addScriptTag({ content: axe });
        // Storybook's own accessibility addon may be running axe on the same page: wait and try again.
        let a;
        for (let attempt = 0; ; attempt += 1) {
          try {
            a = await p.evaluate(() => axe.run('body', { rules: { region: { enabled: false } } }));
            break;
          } catch (error) {
            if (attempt >= 8 || !/already running/.test(error.message)) throw error;
            await p.waitForTimeout(300);
          }
        }
        for (const v of a.violations)
          note(`[${mode.name}] axe ${v.id}`, s.id, v.nodes[0].html.slice(0, 80));
      }
      if (mode.name === 'desktop' || mode.name === 'forced-colors') {
        // keyboard: every tab stop must show a focus indicator
        for (let i = 0; i < 25; i++) {
          await p.keyboard.press('Tab');
          const f = await p.evaluate(() => {
            const e = document.activeElement;
            if (!e || e === document.body) return null;
            // The indicator may be on the element, or on a part around it that shows the focus for
            // it (a card whose title is the link): the nearest one with an outline counts.
            let shown = e;
            for (let a = e; a && a !== document.body; a = a.parentElement) {
              const width = parseFloat(getComputedStyle(a).outlineWidth);
              const drawn = getComputedStyle(a).outlineStyle !== 'none';
              if (drawn && width >= 2) {
                shown = a;
                break;
              }
            }
            const cs = getComputedStyle(shown);
            return {
              t:
                e.tagName +
                ':' +
                (e.getAttribute('aria-label') || e.textContent.trim().slice(0, 20)),
              ow: parseFloat(cs.outlineWidth),
              os: cs.outlineStyle,
            };
          });
          if (!f) break;
          if (!(f.ow >= 2 && f.os !== 'none')) note(`[${mode.name}] no focus indicator`, s.id, f.t);
        }
      }
    }
    await ctx.close();
  }
  const keys = Object.keys(seen).sort();
  for (const k of keys) console.log(k, '  x' + seen[k].length, 'e.g.', seen[k][0]);
  const failing = keys.filter((k) => !k.startsWith('[info]'));
  console.log(`\n[${LOCALE}] ${stories.length} stories x 6 settings. Findings: ${failing.length}`);
  await b.close();
  server.close();
  process.exit(failing.length ? 1 : 0);
})();
