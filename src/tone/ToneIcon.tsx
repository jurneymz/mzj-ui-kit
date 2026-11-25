import { AttentionFillIcon, CompleteFillIcon, InformationFillIcon } from '../icons';
import { useMessages } from '../locale/LocaleContext';
import { cx } from '../theme/cx';
import * as s from './ToneIcon.css';
import type { Tone } from './tone';

const icons = {
  info: InformationFillIcon,
  success: CompleteFillIcon,
  warning: AttentionFillIcon,
  error: AttentionFillIcon,
};

export interface ToneIconProps {
  tone: Tone;
  size?: number;
  /** What screen readers hear. Default: the name of the tone ("Information", "Error"). */
  label?: string;
  className?: string;
}

/** The icon of a tone, in its colour. Screen readers hear "Information", "Warning" and so on. */
export function ToneIcon({ tone, size = 24, label, className }: ToneIconProps) {
  const messages = useMessages();
  const Icon = icons[tone];
  return (
    <Icon
      size={size}
      label={label ?? messages.tone[tone]}
      className={cx(s.root[tone], className)}
    />
  );
}
