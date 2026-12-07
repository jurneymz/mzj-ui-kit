// Files: choosing, uploading (also to S3 and through Uppy), attachments.
// Part of the behaviour tests: see ../behaviour.cjs.
const crypto = require('crypto');
const { expect, story, sha } = require('./harness.cjs');

module.exports = {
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

  async 'file upload: removed while uploading, retried in a hurry, at most three at once'(page) {
    await page.goto(story('parts-files-fileupload--multiple'));
    const pdf = (name) => ({ name, mimeType: 'application/pdf', buffer: Buffer.alloc(1000) });
    const rows = page.getByRole('listitem');
    const row = (name) => rows.filter({ hasText: name });
    const statesNow = () => rows.evaluateAll((all) => all.map((item) => item.innerText));

    await page
      .locator('input[type=file]')
      .setInputFiles([pdf('a.pdf'), pdf('b.pdf'), pdf('c.pdf'), pdf('d.pdf'), pdf('e-fail.pdf')]);
    await row('a.pdf').getByRole('progressbar').waitFor();
    const atStart = await statesNow();
    expect(
      'five files chosen: three upload at once, two wait their turn',
      [
        atStart.filter((text) => text.includes('Waiting')).length,
        await page.getByRole('progressbar').count(),
      ],
      [2, 3],
    );

    await page.getByRole('button', { name: 'Remove b.pdf' }).click();
    expect('a file removed while it uploads is gone at once', await row('b.pdf').count(), 0);
    await row('d.pdf').getByRole('progressbar').waitFor({ timeout: 3000 });
    expect(
      'and its place goes to a file that was waiting',
      await page.getByRole('progressbar').count(),
      3,
    );

    await page.getByText('Failed: The server refused this file.').waitFor({ timeout: 10000 });
    const done = await page.getByText('Uploaded', { exact: true }).count();
    expect(
      'the removed file never comes back as uploaded or failed',
      [done, await rows.count()],
      [3, 4],
    );

    const retry = page.getByRole('button', { name: 'Try e-fail.pdf again' });
    await retry.dblclick();
    await page.getByText('Failed: The server refused this file.').waitFor({ timeout: 10000 });
    expect(
      'Try again pressed twice in a hurry uploads the file once more, not twice',
      [await row('e-fail.pdf').count(), await rows.count()],
      [1, 4],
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
};
