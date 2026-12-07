// Around the page: the app shell, dialogs, and how things leave.
// Part of the behaviour tests: see ../behaviour.cjs.
const { expect, story, leftThePage } = require('./harness.cjs');

module.exports = {
  async 'app shell: skip link, drawer on a narrow screen'(page) {
    await page.goto(story('examples-screens-app-shell--default'));
    await page.getByRole('heading', { level: 1 }).waitFor();
    await page.waitForTimeout(500); // Storybook renders the story once more after it first appears
    await page.keyboard.press('Tab');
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
    await menu.click();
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
    await leftThePage(page);
    expect('then it is gone', await menu.count(), 0);

    await page.goto(story('parts-feedback-tooltip--default'));
    await slowDown(page);
    const tip = page.getByRole('tooltip');
    await page.getByRole('button').hover();
    expect('the tooltip shows', await tip.isVisible(), true);
    await page.mouse.move(0, 0);
    expect('and fades when the pointer leaves', await fading(tip), true);
    await leftThePage(page);
    expect('then it is hidden', await tip.isVisible(), false);
  },

  async 'dialog: opens, closes with Esc, returns focus'(page) {
    await page.goto(story('parts-overlays-dialog--closed'));
    const opener = page.getByRole('button', { name: 'Open dialog' });
    await opener.click();
    expect('the dialog is open', await page.getByRole('dialog').isVisible(), true);
    await page.keyboard.press('Escape');
    expect('Esc closes it', await page.getByRole('dialog').count(), 0);
    expect(
      'focus returns to the button that opened it',
      await opener.evaluate((el) => el === document.activeElement),
      true,
    );
  },
};
