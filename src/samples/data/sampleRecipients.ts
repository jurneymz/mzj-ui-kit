import type { Recipient } from '@/samples/payment-links/RecipientsTable';
import type { StoryText } from '@/storybook/storyDictionary';
import type { TranslateStoryText } from '@/storybook/storyLocale';

type SampleRow = [string, Recipient['kind'], string, StoryText, string, string, StoryText];

/** Made-up rows. Currency, country, method and account type go together as they do in real life. */
const ROWS: SampleRow[] = [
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
];

/** The sample recipients of the Payment links story, in the language of the story. */
export function sampleRecipients(t: TranslateStoryText): Recipient[] {
  return ROWS.map(([name, kind, currency, country, method, account, accountType], index) => ({
    id: String(index),
    name,
    kind,
    currency,
    country: t(country),
    method,
    account,
    accountType: t(accountType),
    link: 'https://pay.example.com/l/6329103',
  }));
}
