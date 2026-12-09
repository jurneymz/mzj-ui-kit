// What every behaviour test uses: `expect`, the address of a story, and the two small servers
// the tests run against (the built Storybook, and a stand-in for a server that signs uploads and
// for S3). See ../behaviour.cjs.
const http = require('http');
const crypto = require('crypto');
const { serveStorybook } = require('../lib/serveStorybook.cjs');

const PORT = 6108;
const S3_PORT = 6131;

/** What went wrong, and how many things were checked, over the whole run. */
const results = { failures: [], checks: 0 };

/** Records one expectation. The run goes on after a failure, so one run shows everything that broke. */
function expect(name, actual, expected) {
  results.checks += 1;
  const got = JSON.stringify(actual);
  const wanted = JSON.stringify(expected);
  if (got === wanted) return;
  results.failures.push(`${name}\n      expected ${wanted}\n      got      ${got}`);
}

const sha = (buffer) => crypto.createHash('sha256').update(buffer).digest('hex');

/** The address of a story on its own, in a language. */
const story = (id, locale = 'en') =>
  `http://localhost:${PORT}/iframe.html?id=${id}&viewMode=story&globals=locale:${locale}`;

/**
 * Waits until what was closed has left the page: a toast, a menu or a tooltip fades out first.
 * That is when no movement that plays once is still running, and React has drawn what follows.
 * Give `what` (the thing that leaves) where there is one to point at: some browsers do not list
 * the movements of a page, and then the wait is for the thing itself, for up to three seconds.
 */
async function leftThePage(page, what) {
  // A moment first, for the way out to begin: Safari hands a key or the pointer to the page a
  // little after the test let go of it.
  await page.waitForTimeout(100);
  await page.waitForFunction(() =>
    document
      .getAnimations()
      .filter((animation) => animation.effect.getComputedTiming().iterations !== Infinity)
      .every((animation) => animation.playState !== 'running'),
  );
  await page.waitForTimeout(50);
  if (what) await what.waitFor({ state: 'hidden', timeout: 3000 }).catch(() => {});
}

/** { year, month, day } -> "2025-2-18", as typed. */
const toIso = (date) => `${date.year}-${date.month}-${date.day}`;

const CORS = {
  'access-control-allow-origin': '*',
  'access-control-allow-headers': '*',
  'access-control-allow-methods': 'PUT,POST,OPTIONS',
  'access-control-expose-headers': 'ETag',
};

/** "Your server": answers /presign with an address to send the file to, signed for one content type. */
function presign(state, body, res) {
  const file = JSON.parse(body.toString());
  state.presigned.push(file);
  const key = `uploads/${crypto.randomUUID()}`;

  // `mismatch`: the server signs for another type than the browser will send.
  let signedType = file.contentType;
  if (state.mode === 'mismatch') signedType = 'text/plain';

  const url = `http://localhost:${S3_PORT}/bucket/${key}?ct=${encodeURIComponent(signedType)}`;
  res.writeHead(200, { ...CORS, 'content-type': 'application/json' });
  res.end(JSON.stringify({ url, key }));
}

/** S3: stores the file if its Content-Type is the one that was signed, as a real signature would. */
function store(state, req, body, res) {
  const shouldFail = state.mode === 'flaky' && state.failsLeft > 0;
  if (shouldFail) {
    state.failsLeft -= 1;
    res.writeHead(503, CORS);
    res.end();
    return;
  }
  // Never answers: used to test cancelling.
  if (state.mode === 'hang') return;

  const signed = new URL(req.url, 'http://x').searchParams.get('ct');
  const sent = req.headers['content-type'];
  if (signed !== sent) {
    res.writeHead(403, CORS);
    res.end('<Error><Code>SignatureDoesNotMatch</Code></Error>');
    return;
  }
  state.stored.push({ bytes: body.length, sha: sha(body), type: sent });
  res.writeHead(200, { ...CORS, etag: '"abc123"' });
  res.end();
}

/**
 * Stand-in for "your server" (/presign) and for S3. `state.mode` makes it misbehave on purpose:
 * `mismatch`, `flaky` (fails `failsLeft` times) or `hang`.
 */
function serveS3(state) {
  const answer = (req, res) => {
    if (req.method === 'OPTIONS') {
      res.writeHead(204, CORS);
      res.end();
      return;
    }
    const chunks = [];
    req.on('data', (chunk) => chunks.push(chunk));
    req.on('end', () => {
      const body = Buffer.concat(chunks);
      if (req.url === '/presign') {
        presign(state, body, res);
        return;
      }
      store(state, req, body, res);
    });
  };
  return new Promise((resolve) => {
    const server = http.createServer(answer).listen(S3_PORT, () => resolve(server));
  });
}

module.exports = {
  results,
  expect,
  sha,
  story,
  toIso,
  leftThePage,
  serveStorybook: () => serveStorybook(PORT),
  serveS3,
};
