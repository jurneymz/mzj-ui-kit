// One-off: finds which CSS rules make Firefox crash on the conversation list. Delete after use.
//   pnpm build-storybook && node firefox-bisect.cjs
const fs = require('fs');
const path = require('path');
const { firefox } = require('playwright');
const { serveStorybook } = require('./scripts/lib/serveStorybook.cjs');

const PORT = 6177;
const ASSETS = path.join(__dirname, 'storybook-static', 'assets');
const FLOWS = {
  conversation: {
    id: 'examples-chat-and-ai-conversation-list--default',
    async use(page) {
      const list = page.getByRole('group', { name: 'Conversations' });
      await list.getByRole('button', { name: /^Actions for/ }).first().click({ timeout: 5000 });
      await page.getByRole('menuitem', { name: 'Rename' }).click({ timeout: 5000 });
      await page.getByLabel('Title').waitFor({ timeout: 5000 });
    },
  },
  task: {
    id: 'examples-chat-and-ai-long-task--not-started',
    async use(page) {
      await page.getByRole('meter').first().waitFor({ timeout: 5000 });
      await page.waitForTimeout(1500);
      await page.getByRole('button', { name: 'Start writing' }).click({ timeout: 5000 });
    },
  },
  review: {
    id: 'examples-chat-and-ai-document-review--nothing-handled',
    async use(page) {
      await page.getByRole('link', { name: /Finding 3/ }).click({ timeout: 5000 });
    },
  },
};
const NAME = process.argv[2] || 'conversation';
const FLOW = FLOWS[NAME];
const LOG = path.join(__dirname, `firefox-bisect-${NAME}.log`);
const say = (line) => {
  console.log(line);
  fs.appendFileSync(LOG, `${line}\n`);
};

/** Splits a stylesheet into its top-level rules. */
function rulesOf(css) {
  const rules = [];
  let depth = 0;
  let start = 0;
  for (let at = 0; at < css.length; at += 1) {
    const char = css[at];
    if (char === '{') depth += 1;
    if (char === '}') {
      depth -= 1;
      if (depth === 0) {
        rules.push(css.slice(start, at + 1));
        start = at + 1;
      }
    }
    if (char === ';' && depth === 0) {
      rules.push(css.slice(start, at + 1));
      start = at + 1;
    }
  }
  return rules;
}

const all = [];
for (const file of fs.readdirSync(ASSETS).filter((name) => name.endsWith('.css'))) {
  for (const text of rulesOf(fs.readFileSync(path.join(ASSETS, file), 'utf8'))) {
    all.push({ file, text });
  }
}

/** Opens the rename dialog with only `kept` rules in the page. True when the page crashed. */
async function crashes(kept) {
  const browser = await firefox.launch();
  const page = await browser.newPage({ viewport: { width: 900, height: 900 } });
  let crashed = false;
  page.on('crash', () => {
    crashed = true;
  });
  await page.route('**/*.css', (route) => {
    const file = path.basename(new URL(route.request().url()).pathname);
    const body = kept.filter((rule) => rule.file === file).map((rule) => rule.text).join('\n');
    route.fulfill({ contentType: 'text/css', body });
  });
  try {
    await page.goto(`http://localhost:${PORT}/iframe.html?id=${FLOW.id}&viewMode=story`);
    await FLOW.use(page);
    await page.waitForTimeout(1500);
    await page.evaluate(() => 1);
  } catch (error) {
    if (String(error.message).includes('crash')) crashed = true;
    else say(`   (stopped without a crash: ${String(error.message).split('\n')[0]})`);
  }
  await browser.close().catch(() => {});
  return crashed;
}

async function main() {
  fs.writeFileSync(LOG, '');
  const server = await serveStorybook(PORT);
  say(`${all.length} rules in all`);
  const asItIs = await crashes(all);
  say(`with every rule: crash = ${asItIs}`);
  if (!asItIs) {
    say('No crash this time: nothing to look for.');
    server.close();
    return;
  }
  const withoutCss = await crashes([]);
  say(`with no CSS at all: crash = ${withoutCss}`);
  if (withoutCss) {
    say('It is not the CSS.');
    server.close();
    return;
  }

  let rules = all;
  let parts = 2;
  while (rules.length > 1) {
    const size = Math.ceil(rules.length / parts);
    let smaller = null;
    for (let from = 0; from < rules.length && smaller === null; from += size) {
      const rest = [...rules.slice(0, from), ...rules.slice(from + size)];
      if (await crashes(rest)) smaller = rest;
    }
    if (smaller !== null) {
      rules = smaller;
      parts = Math.max(parts - 1, 2);
      say(`still crashes with ${rules.length} rules`);
    } else {
      if (parts >= rules.length) break;
      parts = Math.min(rules.length, parts * 2);
    }
  }

  say(`\nThe crash needs these ${rules.length} rules:\n`);
  for (const rule of rules) say(`[${rule.file}]\n${rule.text.slice(0, 1500)}\n`);
  server.close();
}

main();
