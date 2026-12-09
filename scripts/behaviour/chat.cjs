// Conversations: chat, the assistant, agents, sources and suggestions.
// Part of the behaviour tests: see ../behaviour.cjs.
const { canReadClipboard } = require('../lib/browser.cjs');
const { expect, story, leftThePage } = require('./harness.cjs');

module.exports = {
  async 'chat and assistant: send, new line, stop, copy'(page) {
    await page.goto(story('examples-chat-and-ai-chat--default'));
    const log = page.getByRole('log', { name: 'Messages' });
    const box = page.getByRole('textbox', { name: 'Message' });
    await box.waitFor();
    await box.press('Enter');
    expect('Enter on an empty box sends nothing', await log.locator('li').count(), 2);
    // Typing Japanese: Enter confirms the conversion and must not send what is half written.
    await box.fill('にほんご');
    await box.evaluate((el) => {
      const confirming = new KeyboardEvent('keydown', {
        key: 'Enter',
        isComposing: true,
        bubbles: true,
        cancelable: true,
      });
      el.dispatchEvent(confirming);
    });
    expect(
      'Enter that confirms Japanese input does not send',
      [await log.locator('li').count(), await box.inputValue()],
      [2, 'にほんご'],
    );

    // Safari says the composition is over one key too early: the Enter that confirms it then
    // arrives as key code 229, the code every key has while an input method is at work.
    await box.evaluate((el) => {
      const confirming = new KeyboardEvent('keydown', {
        key: 'Enter',
        keyCode: 229,
        bubbles: true,
        cancelable: true,
      });
      el.dispatchEvent(confirming);
    });
    expect(
      'nor does it in Safari, where that Enter is only known by its key code',
      [await log.locator('li').count(), await box.inputValue()],
      [2, 'にほんご'],
    );

    await box.fill('First line');
    await box.press('Shift+Enter');
    await box.pressSequentially('second line');
    expect('Shift+Enter starts a new line', await box.inputValue(), 'First line\nsecond line');
    await box.press('Enter');
    expect(
      'Enter sends and empties the box',
      [await log.locator('li').nth(2).innerText(), await box.inputValue()],
      ['You\n9:07\n\nFirst line\nsecond line', ''],
    );
    await log
      .locator('li')
      .nth(3)
      .getByText(/I will/)
      .waitFor({ timeout: 4000 });
    expect('the reply is added to the log', await log.locator('li').count(), 4);

    await page.goto(story('examples-chat-and-ai-assistant--with-tools'));
    const answerLog = page.getByRole('log');
    await page.getByRole('button', { name: 'How do I apply?' }).click();
    const stop = page.getByRole('button', { name: 'Stop' });
    await stop.waitFor();
    expect(
      'a spinner shows while nothing has arrived yet',
      await answerLog.getByRole('status').first().innerText(),
      'Writing the answer',
    );
    await answerLog.locator('summary').first().waitFor();
    expect(
      'then the first tool call shows as running, and the waiting spinner is gone',
      await answerLog.getByRole('status').allInnerTexts(),
      ['Running'],
    );
    await page.getByText('Calculating the fee').waitFor({ timeout: 6000 });
    expect(
      'the steps appear in the order they happen',
      await answerLog.locator('summary, p').allInnerTexts(),
      [
        'You',
        'Assistant',
        'Searching the application guide',
        'I found the steps. I will check the fee as well.',
        'Running\nCalculating the fee', // the spinner's word for screen readers, then the name
      ],
    );
    expect(
      'the finished tool call is marked done, the current one running',
      [
        await answerLog.getByRole('img', { name: 'Done' }).count(),
        await answerLog.locator('summary').getByRole('status').count(),
      ],
      [1, 1],
    );
    // Counts the requests that are cancelled from here on.
    await page.evaluate(() => {
      window.cancelled = 0;
      const cancel = AbortController.prototype.abort;
      AbortController.prototype.abort = function countAndCancel(reason) {
        window.cancelled += 1;
        return cancel.call(this, reason);
      };
    });
    await stop.click();
    expect(
      'Stop cancels the request itself (its signal), so the backend can stop working too',
      await page.evaluate(() => window.cancelled),
      1,
    );
    expect(
      'Stop ends the answer and Send comes back',
      [await stop.count(), await page.getByRole('button', { name: 'Send' }).count()],
      [0, 1],
    );
    expect(
      'a tool that was running when it stopped is marked failed',
      await answerLog.getByRole('img', { name: 'Failed' }).count(),
      1,
    );

    await page.goto(story('examples-chat-and-ai-assistant--without-tools'));
    await page.getByRole('button', { name: 'How do I apply?' }).click();
    await page.getByRole('button', { name: 'Copy the answer' }).waitFor({ timeout: 6000 });
    expect('without tools there is no tool call', await page.locator('details').count(), 0);
    await page.getByRole('button', { name: 'Copy the answer' }).click();
    expect('copying says so', await page.getByText('Copied.').count(), 1);
  },

  async 'sources: citation, score, correction'(page) {
    await page.goto(story('examples-chat-and-ai-answer-with-sources--default'));
    const mark = page.getByRole('link', { name: 'Source 2' });
    await mark.waitFor();
    await mark.click();
    expect('a citation mark jumps to its source', new URL(page.url()).hash, '#source-2');
    expect(
      'the score is read as words and a number',
      await page.locator('#source-1').getByText('Similarity').innerText(),
      'Similarity 92%',
    );
    expect(
      'a correction marks what is removed and what is added',
      [await page.locator('del').allTextContents(), await page.locator('ins').allTextContents()],
      [['Removed: until'], ['Added: by', 'Added: , 14 March']],
    );
    expect(
      'the matching words of a passage are a <mark>',
      await page.locator('#source-1 mark').innerText(),
      'Write the deadline as a date.',
    );
  },

  async 'conversation list: groups, menu by keyboard, rename, delete'(page) {
    await page.goto(story('examples-chat-and-ai-conversation-list--default'));
    const list = page.getByRole('group', { name: 'Conversations' });
    await list.waitFor();
    expect(
      'the conversations are grouped by period, newest first',
      await list.locator('h3').allInnerTexts(),
      ['Today', 'Yesterday', 'Last 7 days', 'Earlier'],
    );
    expect(
      'the current conversation is marked',
      await list.locator('[aria-current="page"]').innerText(),
      'How to apply online',
    );

    const button = page.getByRole('button', { name: 'Actions for Fee for a standard application' });
    await button.focus();
    await page.keyboard.press('ArrowDown');
    const menu = page.getByRole('menu');
    await menu.waitFor();
    expect(
      'Arrow Down opens the menu on its first action',
      await page.evaluate(() => document.activeElement.innerText),
      'Rename',
    );
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('ArrowDown');
    expect(
      'the arrows go round',
      await page.evaluate(() => document.activeElement.innerText),
      'Rename',
    );
    await page.keyboard.press('Escape');
    await leftThePage(page, menu);
    expect(
      'Esc closes it and gives the focus back to the button',
      [await menu.count(), await button.evaluate((el) => el === document.activeElement)],
      [0, true],
    );

    await button.click();
    await page.getByRole('menuitem', { name: 'Rename' }).click();
    await page.getByLabel('Title').fill('Fees');
    await page.getByRole('button', { name: 'Save' }).click();
    expect('renaming changes the row', await list.getByRole('link', { name: 'Fees' }).count(), 1);

    await page.getByRole('button', { name: 'Actions for Fees' }).click();
    await page.getByRole('menuitem', { name: 'Delete' }).click();
    await page.getByRole('dialog').getByRole('button', { name: 'Delete' }).click();
    expect('deleting asks first, then removes the row', await list.getByRole('link').count(), 4);

    await button
      .page()
      .getByRole('button', { name: /^Actions for How/ })
      .click();
    await page.getByRole('heading', { level: 1 }).click();
    await leftThePage(page);
    expect('a press outside closes the menu', await menu.count(), 0);
  },

  async 'conversation list: renaming with Enter and Esc, and where the focus goes after'(page) {
    await page.goto(story('examples-chat-and-ai-conversation-list--default'));
    const list = page.getByRole('group', { name: 'Conversations' });
    const focusedName = () =>
      page.evaluate(() => {
        const element = document.activeElement;
        return element.getAttribute('aria-label') ?? element.tagName;
      });
    const first = list.getByRole('button', { name: /^Actions for/ }).first();
    const firstName = await first.getAttribute('aria-label');

    await first.click();
    await page.getByRole('menuitem', { name: 'Rename' }).click();
    const title = page.getByLabel('Title');
    expect(
      'the dialog opens with the focus in the box to type in',
      await title.evaluate((el) => el === document.activeElement),
      true,
    );
    await title.fill('Something else');
    await page.keyboard.press('Escape');
    expect(
      'Esc leaves the name as it was, and the focus goes back to the button of that row',
      [await list.getByRole('link', { name: 'Something else' }).count(), await focusedName()],
      [0, firstName],
    );

    await first.click();
    await page.getByRole('menuitem', { name: 'Rename' }).click();
    await title.fill('Fees');
    await page.keyboard.press('Enter');
    expect(
      'Enter in the box saves, as the Save button does',
      [
        await list.getByRole('link', { name: 'Fees' }).count(),
        await page.locator('dialog[open]').count(),
      ],
      [1, 0],
    );
    expect(
      'and the focus goes back to the button of that row',
      await focusedName(),
      'Actions for Fees',
    );

    await page.getByRole('button', { name: 'Actions for Fees' }).click();
    await page.getByRole('menuitem', { name: 'Delete' }).click();
    await page.getByRole('dialog').getByRole('button', { name: 'Delete' }).click();
    await page.waitForFunction(() => document.querySelector('dialog[open]') === null);
    expect(
      'after deleting, the row and its button are gone: the focus goes to the list',
      await focusedName(),
      'Conversations',
    );
  },

  async 'document review: marks lead to findings, the bar counts what is dealt with'(page) {
    await page.setViewportSize({ width: 1280, height: 700 });
    await page.goto(story('examples-chat-and-ai-document-review--nothing-handled'));
    const mark = page.getByRole('link', { name: /Finding 3/ });
    await mark.waitFor();
    expect(
      'a mark in the text is a link that says its number, how much it weighs, and the words',
      // The words as they are in the page: browsers differ in the spaces they show between them.
      (await mark.textContent()).replace(/\s+/g, ' ').trim(),
      '3Finding 3, Recommended: building work 400,000 yen.',
    );
    await mark.click();
    expect(
      'it leads to the finding of the same number, which scrolls into view',
      [
        new URL(page.url()).hash,
        await page.locator('#finding-3').evaluate((card) => {
          const box = card.getBoundingClientRect();
          return box.top >= 0 && box.top < window.innerHeight;
        }),
      ],
      ['#finding-3', true],
    );
    const edges = (selector) =>
      page
        .locator(selector)
        .first()
        .evaluate((element) => {
          const box = element.getBoundingClientRect();
          return { top: Math.round(box.top), bottom: Math.round(box.bottom) };
        });
    const header = await edges('header');
    const panelTitle = await edges('aside h2');
    const panel = await edges('aside');
    const barTop = await page
      .getByRole('progressbar', { name: 'Handled' })
      .evaluate((bar) => Math.round(bar.parentElement.parentElement.getBoundingClientRect().top));
    expect(
      'the panel has scrolled to it, and its title is still in view under the header',
      panelTitle.top >= header.bottom,
      true,
    );
    expect(
      'the panel ends where the bar at the bottom begins: none of it is behind the bar',
      panel.bottom <= barTop,
      true,
    );
    expect(
      'a finding says its severity in a word, not by colour alone',
      await page.locator('#finding-1').getByText('Required', { exact: true }).count(),
      1,
    );

    const bar = page.getByRole('progressbar', { name: 'Handled' });
    const confirm = page.getByRole('button', { name: /Required findings left|Confirm/ });
    expect(
      'at first nothing is dealt with, and the button says what is left instead of only being grey',
      [
        await bar.getAttribute('aria-valuenow'),
        await confirm.innerText(),
        await confirm.getAttribute('aria-disabled'),
      ],
      ['0', 'Required findings left: 2', 'true'],
    );
    const stays = () =>
      confirm.evaluate((button) => {
        const box = button.getBoundingClientRect();
        return box.bottom <= window.innerHeight && box.top >= window.innerHeight - 120;
      });
    expect('the bar is at the bottom of the window', await stays(), true);
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    expect('and stays there when the page is scrolled', await stays(), true);

    await page.locator('#finding-1').getByRole('checkbox', { name: 'Handled' }).check();
    await page.locator('#finding-2').getByRole('checkbox', { name: 'Handled' }).check();
    expect(
      'with every required finding dealt with the count has moved and the button can be pressed',
      [
        await bar.getAttribute('aria-valuenow'),
        await confirm.innerText(),
        await confirm.getAttribute('aria-disabled'),
      ],
      ['2', 'Confirm', 'false'],
    );

    // On a phone the findings are under the document, and the header stays at the top.
    await page.setViewportSize({ width: 375, height: 667 });
    await page.getByRole('link', { name: /Finding 1/ }).click();
    const phoneHeader = await edges('header');
    const jumpedTo = await edges('#finding-1');
    expect(
      'on a phone a finding that is jumped to stops under the header, not behind it',
      jumpedTo.top >= phoneHeader.bottom,
      true,
    );
    await page.getByRole('checkbox', { name: 'Handled' }).last().focus();
    const focusedBox = await page.evaluate(() => {
      const box = document.activeElement.getBoundingClientRect();
      const bar = document.querySelector('[role="progressbar"]').parentElement.parentElement;
      return box.bottom <= bar.getBoundingClientRect().top;
    });
    expect('what takes the focus is not hidden behind the bar at the bottom', focusedBox, true);
    await page.setViewportSize({ width: 1280, height: 700 });

    await page.getByRole('radio', { name: 'Findings only' }).check();
    expect(
      'Findings only hides the reasons',
      await page.getByText('The purpose and the budget of an application must agree.').count(),
      0,
    );
  },

  async 'suggestion: the focus stays in the row when its buttons change'(page) {
    await page.goto(story('parts-chat-and-ai-suggestion--pending'));
    const first = page.getByRole('listitem').first();
    const inRow = () => first.evaluate((row) => row.contains(document.activeElement));
    const focused = () => page.evaluate(() => document.activeElement.innerText);

    await first.getByRole('button', { name: 'Apply' }).focus();
    await page.keyboard.press('Enter');
    expect(
      'Apply is replaced by Undo: the focus goes to Undo, not back to the top of the page',
      [await inRow(), await focused()],
      [true, 'Undo'],
    );
    await page.keyboard.press('Enter');
    expect(
      'Undo straight away, while the words are still moving, brings the suggestion back whole',
      [
        await first.getByRole('button', { name: 'Apply' }).count(),
        (await first.locator('del').count()) > 0,
        await inRow(),
      ],
      [1, true, true],
    );
    await page.keyboard.press('Enter');
    await page.waitForTimeout(500);
    expect(
      'and it can be applied again',
      [await first.getByRole('status').innerText(), await first.locator('del, ins').count()],
      ['Applied', 0],
    );
  },

  async 'suggestion: apply, dismiss, undo'(page) {
    await page.goto(story('parts-chat-and-ai-suggestion--pending'));
    const items = page.getByRole('list', { name: 'Suggestions' }).getByRole('listitem');
    await items.first().waitFor();
    const first = items.nth(0);
    const second = items.nth(1);
    // In whole pixels: browsers differ by a part of one when the text of a row changes.
    const heightOf = async (row) => Math.round((await row.boundingBox()).height);
    const heightBefore = await heightOf(first);

    const moving = () =>
      page.evaluate(
        () =>
          document
            .getAnimations()
            .filter((animation) => animation.effect.getComputedTiming().iterations !== Infinity)
            .filter((animation) => animation.playState === 'running').length,
      );
    await page.waitForTimeout(150);
    expect('nothing plays its entrance when the page opens', await moving(), 0);

    await first.getByRole('button', { name: 'Apply' }).click();
    expect(
      'applying replaces the buttons with the outcome, and the row keeps its height',
      [
        await first.getByRole('status').innerText(),
        await first.getByRole('button', { name: 'Apply' }).count(),
        await heightOf(first),
      ],
      ['Applied', 0, heightBefore],
    );
    // What was taken out shrinks out of the sentence over `vars.motion.follow`.
    expect(
      'right after applying, the words taken out are still on their way out',
      await first.locator('p > span[aria-hidden="true"]').first().isVisible(),
      true,
    );
    await page.waitForTimeout(500);
    expect(
      'once applied it shows the new text without the marks of a change',
      [await first.locator('del, ins').count(), await first.locator('p').first().innerText()],
      [0, 'Please submit the form by Friday, 14 March.'],
    );
    expect(
      'the other suggestion still waits',
      await second.getByRole('button', { name: 'Dismiss' }).count(),
      1,
    );
    await second.getByRole('button', { name: 'Dismiss' }).click();
    expect('dismissing says so', await second.getByRole('status').innerText(), 'Dismissed');
    await first.getByRole('button', { name: 'Undo' }).click();
    expect(
      'Undo brings the buttons back',
      await first.getByRole('button', { name: 'Apply' }).count(),
      1,
    );
  },

  async 'long task and usage meter'(page) {
    await page.goto(story('examples-chat-and-ai-long-task--not-started'));
    const steps = page.getByRole('list', { name: 'Steps of the draft' }).getByRole('listitem');
    const current = () =>
      steps.evaluateAll((all) => all.findIndex((step) => step.getAttribute('aria-current')));
    const meter = page.getByRole('meter', { name: 'Tokens used by this task' });
    await meter.waitFor();
    expect(
      'before the start the first step is current and nothing is used',
      [await current(), await meter.getAttribute('aria-valuenow')],
      [0, '0'],
    );
    await page.getByRole('button', { name: 'Start writing' }).click();
    await page.getByText('This takes about 15 minutes').waitFor();
    await page.getByText('Listing the requirements').waitFor({ timeout: 4000 });
    expect(
      'the tool calls of the step show under it: the finished one, then the running one',
      await steps.nth(0).getByRole('status').allInnerTexts(),
      ['Running'],
    );
    await page.getByText('The draft is ready').waitFor({ timeout: 12000 });
    expect(
      'at the end every step is done, none is current, and the cost has added up',
      [
        await current(),
        await steps.getByText('Done').count(),
        await meter.getAttribute('aria-valuenow'),
      ],
      [-1, 4, '175000'],
    );

    await page.goto(story('parts-feedback-usagemeter--over-the-limit'));
    const over = page.getByRole('meter', { name: 'Tokens this month' });
    await over.waitFor();
    expect(
      'over the limit the meter says so in words',
      await over.getAttribute('aria-valuetext'),
      '107% used. The limit is reached.',
    );
  },

  async 'assistant: a word of an answer draws only its own turn again'(page) {
    // Counts how often each component function runs, the way the React developer tools do.
    await page.addInitScript(() => {
      window.renders = {};
      const nameOf = (fiber) => {
        const type = fiber.type;
        if (!type) return null;
        if (typeof type === 'string') return null;
        return type.displayName || type.name || (type.type && type.type.name) || null;
      };
      const walk = (first) => {
        for (let fiber = first; fiber; fiber = fiber.sibling) {
          const name = nameOf(fiber);
          // flags & 1: this component ran in this commit.
          const ran = name && fiber.flags & 1;
          if (ran) window.renders[name] = (window.renders[name] || 0) + 1;
          // Nothing under it was drawn again when its children are the very ones of last time.
          const skipped = fiber.alternate && fiber.child === fiber.alternate.child;
          const goesOn = fiber.child && !skipped;
          if (goesOn) walk(fiber.child);
        }
      };
      window.__REACT_DEVTOOLS_GLOBAL_HOOK__ = {
        supportsFiber: true,
        renderers: new Map(),
        inject: () => 1,
        onCommitFiberRoot: (id, root) => walk(root.current),
        onCommitFiberUnmount: () => undefined,
        onPostCommitFiberRoot: () => undefined,
      };
    });
    await page.goto(story('examples-chat-and-ai-assistant--answered'));
    const box = page.getByRole('textbox');
    await box.waitFor();
    await page.waitForTimeout(500);
    await page.evaluate(() => {
      window.renders = {};
    });

    await box.fill('How long does it take?');
    await page.keyboard.press('Enter');
    await page.getByRole('button', { name: 'Send' }).waitFor();
    const renders = await page.evaluate(() => window.renders);
    const turns = await page.locator('[role=log] li').count();

    // The conversation is drawn once for every word. With four turns on the screen, drawing all
    // of them every time would be four turns a word; it must stay close to one.
    expect('the answer arrived in many steps', renders.MessageList > 20, true);
    expect('four turns are on the screen', turns, 4);
    expect(
      'a step draws about one turn, not all of them',
      renders.AssistantTurn < renders.MessageList * 1.5,
      true,
    );
    expect(
      'and about one text, not the texts of the earlier answers',
      renders.AnswerText < renders.MessageList * 1.5,
      true,
    );
  },

  async 'side panel: opens beside the content, marks the source, closes'(page) {
    await page.goto(story('examples-chat-and-ai-content-with-side-panel--closed'));
    const panel = page.getByRole('complementary', { name: 'Sources' });
    const mark = page.getByRole('link', { name: 'Source 1' });
    await mark.waitFor();
    expect('the panel is not there to begin with', await panel.count(), 0);
    await mark.click();
    expect(
      'pressing a citation opens it and marks that source',
      [
        await panel.count(),
        await panel.locator('[aria-current="true"]').getByRole('link').innerText(),
      ],
      [1, 'Application guide'],
    );
    const content = await page.getByRole('heading', { level: 1 }).boundingBox();
    const beside = await panel.boundingBox();
    expect('it sits to the right of the content', beside.x > content.x + content.width / 2, true);
    await panel.getByRole('button', { name: 'Close panel' }).click();
    await panel.waitFor({ state: 'detached', timeout: 2000 }).catch(() => {});
    expect('the close button slides it out, then removes it', await panel.count(), 0);

    await page.setViewportSize({ width: 390, height: 700 });
    await mark.click();
    const under = await panel.boundingBox();
    const text = await mark.boundingBox();
    expect('on a narrow screen it goes under the content', under.y > text.y, true);
    await page.setViewportSize({ width: 900, height: 900 });
  },

  async 'agent: disclosure, approval, rating, copy code'(page) {
    await page.goto(story('examples-chat-and-ai-agent--default'));
    const tools = page.locator('details').filter({ hasText: '3 tools used' }).first();
    await tools.waitFor();
    expect(
      'several tool calls are folded into one line',
      await tools.evaluate((el) => el.open),
      false,
    );
    await tools.locator('summary').first().click();
    expect(
      'opening it shows each tool call',
      await tools.getByText(/Checking your application status|Writing the email/).count(),
      2,
    );

    await page.getByRole('log').getByRole('button', { name: 'Send', exact: true }).click();
    expect(
      'approving replaces the buttons with the outcome',
      [
        await page.getByText('Approved').count(),
        await page.getByRole('button', { name: 'Reject' }).count(),
      ],
      [1, 0],
    );

    await page.getByRole('button', { name: 'Not helpful' }).click();
    await page.getByRole('textbox', { name: /What was wrong/ }).fill('Too long');
    await page.getByRole('log').getByRole('button', { name: 'Send', exact: true }).click();
    expect(
      'a rating ends with thanks',
      await page.getByText('Thank you for your feedback.').count(),
      1,
    );

    if (!canReadClipboard) return;
    await page.context().grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.getByRole('button', { name: 'Copy code' }).click();
    expect(
      'the copy button copies the code',
      await page.evaluate(() => navigator.clipboard.readText()),
      "SELECT email FROM applications WHERE id = 'A-1024';",
    );
  },
};
