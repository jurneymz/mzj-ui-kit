import { useState } from 'react';
import { Button } from '../button/Button';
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
  id: String(i), name, kind: kind as Recipient['kind'], currency, country, method, account, accountType,
  link: 'https://pay.example.com/l/6329103',
}));

const KindIcon = ({ kind }: { kind: Recipient['kind'] }) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    {kind === 'company'
      ? <path d="M2 14V6l4-2v10H2Zm5 0V2h7v12H7Zm2-9v1.500h3V5H9Zm0 3v1.500h3V8H9Z" />
      : <path d="M6 7.500a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM1.5 13c0-2.2 2-4 4.5-4s4.5 1.8 4.5 4H1.500Zm9.5-6a2 2 0 1 0-.9-3.800A3.5 3.5 0 0 1 10 7c.3.1.6.1 1 0Zm.5 6c0-1.5-.6-2.8-1.6-3.7 2.2-.2 4.6 1.3 4.6 3.700h-3Z" />}
  </svg>
);

/** Recipients table whose "Share link" button opens the share dialog for that row. */
export function RecipientsTable({ recipients = sampleRecipients }: { recipients?: Recipient[] }) {
  const [sharing, setSharing] = useState<Recipient | null>(null);

  const columns: Column<Recipient>[] = [
    { id: 'name', header: 'Preferred Name (optional)', rowHeader: true, cell: (r) => (
      <span className={s.name}><span className={s.avatar}><KindIcon kind={r.kind} /></span>{r.name}</span>
    ) },
    { id: 'country', header: 'Country', cell: (r) => <CellText primary={r.currency} secondary={`${r.currency} ${r.country}`} /> },
    { id: 'method', header: 'Method', cell: (r) => r.method },
    { id: 'account', header: 'Account Details', cell: (r) => <CellText primary={r.account} secondary={r.accountType} /> },
    { id: 'share', header: 'Payment link', cell: (r) => (
      <Button variant="outline" size="sm" onClick={() => setSharing(r)} aria-label={`Share link with ${r.name}`}>Share link</Button>
    ) },
  ];

  return (
    <>
      <DataTable caption={`Third parties you can send money to: ${recipients.length} recipients`} columns={columns} rows={recipients} rowKey={(r) => r.id} />
      <SharePaymentLinkDialog open={sharing !== null} onClose={() => setSharing(null)} link={sharing?.link ?? ''} />
    </>
  );
}
