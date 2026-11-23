import { AvatarOrbit } from '../avatar-orbit/AvatarOrbit';
import { CopyField } from '../copy-field/CopyField';
import { Dialog } from '../dialog/Dialog';
import { DialogClose } from '../dialog/DialogClose';
import { DialogDescription } from '../dialog/DialogDescription';
import { DialogTitle } from '../dialog/DialogTitle';
import { CampaignIcon, ChatBubbleIcon, ForumIcon, HubIcon, InboxIcon, LinkIcon } from '../icons';
import { ShareTargetList, type ShareTarget } from '../share/ShareTargetList';
import * as s from './SharePaymentLinkDialog.css';
import { useMessages } from '../locale/LocaleContext';

export interface SharePaymentLinkDialogProps {
  open: boolean;
  onClose: () => void;
  link: string;
  /** Defaults to five common destinations. */
  targets?: ShareTarget[];
}

const defaultTargets = (link: string, emailLabel: string): ShareTarget[] => {
  const url = encodeURIComponent(link);
  return [
    { id: 'email', label: emailLabel, href: `mailto:?body=${url}`, icon: <InboxIcon /> },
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
  targets: targetsProp,
}: SharePaymentLinkDialogProps) {
  const { paymentLinks } = useMessages();
  const targets = targetsProp ?? defaultTargets(link, paymentLinks.email);

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogClose />
      <div className={s.hero}>
        <AvatarOrbit icon={<LinkIcon />} />
        <div className={s.heroText}>
          <DialogTitle>{paymentLinks.dialogTitle}</DialogTitle>
          <DialogDescription>{paymentLinks.dialogDescription}</DialogDescription>
        </div>
      </div>
      <div className={s.content}>
        <CopyField label={paymentLinks.linkLabel} value={link} />
        <ShareTargetList heading={paymentLinks.shareTo} targets={targets} />
      </div>
    </Dialog>
  );
}
