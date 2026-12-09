// Around the page: the app shell, dialogs, and how things leave.
// Part of the behaviour tests: see ../behaviour.cjs.
const { canReadClipboard, tabKey } = require('../lib/browser.cjs');
const { expect, story, leftThePage } = require('./harness.cjs');

module.exports = {
  async 'app shell: skip link, drawer on a narrow screen'(page) {
    await page.goto(story('examples-screens-app-shell--default'));
    await page.getByRole('heading', { level: 1 }).waitFor();
    await page.waitForTimeout(500); // Storybook renders the story once more after it first appears
    await page.keyboard.press(tabKey);
    expect(
      'the first Tab stop is the skip link',
      await page.evaluate(() => document.activeElement.textContent),
      'Skip to main content',
    );
    await page.keyboard.press('Enter');
    expect(
      'it moves focus to the page',
      await page.evaluate(() => document.activeElement.tagName),
      'MAIN',
    );
    expect(
      'the current page is marked for screen readers',
      await page.locator('[aria-current="page"]').first().textContent(),
      'Applications',
    );

    await page.setViewportSize({ width: 390, height: 700 });
    const menu = page.getByRole('button', { name: 'Menu' });
    const drawer = page.getByRole('dialog');
    expect(
      'the sidebar is hidden on a narrow screen',
      await page.locator('nav').first().isHidden(),
      true,
    );
    // By keyboard: Safari does not give the focus to a button that is clicked.
    await menu.focus();
    await page.keyboard.press('Enter');
    expect('the menu button opens the drawer', await drawer.isVisible(), true);
    await page.keyboard.press('Escape');
    expect(
      'Esc closes it and focus returns to the menu button',
      [await drawer.isVisible(), await menu.evaluate((el) => el === document.activeElement)],
      [false, true],
    );
    await menu.click();
    await drawer.getByRole('link', { name: 'Documents' }).click();
    expect('choosing a link closes it', await drawer.isVisible(), false);
    await page.setViewportSize({ width: 1280, height: 800 });
  },

  async 'leaving: a toast, a menu and a tooltip fade out before they go'(page) {
    // Slower than it is, so the moment of leaving can be looked at whatever the machine is doing.
    const slowDown = (target) =>
      target.addStyleTag({ content: ':root { --mzj-motion-duration: 600ms; }' });
    const fading = (target) =>
      // A movement that leaves stays at its end (`forwards`); one that enters fills both ways.
      target.evaluate((el) => getComputedStyle(el).animationFillMode === 'forwards');

    await page.goto(story('parts-feedback-toast--default'));
    await slowDown(page);
    await page.getByRole('button', { name: 'Save', exact: true }).click();
    const toast = page.getByText('Saved.');
    await toast.waitFor();
    await page.getByRole('button', { name: 'Close' }).click();
    expect(
      'a closed toast is still there for a moment, fading',
      await toast.evaluateAll((all) =>
        all.map((text) => getComputedStyle(text.parentElement).animationFillMode),
      ),
      ['forwards'],
    );
    await leftThePage(page);
    expect('then it is gone', await toast.count(), 0);

    await page.goto(story('parts-overlays-actionmenu--open'));
    await slowDown(page);
    const menu = page.getByRole('menu');
    await menu.waitFor();
    await page.keyboard.press('Escape');
    expect('a closed menu fades', [await menu.count(), await fading(menu)], [1, true]);
    await leftThePage(page, menu);
    expect('then it is gone', await menu.count(), 0);

    await page.goto(story('parts-feedback-tooltip--default'));
    await slowDown(page);
    const tip = page.getByRole('tooltip');
    await page.getByRole('button').hover();
    expect('the tooltip shows', await tip.isVisible(), true);
    await page.mouse.move(0, 0);
    expect('and fades when the pointer leaves', await fading(tip), true);
    await leftThePage(page, tip);
    expect('then it is hidden', await tip.isVisible(), false);
  },

  async 'dialog: opens, closes with Esc, returns focus'(page) {
    await page.goto(story('parts-overlays-dialog--closed'));
    const opener = page.getByRole('button', { name: 'Open dialog' });
    // By keyboard: Safari does not give the focus to a button that is clicked.
    await opener.focus();
    await page.keyboard.press('Enter');
    expect('the dialog is open', await page.getByRole('dialog').isVisible(), true);
    await page.keyboard.press('Escape');
    expect('Esc closes it', await page.getByRole('dialog').count(), 0);
    expect(
      'focus returns to the button that opened it',
      await opener.evaluate((el) => el === document.activeElement),
      true,
    );

    await opener.click();
    await page.getByRole('dialog').waitFor();
    // The corner of the page: outside the dialog, on the dimmed page behind it.
    await page.mouse.click(5, 5);
    expect(
      'a press on the page behind it closes it too',
      await page.getByRole('dialog').count(),
      0,
    );
  },

  async 'focus colour: follows the key colour, or is set by the app'(page) {
    const outlineOfSave = async (storyName) => {
      await page.goto(story(`theme-focus-colours--${storyName}`));
      const save = page.getByRole('button', { name: 'Save' });
      await save.waitFor();
      await page.keyboard.press(tabKey);
      await page.keyboard.press(tabKey);
      return save.evaluate((button) => {
        const style = getComputedStyle(button);
        return [document.activeElement === button, style.outlineColor, style.backgroundColor];
      });
    };

    const [focused, line, fill] = await outlineOfSave('follows-the-key-colour');
    expect('Tab reaches the button', focused, true);
    expect('left alone, the line is the key colour (the colour of the button)', line, fill);

    const [, dads] = await outlineOfSave('dads');
    expect('with the DADS colours the line is black', dads, 'rgb(0, 0, 0)');

    const [, own] = await outlineOfSave('own');
    expect('from one colour of the app the line is made in its hue', own, 'rgb(7, 115, 107)');
  },

  async 'app shell: the menu of a narrow screen does not stay over a wide one'(page) {
    await page.setViewportSize({ width: 375, height: 800 });
    await page.goto(story('examples-screens-app-shell--default'));
    await page.getByRole('button', { name: 'Menu' }).click();
    const drawer = page.locator('dialog');
    expect('on a phone the menu opens as a drawer', await drawer.evaluate((el) => el.open), true);

    // The phone is turned, or the window is made wide: the navigation now shows at the side.
    await page.setViewportSize({ width: 1200, height: 800 });
    await page.waitForTimeout(300);
    expect(
      'the drawer closes by itself, so the page behind it can be used again',
      await drawer.evaluate((el) => el.open),
      false,
    );
    const link = page.locator('#storybook-root aside a, #storybook-root nav a').first();
    expect(
      'a link of the page can be pressed',
      await link.evaluate((el) => {
        const box = el.getBoundingClientRect();
        const top = document.elementFromPoint(box.left + box.width / 2, box.top + box.height / 2);
        return el.contains(top);
      }),
      true,
    );
  },

  async 'chat: a very long word does not make the page scroll sideways'(page) {
    await page.setViewportSize({ width: 320, height: 800 });
    await page.goto(story('examples-chat-and-ai-chat--default'));
    const box = page.getByRole('textbox', { name: 'Message' });
    await box.fill(`https://example.com/${'a-very-long-address/'.repeat(12)}`);
    await box.press('Enter');
    await page.getByText('a-very-long-address/a-very').waitFor();
    expect(
      'a long address wraps inside its bubble',
      await page.evaluate(
        () => document.documentElement.scrollWidth <= document.documentElement.clientWidth,
      ),
      true,
    );
    const log = page.getByRole('log');
    expect(
      'and the list of messages does not scroll sideways either',
      await log.evaluate((el) => el.scrollWidth <= el.clientWidth),
      true,
    );
  },

  async 'chat: stays where the person scrolled to, follows when they are at the end'(page) {
    await page.setViewportSize({ width: 700, height: 500 });
    await page.goto(story('examples-chat-and-ai-assistant--answered'));
    const log = page.getByRole('log');
    const box = page.getByRole('textbox', { name: 'Ask a question' });
    const atEnd = () =>
      log.evaluate((el) => Math.abs(el.scrollHeight - el.scrollTop - el.clientHeight) < 4);
    for (const question of ['First question', 'Second question']) {
      await box.fill(question);
      await box.press('Enter');
      await page.getByRole('button', { name: 'Send' }).waitFor({ timeout: 15000 });
    }
    expect('while answers arrive the list follows them to the end', await atEnd(), true);

    await box.fill('Third question');
    await box.press('Enter');
    await page.getByRole('button', { name: 'Stop' }).waitFor();
    await log.evaluate((el) => {
      el.scrollTop = 0;
      el.dispatchEvent(new Event('scroll'));
    });
    await page.getByRole('button', { name: 'Send' }).waitFor({ timeout: 15000 });
    expect(
      'scrolled up to read, the list stays there while the answer is written',
      await log.evaluate((el) => el.scrollTop),
      0,
    );

    await box.fill('Fourth question');
    await box.press('Enter');
    await page.getByText('Fourth question').waitFor();
    expect(
      'a question sent from up there scrolls into view: what was just sent is never out of sight',
      await atEnd(),
      true,
    );
  },

  async 'toast: waits while it is pointed at or holds the focus'(page) {
    await page.goto(`${story('parts-feedback-toast--default')}&args=duration:700`);
    const toast = page.getByText('Saved.');
    const save = page.getByRole('button', { name: 'Save', exact: true });

    await save.click();
    await toast.waitFor();
    await toast.hover();
    await page.waitForTimeout(1500);
    expect('a toast under the pointer stays, however long', await toast.count(), 1);
    await page.mouse.move(5, 500);
    await toast.waitFor({ state: 'detached', timeout: 3000 }).catch(() => {});
    expect('it closes itself once the pointer has left', await toast.count(), 0);

    await save.click();
    await toast.waitFor();
    await page.getByRole('button', { name: 'Close' }).focus();
    await page.waitForTimeout(1500);
    expect('a toast whose close button has the focus stays too', await toast.count(), 1);
    await save.focus();
    await toast.waitFor({ state: 'detached', timeout: 3000 }).catch(() => {});
    expect('and closes itself once the focus has left', await toast.count(), 0);
  },

  async 'toast: read out when it appears'(page) {
    await page.goto(story('parts-feedback-toast--default'));
    await page.getByRole('button', { name: 'Save', exact: true }).click();
    await page.getByText('Saved.').waitFor();
    expect(
      'the toast is inside a live region, so a screen reader says it',
      await page.getByRole('status').filter({ hasText: 'Saved.' }).count(),
      1,
    );
  },

  async 'copy field: copies exactly what it shows'(page) {
    if (!canReadClipboard) return;
    await page.context().grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.goto(story('parts-data-copyfield--default'));
    const field = page.locator('#storybook-root input').first();
    await field.waitFor();
    const shown = await field.inputValue();
    await page.locator('#storybook-root button').first().click();
    expect(
      'the clipboard holds the value, with nothing added',
      await page.evaluate(() => navigator.clipboard.readText()),
      shown,
    );
  },
};
