import { ApartmentIcon, MeIcon } from '../icons';
import { type Recipient } from './RecipientsTable';

export interface KindIconProps {
  kind: Recipient['kind'];
}

/** A building for a company, a person for an individual. */
export function KindIcon({ kind }: KindIconProps) {
  if (kind === 'company') return <ApartmentIcon size={16} />;
  return <MeIcon size={16} />;
}
