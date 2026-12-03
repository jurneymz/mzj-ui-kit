import { vars as theme } from '../theme/tokens.css';

/**
 * Names the pipeline parts use, mapped onto the shared DADS theme.
 * Nothing here is a raw value: change the theme (or the key colour) and the pipeline follows.
 */
export const vars = {
  color: {
    card: theme.color.surfaceSubtle,
    panel: theme.color.surface,
    text: theme.color.textStrong,
    textBody: theme.color.text,
    textMuted: theme.color.textSecondary,
    textFaint: theme.color.textPlaceholder,
    line: theme.color.track,
    ring: theme.color.textPlaceholder, // 4.5:1, so the empty status ring is visible to everyone
    tile: theme.color.surfaceSubtle,
    tileBorder: theme.color.borderSubtle,
    chip: theme.color.track,
    chipText: theme.color.text,
    idleDot: theme.color.textPlaceholder,
    running: theme.color.progress,
    runningText: theme.color.progressText,
    runningTile: theme.color.progressSubtle,
    runningRow: theme.color.progressSubtle,
    runningRing: theme.color.progressBorder,
    done: theme.color.success,
    doneText: theme.color.successText,
    doneTile: theme.color.successSubtle,
    doneBadge: theme.color.success,
    onFill: theme.color.textOnFill,
    logCommand: theme.color.textSecondary,
    logLine: theme.color.text,
    footerText: theme.color.textSecondary,
    cursor: theme.color.disabledFill,
  },
  font: theme.font,
  fontSize: theme.fontSize,
  fontWeight: theme.fontWeight,
  text: theme.text,
  radius: {
    card: theme.radius[24],
    panel: theme.radius[16],
    tile: theme.radius[8],
    row: theme.radius[8],
    pill: theme.radius.full,
  },
  space: {
    ...theme.space,
    cardInset: theme.space[12],
    headerInset: theme.space[12],
    panelGap: theme.space[12],
  },
  motion: {
    layout: theme.motion.change,
    // Not a change but a steady flow: the bar trails the timer by about 0.3s (measured).
    progressLag: '300ms linear',
    fade: theme.motion.change,
    enter: theme.motion.enter,
    spin: '900ms',
    ping: '1070ms', // measured: connector dot period, 64 frames at 60fps
  },
};
