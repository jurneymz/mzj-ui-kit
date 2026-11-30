import { Button } from '../button/Button';
import { useMessages } from '../locale/LocaleContext';
import type { Recipient } from './RecipientsTable';

export interface ShareLinkButtonProps {
  recipient: Recipient;
  onShare: (recipient: Recipient) => void;
}

/** The "Share link" button of one row. Its accessible name says whose link it is. */
export function ShareLinkButton({ recipient, onShare }: ShareLinkButtonProps) {
  const { paymentLinks: text } = useMessages();
  const handleClick = () => onShare(recipient);

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={handleClick}
      aria-label={text.shareLinkWith(recipient.name)}
    >
      {text.shareLink}
    </Button>
  );
}
