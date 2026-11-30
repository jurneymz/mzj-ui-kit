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
      cell: (r) => (
        <span className={s.name}>
          <span className={s.avatar}>
            <KindIcon kind={r.kind} />
          </span>
          {r.name}
        </span>
      ),
    },
    {
      id: 'currency',
      header: text.columns.currency,
      cell: (r) => <CellText primary={r.currency} secondary={r.country} />,
    },
    { id: 'method', header: text.columns.method, cell: (r) => r.method },
    {
      id: 'account',
      header: text.columns.account,
      cell: (r) => <CellText primary={r.account} secondary={r.accountType} />,
    },
    {
      id: 'share',
      header: text.columns.link,
      cell: (r) => <ShareLinkButton recipient={r} onShare={setSharing} />,
    },
  ];

  return (
    <>
      <DataTable
        caption={text.caption(recipients.length)}
        columns={columns}
        rows={recipients}
        rowKey={(r) => r.id}
      />
      <SharePaymentLinkDialog open={sharing !== null} onClose={closeDialog} link={link} />
    </>
  );
}
