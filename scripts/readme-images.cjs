// Takes the pictures of the README from the stories, so they show the kit as it is now.
//
//   pnpm build-storybook       first
//   pnpm docs:images           writes docs/images/*.png
//
// At twice the size of the window, so they stay sharp on a dense screen.
const path = require('path');
const { chromium } = require('playwright');
const { serveStorybook } = require('./lib/serveStorybook.cjs');

const PORT = 6111;
const OUT = path.join(__dirname, '..', 'docs', 'images');
const WINDOW = { width: 1200, height: 720 };
/** A place in the window with nothing under it, so no part looks pointed at. */
const NOWHERE = { x: 5, y: 400 };

const story = (id) => `http://localhost:${PORT}/iframe.html?id=${id}&viewMode=story`;

/** Each picture: its file, its story, and what is done before it is taken. */
const PICTURES = [
  { file: 'assistant.png', id: 'examples-chat-and-ai-conversation-list--default' },
  {
    file: 'document-review.png',
    id: 'examples-chat-and-ai-document-review--nothing-handled',
    before: (page) => page.locator('#finding-1').getByRole('checkbox').check(),
  },
  { file: 'approval.png', id: 'examples-chat-and-ai-agent--default' },
  {
    file: 'sources.png',
    id: 'examples-chat-and-ai-answer-with-sources--default',
    // The story is a narrow column at the left of the window.
    clip: { x: 0, y: 0, width: 500, height: 590 },
  },
];

async function take(page, picture) {
  await page.goto(story(picture.id));
  await page.locator('#storybook-root > *').first().waitFor();
  await fontsReady(page);
  if (picture.before) await picture.before(page);
  await page.mouse.move(NOWHERE.x, NOWHERE.y);
  await page.waitForTimeout(300);
  await page.screenshot({ path: path.join(OUT, picture.file), clip: picture.clip });
  console.log(`docs/images/${picture.file}`);
}

/** The pictures are taken with the fonts of the kit, not with what shows before they load. */
function fontsReady(page) {
  return page.evaluate(() => document.fonts.ready);
}

async function main() {
  const server = await serveStorybook(PORT);
  const browser = await chromium.launch();
  const context = await browser.newContext({ viewport: WINDOW, deviceScaleFactor: 2 });
  const page = await context.newPage();
  for (const picture of PICTURES) await take(page, picture);
  await browser.close();
  server.close();
}

main();
