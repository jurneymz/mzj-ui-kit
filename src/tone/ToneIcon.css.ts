import { styleVariants } from '@vanilla-extract/css';
import { vars } from '../theme/tokens.css';

export const icon = styleVariants({
  info: { flex: 'none', color: vars.color.info },
  success: { flex: 'none', color: vars.color.success },
  warning: { flex: 'none', color: vars.color.warning },
  error: { flex: 'none', color: vars.color.error },
});
