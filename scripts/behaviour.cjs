// Behaviour tests: what the components do when a person uses them, checked in a real browser against
// the built Storybook. The accessibility audit (audit.cjs) looks at every story as it stands; this file
// clicks, types and uploads. Run `pnpm build-storybook` first, then `pnpm test:behaviour`.
const { chromium, devices } = require('playwright');
const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const dir = path.join(__dirname, '..', 'storybook-static');
const PORT = 6108;
const S3_PORT = 6131;
const types = {
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.html': 'text/html',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
};

const failures = [];
let checks = 0;
/** Records one expectation. The run goes on after a failure, so one run shows everything that broke. */
function expect(name, actual, expected) {
  checks += 1;
  const same = JSON.stringify(actual) === JSON.stringify(expected);
  if (!same)
    failures.push(
      `${name}\n      expected ${JSON.stringify(expected)}\n      got      ${JSON.stringify(actual)}`,
    );
}
const sha = (buffer) => crypto.createHash('sha256').update(buffer).digest('hex');
const story = (id, locale = 'en') =>
  `http://localhost:${PORT}/iframe.html?id=${id}&viewMode=story&globals=locale:${locale}`;

function serveStorybook() {
  return new Promise((resolve) => {
    const server = http
      .createServer((req, res) => {
        const file = path.join(dir, decodeURIComponent(req.url.split('?')[0]));
        fs.readFile(file, (error, data) => {
          if (error) {
            res.writeHead(404);
            res.end();
            return;
          }
          res.writeHead(200, {
            'content-type': types[path.extname(file)] || 'application/octet-stream',
          });
          res.end(data);
        });
      })
      .listen(PORT, () => resolve(server));
  });
}

/** Stand-in for "your server" (/presign) and for S3. S3 checks the Content-Type the way a signature would. */
function serveS3(state) {
  const cors = {
    'access-control-allow-origin': '*',
    'access-control-allow-headers': '*',
    'access-control-allow-methods': 'PUT,POST,OPTIONS',
    'access-control-expose-headers': 'ETag',
  };
  return new Promise((resolve) => {
    const server = http
      .createServer((req, res) => {
        if (req.method === 'OPTIONS') {
          res.writeHead(204, cors);
          res.end();
          return;
        }
        const chunks = [];
        req.on('data', (chunk) => chunks.push(chunk));
        req.on('end', () => {
          const body = Buffer.concat(chunks);
          if (req.url === '/presign') {
            const file = JSON.parse(body.toString());
            state.presigned.push(file);
            const key = `uploads/${crypto.randomUUID()}`;
            const signedType = state.mode === 'mismatch' ? 'text/plain' : file.contentType;
            res.writeHead(200, { ...cors, 'content-type': 'application/json' });
            res.end(
              JSON.stringify({
                url: `http://localhost:${S3_PORT}/bucket/${key}?ct=${encodeURIComponent(signedType)}`,
                key,
              }),
            );
            return;
          }
          if (state.mode === 'flaky' && state.failsLeft > 0) {
            state.failsLeft -= 1;
            res.writeHead(503, cors);
            res.end();
            return;
          }
          if (state.mode === 'hang') return; // never answers: used to test cancelling
          const signed = new URL(req.url, 'http://x').searchParams.get('ct');
          if (signed !== req.headers['content-type']) {
            res.writeHead(403, cors);
            res.end('<Error><Code>SignatureDoesNotMatch</Code></Error>');
            return;
          }
          state.stored.push({
            bytes: body.length,
            sha: sha(body),
            type: req.headers['content-type'],
          });
          res.writeHead(200, { ...cors, etag: '"abc123"' });
          res.end();
        });
      })
      .listen(S3_PORT, () => resolve(server));
  });
}

/** { year, month, day } -> "2025-2-18", as typed. */
const toIso = (date) => `${date.year}-${date.month}-${date.day}`;

const tests = {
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
    await page.keyboard.press('Tab');
    expect(
      'leaving with text that matches nothing keeps the last choice',
      [await box.inputValue(), await sent()],
      ['Kanagawa', 'kanagawa'],
    );
    await box.fill('');
    await page.keyboard.press('Tab');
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

  async 'chat and assistant: send, new line, stop, copy'(page) {
    await page.goto(story('examples-chat-and-ai-chat--default'));
    const log = page.getByRole('log', { name: 'Messages' });
    const box = page.getByRole('textbox', { name: 'Message' });
    await box.waitFor();
    await box.press('Enter');
    expect('Enter on an empty box sends nothing', await log.locator('li').count(), 2);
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
    await stop.click();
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
    expect('a press outside closes the menu', await menu.count(), 0);
  },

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
    await next.click();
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

  async 'suggestion: apply, dismiss, undo'(page) {
    await page.goto(story('parts-chat-and-ai-suggestion--pending'));
    const items = page.getByRole('list', { name: 'Suggestions' }).getByRole('listitem');
    await items.first().waitFor();
    const first = items.nth(0);
    const second = items.nth(1);
    const heightBefore = (await first.boundingBox()).height;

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
        (await first.boundingBox()).height,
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

  async 'cards: one height, text made smaller then cut, one link'(page) {
    await page.setViewportSize({ width: 700, height: 900 });
    await page.goto(story('parts-data-card--with-thumbnails'));
    const cards = page.getByRole('listitem');
    await cards.first().waitFor();
    const heights = await cards.evaluateAll((all) => all.map((card) => card.offsetHeight));
    expect(
      'four cards with very different text, on two rows, are all the same height',
      [heights.length, new Set(heights).size],
      [4, 1],
    );
    const sizes = (selector) =>
      cards.evaluateAll(
        (all, inner) => all.map((card) => getComputedStyle(card.querySelector(inner)).fontSize),
        selector,
      );
    expect(
      'one long title sets the size for every title of the grid, so the cards match',
      await sizes('h3 > span'),
      ['16px', '16px', '16px', '16px'],
    );
    expect(
      'and one long description sets it for every description, down to 14px',
      await sizes('p'),
      ['14px', '14px', '14px', '14px'],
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
      'the description starts right under the title, whether the title has one line or three',
      new Set(gaps).size,
      1,
    );
    const cuts = await cut('p');
    expect(
      'short descriptions are whole; the one too long for the smallest size is cut off',
      [cuts[0], cuts[2], cuts[3]],
      [false, false, true],
    );
    expect(
      'the whole of a text that was cut is kept in its title',
      (await cards.nth(3).locator('p').locator('..').getAttribute('title')).endsWith(
        'before the deadline.',
      ),
      true,
    );
    const shapes = await cards.first().evaluate((card) =>
      [...card.firstElementChild.children].map((part) => {
        const box = part.getBoundingClientRect();
        return Math.round((box.width / box.height) * 10) / 10;
      }),
    );
    expect(
      'the picture and the words are two golden rectangles of the same size',
      shapes,
      [1.6, 1.6],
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
    expect('and goes when the pointer leaves', await tip.isVisible(), false);

    const focused = () => page.evaluate(() => document.activeElement.textContent);
    await more.focus();
    expect('it can be focused, and shows then too', await tip.isVisible(), true);
    expect('read as a count', await focused(), '+33 more');
    await page.keyboard.press('Escape');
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
    const heights = await cards.evaluateAll((all) => all.map((card) => card.offsetHeight));
    expect('lying cards are all the same height too', new Set(heights).size, 1);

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
  },

  async 'attachment: taken away in the composer, a link in a message, its state in words'(page) {
    await page.goto(story('parts-chat-and-ai-composer--with-attachments'));
    const files = page.getByRole('list', { name: 'Attachments' }).getByRole('listitem');
    await files.first().waitFor();
    const words = await files.allInnerTexts();
    expect(
      'each file says its name and its size or state',
      [words[0], words[1].includes('tax-return-2025.pdf'), words[1].includes('Uploading 40%')],
      ['application-form.pdf\n242 KB', true, true],
    );
    expect(
      'and has a button to take it away, named after the file',
      await page.getByRole('button', { name: 'Remove application-form.pdf' }).count(),
      1,
    );

    await page.goto(story('parts-chat-and-ai-attachment--in-a-message'));
    expect(
      'in a message the name is a link',
      await page.getByRole('link', { name: 'application-form.pdf' }).getAttribute('href'),
      '#application-form',
    );

    await page.goto(story('parts-chat-and-ai-attachment--failed'));
    expect(
      'a file that failed says why',
      (await page.getByRole('listitem').innerText()).includes(
        'Failed: The file is larger than 10 MB.',
      ),
      true,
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
          if (name && fiber.flags & 1) window.renders[name] = (window.renders[name] || 0) + 1;
          // Nothing under it was drawn again when its children are the very ones of last time.
          const skipped = fiber.alternate && fiber.child === fiber.alternate.child;
          if (fiber.child && !skipped) walk(fiber.child);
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

    await page.context().grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.getByRole('button', { name: 'Copy code' }).click();
    expect(
      'the copy button copies the code',
      await page.evaluate(() => navigator.clipboard.readText()),
      "SELECT email FROM applications WHERE id = 'A-1024';",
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
      await page.getByRole('listbox').evaluate((el) => el.getBoundingClientRect().height <= 230),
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

  async 'file upload: rejection, failure, retry, remove'(page) {
    await page.goto(story('parts-files-fileupload--multiple'));
    const nfd = '보고서.pdf'.normalize('NFD'); // how macOS sends Korean file names
    await page.locator('input[type=file]').setInputFiles([
      { name: nfd, mimeType: 'application/pdf', buffer: Buffer.alloc(1000) },
      { name: 'will-fail.png', mimeType: 'image/png', buffer: Buffer.alloc(1000) },
      { name: 'notes.txt', mimeType: 'text/plain', buffer: Buffer.alloc(10) },
    ]);
    expect(
      'a file of the wrong type is refused with a reason',
      await page.getByRole('alert').textContent(),
      'notes.txt is not an accepted file type.',
    );
    await page.getByText('Uploaded', { exact: true }).waitFor({ timeout: 8000 });
    expect(
      'the file name is shown in composed form (NFC)',
      await page.getByText(nfd.normalize('NFC'), { exact: true }).count(),
      1,
    );
    await page.getByText('Failed: The server refused this file.').waitFor({ timeout: 8000 });
    expect(
      'a failed file offers a retry',
      await page.getByRole('button', { name: 'Try will-fail.png again' }).count(),
      1,
    );
    await page.getByRole('button', { name: 'Remove will-fail.png' }).click();
    expect(
      'removing takes the row away',
      await page.getByRole('listitem').filter({ hasText: 'will-fail.png' }).count(),
      0,
    );
    expect(
      'and moves focus to the choose button',
      await page.evaluate(() => document.activeElement.textContent),
      'Choose files',
    );
  },

  async 'S3 uploader: bytes, names, signature, retry, cancel'(page, { s3 }) {
    await page.goto(story('parts-files-fileupload-with-s3--default'));
    const pick = (files) => page.locator('input[type=file]').setInputFiles(files);
    const binary = crypto.randomBytes(200 * 1024);
    binary[0] = 0xff; // not valid UTF-8 on purpose
    const nfd = '見積書 견적서.pdf'.normalize('NFD');

    await pick([
      { name: nfd, mimeType: 'application/pdf', buffer: binary },
      { name: 'data.hwp', mimeType: '', buffer: Buffer.from('한글') },
    ]);
    await page.getByText('Uploaded', { exact: true }).nth(1).waitFor({ timeout: 8000 });
    const pdf = s3.stored.find((file) => file.bytes === binary.length);
    expect('the bytes arrive unchanged', pdf && pdf.sha, sha(binary));
    expect('the Content-Type is the one that was signed', pdf && pdf.type, 'application/pdf');
    expect(
      'the name given to the server is NFC',
      s3.presigned.some((file) => file.name === nfd.normalize('NFC')),
      true,
    );
    expect(
      'a file with no type is sent as octet-stream',
      s3.stored.some((file) => file.type === 'application/octet-stream'),
      true,
    );

    s3.mode = 'mismatch';
    await pick([
      { name: 'mismatch.json', mimeType: 'application/json', buffer: Buffer.from('{}') },
    ]);
    await page.getByText(/does not match what was signed/).waitFor({ timeout: 8000 });
    expect(
      'a signature mismatch is explained',
      await page.getByText(/does not match what was signed/).count(),
      1,
    );

    s3.mode = 'flaky';
    s3.failsLeft = 2;
    const before = s3.presigned.length;
    await pick([
      { name: 'flaky.bin', mimeType: 'application/octet-stream', buffer: crypto.randomBytes(1000) },
    ]);
    await page
      .locator('li', { hasText: 'flaky.bin' })
      .getByText('Uploaded')
      .waitFor({ timeout: 15000 });
    expect('a 503 is retried with a fresh signature each time', s3.presigned.length - before, 3);

    s3.mode = 'hang';
    await pick([
      { name: 'slow.bin', mimeType: 'application/octet-stream', buffer: crypto.randomBytes(1000) },
    ]);
    await page
      .locator('li', { hasText: 'slow.bin' })
      .getByText(/Uploading/)
      .waitFor({ timeout: 8000 });
    await page.getByRole('button', { name: 'Remove slow.bin' }).click();
    expect(
      'an upload in flight can be cancelled',
      await page.getByRole('listitem').filter({ hasText: 'slow.bin' }).count(),
      0,
    );
    s3.mode = 'ok';
  },

  async 'Uppy adapter: restrictions and progress come from Uppy'(page) {
    await page.goto(story('parts-files-fileupload-with-uppy--default'));
    await page.locator('input[type=file]').setInputFiles([
      { name: 'photo.png', mimeType: 'image/png', buffer: Buffer.alloc(3000) },
      { name: 'notes.txt', mimeType: 'text/plain', buffer: Buffer.alloc(10) },
    ]);
    expect(
      'Uppy refuses the wrong type in its own words',
      await page.getByRole('alert').textContent(),
      'You can only upload: .pdf, image/*',
    );
    await page.getByText('Uploaded', { exact: true }).waitFor({ timeout: 8000 });
    expect(
      'the accepted file finishes',
      await page.locator('li', { hasText: 'photo.png' }).count(),
      1,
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
    const context = await browser.newContext({ ...devices['iPhone 13'] });
    const phone = await context.newPage();
    await phone.goto(story('parts-actions-button--outline'));
    const button = phone.getByRole('button').first();
    const before = await button.evaluate((el) => getComputedStyle(el).backgroundColor);
    await button.tap();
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

(async () => {
  const s3 = { mode: 'ok', failsLeft: 0, presigned: [], stored: [] };
  const [storybook, bucket] = await Promise.all([serveStorybook(), serveS3(s3)]);
  const browser = await chromium.launch();
  const only = process.argv[2]; // run one test: node scripts/behaviour.cjs "dialog"

  for (const [name, run] of Object.entries(tests)) {
    if (only && !name.includes(only)) continue;
    const page = await browser.newPage({ viewport: { width: 900, height: 900 } });
    const before = failures.length;
    try {
      await run(page, { s3, browser });
    } catch (error) {
      failures.push(`${name}\n      stopped: ${String(error.message).split('\n')[0]}`);
    }
    console.log(`${failures.length === before ? 'ok  ' : 'FAIL'} ${name}`);
    await page.close();
  }

  console.log(`\n${checks} checks, ${failures.length} failed`);
  for (const failure of failures) console.log(`\n  - ${failure}`);
  await browser.close();
  storybook.close();
  bucket.close();
  process.exit(failures.length ? 1 : 0);
})();
