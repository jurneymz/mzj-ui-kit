import { useState } from 'react';
import { Button } from '../button/Button';
import { CellText } from '../table/CellText';
import { DataTable, type Column } from '../table/DataTable';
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

/** Made-up sample rows. Currency, country, method and account type go together as they do in real life. */
export const sampleRecipients: Recipient[] = [
  ['Aoba Logistics', 'company', 'EUR', 'Germany', 'SEPA', 'DE04...8281', 'IBAN'],
  ['Hana Tanaka', 'person', 'JPY', 'Japan', 'Zengin', '0321...9719', 'Account number'],
  ['Kita Trading', 'company', 'EUR', 'Netherlands', 'SEPA', 'NL91...1102', 'IBAN'],
  [
    'Minato Studio',
    'company',
    'AUD',
    'Australia',
    'Local',
    '0629...3704',
    'BSB and account number',
  ],
  ['Ren Sato', 'person', 'MXN', 'Mexico', 'SPEI', '0021...4407', 'CLABE'],
  ['Sora Media', 'company', 'GBP', 'United Kingdom', 'Faster Payments', 'GB29...6690', 'IBAN'],
].map(([name, kind, currency, country, method, account, accountType], i) => ({
  id: String(i),
  name,
  kind: kind as Recipient['kind'],
  currency,
  country,
  method,
  account,
  accountType,
  link: 'https://pay.example.com/l/6329103',
}));

export interface RecipientsTableProps {
  recipients?: Recipient[];
}

/** Recipients table whose "Share link" button opens the share dialog for that row. */
export function RecipientsTable({ recipients = sampleRecipients }: RecipientsTableProps) {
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
      cell: (r) => (
        <Button
          variant="outline"
          size="sm"
          onClick={() => setSharing(r)}
          aria-label={text.shareLinkWith(r.name)}
        >
          {text.shareLink}
        </Button>
      ),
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
