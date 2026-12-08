// Accessibility audit that goes beyond axe: opens every story at six settings (desktop, 320px
// wide, reduced motion, forced colours, WCAG text spacing, 200% text) and checks reflow, clipped
// text, text size, target size, focus indicators, heading order, nesting and console errors.
//
//   pnpm build-storybook                  first
//   node scripts/audit.cjs                every story, in English
//   node scripts/audit.cjs ja             in Japanese
//   node scripts/audit.cjs en "card|tab"  only the stories whose id matches
//   AUDIT_AT_ONCE=6 node scripts/audit.cjs   six settings at the same time (default: three)
//   AUDIT_NOTES=1 node scripts/audit.cjs     also list what is noted but does not fail
//
// The checks that look at a page are in scripts/audit/inspectPage.cjs.
const { launchBrowser } = require('./lib/browser.cjs');
const fs = require('fs');
const { serveStorybook, listStories } = require('./lib/serveStorybook.cjs');
const { inspectPage, focusedElement } = require('./audit/inspectPage.cjs');

const PORT = 6107;
const LOCALE = process.argv[2] || 'en';
const ONLY = new RegExp(process.argv[3] || '.');
const AXE = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');

/** WCAG 1.4.12: text must survive these spacings. */
const TEXT_SPACING =
  '*{line-height:1.5!important;letter-spacing:.12em!important;word-spacing:.16em!important}' +
  'p{margin-bottom:2em!important}';

/** The six settings every story is opened at. */
const SETTINGS = [
  { name: 'desktop', width: 1280, height: 900, checksFocus: true },
  { name: 'mobile320', width: 320, height: 800 },
  { name: 'reduced-motion', width: 1280, height: 900, media: { reducedMotion: 'reduce' } },
  {
    name: 'forced-colors',
    width: 1280,
    height: 900,
    media: { forcedColors: 'active' },
    checksFocus: true,
  },
  { name: 'text-spacing', width: 320, height: 800, css: TEXT_SPACING },
  { name: 'zoom200', width: 640, height: 450, doubleText: true },
];

/** Findings that are one value for the page, and findings that are a list. */
const SINGLE = ['overflow', 'headingSkip'];
const LISTS = [
  'clipped',
  'smallTargets',
  'smallText',
  'nesting',
  'nestedInteractive',
  'dupIds',
  'hiddenFocusable',
  'unnamed',
];

/** Console messages that say nothing about the library (a font or a file the test server lacks). */
const NOT_OURS = /fonts\.g|Failed to load resource|net::ERR|preload assets/;
const AXE_IS_BUSY = /already running/;
/**
 * How many settings are looked at at the same time, each in a browser window of its own.
 * More is faster and takes more memory: `AUDIT_AT_ONCE=6 pnpm audit:a11y` on a machine that has it.
 */
const AT_ONCE = Number(process.env.AUDIT_AT_ONCE) || 3;
/** `AUDIT_NOTES=1`: also list what is noted but does not fail. */
const LISTS_NOTES = process.env.AUDIT_NOTES === '1';
const TAB_DIED = /Target crashed|Target page, context or browser has been closed/;
/** How often a setting says how far it has got, in stories. */
const PROGRESS_EVERY = 50;
/** How many times Tab is pressed in a story to look at its focus indicators. */
const TAB_STOPS = 25;

/** Every finding, by what it says: the stories it was seen in. */
const findings = {};
function note(kind, storyId, value) {
  const key = `${kind} | ${JSON.stringify(value)}`;
  if (!findings[key]) findings[key] = [];
  findings[key].push(storyId);
}

/** Collects what the page writes to the console, from now on. Returns the list it fills. */
function listenToConsole(page) {
  const messages = [];
  page.on('console', (message) => {
    if (!['error', 'warning'].includes(message.type())) return;
    if (NOT_OURS.test(message.text())) return;
    messages.push(message.text().slice(0, 140));
  });
  page.on('pageerror', (error) => messages.push(`pageerror ${error.message.slice(0, 140)}`));
  return messages;
}

async function openStory(page, story, setting) {
  const address = `http://localhost:${PORT}/iframe.html?id=${story.id}&viewMode=story&globals=locale:${LOCALE}`;
  await page.goto(address);
  await page.waitForTimeout(450);

  if (setting.css) await page.addStyleTag({ content: setting.css });
  if (setting.doubleText) {
    await page.evaluate(() => {
      document.documentElement.style.fontSize = '200%';
    });
  }
  // Let the page settle after its text was changed.
  const changedText = setting.css || setting.doubleText;
  if (changedText) await page.waitForTimeout(150);
}

/** Runs axe. Storybook's own accessibility addon may be running it on the same page: try again. */
async function runAxe(page) {
  await page.addScriptTag({ content: AXE });
  for (let attempt = 0; ; attempt += 1) {
    try {
      return await page.evaluate(() => axe.run('body', { rules: { region: { enabled: false } } }));
    } catch (error) {
      if (attempt >= 8) throw error;
      if (!AXE_IS_BUSY.test(error.message)) throw error;
      await page.waitForTimeout(300);
    }
  }
}

/** Tabs through the story: every stop must show where the focus is. */
async function checkFocusIndicators(page, story, setting) {
  for (let stop = 0; stop < TAB_STOPS; stop += 1) {
    await page.keyboard.press('Tab');
    const focused = await page.evaluate(focusedElement);
    if (!focused) return;
    if (!focused.indicated) note(`[${setting.name}] no focus indicator`, story.id, focused.t);
  }
}

async function auditStory(page, story, setting, consoleMessages) {
  consoleMessages.length = 0;
  await openStory(page, story, setting);
  const found = await page.evaluate(inspectPage);
  const at = `[${setting.name}]`;

  for (const kind of SINGLE) {
    if (found[kind]) note(`${at} ${kind}`, story.id, found[kind]);
  }
  for (const kind of LISTS) {
    for (const value of found[kind]) note(`${at} ${kind}`, story.id, value);
  }
  // Not a failure: the DADS target is 44px where the layout allows, 24px is the rule.
  if (setting.name === 'desktop') {
    for (const target of found.sub44) note('[info] target under 44px', story.id, target);
  }
  for (const message of consoleMessages) note(`${at} console`, story.id, message);

  // With reduced motion asked for nothing may move, and axe is not run a second time.
  if (setting.name === 'reduced-motion') {
    if (found.running) note(`${at} animations still running`, story.id, found.running);
    return;
  }

  const axe = await runAxe(page);
  for (const violation of axe.violations) {
    note(`${at} axe ${violation.id}`, story.id, violation.nodes[0].html.slice(0, 80));
  }
  if (setting.checksFocus) await checkFocusIndicators(page, story, setting);
}

/** Says how far a setting has got, every so many stories: the audit takes minutes. */
function reportProgress(setting, done, total) {
  const isLast = done === total;
  const isStep = done % PROGRESS_EVERY === 0;
  const worthSaying = isLast || isStep;
  if (worthSaying) console.log(`  ${setting.name}: ${done}/${total}`);
}

/** A page at one setting, with the list its console messages are collected in. */
async function openPage(context, setting) {
  const page = await context.newPage();
  if (setting.media) await page.emulateMedia(setting.media);
  return { page, consoleMessages: listenToConsole(page) };
}

/** Opens every story at one setting, in a browser window of its own. */
async function auditSetting(browser, stories, setting) {
  const context = await browser.newContext({
    viewport: { width: setting.width, height: setting.height },
  });
  let { page, consoleMessages } = await openPage(context, setting);

  let done = 0;
  for (const story of stories) {
    try {
      await auditStory(page, story, setting, consoleMessages);
    } catch (error) {
      // The browser tab died (it happens when the machine is short of memory): a new tab, and
      // this story once more. Anything else is a real error.
      if (!TAB_DIED.test(error.message)) throw error;
      ({ page, consoleMessages } = await openPage(context, setting));
      await auditStory(page, story, setting, consoleMessages);
    }
    done += 1;
    reportProgress(setting, done, stories.length);
  }
  await context.close();
}

/** Runs the settings, at most `AT_ONCE` of them at the same time. */
async function auditSettings(browser, stories) {
  const waiting = [...SETTINGS];
  const worker = async () => {
    for (let setting = waiting.shift(); setting; setting = waiting.shift()) {
      await auditSetting(browser, stories, setting);
    }
  };
  const workers = Array.from({ length: AT_ONCE }, worker);
  await Promise.all(workers);
}

async function main() {
  const server = await serveStorybook(PORT);
  const browser = await launchBrowser();
  const stories = listStories().filter((story) => ONLY.test(story.id));

  console.log(`[${LOCALE}] ${stories.length} stories x ${SETTINGS.length} settings...`);
  await auditSettings(browser, stories);

  const kinds = Object.keys(findings).sort();
  const failing = kinds.filter((kind) => !kind.startsWith('[info]'));
  const notes = kinds.filter((kind) => kind.startsWith('[info]'));

  // What fails is always listed. The notes are many and say the same every time: one line for
  // them, and the whole list when it is asked for.
  let listed = failing;
  if (LISTS_NOTES) listed = kinds;
  for (const kind of listed) {
    console.log(kind, `  x${findings[kind].length}`, 'e.g.', findings[kind][0]);
  }
  if (!LISTS_NOTES) {
    console.log(`[info] ${notes.length} notes, not failures (targets between 24 and 44px).`);
    console.log('       AUDIT_NOTES=1 lists them.');
  }
  console.log(
    `\n[${LOCALE}] ${stories.length} stories x ${SETTINGS.length} settings. Findings: ${failing.length}`,
  );

  await browser.close();
  server.close();
  let exitCode = 0;
  if (failing.length > 0) exitCode = 1;
  process.exit(exitCode);
}

main();
