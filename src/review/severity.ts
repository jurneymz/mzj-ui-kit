import type { Tone } from '../tone/tone';

/** How much a finding weighs: it must be dealt with, or it would be better to. */
export type FindingSeverity = 'required' | 'recommended';

/** The colour that goes with each: red for what must be done, yellow for what is advised. */
export const severityTone: Record<FindingSeverity, Tone> = {
  required: 'error',
  recommended: 'warning',
};
