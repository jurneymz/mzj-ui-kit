import { useState } from 'react';
import { Button } from '../button/Button';
import { ApartmentIcon, MeIcon } from '../icons';
import { CellText, DataTable, type Column } from '../table/DataTable';
import { SharePaymentLinkDialog } from './SharePaymentLinkDialog';
import * as s from './RecipientsTable.css';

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

/** Made-up sample rows. */
export const sampleRecipients: Recipient[] = [
  ['Aoba Logistics', 'company', 'USD', 'United States', 'SEPA', 'DE04...8281', 'IBAN'],
  ['Hana Tanaka', 'person', 'JPY', 'Japan', 'SPEI', '0321...9719', 'CLABE'],
  ['Kita Trading', 'company', 'CAD', 'Canada', 'Book Transfer', 'SE45...1102', 'IBAN'],
  ['Minato Studio', 'company', 'AUD', 'Australia', 'SEPA', 'DE04...8281', 'IBAN'],
  ['Ren Sato', 'person', 'CNY', 'China', 'SPEI', '8812..4407', 'Account number'],
  ['Sora Media', 'company', 'INR', 'India', 'Local', 'HK22..6690', 'IBAN'],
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

const KindIcon = ({ kind }: { kind: Recipient['kind'] }) =>
  kind === 'company' ? <ApartmentIcon size={16} /> : <MeIcon size={16} />;

/** Recipients table whose "Share link" button opens the share dialog for that row. */
export function RecipientsTable({ recipients = sampleRecipients }: { recipients?: Recipient[] }) {
  const [sharing, setSharing] = useState<Recipient | null>(null);
  const closeDialog = () => setSharing(null);
  // The dialog stays mounted while closed, so it needs a link even when nobody is selected.
  let link = '';
  if (sharing) link = sharing.link;

  const columns: Column<Recipient>[] = [
    {
      id: 'name',
      header: 'Preferred Name (optional)',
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
      id: 'country',
      header: 'Country',
      cell: (r) => <CellText primary={r.currency} secondary={`${r.currency} ${r.country}`} />,
    },
    { id: 'method', header: 'Method', cell: (r) => r.method },
    {
      id: 'account',
      header: 'Account Details',
      cell: (r) => <CellText primary={r.account} secondary={r.accountType} />,
    },
    {
      id: 'share',
      header: 'Payment link',
      cell: (r) => (
        <Button
          variant="outline"
          size="sm"
          onClick={() => setSharing(r)}
          aria-label={`Share link with ${r.name}`}
        >
          Share link
        </Button>
      ),
    },
  ];

  return (
    <>
      <DataTable
        caption={`Third parties you can send money to: ${recipients.length} recipients`}
        columns={columns}
        rows={recipients}
        rowKey={(r) => r.id}
      />
      <SharePaymentLinkDialog open={sharing !== null} onClose={closeDialog} link={link} />
    </>
  );
}
