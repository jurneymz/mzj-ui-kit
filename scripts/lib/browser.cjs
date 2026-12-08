// Which browser the tests run in: Chromium unless `BROWSER` says otherwise.
//
//   BROWSER=firefox pnpm test:behaviour
//   BROWSER=webkit pnpm test:behaviour      (the engine of Safari)
//
// Once per computer: `pnpm exec playwright install firefox webkit`.
const playwright = require('playwright');

const ENGINES = ['chromium', 'firefox', 'webkit'];
const engine = process.env.BROWSER || 'chromium';

if (!ENGINES.includes(engine)) {
  console.error(`BROWSER="${engine}" is not a browser the tests know. Use ${ENGINES.join(', ')}.`);
  process.exit(1);
}

/** Starts the chosen browser. */
const launchBrowser = () => playwright[engine].launch();

/** Only Chromium lets a test read what was put on the clipboard. */
const canReadClipboard = engine === 'chromium';
/** Firefox cannot stand in for a phone (a touch screen with a small window). */
const canBeAPhone = engine !== 'firefox';
/** Firefox hands a page no text from a paste that a script made up, only from a real one. */
const canFakePaste = engine !== 'firefox';

/**
 * The key that moves the focus to the next thing. Safari on a Mac gives Tab to form fields only,
 * unless the person turned on "Press Tab to highlight each item"; Option+Tab reaches everything.
 */
function nextStopKey() {
  if (engine !== 'webkit') return 'Tab';
  if (process.platform !== 'darwin') return 'Tab';
  return 'Alt+Tab';
}
const tabKey = nextStopKey();

module.exports = { engine, launchBrowser, canReadClipboard, canBeAPhone, canFakePaste, tabKey };
