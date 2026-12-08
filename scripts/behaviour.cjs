// Behaviour tests: what the components do when a person uses them, checked in a real browser
// against the built Storybook. The accessibility audit (audit.cjs) looks at every story as it
// stands; these click, type and upload.
//
//   pnpm build-storybook       first
//   pnpm test:behaviour        all of them
//   node scripts/behaviour.cjs "dialog"    only the tests with "dialog" in their name
//   BROWSER=webkit pnpm test:behaviour      in another browser: firefox, or webkit (Safari)
//
// The tests are in scripts/behaviour/, one file for each part of the library. Each is a function
// named by what it checks; it gets a fresh page and uses `expect` from harness.cjs.
const { engine, launchBrowser } = require('./lib/browser.cjs');
const { results, serveStorybook, serveS3 } = require('./behaviour/harness.cjs');

const tests = {
  ...require('./behaviour/forms.cjs'),
  ...require('./behaviour/dates.cjs'),
  ...require('./behaviour/files.cjs'),
  ...require('./behaviour/chat.cjs'),
  ...require('./behaviour/data.cjs'),
  ...require('./behaviour/screens.cjs'),
};

/**
 * Tries one test on a page of its own. A test that throws is a failure. Returns true when it was
 * the browser that fell over (its page crashed), not the test that found something.
 */
async function tryOnce(name, test, session) {
  const page = await session.browser.newPage({ viewport: { width: 900, height: 900 } });
  let crashed = false;
  try {
    await test(page, session);
  } catch (error) {
    const reason = String(error.message).split('\n')[0];
    crashed = reason.includes('crashed');
    results.failures.push(`${name}\n      stopped: ${reason}`);
  }
  await page.close().catch(() => {});
  return crashed;
}

/** After a crash the browser answers nothing more: the tests that follow get a new one. */
async function startAgain(session) {
  await session.browser.close().catch(() => {});
  session.browser = await launchBrowser();
}

/**
 * Runs one test; the run goes on after a failure. A test whose page crashed is run once more in
 * a new browser, and only the second try counts.
 */
async function runOne(name, test, session) {
  const failedBefore = results.failures.length;
  const checksBefore = results.checks;
  let crashed = await tryOnce(name, test, session);
  if (crashed) {
    console.log(`     ${name}: the page crashed, trying once more`);
    results.failures.length = failedBefore;
    results.checks = checksBefore;
    await startAgain(session);
    crashed = await tryOnce(name, test, session);
  }
  if (crashed) await startAgain(session);

  let mark = 'ok  ';
  if (results.failures.length > failedBefore) mark = 'FAIL';
  console.log(`${mark} ${name}`);
}

async function main() {
  const only = process.argv[2];
  const s3 = { mode: 'ok', failsLeft: 0, presigned: [], stored: [] };
  const [storybook, bucket] = await Promise.all([serveStorybook(), serveS3(s3)]);
  const session = { s3, browser: await launchBrowser() };

  for (const [name, test] of Object.entries(tests)) {
    const wanted = only === undefined || name.includes(only);
    if (wanted) await runOne(name, test, session);
  }

  console.log(`\n${results.checks} checks, ${results.failures.length} failed (${engine})`);
  for (const failure of results.failures) console.log(`\n  - ${failure}`);

  await session.browser.close();
  storybook.close();
  bucket.close();
  let exitCode = 0;
  if (results.failures.length > 0) exitCode = 1;
  process.exit(exitCode);
}

main();
