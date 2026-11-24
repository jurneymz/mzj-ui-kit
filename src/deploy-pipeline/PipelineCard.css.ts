import { style } from '@vanilla-extract/css';
import { vars as theme } from '../theme/tokens.css';
import { vars } from './tokens.css';

export const root = style({
  boxSizing: 'border-box',
  width: '100%',
  maxWidth: 600,
  padding: `0 ${vars.space.cardInset}`,
  border: '1px solid transparent', // visible edge in forced-colour modes
  borderRadius: vars.radius.card,
  background: vars.color.card,
  boxShadow: theme.elevation[1],
  fontFamily: vars.font.sans,
  color: vars.color.text,
  lineHeight: theme.text.body.lineHeight,
});

export const panel = style({
  boxSizing: 'border-box',
  position: 'relative',
  border: '1px solid transparent',
  borderRadius: vars.radius.panel,
  background: vars.color.panel,
  overflow: 'hidden',
  containerType: 'inline-size', // lets the parts inside adapt to the panel width
  transition: `height ${vars.motion.layout}`,
  selectors: { '& + &': { marginTop: vars.space.panelGap } },
  '@media': { '(prefers-reduced-motion: reduce)': { transition: 'none' } },
});
