import { style } from '@vanilla-extract/css';
import { row, stack, text } from '../theme/common.css';
import { vars } from '../theme/tokens.css';

/**
 * Layout around the samples in stories: how wide the sample is and how its parts are spaced.
 * Storybook only. Stories use these instead of writing `style={{ ... }}`.
 */

/* Widths */
export const narrow = style({ maxWidth: 420 });
export const medium = style({ maxWidth: 480 });
export const wide = style({ maxWidth: 520 });
export const wider = style({ ...stack(vars.space[4]), maxWidth: 600 });
/** A column for an article or a long answer. */
export const article = style({ maxWidth: 680 });
export const short = style({ maxWidth: 160 });

/* Stacks of fields */
export const fields = style({ ...stack(vars.space[16]), maxWidth: 420 });
export const fieldsLoose = style({ ...stack(vars.space[24]), maxWidth: 480 });
export const choices = style({ display: 'grid', justifyItems: 'start' });

/* Rows of buttons */
export const buttons = style({ display: 'flex', flexWrap: 'wrap', gap: vars.space[16] });
export const buttonsCentered = style({ ...row(vars.space[16]), flexWrap: 'wrap' });
export const actions = style({ display: 'flex', gap: vars.space[12] });

/* Room around something that opens over the page */
export const stage = style({ minHeight: 420, padding: vars.space[16] });
export const stageTall = style({ minHeight: 640, padding: vars.space[16] });
export const stageList = style({ minHeight: 360 });
/* Room for a calendar that opens under a field */
export const stageCalendar = style({ minHeight: 640 });
export const below = style({ marginTop: vars.space[24] });
/* Room for something that opens upward, such as a tooltip */
export const roomAbove = style({ margin: '96px 0 0' });

/* Results */
export const values = style({
  margin: 0,
  fontSize: vars.text.caption.size,
  whiteSpace: 'pre-wrap',
});

/* Dialog example */
export const dialogHeader = style({ padding: '16px 56px 8px 16px' });
export const dialogActions = style({
  display: 'flex',
  justifyContent: 'flex-end',
  gap: vars.space[8],
  padding: vars.space[16],
});

/* Pale rounded panel behind a sample */
export const panel = style({
  maxWidth: 404,
  borderRadius: vars.radius[16],
  background: vars.color.surfaceSubtle,
  overflow: 'hidden',
});

/* A title inside a sample */
export const sampleTitle = style({ margin: 0, ...text.label });

/* Pipeline parts */
export const partsRow = style({ ...row(vars.space[24]), flexWrap: 'wrap' });
export const partFrame = style({
  maxWidth: 576,
  border: `1px solid ${vars.color.borderSubtle}`,
  borderRadius: vars.radius[16],
});
// The stepper stacks its steps when its own container is narrow, so the frame has to be a container.
export const partFrameContainer = style([partFrame, { containerType: 'inline-size' }]);

/* A page inside the app shell */
export const page = style({ display: 'grid', gap: vars.space[24], maxWidth: 960 });
export const pageTitle = style({ margin: 0, ...text.headingMedium, color: vars.color.textStrong });

/* Chat and assistant examples: the title, the messages (which scroll) and the composer */
const chatColumn = style({
  display: 'grid',
  gridTemplateRows: 'auto minmax(0, 1fr) auto',
  gap: vars.space[16],
});
/** Inside `AppShell`: the window minus the header band and the padding of <main>. */
export const chatInShell = style([
  chatColumn,
  { height: 'calc(100dvh - 56px - 72px)', maxWidth: 760 },
]);
/** On its own: a centred column as tall as the window. The suggestions sit between title and list. */
export const assistantPage = style({
  display: 'grid',
  gridTemplateRows: 'auto auto minmax(0, 1fr) auto',
  gap: vars.space[16],
  boxSizing: 'border-box',
  height: '100dvh',
  maxWidth: 760,
  margin: '0 auto',
  padding: vars.space[24],
});
/** A sentence of an answer. The answer itself spaces its pieces. */
export const answerText = style({ margin: 0 });

/* A sidebar with a button above a list */
export const sidebarStack = style({ display: 'grid', gap: vars.space[16] });
export const sidebarAction = style({ padding: `0 ${vars.space[16]}` });
/* Room for a menu that opens under its button, at the right of the row */
export const menuStage = style({
  display: 'flex',
  flexDirection: 'row-reverse',
  justifyContent: 'flex-end',
  alignItems: 'center',
  gap: vars.space[16],
  minHeight: 220,
  alignContent: 'start',
  paddingLeft: 160,
});
