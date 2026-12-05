// Serves the built Storybook (storybook-static/) from disk, for the scripts that open it in a
// browser: the behaviour tests and the accessibility audit.
const http = require('http');
const fs = require('fs');
const path = require('path');

const STORYBOOK = path.join(__dirname, '..', '..', 'storybook-static');

const CONTENT_TYPES = {
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.html': 'text/html',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
};

function answer(req, res) {
  const file = path.join(STORYBOOK, decodeURIComponent(req.url.split('?')[0]));
  fs.readFile(file, (error, data) => {
    if (error) {
      res.writeHead(404);
      res.end();
      return;
    }
    const type = CONTENT_TYPES[path.extname(file)] || 'application/octet-stream';
    res.writeHead(200, { 'content-type': type });
    res.end(data);
  });
}

/** Starts the server on `port`. Resolves with it once it listens; call `.close()` when done. */
function serveStorybook(port) {
  return new Promise((resolve) => {
    const server = http.createServer(answer).listen(port, () => resolve(server));
  });
}

/** The stories of the built Storybook: `{ id, title, name }` for each. */
function listStories() {
  const index = JSON.parse(fs.readFileSync(path.join(STORYBOOK, 'index.json'), 'utf8'));
  return Object.values(index.entries).filter((entry) => entry.type === 'story');
}

module.exports = { serveStorybook, listStories };
