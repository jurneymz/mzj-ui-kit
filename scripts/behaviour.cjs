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

/** Runs one test on a page of its own. A test that throws is a failure; the run goes on. */
async function runOne(name, test, browser, s3) {
  const page = await browser.newPage({ viewport: { width: 900, height: 900 } });
  const failedBefore = results.failures.length;
  try {
    await test(page, { s3, browser });
  } catch (error) {
    const reason = String(error.message).split('\n')[0];
    results.failures.push(`${name}\n      stopped: ${reason}`);
  }
  await page.close();

  let mark = 'ok  ';
  if (results.failures.length > failedBefore) mark = 'FAIL';
  console.log(`${mark} ${name}`);
}

async function main() {
  const only = process.argv[2];
  const s3 = { mode: 'ok', failsLeft: 0, presigned: [], stored: [] };
  const [storybook, bucket] = await Promise.all([serveStorybook(), serveS3(s3)]);
  const browser = await launchBrowser();

  for (const [name, test] of Object.entries(tests)) {
    const wanted = only === undefined || name.includes(only);
    if (wanted) await runOne(name, test, browser, s3);
  }

  console.log(`\n${results.checks} checks, ${results.failures.length} failed (${engine})`);
  for (const failure of results.failures) console.log(`\n  - ${failure}`);

  await browser.close();
  storybook.close();
  bucket.close();
  let exitCode = 0;
  if (results.failures.length > 0) exitCode = 1;
  process.exit(exitCode);
}

main();
