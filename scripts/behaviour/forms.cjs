// Forms: fields, errors, the form libraries, choosing from a list.
// Part of the behaviour tests: see ../behaviour.cjs.
const { devices } = require('playwright');
const { canBeAPhone } = require('../lib/browser.cjs');
const { expect, story, toIso, leftThePage } = require('./harness.cjs');

module.exports = {
  async 'busy button: stays reachable, does nothing when pressed'(page) {
    await page.goto(story('parts-actions-button--busy-in-a-form'));
    const count = page.locator('output');
    await page.getByRole('button', { name: 'Save' }).click();
    const busy = page.getByRole('button', { name: 'Saving...' });
    await busy.waitFor();
    expect('the first press sends the form', (await count.innerText()).trim(), 'Times sent: 1');

    // Forced: the test tool itself will not press a button that says it is disabled.
    await busy.click({ force: true });
    await busy.focus();
    await page.keyboard.press('Enter');
    await page.keyboard.press('Space');
    expect(
      'pressed again while busy, by pointer, Enter and Space, the form is not sent again',
      (await count.innerText()).trim(),
      'Times sent: 1',
    );
    expect(
      'a busy button can still be focused, and says it cannot be used now',
      [
        await busy.evaluate((button) => button === document.activeElement),
        await busy.getAttribute('aria-disabled'),
        await busy.isDisabled(),
      ],
      [true, 'true', true],
    );
  },

  async 'aria-disabled: a button, an icon button and a switch do nothing when pressed'(page) {
    await page.goto(story('parts-actions-button--marked-as-disabled'));
    const count = page.locator('output');
    await count.waitFor();
    const press = async (control) => {
      await control.click({ force: true });
      await control.focus();
      await page.keyboard.press('Enter');
      await page.keyboard.press('Space');
    };
    await press(page.getByRole('button', { name: 'Save' }));
    expect('the button', (await count.innerText()).trim(), 'Times pressed: 0');
    await press(page.getByRole('button', { name: 'Delete' }));
    expect('the icon button', (await count.innerText()).trim(), 'Times pressed: 0');
    const toggle = page.getByRole('switch');
    await press(toggle);
    expect(
      'the switch stays off',
      [(await count.innerText()).trim(), await toggle.getAttribute('aria-checked')],
      ['Times pressed: 0', 'false'],
    );
    await page.getByRole('checkbox').click({ force: true });
    expect(
      'aria-disabled="false" switches nothing off: the checkbox can be ticked',
      [(await count.innerText()).trim(), await page.getByRole('checkbox').isChecked()],
      ['Times pressed: 1', true],
    );
  },

  async 'keys in a form: Enter goes to the open control, otherwise it sends the form'(page) {
    await page.goto(story('guides-keys-in-a-form-and-in-a-dialog--in-a-form'));
    const sent = async () => (await page.locator('output').innerText()).trim();
    const prefecture = page.getByRole('combobox', { name: 'Prefecture' });

    await prefecture.click();
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Enter');
    expect(
      'Enter on a highlighted row of the combobox takes the row, and the form is not sent',
      [await prefecture.inputValue(), await sent()],
      ['Tokyo', 'Times sent: 0'],
    );

    // While Japanese or Korean is being composed, the arrows and Enter belong to the input
    // method (they choose and confirm a conversion), not to the list.
    await prefecture.fill('');
    await prefecture.evaluate((el) => {
      const composing = { isComposing: true, bubbles: true, cancelable: true };
      el.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', ...composing }));
      el.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', ...composing }));
    });
    expect(
      'keys pressed while text is being composed do not move through the list or choose from it',
      [await prefecture.getAttribute('aria-activedescendant'), await prefecture.inputValue()],
      [null, ''],
    );
    await page.keyboard.press('Escape');
    await prefecture.fill('Tokyo');
    await prefecture.blur();

    const email = page.getByRole('combobox', { name: 'Email address' });
    await email.fill('ada@ex');
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Enter');
    expect(
      'the same for a suggested email address',
      [await email.inputValue(), await sent()],
      ['ada@example.co.jp', 'Times sent: 0'],
    );

    await page.getByRole('button', { name: 'Choose from the calendar' }).click();
    await page.getByRole('dialog', { name: 'Calendar' }).waitFor();
    await page.keyboard.press('Enter');
    expect(
      'Enter on a day of the calendar chooses the day; the form is not sent',
      [await page.getByRole('dialog', { name: 'Calendar' }).count(), await sent()],
      [0, 'Times sent: 0'],
    );
    expect(
      'and the day is in the three boxes',
      (await page.getByRole('textbox', { name: 'Year' }).inputValue()).length,
      4,
    );

    const toggle = page.getByRole('switch');
    await toggle.focus();
    await page.keyboard.press('Enter');
    expect(
      'Enter on a switch switches it; the form is not sent',
      [await toggle.getAttribute('aria-checked'), await sent()],
      ['true', 'Times sent: 0'],
    );

    await page.getByRole('button', { name: 'Actions for the application' }).click();
    await page.getByRole('menuitem', { name: 'Rename' }).waitFor();
    await page.keyboard.press('Enter');
    expect(
      'Enter on a menu item chooses it; the form is not sent',
      [await page.getByText('Chosen: rename').count(), await sent()],
      [1, 'Times sent: 0'],
    );

    await page.getByRole('button', { name: 'business days' }).focus();
    await page.keyboard.press('Enter');
    expect('Enter on a word with a tooltip does not send the form', await sent(), 'Times sent: 0');

    await prefecture.focus();
    await page.keyboard.press('Enter');
    expect(
      'Enter in a text box whose list is closed sends the form, as in any form',
      await sent(),
      'Times sent: 1',
    );
  },

  async 'keys in a dialog: Esc closes the innermost thing first'(page) {
    await page.goto(story('guides-keys-in-a-form-and-in-a-dialog--in-a-dialog'));
    const dialog = page.locator('dialog');
    const open = () => dialog.evaluate((el) => el.open);
    await dialog.waitFor();

    const prefecture = page.getByRole('combobox', { name: 'Prefecture' });
    await prefecture.click();
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Escape');
    expect(
      'Esc with the list of a combobox open closes the list; the dialog stays',
      [await prefecture.getAttribute('aria-expanded'), await open()],
      ['false', true],
    );

    // A press that starts inside and ends on the page behind: selecting text with a drag that
    // overshoots. The dialog must not take that for a press beside it.
    const inside = await prefecture.boundingBox();
    await page.mouse.move(inside.x + 20, inside.y + 10);
    await page.mouse.down();
    await page.mouse.move(5, 5, { steps: 5 });
    await page.mouse.up();
    expect(
      'a drag from a text box out onto the page behind leaves the dialog open',
      await open(),
      true,
    );

    const email = page.getByRole('combobox', { name: 'Email address' });
    await email.fill('ada@ex');
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Escape');
    expect(
      'the same for the suggestions of an email address',
      [await email.getAttribute('aria-expanded'), await open()],
      ['false', true],
    );

    await page.getByRole('button', { name: 'Choose from the calendar' }).click();
    const calendar = page.getByRole('dialog', { name: 'Calendar' });
    await calendar.waitFor();
    await page.keyboard.press('Escape');
    expect(
      'Esc in the calendar closes the calendar; the dialog stays',
      [await calendar.count(), await open()],
      [0, true],
    );

    await page.getByRole('button', { name: 'Actions for the application' }).click();
    await page.getByRole('menuitem', { name: 'Rename' }).waitFor();
    await page.keyboard.press('Escape');
    await leftThePage(page);
    expect(
      'Esc in the menu closes the menu; the dialog stays',
      [await page.getByRole('menuitem').count(), await open()],
      [0, true],
    );

    const term = page.getByRole('button', { name: 'business days' });
    await term.focus();
    await page.getByRole('tooltip').waitFor();
    await page.keyboard.press('Escape');
    await leftThePage(page);
    expect(
      'Esc on a word with its tooltip showing hides the tooltip; the dialog stays',
      [await page.getByRole('tooltip').isVisible(), await open()],
      [false, true],
    );

    await page.keyboard.press('Escape');
    expect('with nothing inside open, Esc closes the dialog', await open(), false);
  },

  async 'plain form: errors, focus, submit'(page) {
    await page.goto(story('examples-forms-contact-form--default'));
    await page.getByRole('button', { name: 'Send' }).click();
    const name = page.getByRole('textbox', { name: /Name/ });
    expect(
      'focus moves to the first field with an error',
      await name.evaluate((el) => el === document.activeElement),
      true,
    );
    expect('the field is marked invalid', await name.getAttribute('aria-invalid'), 'true');
    expect(
      'the error is linked to the field',
      await name.evaluate(
        (el) => document.getElementById(el.getAttribute('aria-describedby')).textContent,
      ),
      'Enter your name.',
    );
    await name.fill('Hana Tanaka');
    await page.getByRole('textbox', { name: /Email/ }).fill('hana@example.com');
    await page.getByRole('combobox', { name: /Topic/ }).selectOption('billing');
    await page.getByRole('radio', { name: 'Email' }).check();
    await page.getByRole('checkbox', { name: /agree/ }).check();
    await page.getByRole('button', { name: 'Send' }).click();
    expect('no field is left invalid', await page.locator('[aria-invalid="true"]').count(), 0);
    const dialog = page.getByRole('dialog');
    expect('a dialog asks before sending', await dialog.getByText('Send this message?').count(), 1);
    expect('and shows what was entered', await dialog.locator('dd').allTextContents(), [
      'Hana Tanaka',
      'hana@example.com',
      'Billing',
      'Email',
    ]);
    await dialog.getByRole('button', { name: 'Back' }).click();
    expect(
      'Back returns to the form with the values kept',
      [await dialog.count(), await name.inputValue()],
      [0, 'Hana Tanaka'],
    );
    await page.getByRole('button', { name: 'Send' }).click();
    await dialog.getByRole('button', { name: 'Send' }).click();
    expect('the form is replaced by the result', await page.locator('form').count(), 0);
    expect(
      'and focus moves to the result',
      await page.evaluate(() => document.activeElement.textContent),
      'Message sent',
    );
    await page.getByRole('button', { name: 'Send another message' }).click();
    expect(
      'a new form starts empty',
      await page.getByRole('textbox', { name: /Name/ }).inputValue(),
      '',
    );
  },

  async 'React Hook Form: register, errors, upload guard, reset'(page) {
    await page.goto(story('examples-forms-contact-form-react-hook-form--default'));
    await page.getByRole('button', { name: 'Send' }).click();
    const name = page.getByRole('textbox', { name: /Name/ });
    expect(
      'focus moves to the first field with an error',
      await name.evaluate((el) => el === document.activeElement),
      true,
    );
    expect('five errors are shown', await page.locator('p:has(svg)').count(), 5);
    expect(
      'and listed at the top in the order of the fields',
      await page.getByRole('alert').first().locator('li').allTextContents(),
      [
        'Enter your name.',
        'Enter an email address that includes @.',
        'Select a topic.',
        'Choose how we should reply.',
        'Agree to the terms to continue.',
      ],
    );
    await name.fill('Hana Tanaka');
    const email = page.getByRole('combobox', { name: /Email/ });
    await email.click();
    await page.keyboard.type('hana@g');
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Enter');
    expect(
      'a suggestion chosen with the keyboard reaches the form',
      await email.inputValue(),
      'hana@gmail.com',
    );
    await page.getByRole('combobox', { name: /Topic/ }).selectOption('billing');
    await page.getByRole('radio', { name: 'Phone' }).check();
    await page.getByRole('checkbox', { name: /agree/ }).check();
    await page
      .locator('input[type=file]')
      .setInputFiles([
        { name: 'report.pdf', mimeType: 'application/pdf', buffer: Buffer.alloc(2000) },
      ]);
    await page.getByRole('button', { name: 'Send' }).click();
    expect(
      'submitting while a file uploads is blocked',
      await page.getByTestId('values').count(),
      0,
    );
    expect(
      'and says why, at the field and in the summary',
      await page.getByText('Wait until every file has finished uploading.').count(),
      2,
    );
    await page.getByText('Uploaded', { exact: true }).waitFor({ timeout: 8000 });
    await page.getByRole('button', { name: 'Send' }).click();
    await page.getByRole('dialog').getByRole('button', { name: 'Send' }).click();
    const values = JSON.parse(await page.getByTestId('values').textContent());
    expect(
      'the submitted values',
      { ...values, files: values.files.length },
      {
        name: 'Hana Tanaka',
        email: 'hana@gmail.com',
        topic: 'billing',
        message: '',
        reply: 'phone',
        files: 1,
        agree: true,
      },
    );
    await page.getByRole('button', { name: 'Send another message' }).click();
    expect(
      'a new form starts empty',
      [await name.inputValue(), await email.inputValue()],
      ['', ''],
    );
    expect('with no radio chosen', await page.getByRole('radio', { checked: true }).count(), 0);
  },

  async 'combobox: filter, choose, leave'(page) {
    await page.goto(story('parts-form-combobox--empty'));
    const box = page.getByRole('combobox', { name: 'Prefecture' });
    const sent = () => page.locator('input[name="prefecture"]').inputValue();
    await box.click();
    expect('clicking opens the whole list', await page.getByRole('option').count(), 13);
    await page.keyboard.type('ka');
    expect('typing narrows it down', await page.getByRole('option').allTextContents(), [
      'Hokkaido',
      'Kanagawa',
      'Osaka',
      'Fukuoka',
    ]);
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Enter');
    expect(
      'Enter chooses the active row',
      [await box.inputValue(), await sent()],
      ['Kanagawa', 'kanagawa'],
    );
    await box.fill('zzz');
    expect('no match says so', await page.getByText('Nothing matches').first().isVisible(), true);
    // Left by taking the focus away: with nothing after it in the page, where Tab goes from
    // here is the browser's choice, and Firefox may keep the focus in the box.
    await box.blur();
    expect(
      'leaving with text that matches nothing keeps the last choice',
      [await box.inputValue(), await sent()],
      ['Kanagawa', 'kanagawa'],
    );
    await box.fill('');
    await box.blur();
    expect('emptying the input clears the choice', await sent(), '');
  },

  async 'switch and date input'(page) {
    await page.goto(story('parts-form-switch--off'));
    const toggle = page.getByRole('switch', { name: 'Email notifications' });
    expect('the switch starts off', await toggle.getAttribute('aria-checked'), 'false');
    await page.getByText('Email notifications').click();
    expect('pressing the label turns it on', await toggle.getAttribute('aria-checked'), 'true');
    await toggle.press('Space');
    expect('Space turns it off', await toggle.getAttribute('aria-checked'), 'false');

    await page.goto(story('parts-dates-dateinput--with-error'));
    const day = page.getByRole('textbox', { name: 'Day' });
    expect(
      'each box is marked invalid by the fieldset',
      await day.getAttribute('aria-invalid'),
      'true',
    );
    expect(
      'the three boxes belong to the question',
      await page
        .getByRole('group', { name: /Date of birth/ })
        .getByRole('textbox')
        .count(),
      3,
    );
  },

  async 'React Hook Form: combobox, date range and switch'(page) {
    await page.goto(story('examples-forms-booking-form-react-hook-form--default'));
    const send = page.getByRole('button', { name: 'Send' });
    await send.waitFor();
    await send.click();
    expect(
      'both problems are listed',
      await page.getByRole('alert').first().locator('li').allTextContents(),
      ['Choose a prefecture.', 'Enter both dates.'],
    );
    const prefecture = page.getByRole('combobox', { name: /Prefecture/ });
    expect(
      'focus moves to the combobox',
      await prefecture.evaluate((el) => el === document.activeElement),
      true,
    );
    await prefecture.fill('kyo');
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Enter');

    const boxes = page.getByRole('textbox');
    const type = async (index, text) => boxes.nth(index).fill(text);
    // start 2025-02-18, end 2025-02-12: the wrong way round
    for (const [index, text] of [
      [0, '2025'],
      [1, '2'],
      [2, '18'],
      [3, '2025'],
      [4, '2'],
      [5, '12'],
    ]) {
      await type(index, text);
    }
    await send.click();
    expect(
      'a range that ends before it starts is refused',
      await page.getByRole('alert').first().locator('li').allTextContents(),
      ['Enter an end date on or after the start date.'],
    );
    expect(
      'and focus moves to the first date box',
      await boxes.nth(0).evaluate((el) => el === document.activeElement),
      true,
    );
    await type(5, '21');
    await page.getByRole('switch').click();
    await send.click();
    const values = JSON.parse(await page.getByTestId('values').textContent());
    expect(
      'the form receives the option value, the two dates and the switch',
      [values.prefecture, toIso(values.period.start), toIso(values.period.end), values.notify],
      ['kyoto', '2025-2-18', '2025-2-21', false],
    );
  },

  async 'email suggestions: keyboard, pointer, scrolling'(page) {
    await page.goto(story('parts-form-formfield--email-with-domains'));
    const box = page.getByRole('combobox', { name: 'Email address' });
    const active = () =>
      box.evaluate(
        (el) =>
          document.getElementById(el.getAttribute('aria-activedescendant') || '')?.textContent ??
          null,
      );
    await box.click();
    await page.keyboard.type('hana');
    expect('nothing is offered before "@"', await box.getAttribute('aria-expanded'), 'false');
    await page.keyboard.type('@');
    expect('the list opens after "@"', await box.getAttribute('aria-expanded'), 'true');
    const total = await page.getByRole('option').count();
    await page.keyboard.press('ArrowUp');
    expect(
      'Up from the top wraps to the last row',
      await active(),
      await page
        .getByRole('option')
        .nth(total - 1)
        .textContent(),
    );
    expect(
      'the active row is scrolled into view',
      await page.evaluate(() => {
        const list = document.querySelector('[role=listbox]').getBoundingClientRect();
        const row = document.querySelector('[aria-selected=true]').getBoundingClientRect();
        return row.top >= list.top - 1 && row.bottom <= list.bottom + 1;
      }),
      true,
    );
    // The height is that of five rows of text: measured once the font is there.
    await page.evaluate(() => document.fonts.ready);
    expect(
      'the list shows five rows at most',
      await page
        .getByRole('listbox')
        .evaluate((el) => Math.round(el.getBoundingClientRect().height) <= 230),
      true,
    );
    await page.keyboard.press('Escape');
    expect('Esc closes the list', await box.getAttribute('aria-expanded'), 'false');
    expect('and keeps what was typed', await box.inputValue(), 'hana@');
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Enter');
    expect('Enter takes the active suggestion', await box.inputValue(), 'hana@example.co.jp');
    await box.fill('hana@g');
    await page.getByRole('option', { name: 'hana@gmail.com' }).click();
    expect('a click takes a suggestion', await box.inputValue(), 'hana@gmail.com');
    expect(
      'focus stays in the input',
      await box.evaluate((el) => el === document.activeElement),
      true,
    );
  },

  async 'Japanese: built-in text and sample text switch together'(page) {
    await page.goto(story('examples-forms-contact-form-react-hook-form--default', 'ja'));
    await page.getByRole('button', { name: '送信' }).click();
    expect(
      'the page language is set',
      await page.evaluate(() => document.documentElement.lang),
      'ja',
    );
    expect(
      'errors are Japanese',
      await page.locator('p:has(svg)').first().textContent(),
      '氏名を入力してください。',
    );
    expect('"Required" is Japanese', await page.getByText('必須').first().isVisible(), true);
    expect(
      'the upload button is Japanese',
      await page.getByRole('button', { name: 'ファイルを選択' }).count(),
      1,
    );
  },

  async 'touch screens: no sticky hover, larger targets'(page, { browser }) {
    if (!canBeAPhone) return;
    const context = await browser.newContext({ ...devices['iPhone 13'] });
    const phone = await context.newPage();
    await phone.goto(story('parts-actions-button--outline'));
    const button = phone.getByRole('button').first();
    const before = await button.evaluate((el) => getComputedStyle(el).backgroundColor);
    await button.tap();
    // The browser keeps a tapped button "pressed" for a moment, and the colour then fades back:
    // give it that moment. A hover style that stuck would still be there after it.
    await phone
      .waitForFunction(
        ([el, colour]) => getComputedStyle(el).backgroundColor === colour,
        [await button.elementHandle(), before],
        { timeout: 2000 },
      )
      .catch(() => {});
    expect(
      'a tap leaves no hover style behind',
      await button.evaluate((el) => getComputedStyle(el).backgroundColor),
      before,
    );
    await phone.goto(story('parts-actions-button--sizes'));
    expect(
      'the small button grows to 44px',
      await phone
        .getByRole('button', { name: 'Small' })
        .evaluate((el) => el.getBoundingClientRect().height),
      44,
    );
    await phone.goto(story('parts-files-fileupload--multiple'));
    expect(
      'the drop hint is hidden',
      await phone.getByText('or drop files here').isVisible(),
      false,
    );
    await context.close();
  },
};
