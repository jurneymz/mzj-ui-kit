import { useState } from 'react';
import { ApprovalRequest, type ApprovalStatus } from '@/chat/ApprovalRequest';
import { SummaryList } from '@/summary-list/SummaryList';
import { useStoryText } from '@/storybook/storyLocale';
import { T } from '@/storybook/T';

export interface SendEmailApprovalProps {
  /** Start already decided, to show the two outcomes. */
  startAs?: ApprovalStatus;
}

/** Story helper: an assistant asks before it sends an email. The decision is kept here. */
export function SendEmailApproval({ startAs = 'pending' }: SendEmailApprovalProps) {
  const t = useStoryText();
  const [status, setStatus] = useState(startAs);

  const handleApprove = () => setStatus('approved');
  const handleReject = () => setStatus('rejected');

  return (
    <ApprovalRequest
      title={<T>Send this email?</T>}
      status={status}
      approveLabel={<T>Send</T>}
      onApprove={handleApprove}
      onReject={handleReject}
    >
      <SummaryList
        items={[
          { label: t('To'), value: 'hana@example.com' },
          { label: t('Subject'), value: t('Your application was received') },
        ]}
      />
    </ApprovalRequest>
  );
}
