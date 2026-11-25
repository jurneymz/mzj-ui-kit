import { ApartmentIcon, MeIcon } from '../icons';
import { Recipient } from './RecipientsTable';

/** A building for a company, a person for an individual. */
export function KindIcon({ kind }: { kind: Recipient['kind'] }) {
  if (kind === 'company') return <ApartmentIcon size={16} />;
  return <MeIcon size={16} />;
}
