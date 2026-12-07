import { style } from '@vanilla-extract/css';
import { row, stack, text } from '../theme/common.css';
import { pageBottom, pageTop, proportion } from '../theme/layout.css';
import { vars } from '../theme/tokens.css';

/**
 * Layout around the samples in stories: how wide the sample is and how its parts are spaced.
 * Storybook only. Stories use these instead of writing `style={{ ... }}`.
 */

/* Widths */
export const narrow = style({ maxWidth: proportion.narrow });
export const medium = style({ maxWidth: proportion.narrow });
export const wide = style({ maxWidth: proportion.narrow });
export const wider = style({ ...stack(vars.space[4]), maxWidth: proportion.column });
/** A column for an article or a long answer. */
export const article = style({ maxWidth: proportion.column });
export const short = style({ maxWidth: 160 });

/* Stacks of fields */
export const fields = style({ ...stack(vars.space[16]), maxWidth: proportion.narrow });
export const fieldsLoose = style({ ...stack(vars.space[24]), maxWidth: proportion.narrow });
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
export const page = style({ display: 'grid', gap: vars.space[24], maxWidth: proportion.wide });
export const pageTitle = style({ margin: 0, ...text.headingMedium, color: vars.color.textStrong });

/** A conversation on its own, without `AppShell`: room around the `ChatLayout`, which fills the window. */
export const assistantPage = style({
  vars: { [pageTop]: vars.space[24], [pageBottom]: vars.space[24] },
  padding: vars.space[24],
});
/** A sentence of an answer. The answer itself spaces its pieces. */
export const answerText = style({ margin: 0 });

/* A sidebar with a button above a list */
export const sidebarStack = style({ display: 'grid', gap: vars.space[24] });
export const sidebarAction = style({ display: 'grid', padding: `0 ${vars.space[24]}` });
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

/* A table with its page navigation under it */
export const tableWithPages = style({ display: 'grid', gap: vars.space[16] });
/** A `SelectionBar` and its table, as one cell of the page: the table scrolls inside it. */
export const tableWithBar = style({ minWidth: 0 });

/* The choices above a composer: side by side, aligned at the bottom, wrapping on a narrow screen */
export const modelChoice = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'flex-end',
  gap: `${vars.space[8]} ${vars.space[24]}`,
});

/* A long task: its state, its steps beside what is being done now, and what it has cost */
export const longTask = style({
  display: 'grid',
  gap: vars.space[24],
  maxWidth: proportion.column,
});
export const longTaskTools = style({ display: 'grid', gap: vars.space[8], justifyItems: 'start' });

/* A button under the text of a banner */
export const bannerAction = style({ marginTop: vars.space[8] });

/* Stands in for a picture: an icon in the middle of the room the picture would take */
export const sampleThumbnail = style({
  display: 'grid',
  placeItems: 'center',
  width: '100%',
  height: '100%',
  color: vars.color.textSecondary,
});

/* The boxes of the motion sample: each one plays one way of appearing */
export const motionBoxes = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: vars.space[16],
  margin: 0,
  padding: 0,
  listStyle: 'none',
  overflow: 'hidden',
});
export const motionBox = style({
  display: 'grid',
  placeItems: 'center',
  width: '10em',
  height: '6em',
  border: `1px solid ${vars.color.border}`,
  borderRadius: vars.radius[8],
  background: vars.color.surface,
  fontFamily: vars.font.mono,
  ...text.caption,
});

/* Document review: a sheet of the document, and a part of it that still has to be filled in */
export const sheet = style({
  display: 'grid',
  gap: vars.space[24],
  padding: vars.space[24],
  border: `1px solid ${vars.color.divider}`,
  borderRadius: vars.radius[8],
  background: vars.color.surface,
});
export const sheetPart = style({ display: 'grid', gap: vars.space[8] });
export const missing = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: vars.space[12],
  padding: vars.space[16],
  borderRadius: vars.radius[8],
  background: vars.color.errorSubtle,
});
export const missingName = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: vars.space[8],
});
export const panelStack = style({ display: 'grid', gap: vars.space[24] });
