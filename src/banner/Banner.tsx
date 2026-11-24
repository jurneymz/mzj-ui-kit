import { useId, type ComponentPropsWithoutRef, type ReactNode } from 'react';
import { IconButton } from '../button/IconButton';
import { CloseIcon } from '../icons';
import { useMessages } from '../locale/LocaleContext';
import { cx } from '../theme/cx';
import { ToneIcon } from '../tone/ToneIcon';
import type { Tone } from '../tone/tone';
import * as s from './Banner.css';

export interface BannerProps extends Omit<ComponentPropsWithoutRef<'section'>, 'title'> {
  /** Default: `info`. */
  tone?: Tone;
  /** The message in one line. */
  title: ReactNode;
  /** Details, and links or buttons for what to do next. */
  children?: ReactNode;
  /** Shows a close button. Leave it out for a message that must stay. */
  onClose?: () => void;
  /**
   * Read the banner aloud when it appears. Set it for a banner that shows up after something the
   * person did (saved, failed). Leave it off for one that is part of the page from the start.
   */
  announce?: boolean;
}

/** A message for the whole page or section: news, a result, a warning, a failure. Stays until closed. */
export function Banner({
  tone = 'info',
  title,
  children,
  onClose,
  announce = false,
  className,
  ...rest
}: BannerProps) {
  const messages = useMessages();
  const titleId = useId();

  let role: 'alert' | 'status' | undefined;
  if (announce) role = tone === 'error' ? 'alert' : 'status';

  return (
    <section
      className={cx(s.banner[tone], className)}
      aria-labelledby={titleId}
      role={role}
      {...rest}
    >
      <ToneIcon tone={tone} className={s.icon} />
      <div className={s.text}>
        <h2 id={titleId} className={s.title}>
          {title}
        </h2>
        {children && <div className={s.body}>{children}</div>}
      </div>
      {onClose && (
        <IconButton
          variant="ghost"
          className={s.close}
          aria-label={messages.banner.close}
          icon={<CloseIcon />}
          onClick={onClose}
        />
      )}
    </section>
  );
}
