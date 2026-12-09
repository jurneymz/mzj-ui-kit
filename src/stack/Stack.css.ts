import { styleVariants } from '@vanilla-extract/css';
import { stack } from '@/theme/common.css';
import { vars } from '@/theme/tokens.css';

/** Children one under the other, with the same room between each. */
export const gap = styleVariants({
  8: stack(vars.space[8]),
  16: stack(vars.space[16]),
  24: stack(vars.space[24]),
  32: stack(vars.space[32]),
});
