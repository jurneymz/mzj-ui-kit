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
export { ErrorSummary } from './form/error-summary/ErrorSummary';
export type { ErrorSummaryProps, ErrorSummaryItem } from './form/error-summary/ErrorSummary';
export { Banner } from './banner/Banner';
export type { BannerProps } from './banner/Banner';
export { ToastProvider } from './toast/ToastProvider';
export { useToast } from './toast/ToastContext';
export type { ToastOptions } from './toast/ToastContext';
export { Badge } from './badge/Badge';
export type { BadgeProps } from './badge/Badge';
export { Spinner } from './spinner/Spinner';
export type { SpinnerProps } from './spinner/Spinner';
export type { Tone } from './tone/tone';
export { Term } from './term/Term';
export type { TermProps } from './term/Term';
export { AppShell } from './app-shell/AppShell';
export type { AppShellProps } from './app-shell/AppShell';
export { NavList } from './app-shell/NavList';
export { NavItem } from './app-shell/NavItem';
export type { NavItemProps } from './app-shell/NavItem';
export { Switch } from './form/switch/Switch';
export type { SwitchProps } from './form/switch/Switch';
export { DateInput } from './form/date-input/DateInput';
export type { DateInputProps } from './form/date-input/DateInput';
export { toIsoDate } from './form/date-input/dateParts';
export type { DateParts } from './form/date-input/dateParts';
export { Combobox } from './form/combobox/Combobox';
export type { ComboboxProps } from './form/combobox/Combobox';
export type { ComboboxOption } from './form/combobox/useCombobox';
export { Calendar } from './calendar/Calendar';
export type { CalendarProps } from './calendar/Calendar';
export { RangeCalendar } from './calendar/RangeCalendar';
export type { RangeCalendarProps } from './calendar/RangeCalendar';
export type { DateRange } from './calendar/dateRange';
export { DatePicker } from './form/date-picker/DatePicker';
export type { DatePickerProps } from './form/date-picker/DatePicker';
export { DateRangePicker } from './form/date-picker/DateRangePicker';
export type { DateRangePickerProps, DateRangeParts } from './form/date-picker/DateRangePicker';
export { toDateParts } from './form/date-input/dateParts';
export { Avatar } from './avatar/Avatar';
export type { AvatarProps } from './avatar/Avatar';
export { MessageList } from './chat/MessageList';
export type { MessageListProps } from './chat/MessageList';
export { Message } from './chat/Message';
export type { MessageProps } from './chat/Message';
export { Composer } from './chat/Composer';
export type { ComposerProps } from './chat/Composer';
export { ToolCall } from './chat/ToolCall';
export type { ToolCallProps, ToolCallStatus } from './chat/ToolCall';
