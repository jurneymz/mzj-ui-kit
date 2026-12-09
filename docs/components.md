# Components

Every component has a page in Storybook with its states and its props. This is the map.

| Group             | Components                                                                                                                                                                   |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Actions           | `Button`, `IconButton`                                                                                                                                                       |
| Text fields       | `FormField`, `Input`, `Textarea`, `Select`, `EmailInput`, `Combobox`, `emailPattern`, `isEmail`, `CharacterCount`                                                            |
| Choices           | `Checkbox`, `Radio` + `RadioGroup`, `Fieldset`, `Switch`                                                                                                                     |
| Dates             | `DateInput`, `DatePicker`, `DateRangePicker`, `Calendar`, `RangeCalendar`                                                                                                    |
| Files             | `FileUpload`, `createS3Uploader`, `useUppyUpload`                                                                                                                            |
| Form flow         | `ErrorSummary`, `ConfirmDialog`, `SummaryList`, `CompletionMessage`                                                                                                          |
| Messages          | `Banner`, `ToastProvider` + `useToast`, `Badge`, `Spinner`, `Skeleton`, `EmptyState`, `UsageMeter`, `Term`                                                                   |
| Review            | `Finding`, `FindingList`, `FindingSummary`, `FindingMark`, `ActionBar`, `ProgressCount`                                                                                      |
| Overlays          | `Dialog` (+ `DialogClose`, `DialogHeader`, `DialogTitle`, `DialogDescription`, `DialogContent`, `DialogActions`)                                                             |
| Screen            | `AppShell`, `NavList`, `NavItem`, `Stack`, `SplitLayout`, `SidePanel`, `DataTable`, `SelectionBar`, `FilterBar`, `FilterField`, `SearchBox`, `CopyField`, `CardGrid`, `Card` |
| Navigation        | `Tabs`, `Breadcrumbs`, `Pagination`, `StepNavigation`                                                                                                                        |
| Conversation      | `ChatLayout`, `MessageList`, `Message`, `MessageActions`, `Composer`, `AttachmentList`, `Attachment`, `Avatar`, `ToolCall`, `AnswerParts`, `ApprovalRequest`, `AnswerRating` |
| Conversation list | `ConversationList`, `ConversationGroup`, `ConversationItem`, `groupConversations`, `ActionMenu`                                                                              |
| Answer state      | `useConversation`, `applyAnswerEvent`, `emptyAnswer`, `answerText`, `isAnswerEvent`                                                                                          |
| Long text         | `Prose`, `CodeBlock`, `Disclosure`, `Accordion`, `AccordionItem`                                                                                                             |
| Sources           | `SourceList`, `SourceCard`, `Score`, `CitationMark`, `Highlight`, `TextDiff`, `SuggestionList`, `Suggestion`                                                                 |
| Theme             | `KeyColorScope`, `keyColors`, `createKeyColor`, `LocaleProvider`                                                                                                             |

Sizes, colours and states follow the DADS React examples
(github.com/digital-go-jp/design-system-example-components-react) wherever DADS has the component.
`Combobox`, `ConfirmDialog`, `CompletionMessage`, `Term`, the range band of `RangeCalendar` and the
key-colour band of `AppShell` are this library's own, built from the same tokens.
