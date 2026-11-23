// theme
// (focusRing, forcedColors and reduceMotion are authoring helpers for .css.ts files inside this repo;
// they need vanilla-extract, so they are not part of the published API.)
export { vars } from './theme/tokens.css';
export { VisuallyHidden } from './theme/VisuallyHidden';
export { KeyColorScope } from './theme/KeyColorScope';
export type { KeyColorScopeProps } from './theme/KeyColorScope';
export { keyColors } from './theme/keyColors';
export { createKeyColor } from './theme/createKeyColor';
export type { KeyColor, KeyColorName } from './theme/keyColors';

// language of the built-in text
export * from './locale';

// general-purpose parts
export { Button } from './button/Button';
export type { ButtonProps, ButtonVariants } from './button/Button';
export { IconButton } from './button/IconButton';
export type { IconButtonProps } from './button/IconButton';
export { Dialog } from './dialog/Dialog';
export { DialogTitle } from './dialog/DialogTitle';
export { DialogDescription } from './dialog/DialogDescription';
export { DialogClose } from './dialog/DialogClose';
export type { DialogProps } from './dialog/Dialog';
export { ConfirmDialog } from './dialog/ConfirmDialog';
export type { ConfirmDialogProps } from './dialog/ConfirmDialog';
export { SummaryList } from './summary-list/SummaryList';
export type { SummaryListProps, SummaryItem } from './summary-list/SummaryList';
export { CompletionMessage } from './completion/CompletionMessage';
export type { CompletionMessageProps } from './completion/CompletionMessage';
export * from './form';
export * from './file-upload';
export { CopyField } from './copy-field/CopyField';
export type { CopyFieldProps } from './copy-field/CopyField';
export { ShareTargetList } from './share/ShareTargetList';
export type { ShareTarget, ShareTargetListProps } from './share/ShareTargetList';
export { AvatarOrbit } from './avatar-orbit/AvatarOrbit';
export { DataTable } from './table/DataTable';
export { CellText } from './table/CellText';
export type { Column, DataTableProps } from './table/DataTable';

// Icons live in their own entry point: import { AddIcon } from 'mzj-ui-kit/icons'.

// assembled examples
export { SharePaymentLinkDialog } from './payment-links/SharePaymentLinkDialog';
export { RecipientsTable, sampleRecipients } from './payment-links/RecipientsTable';
export type { Recipient } from './payment-links/RecipientsTable';
export * from './deploy-pipeline';
