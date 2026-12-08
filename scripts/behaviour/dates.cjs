// Dates: the calendar and the pickers.
// Part of the behaviour tests: see ../behaviour.cjs.
const { canFakePaste } = require('../lib/browser.cjs');
const { expect, story } = require('./harness.cjs');

module.exports = {
  async 'calendar: keys, limits'(page) {
    await page.goto(story('parts-dates-calendar--chosen'));
    const focusedDay = () => page.evaluate(() => document.activeElement.dataset.day);
    const pressed = () => page.locator('[aria-pressed="true"]').getAttribute('data-day');
    await page.locator('[data-day="2025-02-18"]').focus();
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('ArrowDown');
    expect('arrows move by a day and a week', await focusedDay(), '2025-02-26');
    await page.keyboard.press('ArrowDown');
    expect('moving past the end shows the next month', await focusedDay(), '2025-03-05');
    expect(
      'and the table is renamed',
      await page.getByRole('table').getAttribute('aria-label'),
      'March 2025',
    );
    await page.keyboard.press('PageUp');
    await page.keyboard.press('Enter');
    expect('Enter chooses the focused day', await pressed(), '2025-02-05');
    expect(
      'screen readers hear the whole date',
      await page.locator('[data-day="2025-02-05"]').getAttribute('aria-label'),
      'Wednesday, February 5, 2025',
    );
    await page.getByRole('button', { name: 'Clear' }).click();
    expect('Clear removes the choice', await page.locator('[aria-pressed="true"]').count(), 0);

    await page.goto(story('parts-dates-calendar--with-limits'));
    expect(
      'days outside the limits cannot be chosen',
      [
        await page.locator('[data-day="2025-02-09"]').isDisabled(),
        await page.locator('[data-day="2025-02-10"]').isDisabled(),
      ],
      [true, false],
    );
  },

  async 'date input: full-width digits, letters, a pasted date, a date that does not exist'(page) {
    await page.goto(story('parts-dates-datepicker--empty'));
    const sent = () => page.locator('input[name="date"]').inputValue();
    const year = page.getByRole('textbox', { name: 'Year' });
    const month = page.getByRole('textbox', { name: 'Month' });
    const day = page.getByRole('textbox', { name: 'Day' });
    const shown = async () => [
      await year.inputValue(),
      await month.inputValue(),
      await day.inputValue(),
    ];
    const clear = async () => {
      await year.fill('');
      await month.fill('');
      await day.fill('');
    };

    // What a Japanese keyboard gives when it is left in its full-width mode.
    await year.fill('２０２５');
    await month.fill('４');
    await day.fill('１５');
    expect(
      'full-width digits are taken as digits, and shown as the usual ones',
      [await sent(), await shown()],
      ['2025-04-15', ['2025', '4', '15']],
    );

    await clear();
    await year.pressSequentially('20a5x');
    expect('letters are not taken: the boxes hold digits only', await year.inputValue(), '205');

    await clear();
    const paste = (box, text) =>
      box.evaluate((el, pasted) => {
        const data = new DataTransfer();
        data.setData('text/plain', pasted);
        el.dispatchEvent(
          new ClipboardEvent('paste', { clipboardData: data, bubbles: true, cancelable: true }),
        );
      }, text);
    if (canFakePaste) {
      await paste(year, '2025/4/15');
      expect(
        'a whole date pasted into one box fills all three',
        [await sent(), await shown()],
        ['2025-04-15', ['2025', '4', '15']],
      );
      await clear();
      await paste(day, '2024年12月3日');
      expect('a date written the Japanese way too', await sent(), '2024-12-03');
      await clear();
      await paste(month, '20250415');
      expect('and eight digits in a row', await sent(), '2025-04-15');
    }

    await clear();
    await year.fill('2025');
    await month.fill('2');
    await day.fill('30');
    expect('a date that does not exist (30 February) is not sent', await sent(), '');
    await page.getByRole('button', { name: 'Choose from the calendar' }).click();
    expect(
      'the calendar still opens, on a day it can show',
      await page.locator('[data-day][tabindex="0"]').count(),
      1,
    );
  },

  async 'date range picker: an end typed before the start'(page) {
    await page.goto(story('parts-dates-daterangepicker--empty'));
    const type = async (end, [year, month, day]) => {
      const group = page.getByRole('group', { name: end });
      await group.getByRole('textbox', { name: 'Year' }).fill(year);
      await group.getByRole('textbox', { name: 'Month' }).fill(month);
      await group.getByRole('textbox', { name: 'Day' }).fill(day);
    };
    await type('Start', ['2025', '2', '20']);
    await type('End', ['2025', '2', '10']);
    const errors = [];
    page.on('pageerror', (error) => errors.push(String(error)));
    await page.getByRole('button', { name: 'Choose from the calendar' }).click();
    await page.getByRole('dialog', { name: 'Calendar' }).waitFor();
    expect('the calendar opens without an error', errors, []);
    expect(
      'and marks no range that runs backwards',
      (await page.locator('[data-day][aria-selected="true"], [data-day][data-in-range]').count()) <=
        1,
      true,
    );
  },

  async 'date range picker: pick two days, type, close'(page) {
    await page.goto(story('parts-dates-daterangepicker--empty'));
    const open = page.getByRole('button', { name: 'Choose from the calendar' });
    const calendar = page.getByRole('dialog', { name: 'Calendar' });
    const sent = async () => [
      await page.locator('input[name="from"]').inputValue(),
      await page.locator('input[name="to"]').inputValue(),
    ];
    const start = page.getByRole('group', { name: 'Start' });
    await start.getByRole('textbox', { name: 'Year' }).fill('2025');
    await start.getByRole('textbox', { name: 'Month' }).fill('2');
    await start.getByRole('textbox', { name: 'Day' }).fill('12');
    expect('a typed start is sent as a date', await sent(), ['2025-02-12', '']);

    await open.click();
    expect(
      'the calendar opens on the month of the start, with focus on that day',
      await page.evaluate(() => document.activeElement.dataset.day),
      '2025-02-12',
    );
    await calendar.locator('[data-day="2025-02-18"]').hover();
    expect(
      'the day under the pointer previews the end',
      await calendar.locator('td[data-mark="between"]').count(),
      5,
    );
    await calendar.locator('[data-day="2025-02-18"]').click();
    expect(
      'the second pick completes the range and closes the calendar',
      await calendar.count(),
      0,
    );
    expect('both dates are sent', await sent(), ['2025-02-12', '2025-02-18']);
    expect(
      'and focus returns to the calendar button',
      await open.evaluate((el) => el === document.activeElement),
      true,
    );

    await open.click();
    await calendar.locator('[data-day="2025-02-05"]').click();
    expect('a pick on a complete range starts over', await sent(), ['2025-02-05', '']);
    await page.keyboard.press('Escape');
    expect('Esc closes the calendar', await calendar.count(), 0);
    await open.click();
    await page.locator('body').click({ position: { x: 5, y: 5 } });
    expect('a press outside closes it', await calendar.count(), 0);
  },

  async 'date range picker: calendar, keyboard, range'(page) {
    await page.goto(story('parts-dates-daterangepicker--filled'));
    const open = page.getByRole('button', { name: 'Choose from the calendar' });
    const calendar = page.getByRole('dialog', { name: 'Calendar' });
    const focusedDay = () => page.evaluate(() => document.activeElement.getAttribute('data-day'));
    const sent = async () => [
      await page.locator('input[name="from"]').inputValue(),
      await page.locator('input[name="to"]').inputValue(),
    ];

    await open.click();
    expect(
      'the calendar opens on the start date, with focus on it',
      await focusedDay(),
      '2025-02-12',
    );
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('ArrowDown');
    expect('arrows move by a day and a week', await focusedDay(), '2025-02-20');
    await page.keyboard.press('PageDown');
    expect('Page Down goes to the next month', await focusedDay(), '2025-03-20');
    await page.keyboard.press('PageUp');

    await page.locator('[data-day="2025-02-05"]').click();
    expect('the first pick is the start and empties the end', await sent(), ['2025-02-05', '']);
    await page.locator('[data-day="2025-02-21"]').click();
    expect('the second pick is the end', await sent(), ['2025-02-05', '2025-02-21']);
    expect(
      'the calendar closes and focus returns to its button',
      [await calendar.count(), await open.evaluate((el) => el === document.activeElement)],
      [0, true],
    );

    await open.click();
    await page.keyboard.press('Escape');
    expect('Esc closes the calendar', await calendar.count(), 0);

    await page.goto(story('parts-dates-daterangepicker--with-error'));
    await page.getByText('Enter an end date on or after the start date.').waitFor();
    expect(
      'an error marks all six boxes',
      await page.locator('input[aria-invalid="true"]').count(),
      6,
    );
  },
};
