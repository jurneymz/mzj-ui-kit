// theme
// (focusRing, forcedColors and reduceMotion are authoring helpers for .css.ts files inside this repo;
// they need vanilla-extract, so they are not part of the published API.)
export { vars } from './theme/tokens.css';
export { VisuallyHidden } from './theme/VisuallyHidden';
export { KeyColorScope } from './theme/KeyColorScope';
export type { KeyColorScopeProps } from './theme/KeyColorScope';
export { keyColors } from './theme/keyColors';
export { FocusColorScope } from './theme/FocusColorScope';
export type { FocusColorScopeProps } from './theme/FocusColorScope';
export { focusColors, focusColorVariables } from './theme/focusColors';
export { createFocusColor } from './theme/createFocusColor';
export type { FocusColor } from './theme/focusColors';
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
export type {
  Column,
  DataTableProps,
  SortDirection,
  TableSelection,
  TableSort,
} from './table/DataTable';
export { SelectionBar } from './table/SelectionBar';
export type { SelectionBarProps } from './table/SelectionBar';
export { SearchBox } from './search/SearchBox';
export type { SearchBoxProps } from './search/SearchBox';
export { FilterBar } from './search/FilterBar';
export type { FilterBarProps } from './search/FilterBar';
export { FilterField } from './search/FilterField';
export type { FilterFieldProps } from './search/FilterField';
export { Attachment } from './attachment/Attachment';
export type { AttachmentProps } from './attachment/Attachment';
export { AttachmentList } from './attachment/AttachmentList';
export type { AttachmentListProps } from './attachment/AttachmentList';

// Icons live in their own entry point: import { AddIcon } from 'mzj-ui-kit/icons'.

// assembled examples
export { SharePaymentLinkDialog } from './payment-links/SharePaymentLinkDialog';
export { RecipientsTable } from './payment-links/RecipientsTable';
export type { RecipientsTableProps } from './payment-links/RecipientsTable';
export type { Recipient } from './payment-links/RecipientsTable';
export * from './deploy-pipeline';
export { ErrorSummary } from './form/error-summary/ErrorSummary';
export type { ErrorSummaryProps, ErrorSummaryItem } from './form/error-summary/ErrorSummary';
export { Banner } from './banner/Banner';
export type { BannerProps } from './banner/Banner';
export { ToastProvider } from './toast/ToastProvider';
export { useToast } from './toast/ToastContext';
export type { ToastOptions, ToastPlacement } from './toast/ToastContext';
export { Badge } from './badge/Badge';
export type { BadgeProps } from './badge/Badge';
export { Spinner } from './spinner/Spinner';
export type { SpinnerProps } from './spinner/Spinner';
export type { Tone } from './tone/tone';
export { Accordion } from './accordion/Accordion';
export type { AccordionProps } from './accordion/Accordion';
export { AccordionItem } from './accordion/AccordionItem';
export type { AccordionItemProps } from './accordion/AccordionItem';
export { Tooltip } from './tooltip/Tooltip';
export type { TooltipProps } from './tooltip/Tooltip';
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
export { MessageActions } from './chat/MessageActions';
export type { MessageActionsProps } from './chat/MessageActions';
export { Message } from './chat/Message';
export type { MessageProps } from './chat/Message';
export { ChatLayout } from './chat/ChatLayout';
export type { ChatLayoutProps } from './chat/ChatLayout';
export { Composer } from './chat/Composer';
export type { ComposerProps } from './chat/Composer';
export { ToolCall } from './chat/ToolCall';
export type { ToolCallProps, ToolCallStatus } from './chat/ToolCall';
export { AnswerParts } from './chat/AnswerParts';
export type { AnswerPartsProps } from './chat/AnswerParts';
export { applyAnswerEvent, answerText, emptyAnswer, isAnswerEvent } from './chat/answer';
export type { Answer, AnswerEvent, AnswerPart, AnswerStatus, AnswerUsage } from './chat/answer';
export { useConversation } from './chat/useConversation';
export type { ConversationOptions, ConversationTurn, SendQuestion } from './chat/useConversation';
export { Score } from './rag/Score';
export type { ScoreProps } from './rag/Score';
export { SourceList } from './rag/SourceList';
export type { SourceListProps } from './rag/SourceList';
export { SourceCard } from './rag/SourceCard';
export type { SourceCardProps } from './rag/SourceCard';
export { CitationMark } from './rag/CitationMark';
export type { CitationMarkProps } from './rag/CitationMark';
export { Highlight } from './rag/Highlight';
export type { HighlightProps } from './rag/Highlight';
export { TextDiff } from './rag/TextDiff';
export type { TextDiffProps } from './rag/TextDiff';
export { diffText } from './rag/diffText';
export type { DiffPiece } from './rag/diffText';
export { SidePanel } from './side-panel/SidePanel';
export type { SidePanelProps } from './side-panel/SidePanel';
export { SplitLayout } from './side-panel/SplitLayout';
export type { SplitLayoutProps } from './side-panel/SplitLayout';
export { Prose } from './prose/Prose';
export type { ProseProps } from './prose/Prose';
export { CodeBlock } from './prose/CodeBlock';
export type { CodeBlockProps } from './prose/CodeBlock';
export { Disclosure } from './disclosure/Disclosure';
export type { DisclosureProps } from './disclosure/Disclosure';
export { ApprovalRequest } from './chat/ApprovalRequest';
export type { ApprovalRequestProps, ApprovalStatus } from './chat/ApprovalRequest';
export { AnswerRating } from './chat/AnswerRating';
export type { AnswerRatingProps, Rating } from './chat/AnswerRating';
export { EmptyState } from './empty-state/EmptyState';
export type { EmptyStateProps } from './empty-state/EmptyState';
export { Skeleton } from './skeleton/Skeleton';
export type { SkeletonProps } from './skeleton/Skeleton';
export { ActionMenu } from './menu/ActionMenu';
export type { ActionMenuProps } from './menu/ActionMenu';
export type { ActionMenuItem } from './menu/ActionMenuRow';
export { ConversationList } from './conversation-list/ConversationList';
export { ConversationGroup } from './conversation-list/ConversationGroup';
export type { ConversationGroupProps } from './conversation-list/ConversationGroup';
export { ConversationItem } from './conversation-list/ConversationItem';
export type { ConversationItemProps } from './conversation-list/ConversationItem';
export { groupConversations } from './conversation-list/conversationGroups';
export type {
  ConversationGroupOf,
  ConversationPeriod,
} from './conversation-list/conversationGroups';
export { proportion } from './theme/layout.css';
export { emailPattern, isEmail } from './form/email';
export { Tabs } from './tabs/Tabs';
export type { TabsProps } from './tabs/Tabs';
export type { TabItem } from './tabs/TabButton';
export type { TabPosition } from './tabs/Tabs.css';
export { Breadcrumbs } from './breadcrumbs/Breadcrumbs';
export type { BreadcrumbsProps } from './breadcrumbs/Breadcrumbs';
export type { BreadcrumbItem } from './breadcrumbs/Breadcrumb';
export { Pagination } from './pagination/Pagination';
export type { PaginationProps } from './pagination/Pagination';
export { Suggestion } from './rag/Suggestion';
export type { SuggestionProps } from './rag/Suggestion';
export { SuggestionList } from './rag/SuggestionList';
export type { SuggestionListProps } from './rag/SuggestionList';
export type { SuggestionStatus } from './rag/SuggestionActions';
export { StepNavigation } from './step-navigation/StepNavigation';
export type { StepNavigationProps } from './step-navigation/StepNavigation';
export type { Step, StepMarkKind, StepOrientation } from './step-navigation/StepItem';
export { CharacterCount } from './form/character-count/CharacterCount';
export type { CharacterCountProps } from './form/character-count/CharacterCount';
export { UsageMeter } from './usage/UsageMeter';
export type { UsageMeterProps } from './usage/UsageMeter';
export { Card } from './card/Card';
export type { CardProps } from './card/Card';
export type { CardTag } from './card/CardTags';
export { CardGrid } from './card/CardGrid';
export type { CardGridProps } from './card/CardGrid';
export type { CardOrientation } from './card/CardOrientationContext';

// Ways of appearing and going away, as classes: `<Card className={enter.rise} />`.
export { enter, leave } from './theme/motion.css';
export type { Enter, Leave } from './theme/motion.css';
