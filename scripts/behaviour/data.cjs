// Data: cards, tables, lists to search and select from, tabs, steps, accordion.
// Part of the behaviour tests: see ../behaviour.cjs.
const { expect, story, leftThePage } = require('./harness.cjs');

module.exports = {
  async 'record page: breadcrumbs, tabs by keyboard, pages'(page) {
    await page.goto(story('examples-screens-record-page--default'));
    const crumbs = page.getByRole('navigation', { name: 'Breadcrumbs' });
    await crumbs.waitFor();
    expect(
      'the pages above are links and the current page is text',
      [
        await crumbs.getByRole('link').allInnerTexts(),
        await crumbs.locator('[aria-current="page"]').innerText(),
      ],
      [['Home', 'Applications'], 'A-1024'],
    );

    const tabs = page.getByRole('tab');
    const widths = () => tabs.evaluateAll((all) => all.map((tab) => tab.offsetWidth));
    const widthsBefore = await widths();
    await tabs.first().focus();
    await page.keyboard.press('ArrowRight');
    expect(
      'Right moves to the next tab and shows it at once',
      [
        await page.evaluate(() => document.activeElement.innerText),
        await page.getByRole('tabpanel').getAttribute('aria-labelledby'),
      ],
      ['History', await tabs.nth(1).getAttribute('id')],
    );
    expect('choosing a tab does not change the width of any tab', await widths(), widthsBefore);
    expect(
      'only the chosen tab is in the Tab order',
      await tabs.evaluateAll((all) => all.map((tab) => tab.tabIndex)),
      [-1, 0, -1],
    );

    const pages = page.getByRole('navigation', { name: 'Pages' });
    const previous = pages.getByRole('button', { name: 'Previous' });
    const next = pages.getByRole('button', { name: 'Next' });
    expect(
      'on the first page Previous cannot be pressed',
      await previous.getAttribute('aria-disabled'),
      'true',
    );
    await next.click();
    expect(
      'Next shows the next rows and says the page',
      [
        await page.getByRole('rowheader').allInnerTexts(),
        await pages.getByRole('status').textContent(),
      ],
      [['2026-03-12', '2026-03-10'], 'Page 2 of 3'],
    );
    // By keyboard: Safari does not give the focus to a button that is clicked.
    await next.focus();
    await page.keyboard.press('Enter');
    expect(
      'on the last page Next cannot be pressed, and it keeps the focus',
      [
        await next.getAttribute('aria-disabled'),
        await next.evaluate((el) => el === document.activeElement),
      ],
      ['true', true],
    );
    await next.click({ force: true });
    expect(
      'pressing it again does nothing',
      await pages.getByRole('status').textContent(),
      'Page 3 of 3',
    );

    await tabs.nth(1).focus();
    await page.keyboard.press('End');
    await page.keyboard.press('ArrowRight');
    expect(
      'End goes to the last tab, and Right from there goes round to the first',
      await page.evaluate(() => document.activeElement.innerText),
      'Details',
    );
  },

  async 'steps and character count'(page) {
    await page.goto(story('parts-navigation-stepnavigation--second-step'));
    const steps = page
      .getByRole('list', { name: 'Steps of the application' })
      .getByRole('listitem');
    await steps.first().waitFor();
    expect(
      'each step is read as "Step", its number, its state and its name',
      await steps.evaluateAll((all) => all.map((step) => step.textContent)),
      [
        'Step1DoneYour details',
        'Step2DocumentsIdentity document and bank account',
        'Step3Check',
        'Step4Sent',
      ],
    );
    expect(
      'only the step being worked on is marked as current',
      await steps.evaluateAll((all) => all.map((step) => step.getAttribute('aria-current'))),
      [null, 'step', null, null],
    );

    await page.goto(story('parts-chat-and-ai-composer--with-limit'));
    const box = page.getByRole('textbox');
    const send = page.getByRole('button', { name: 'Send' });
    await box.waitFor();
    expect(
      'within the limit the message can be sent and nothing is announced',
      [await send.getAttribute('aria-disabled'), await page.getByRole('status').textContent()],
      ['false', ''],
    );
    await box.fill('Please tell me about the fee, thank you');
    expect(
      'near the limit screen readers hear how many are left',
      await page.getByRole('status').textContent(),
      '1 characters left',
    );
    await box.fill('Please tell me every step of the online application.');
    expect(
      'over the limit the text is kept, the count says how many too many, and Send is off',
      [
        (await box.inputValue()).length,
        await page.getByRole('status').textContent(),
        await send.getAttribute('aria-disabled'),
      ],
      [52, '12 characters too many', 'true'],
    );
  },

  async 'table sort and tabs in a column'(page) {
    await page.goto(story('parts-data-datatable--sortable'));
    const header = page.getByRole('columnheader', { name: 'Currency' });
    await header.waitFor();
    const names = () => page.getByRole('rowheader').allInnerTexts();
    expect('before any sort no column is marked', await header.getAttribute('aria-sort'), 'none');
    await header.getByRole('button').click();
    expect(
      'the first press sorts upward and says so',
      [await header.getAttribute('aria-sort'), await names()],
      ['ascending', ['Kita Trading', 'Sora Media', 'Hana Tanaka']],
    );
    await header.getByRole('button').click();
    expect(
      'the second press turns it round',
      [await header.getAttribute('aria-sort'), await names()],
      ['descending', ['Hana Tanaka', 'Sora Media', 'Kita Trading']],
    );
    await page.getByRole('columnheader', { name: 'Name' }).getByRole('button').click();
    expect(
      'sorting by another column takes the mark off the first',
      await header.getAttribute('aria-sort'),
      'none',
    );

    await page.goto(story('parts-navigation-tabs--left'));
    const tabs = page.getByRole('tab');
    await tabs.first().focus();
    expect(
      'tabs in a column say so',
      await page.getByRole('tablist').getAttribute('aria-orientation'),
      'vertical',
    );
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('ArrowDown');
    expect(
      'Down moves to the next tab; Right does nothing in a column',
      await page.evaluate(() => document.activeElement.innerText),
      'History',
    );
    const tabBox = await tabs.first().boundingBox();
    const panelBox = await page.getByRole('tabpanel').boundingBox();
    expect(
      'the panel is to the right of the tabs',
      panelBox.x >= tabBox.x + tabBox.width - 1,
      true,
    );
  },

  async 'steps: error, editing, skipped, and a long task that fails'(page) {
    const list = () =>
      page.getByRole('list', { name: 'Steps of the application' }).getByRole('listitem');
    const second = async (id) => {
      await page.goto(story(id));
      await list().first().waitFor();
      return list()
        .nth(1)
        .evaluate((step) => step.textContent);
    };
    expect(
      'a failed step says "Error" after its number',
      await second('parts-navigation-stepnavigation--with-error'),
      'Step2ErrorDocumentsIdentity document and bank account',
    );
    expect(
      'a step being changed says "Editing"',
      await second('parts-navigation-stepnavigation--editing'),
      'Step2EditingDocumentsIdentity document and bank account',
    );
    expect(
      'a step left out says "Skipped"',
      await second('parts-navigation-stepnavigation--skipped'),
      'Step2SkippedDocumentsIdentity document and bank account',
    );

    await page.goto(story('examples-chat-and-ai-long-task--failed'));
    const steps = page.getByRole('list', { name: 'Steps of the draft' }).getByRole('listitem');
    const retry = page.getByRole('button', { name: 'Try again' });
    await retry.waitFor();
    expect(
      'the step that failed is marked, and its tool call shows as failed',
      [
        await steps.nth(2).getByText('Error', { exact: true }).count(),
        await steps.nth(2).getByRole('img', { name: 'Failed' }).count(),
      ],
      [1, 1],
    );
    await retry.click();
    await page.getByText('The draft is ready').waitFor({ timeout: 8000 });
    expect(
      'after "Try again" the task goes on to the end and the mark is gone',
      await steps.getByText('Error', { exact: true }).count(),
      0,
    );
  },

  async 'cards: one height in a row, text cut after its lines, one link'(page) {
    await page.setViewportSize({ width: 700, height: 900 });
    await page.goto(story('parts-data-card--with-thumbnails'));
    const cards = page.getByRole('listitem');
    await cards.first().waitFor();
    const heights = await cards.evaluateAll((all) => all.map((card) => card.offsetHeight));
    expect(
      'two cards with very different text, side by side, are the same height',
      [heights.length, heights[0] === heights[1], heights[2] === heights[3]],
      [4, true, true],
    );
    const sizes = (selector) =>
      cards.evaluateAll(
        (all, inner) => all.map((card) => getComputedStyle(card.querySelector(inner)).fontSize),
        selector,
      );
    const titleSizes = await sizes('h3 > span');
    const descriptionSizes = await sizes('p');
    expect(
      'every title of the grid is the same size, and so is every description',
      [new Set(titleSizes).size, new Set(descriptionSizes).size],
      [1, 1],
    );
    expect(
      'the sizes follow the width of the card, between 17 and 20px and between 14 and 16px',
      [
        parseFloat(titleSizes[0]) >= 17,
        parseFloat(titleSizes[0]) <= 20,
        parseFloat(descriptionSizes[0]) >= 14,
        parseFloat(descriptionSizes[0]) <= 16,
      ],
      [true, true, true, true],
    );
    await page.setViewportSize({ width: 1100, height: 900 });
    const wider = await sizes('h3 > span');
    await page.setViewportSize({ width: 700, height: 900 });
    const narrower = await sizes('h3 > span');
    expect(
      'a narrower card sets its title smaller, with no script',
      parseFloat(narrower[0]) < parseFloat(wider[0]),
      true,
    );
    const cut = (selector) =>
      cards.evaluateAll(
        (all, inner) =>
          all.map((card) => {
            const el = card.querySelector(inner);
            return el.scrollHeight > el.clientHeight + 1;
          }),
        selector,
      );
    const gaps = await cards.evaluateAll((all) =>
      all.map((card) => {
        const title = card.querySelector('h3').getBoundingClientRect();
        const description = card.querySelector('p').getBoundingClientRect();
        return Math.round(description.top - title.bottom);
      }),
    );
    expect(
      'the description starts right under the title, whether the title has one line or two',
      new Set(gaps).size,
      1,
    );
    const lineCounts = await cards.evaluateAll((all) =>
      all.map((card) => {
        const text = card.querySelector('p');
        return Math.round(text.clientHeight / parseFloat(getComputedStyle(text).lineHeight));
      }),
    );
    const cuts = await cut('p');
    expect(
      'short descriptions are whole; a long one shows three lines and is cut off',
      [cuts[0], cuts[2], cuts[3], lineCounts[3]],
      [false, false, true, 3],
    );
    expect(
      'the whole of a text that was cut is kept in its title',
      (await cards.nth(3).locator('p').getAttribute('title')).endsWith('before the deadline.'),
      true,
    );
    const shapes = await cards.first().evaluate((card) =>
      [...card.firstElementChild.children].map((part) => {
        const box = part.getBoundingClientRect();
        return Math.round((box.width / box.height) * 10) / 10;
      }),
    );
    expect(
      'the picture is a golden rectangle, and the words have at least as much',
      [shapes[0], shapes[1] <= 1.6],
      [1.6, true],
    );
    const body = cards.nth(3).locator(':scope > div > div').last();
    const tagRow = body.locator(':scope > div').last();
    const tags = tagRow.locator(':scope > span');
    const tagTexts = await tags.allInnerTexts();
    const shownTags = tagTexts.length - 1;
    expect(
      'five tags do not fit: those that do are on one line, followed by a count of the rest',
      [
        await tags.evaluateAll(
          (all) => new Set(all.map((tag) => Math.round(tag.getBoundingClientRect().top))).size,
        ),
        tagTexts[tagTexts.length - 1].startsWith(`+${5 - shownTags}`),
        shownTags < 5,
      ],
      [1, true, true],
    );
    // What the count stands for is in its tooltip: see the test of the tooltip below.
    expect(
      'a card is one link, named by its title',
      await cards.nth(2).getByRole('link').allInnerTexts(),
      ['Fee table'],
    );
    const box = await cards.nth(2).boundingBox();
    await page.mouse.click(box.x + box.width - 12, box.y + 40);
    await page
      .waitForFunction(() => window.location.hash === '#fees', null, { timeout: 2000 })
      .catch(() => {});
    expect('pressing anywhere on the card follows the link', new URL(page.url()).hash, '#fees');
  },

  async 'cards: a card that leads somewhere answers the pointer'(page) {
    await page.setViewportSize({ width: 1100, height: 900 });
    await page.goto(story('parts-data-card--with-thumbnails'));
    const card = page.locator('ul > li:has(a)').first();
    await card.waitFor();
    const look = () =>
      card.evaluate((el) => {
        const style = getComputedStyle(el);
        return [style.outlineStyle, style.outlineWidth, style.backgroundColor];
      });
    const [, , white] = await look();

    // The ground changes over the length of `vars.motion.change`.
    const changed = () => page.waitForTimeout(250);
    await card.hover();
    await changed();
    const [line, width, grey] = await look();
    expect('pointed at: a line of 2px around the card', [line, width], ['solid', '2px']);
    expect('and another ground than at rest', grey !== white, true);

    await page.mouse.down();
    await changed();
    const [, , pressed] = await look();
    await page.mouse.move(0, 0);
    await page.mouse.up();
    expect('pressed: another ground again', pressed !== grey, true);
  },

  async 'cards: the count of hidden tags names them in a tooltip'(page) {
    await page.setViewportSize({ width: 1100, height: 900 });
    await page.goto(story('parts-data-card--with-thumbnails'));
    const card = page.locator('ul > li:has(a)').nth(3);
    const more = card.getByRole('button');
    const tip = card.getByRole('tooltip');
    await more.waitFor();
    expect('no tooltip before it is pointed at', await tip.isVisible(), false);

    await more.hover();
    expect(
      'pointed at, it names the hidden tags',
      await tip.innerText(),
      'Small businesses, Guide, Fees',
    );
    const inside = await tip.evaluate((el) => {
      const box = el.getBoundingClientRect();
      const around = el.closest('li').getBoundingClientRect();
      return [box.left >= around.left, box.right <= around.right, box.top >= around.top];
    });
    expect('the tooltip stays inside the card', inside, [true, true, true]);

    await page.mouse.move(0, 0);
    await leftThePage(page, tip);
    expect('and goes when the pointer leaves', await tip.isVisible(), false);

    const focused = () => page.evaluate(() => document.activeElement.textContent);
    await more.focus();
    expect('it can be focused, and shows then too', await tip.isVisible(), true);
    expect('read as a count', await focused(), '+33 more');
    await page.keyboard.press('Escape');
    await leftThePage(page, tip);
    expect('Esc closes it', await tip.isVisible(), false);

    const before = page.url();
    await more.click();
    expect('pressing it does not follow the link of the card', page.url(), before);
  },

  async 'cards lying: picture beside the words, standing up when narrow'(page) {
    await page.setViewportSize({ width: 800, height: 900 });
    await page.goto(story('parts-data-card--horizontal'));
    const cards = page.getByRole('listitem');
    await cards.first().waitFor();
    const parts = () =>
      cards.first().evaluate((card) =>
        [...card.firstElementChild.children].map((part) => {
          const box = part.getBoundingClientRect();
          return {
            left: Math.round(box.left),
            top: Math.round(box.top),
            width: box.width,
            height: Math.round(box.height),
          };
        }),
      );
    const [picture, words] = await parts();
    expect(
      'the picture is at the left of the words, and both are the same height',
      [picture.left < words.left, picture.top === words.top, picture.height === words.height],
      [true, true, true],
    );
    expect(
      'the width is divided 38% to 62%, the golden section',
      Math.round((picture.width / (picture.width + words.width)) * 100),
      38,
    );
    const lowest = await cards.evaluateAll((all) =>
      all.map((card) => card.offsetHeight >= Math.floor((card.offsetWidth * 0.382) / 1.618)),
    );
    expect(
      'a lying card with few words is still as tall as the golden shape of its picture',
      lowest.includes(false),
      false,
    );
    await page.setViewportSize({ width: 1100, height: 900 });
    await page.waitForTimeout(300);
    const heights = await cards.evaluateAll((all) => all.map((card) => card.offsetHeight));
    expect(
      'two lying cards side by side are the same height',
      [heights[0] === heights[1], heights[2] === heights[3]],
      [true, true],
    );
    await page.setViewportSize({ width: 800, height: 900 });
    await page.waitForTimeout(300);

    await page.setViewportSize({ width: 375, height: 900 });
    await page.waitForTimeout(300);
    const [picturePhone, wordsPhone] = await parts();
    expect(
      'on a phone the card still lies, so the list stays short',
      [picturePhone.left < wordsPhone.left, picturePhone.height === wordsPhone.height],
      [true, true],
    );
    expect('and it is lower than it is wide', picturePhone.height < 200, true);
    const more = page.getByRole('button').first();
    const reach = await more.evaluate((button) => {
      const cover = getComputedStyle(button, '::after');
      return [parseFloat(cover.width) >= 44, parseFloat(cover.height) >= 44];
    });
    expect('the count of hidden tags can be touched over 44px', reach, [true, true]);

    await page.setViewportSize({ width: 300, height: 900 });
    await page.waitForTimeout(300);
    const [pictureNarrow, wordsNarrow] = await parts();
    expect(
      'a card too narrow to lie stands up: the picture above the words',
      [pictureNarrow.left === wordsNarrow.left, pictureNarrow.top < wordsNarrow.top],
      [true, true],
    );
  },

  async 'cards lying, one to a row: each as wide as the grid'(page) {
    await page.setViewportSize({ width: 1300, height: 900 });
    await page.goto(story('parts-data-card--horizontal-full-width'));
    const cards = page.getByRole('listitem');
    await cards.first().waitFor();
    const widths = await cards.evaluateAll((all) =>
      all.map((card) => [card.offsetWidth, card.parentElement.clientWidth, card.offsetLeft]),
    );
    expect(
      'every card is as wide as the grid',
      widths.every(([card, grid]) => card === grid),
      true,
    );
    expect('and they are one under the other', new Set(widths.map(([, , left]) => left)).size, 1);
    const heights = await cards.evaluateAll((all) => all.map((card) => card.offsetHeight));
    expect('all the same height', new Set(heights).size, 1);
  },

  async 'cards: changed while shown, they look as if loaded that way'(page) {
    const id = 'parts-data-card--with-thumbnails';
    // What decides the look of a card: its size, the size of its texts, the lines and tags shown.
    const look = (target) =>
      target.locator('ul > li:has(a)').evaluateAll((cards) =>
        cards.map((card) => {
          const title = card.querySelector('a').parentElement;
          const words = card.querySelector('p');
          return [
            card.offsetWidth,
            card.offsetHeight,
            getComputedStyle(title).fontSize,
            getComputedStyle(words).fontSize,
            Math.round(words.getBoundingClientRect().height),
            card.querySelectorAll('[data-cut] ~ *, li').length,
          ].join(' ');
        }),
      );
    const change = async (updatedArgs) => {
      await page.evaluate(
        ([storyId, args]) =>
          window.__STORYBOOK_ADDONS_CHANNEL__.emit('updateStoryArgs', {
            storyId,
            updatedArgs: args,
          }),
        [id, updatedArgs],
      );
      await page.waitForTimeout(600);
    };
    const loaded = async (args) => {
      const context = await page.context().browser().newContext();
      const other = await context.newPage();
      await other.setViewportSize({ width: 1100, height: 900 });
      await other.goto(`${story(id)}&args=${args}`);
      await other.locator('ul > li:has(a)').first().waitFor();
      await other.waitForTimeout(600);
      const found = await look(other);
      await context.close();
      return found;
    };

    await page.setViewportSize({ width: 1100, height: 900 });
    await page.goto(story(id));
    await page.locator('ul > li:has(a)').first().waitFor();

    await change({ orientation: 'horizontal' });
    expect('laid down', await look(page), await loaded('orientation:horizontal'));
    await change({ thumbnails: false });
    expect(
      'then without pictures',
      await look(page),
      await loaded('orientation:horizontal;thumbnails:!false'),
    );
    await change({ orientation: 'vertical' });
    expect('then stood up again', await look(page), await loaded('thumbnails:!false'));
    await change({ thumbnails: true });
    expect('then with pictures again', await look(page), await loaded(''));

    for (const width of [700, 420, 1300, 1100]) {
      await page.setViewportSize({ width, height: 900 });
      await page.waitForTimeout(400);
    }
    expect('and after the window was narrowed and widened', await look(page), await loaded(''));
  },

  async 'list: searching and filtering narrow the rows, and say how many are left'(page) {
    await page.goto(story('examples-screens-list-to-search-and-select--nothing-selected'));
    const rows = page.locator('#storybook-root tbody tr');
    const result = page.getByRole('group', { name: 'Filter applications' }).getByRole('status');
    await rows.first().waitFor();
    expect(
      'five rows at first',
      [await rows.count(), await result.innerText()],
      [5, 'Applications: 5 / 5'],
    );

    await page.getByRole('searchbox', { name: 'Search applications' }).fill('kita');
    expect(
      'typing narrows them',
      [await rows.count(), await result.innerText()],
      [2, 'Applications: 2 / 5'],
    );

    await page.getByRole('combobox', { name: 'State' }).selectOption('review');
    expect('a filter narrows them too', await rows.count(), 2);
    await page.getByRole('combobox', { name: 'State' }).selectOption('done');
    expect(
      'to none when nothing matches',
      [await rows.count(), await result.innerText()],
      [0, 'Applications: 0 / 5'],
    );

    await page.getByRole('button', { name: 'Clear filters' }).click();
    expect(
      'Clear filters puts the search and the filter back',
      [
        await rows.count(),
        await page.getByRole('searchbox').inputValue(),
        await page.getByRole('combobox', { name: 'State' }).inputValue(),
      ],
      [5, '', 'all'],
    );
  },

  async 'list: rows are selected one by one or all at once, and the bar counts them'(page) {
    await page.goto(story('examples-screens-list-to-search-and-select--nothing-selected'));
    const bar = page.getByRole('group', { name: 'Selected rows' });
    const all = page.getByRole('checkbox', { name: 'Select all rows' });
    const one = page.getByRole('checkbox', { name: 'Select Kita Trading' });
    await one.waitFor();
    const top = () =>
      page
        .locator('#storybook-root table')
        .evaluate((table) => Math.round(table.getBoundingClientRect().top));
    const before = await top();
    expect(
      'nothing selected: the bar says how to begin, and has no buttons',
      [await bar.innerText(), await bar.getByRole('button').count()],
      ['Select rows to do something with several at once.', 0],
    );

    await one.check();
    expect('one row selected', await bar.locator('p').innerText(), '1 selected');
    expect(
      'the box in the header shows a dash',
      await all.evaluate((box) => box.indeterminate),
      true,
    );
    expect('the table did not move', await top(), before);
    expect('the things to do with them show', await bar.getByRole('button').allInnerTexts(), [
      'Download',
      'Delete',
      'Clear selection',
    ]);

    await all.check();
    expect(
      'the box in the header selects every row',
      await bar.locator('p').innerText(),
      '5 selected',
    );

    await page.getByRole('searchbox').fill('sora');
    expect(
      'a selected row stays selected while a filter hides it',
      await bar.locator('p').innerText(),
      '5 selected',
    );
    await page.getByRole('checkbox', { name: 'Select all rows' }).uncheck();
    expect(
      'the box in the header only answers for the rows that show',
      await bar.locator('p').innerText(),
      '4 selected',
    );

    await bar.getByRole('button', { name: 'Clear selection' }).click();
    expect('Clear selection empties it', await bar.getByRole('button').count(), 0);
    expect(
      'the button that was pressed is gone: the focus goes to the bar, not back to the top of the page',
      await bar.evaluate((group) => group === document.activeElement),
      true,
    );

    await page.getByRole('searchbox').fill('no such applicant');
    expect(
      'with no rows to select, the box in the header says it cannot be used',
      [
        await page.locator('#storybook-root tbody tr').count(),
        await page.getByRole('checkbox', { name: 'Select all rows' }).getAttribute('aria-disabled'),
      ],
      [0, 'true'],
    );
  },

  async 'state kept by the app: an item it keeps closed, a chosen tab it takes away'(page) {
    await page.goto(story('guides-state-kept-by-the-app--default'));
    const item = page.locator('details').first();
    const asked = page.locator('output');
    await item.locator('summary').click();
    expect(
      'an accordion item the app keeps closed asks once, and stays closed',
      [(await asked.innerText()).trim(), await item.evaluate((details) => details.open)],
      ['Times pressed: 1', false],
    );
    await item.locator('summary').focus();
    await page.keyboard.press('Enter');
    expect(
      'pressed again with the keyboard: asks again, still closed',
      [(await asked.innerText()).trim(), await item.evaluate((details) => details.open)],
      ['Times pressed: 2', false],
    );

    const tabs = page.getByRole('tab');
    const chosen = () =>
      tabs.evaluateAll((all) =>
        all
          .filter((tab) => tab.getAttribute('aria-selected') === 'true')
          .map((tab) => tab.innerText),
      );
    expect('the History tab shows at first', await chosen(), ['History']);
    await page.getByRole('button', { name: 'Delete' }).click();
    expect(
      'the chosen tab is taken away: the first tab shows, with its panel',
      [await chosen(), await page.getByRole('tabpanel').count()],
      [['Details'], 1],
    );
    expect(
      'and one tab can still be reached with Tab',
      await tabs.evaluateAll((all) => all.filter((tab) => tab.tabIndex === 0).length),
      1,
    );
    await tabs.first().focus();
    await page.keyboard.press('ArrowRight');
    expect('the arrows move on from it', await chosen(), ['Files']);
  },

  async 'accordion: opens and closes, several at once, or one at a time by name'(page) {
    await page.goto(story('parts-data-accordion--default'));
    const items = page.locator('#storybook-root details');
    const heading = (name) => page.getByRole('heading', { level: 3, name });
    await items.first().waitFor();
    const open = () => items.evaluateAll((all) => all.map((item) => item.open));
    expect('the first item starts open', await open(), [true, false, false]);

    await heading('What documents do I need?').click();
    expect('another one opens beside it', await open(), [true, true, false]);
    expect(
      'what opened can be read',
      await page.getByText('An identity document, your bank account details').isVisible(),
      true,
    );
    await heading('Who can apply?').click();
    expect('a press on an open one closes it', await open(), [false, true, false]);

    await page.locator('#storybook-root summary').nth(2).focus();
    await page.keyboard.press('Enter');
    expect('the keyboard opens one too', await open(), [false, true, true]);

    await page.goto(story('parts-data-accordion--one-at-a-time'));
    await items.first().waitFor();
    await heading('How long does it take?').click();
    expect('with the same name, opening one closes the others', await open(), [false, false, true]);
  },
};
