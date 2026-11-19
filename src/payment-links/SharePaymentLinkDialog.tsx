import { AvatarOrbit } from '../avatar-orbit/AvatarOrbit';
import { CopyField } from '../copy-field/CopyField';
import { Dialog } from '../dialog/Dialog';
import { DialogClose } from '../dialog/DialogClose';
import { DialogDescription } from '../dialog/DialogDescription';
import { DialogTitle } from '../dialog/DialogTitle';
import { CampaignIcon, ChatBubbleIcon, ForumIcon, HubIcon, InboxIcon, LinkIcon } from '../icons';
import { ShareTargetList, type ShareTarget } from '../share/ShareTargetList';
import * as s from './SharePaymentLinkDialog.css';

export interface SharePaymentLinkDialogProps {
  open: boolean;
  onClose: () => void;
  link: string;
  /** Defaults to five common destinations. */
  targets?: ShareTarget[];
}

const defaultTargets = (link: string): ShareTarget[] => {
  const url = encodeURIComponent(link);
  return [
    { id: 'email', label: 'Email', href: `mailto:?body=${url}`, icon: <InboxIcon /> },
    { id: 'imessage', label: 'iMessage', href: `sms:?&body=${url}`, icon: <ChatBubbleIcon /> },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
      icon: <HubIcon />,
    },
    { id: 'x', label: 'X', href: `https://x.com/intent/post?url=${url}`, icon: <CampaignIcon /> },
    { id: 'whatsapp', label: 'WhatsApp', href: `https://wa.me/?text=${url}`, icon: <ForumIcon /> },
  ];
};

/** "Share payment link" dialog, assembled from Dialog, AvatarOrbit, CopyField and ShareTargetList. */
export function SharePaymentLinkDialog({
  open,
  onClose,
  link,
  targets = defaultTargets(link),
}: SharePaymentLinkDialogProps) {
  return (
    <Dialog open={open} onClose={onClose}>
      <DialogClose />
      <div className={s.hero}>
        <AvatarOrbit icon={<LinkIcon />} />
        <div className={s.heroText}>
          <DialogTitle>Share payment link</DialogTitle>
          <DialogDescription>
            Send this link to your customer so they can complete their payment.
          </DialogDescription>
        </div>
      </div>
      <div className={s.content}>
        <CopyField label="Share your link" value={link} />
        <ShareTargetList heading="Share to" targets={targets} />
      </div>
    </Dialog>
  );
}
