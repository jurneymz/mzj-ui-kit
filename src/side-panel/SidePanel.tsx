import { useId, type ComponentPropsWithoutRef, type ReactNode } from 'react';
import { IconButton } from '../button/IconButton';
import { CloseIcon } from '../icons';
import { useMessages } from '../locale/LocaleContext';
import { cx } from '../theme/cx';
import * as s from './SidePanel.css';

export interface SidePanelProps extends Omit<ComponentPropsWithoutRef<'aside'>, 'title'> {
  /** What the panel holds: "Sources", "Details". */
  title: ReactNode;
  /** Shows a close button. Left out, the panel is always there. */
  onClose?: () => void;
  children: ReactNode;
}

/**
 * A panel beside the content, for what belongs to it but is not part of it: the sources of an
 * answer, suggested corrections, the details of a selected row. It does not cover the page and does
 * not take the focus away, unlike a dialog. Put it in the `panel` of a `SplitLayout`.
 */
export function SidePanel({ title, onClose, children, className, ...rest }: SidePanelProps) {
  const { sidePanel } = useMessages();
  const titleId = useId();

  return (
    <aside className={cx(s.panel, className)} aria-labelledby={titleId} {...rest}>
      <div className={s.header}>
        <h2 id={titleId} className={s.title}>
          {title}
        </h2>
        {onClose && (
          <IconButton
            variant="ghost"
            className={s.close}
            aria-label={sidePanel.close}
            icon={<CloseIcon />}
            onClick={onClose}
          />
        )}
      </div>
      <div className={s.body}>{children}</div>
    </aside>
  );
}
