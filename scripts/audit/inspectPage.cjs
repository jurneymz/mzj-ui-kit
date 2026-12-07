// The checks of the accessibility audit that look at one story as it stands. `inspectPage` runs
// inside the page (Playwright sends its text there), so everything it uses is written inside it.

/** Looks at the story on the page and returns what it found, one list for each kind of finding. */
function inspectPage() {
  const root = document.querySelector('dialog[open]') || document.getElementById('storybook-root');

  /** Tags that hold a run of text, and tags that are a block: a block inside a run is a mistake. */
  const PHRASING = [
    'SPAN',
    'A',
    'BUTTON',
    'P',
    'LABEL',
    'H1',
    'H2',
    'H3',
    'H4',
    'H5',
    'H6',
    'TIME',
  ];
  const BLOCK = ['DIV', 'P', 'UL', 'OL', 'SECTION', 'TABLE', 'H1', 'H2', 'H3', 'H4', 'H5', 'H6'];
  const BLOCK_ONLY = ['HEADER', 'FOOTER', 'FIGURE', 'NAV', 'MAIN', 'DIALOG'];
  const CAN_BE_USED = 'a[href],button,input,select,textarea,[tabindex]:not([tabindex="-1"])';
  const INSIDE_ANOTHER = 'a a,a button,button a,button button,label button';
  const USABLE_BUT_HIDDEN =
    '[aria-hidden="true"] a[href],[aria-hidden="true"] button,[aria-hidden="true"] input';
  const SMALLEST_TEXT = 14;
  const SMALLEST_TARGET = 24;
  const GOOD_TARGET = 44;

  function isShown(el) {
    const box = el.getBoundingClientRect();
    const style = getComputedStyle(el);
    if (box.width <= 1) return false;
    if (box.height <= 1) return false;
    if (style.visibility === 'hidden') return false;
    return style.display !== 'none';
  }
  const isHiddenFromReaders = (el) => Boolean(el.closest('[aria-hidden="true"]'));
  const startOf = (el) => el.outerHTML.slice(0, 60);
  const nameOf = (el) => {
    const label = el.getAttribute('aria-label') || el.textContent.trim().slice(0, 20);
    return `${el.tagName}:${label}`;
  };

  /** Every piece of text a person can see and a screen reader reads, with the element it is in. */
  function shownTexts() {
    const texts = [];
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      const parent = node.parentElement;
      const words = node.textContent.trim();
      const counts = words !== '' && isShown(parent) && !isHiddenFromReaders(parent);
      if (counts) texts.push({ node, parent, words });
    }
    return texts;
  }

  // --- reflow: the page must not scroll sideways
  function sidewaysScroll() {
    const wide = document.documentElement.scrollWidth;
    if (wide <= window.innerWidth + 1) return null;
    return `scrollWidth ${wide} > ${window.innerWidth}`;
  }

  // --- targets: what can be pressed, and how large it is
  const usable = [...root.querySelectorAll(CAN_BE_USED)].filter(isShown);

  /** A link whose `::after` covers its card is pressed anywhere on the card. */
  function coversItsBox(el) {
    const cover = getComputedStyle(el, '::after');
    if (cover.content === 'none') return false;
    if (cover.position !== 'absolute') return false;
    return [cover.top, cover.right, cover.bottom, cover.left].every((side) => side === '0px');
  }
  function pressBox(el) {
    if (!el.offsetParent) return el.getBoundingClientRect();
    if (!coversItsBox(el)) return el.getBoundingClientRect();
    return el.offsetParent.getBoundingClientRect();
  }
  const targets = usable.map((el) => {
    const box = pressBox(el);
    return { t: nameOf(el), w: Math.round(box.width), h: Math.round(box.height) };
  });
  const shortSide = (target) => Math.min(target.w, target.h);
  const tooSmall = (target) => shortSide(target) < SMALLEST_TARGET;
  const smallish = (target) => !tooSmall(target) && shortSide(target) < GOOD_TARGET;

  function hasName(el) {
    if (el.getAttribute('aria-label')) return true;
    if (el.getAttribute('aria-labelledby')) return true;
    if (el.textContent.trim()) return true;
    if (el.getAttribute('title')) return true;
    return Boolean(el.labels && el.labels.length);
  }

  // --- text: its size, and whether a box cuts it off
  const texts = shownTexts();

  function smallTexts() {
    const found = new Set();
    for (const { parent, words } of texts) {
      const size = parseFloat(getComputedStyle(parent).fontSize);
      if (size < SMALLEST_TEXT) found.add(`${size}px "${words.slice(0, 20)}"`);
    }
    return [...found];
  }

  function hidesOverflow(el) {
    const style = getComputedStyle(el);
    return [style.overflow, style.overflowX, style.overflowY].includes('hidden');
  }
  function sticksOut(inner, outer) {
    if (inner.right > outer.right + 1) return true;
    if (inner.bottom > outer.bottom + 1) return true;
    return inner.left < outer.left - 1;
  }
  /** Whether a box around the text hides a part of it. */
  function isCutOff(node, parent) {
    // Text that a part cuts off on purpose (a card of a set height), with the whole of it in
    // `title`, is marked `data-cut="intended"` and is not a finding.
    if (parent.closest('[data-cut="intended"]')) return false;

    const range = document.createRange();
    range.selectNodeContents(node);
    const box = range.getBoundingClientRect();
    for (let around = parent; around && around !== document.body; around = around.parentElement) {
      const cuts = hidesOverflow(around) && sticksOut(box, around.getBoundingClientRect());
      if (cuts) return true;
    }
    return false;
  }
  function clippedTexts() {
    const cut = texts.filter(({ node, parent }) => isCutOff(node, parent));
    return [...new Set(cut.map(({ words }) => `"${words.slice(0, 24)}"`))];
  }

  // --- structure: nesting, ids, headings
  function isBlockInsideText(el) {
    const parent = el.parentElement;
    if (!parent) return false;
    if (!PHRASING.includes(parent.tagName)) return false;
    // A link may hold blocks.
    if (parent.tagName === 'A') return false;
    return BLOCK.includes(el.tagName) || BLOCK_ONLY.includes(el.tagName);
  }
  function wrongNesting() {
    return [...root.querySelectorAll('*')]
      .filter(isBlockInsideText)
      .map(
        (el) => `<${el.tagName.toLowerCase()}> inside <${el.parentElement.tagName.toLowerCase()}>`,
      );
  }

  function repeatedIds() {
    const times = {};
    for (const el of document.querySelectorAll('[id]')) times[el.id] = (times[el.id] || 0) + 1;
    return Object.keys(times).filter((id) => times[id] > 1);
  }

  /** "2>4" when a heading level is skipped on the way down, otherwise null. */
  function skippedHeading() {
    const levels = [...root.querySelectorAll('h1,h2,h3,h4,h5,h6')].map((h) => Number(h.tagName[1]));
    const skips = levels.some((level, index) => index > 0 && level > levels[index - 1] + 1);
    if (!skips) return null;
    return levels.join('>');
  }

  // --- motion: what is still moving (looked at with reduced motion asked for)
  /** Animations and transitions of the story itself, not of Storybook's own loader around it. */
  function runningAnimations() {
    const ofTheStory = (animation) => root.contains(animation.effect.target);
    const running = (animation) => animation.playState === 'running';
    return document.getAnimations().filter(ofTheStory).filter(running).length;
  }

  return {
    overflow: sidewaysScroll(),
    smallTargets: targets.filter(tooSmall),
    sub44: targets.filter(smallish),
    smallText: smallTexts(),
    nesting: wrongNesting(),
    nestedInteractive: [...root.querySelectorAll(INSIDE_ANOTHER)].map(startOf),
    dupIds: repeatedIds(),
    hiddenFocusable: [...root.querySelectorAll(USABLE_BUT_HIDDEN)].filter(isShown).map(startOf),
    headingSkip: skippedHeading(),
    unnamed: usable.filter((el) => !hasName(el)).map(startOf),
    clipped: clippedTexts(),
    running: runningAnimations(),
  };
}

/**
 * The element that has the focus and the outline that shows it, or null when nothing has it.
 * Runs inside the page. The indicator may be on the element, or on a part around it that shows
 * the focus for it (a card whose title is the link): the nearest one with an outline counts.
 */
function focusedElement() {
  const focused = document.activeElement;
  if (!focused) return null;
  if (focused === document.body) return null;

  const hasOutline = (el) => {
    const style = getComputedStyle(el);
    return style.outlineStyle !== 'none' && parseFloat(style.outlineWidth) >= 2;
  };
  let shown = focused;
  for (let around = focused; around && around !== document.body; around = around.parentElement) {
    if (hasOutline(around)) {
      shown = around;
      break;
    }
  }

  const label = focused.getAttribute('aria-label') || focused.textContent.trim().slice(0, 20);
  return { t: `${focused.tagName}:${label}`, indicated: hasOutline(shown) };
}

module.exports = { inspectPage, focusedElement };
