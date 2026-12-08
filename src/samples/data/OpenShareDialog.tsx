import { SharePaymentLinkDialog } from '@/samples/payment-links/SharePaymentLinkDialog';

const noop = () => undefined;

/** The share dialog on its own, already open, for the story that shows it. */
export function OpenShareDialog() {
  return <SharePaymentLinkDialog open onClose={noop} link="https://pay.example.com/l/6329103" />;
}
