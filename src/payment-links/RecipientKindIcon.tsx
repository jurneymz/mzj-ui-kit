import { ApartmentIcon, MeIcon } from '../icons';
import { Recipient } from './RecipientsTable';

export const KindIcon = ({ kind }: { kind: Recipient['kind'] }) =>
  kind === 'company' ? <ApartmentIcon size={16} /> : <MeIcon size={16} />;
