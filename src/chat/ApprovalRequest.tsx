import type { ReactNode } from 'react';
import { Banner } from '../banner/Banner';
import { Button } from '../button/Button';
import { useMessages } from '../locale/LocaleContext';
import * as s from './ApprovalRequest.css';

export type ApprovalStatus = 'pending' | 'approved' | 'rejected';

export interface ApprovalRequestProps {
  /** What the assistant wants to do, as a question: "Send this email?". */
  title: ReactNode;
  /** What exactly will happen: who it goes to, what changes. A `SummaryList` works well. */
  children?: ReactNode;
  /** Default: `pending`, with the two buttons. Once decided, the buttons give way to the outcome. */
  status?: ApprovalStatus;
  onApprove: () => void;
  onReject: () => void;
  /** Text of the buttons. Say what approving does: "Send". Defaults: "Approve", "Reject". */
  approveLabel?: ReactNode;
  rejectLabel?: ReactNode;
}

/**
 * An assistant asks before it does something that cannot be taken back: sending, deleting, paying.
 * It sits in the conversation and waits; nothing happens until the person decides.
 * Built from `Banner` and `Button`: a warning frame while it waits, then the outcome in words.
 */
export function ApprovalRequest({
  title,
  children,
  status = 'pending',
  onApprove,
  onReject,
  approveLabel,
  rejectLabel,
}: ApprovalRequestProps) {
  const { approval } = useMessages();

  if (status === 'approved') {
    return (
      <Banner tone="success" title={title} className={s.root} announce>
        {children}
        <p className={s.outcome}>{approval.approved}</p>
      </Banner>
    );
  }

  if (status === 'rejected') {
    return (
      <Banner tone="info" title={title} className={s.root} announce>
        {children}
        <p className={s.outcome}>{approval.rejected}</p>
      </Banner>
    );
  }

  return (
    <Banner tone="warning" title={title} className={s.root}>
      {children}
      <div className={s.actions}>
        <Button variant="outline" onClick={onReject}>
          {rejectLabel ?? approval.reject}
        </Button>
        <Button onClick={onApprove}>{approveLabel ?? approval.approve}</Button>
      </div>
    </Banner>
  );
}
