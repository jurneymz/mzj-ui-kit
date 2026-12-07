import { useState } from 'react';
import { CellText } from '../table/CellText';
import { DataTable, type Column } from '../table/DataTable';
import { ShareLinkButton } from './ShareLinkButton';
import { SharePaymentLinkDialog } from './SharePaymentLinkDialog';
import * as s from './RecipientsTable.css';
import { KindIcon } from './RecipientKindIcon';
import { useMessages } from '../locale/LocaleContext';

export interface Recipient {
  id: string;
  name: string;
  kind: 'company' | 'person';
  currency: string;
  country: string;
  method: string;
  account: string;
  accountType: string;
  link: string;
}

export interface RecipientsTableProps {
  recipients: Recipient[];
}

/** Recipients table whose "Share link" button opens the share dialog for that row. */
export function RecipientsTable({ recipients }: RecipientsTableProps) {
  const [sharing, setSharing] = useState<Recipient | null>(null);
  const { paymentLinks: text } = useMessages();
  const closeDialog = () => setSharing(null);
  // The dialog stays mounted while closed, so it needs a link even when nobody is selected.
  let link = '';
  if (sharing) link = sharing.link;

  const columns: Column<Recipient>[] = [
    {
      id: 'name',
      header: text.columns.name,
      rowHeader: true,
      cell: (recipient) => (
        <span className={s.name}>
          <span className={s.avatar}>
            <KindIcon kind={recipient.kind} />
          </span>
          {recipient.name}
        </span>
      ),
    },
    {
      id: 'currency',
      header: text.columns.currency,
      cell: (recipient) => <CellText primary={recipient.currency} secondary={recipient.country} />,
    },
    { id: 'method', header: text.columns.method, cell: (recipient) => recipient.method },
    {
      id: 'account',
      header: text.columns.account,
      cell: (recipient) => (
        <CellText primary={recipient.account} secondary={recipient.accountType} />
      ),
    },
    {
      id: 'share',
      header: text.columns.link,
      cell: (recipient) => <ShareLinkButton recipient={recipient} onShare={setSharing} />,
    },
  ];

  return (
    <>
      <DataTable
        caption={text.caption(recipients.length)}
        columns={columns}
        rows={recipients}
        rowKey={(recipient) => recipient.id}
      />
      <SharePaymentLinkDialog open={sharing !== null} onClose={closeDialog} link={link} />
    </>
  );
}
