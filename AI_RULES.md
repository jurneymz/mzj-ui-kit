# Rules for writing UI with mzj-ui-kit

For an AI assistant (and a person) building a screen in an app that uses `mzj-ui-kit`.
Read this before writing any markup. It ships with the package: `node_modules/mzj-ui-kit/AI_RULES.md`.

## The rule

1. **Look in the table below before writing markup.** If a part does the job, use it as it is.
2. **If no single part does, put parts together.** Every example in Storybook is made this way.
3. **If nothing fits, say so and ask.** Do not invent a new styled component to fill the gap.

The screens of every PoC should look like one product. A part written from scratch for one screen
breaks that, and has none of the keyboard, screen-reader and Japanese-input handling the parts have.

## Do not

- Write a `<button>`, `<input>`, `<select>`, `<table>`, `<dialog>` or a styled `<div>` where a part exists.
- Add another UI library (MUI, Chakra, Ant Design, shadcn/ui, Tailwind UI) or its icons.
- Write colours, shadows, radii or font sizes by hand. Use `vars` (the theme) and `proportion`.
- Use `style={{...}}`, except for a value worked out while running (the width of a progress bar).
- Make it look machine-made: no thin grey frames around everything, no floating shadow cards, no
  pastel boxes, no pill-shaped highlights, no coloured bar down the left edge, no gradients, no emoji
  as icons. Flat surfaces, DADS lines and the key colour are the look.
- Cut text off with an ellipsis. Text wraps. (`Card` is the one part that does, to keep a grid even.)
- Show a state by colour alone. A word or an icon says it too.
- Make up sample data that looks real: no real people, companies, brands or logos.

## Setup

```tsx
import 'mzj-ui-kit/styles.css'; // once, at the app entry
import { LocaleProvider } from 'mzj-ui-kit';

<LocaleProvider locale="ja">...</LocaleProvider>; // "en" is the default
```

Icons come from `mzj-ui-kit/icons` only. Forms with React Hook Form use `mzj-ui-kit/react-hook-form`.
Another key colour: wrap the app in `KeyColorScope` with one of `keyColors` or `createKeyColor(hex)`.
The focus indicator follows the key colour. For another one: `FocusColorScope` with one
colour (`color="#0f766e"`, made into three by `createFocusColor`), `focusColors.dads`, or three of your own (`focusColorVariables` gives the same as CSS variables).

## What to use

### The frame of a screen

| Need                                    | Use                                                                             |
| --------------------------------------- | ------------------------------------------------------------------------------- |
| Header band, sidebar, drawer on a phone | `AppShell` with `NavList` and `NavItem` in `nav`                                |
| Where this page is                      | `Breadcrumbs`                                                                   |
| Views of the same thing                 | `Tabs`                                                                          |
| Pages of a list                         | `Pagination`                                                                    |
| Where the person is in several steps    | `StepNavigation`                                                                |
| Content with a panel at the right       | `SplitLayout` with `SidePanel`                                                  |
| Widths and insets                       | `proportion` (`narrow`, `column`, `wide`, `sidebar`, `pageInset`, `frameInset`) |
| Room between parts, one under the other | `Stack` (`gap` 8, 16, 24 or 32). The parts have no space around themselves      |
| Text for screen readers only            | `VisuallyHidden`                                                                |

### Actions

| Need                                                 | Use                                                                                                                                                                                                                              |
| ---------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A button                                             | `Button` (`solid` once per view for the main action, `outline`, `text`)                                                                                                                                                          |
| A button with only an icon                           | `IconButton` (needs `aria-label`)                                                                                                                                                                                                |
| A button that cannot be used right now               | `busy` while a request is on its way, `aria-disabled` otherwise. Both keep the focus and do nothing when pressed (a submit button does not send its form). Not `disabled`: it drops the focus                                    |
| The button that finishes a long page, always in view | `ActionBar` at the bottom, with a `ProgressCount` in it. While the button cannot be used, `aria-disabled` and its text says what is left                                                                                         |
| A few actions for one row or card                    | `ActionMenu`                                                                                                                                                                                                                     |
| Ask before something that cannot be undone           | `ConfirmDialog`. When it deletes the row it was opened from, pass `focusAfterClose={ref}` (the list the row was in)                                                                                                              |
| Any other dialog                                     | `Dialog` with `DialogClose`, then `DialogHeader` (`DialogTitle`, `DialogDescription`), `DialogContent` (fields, a summary) and `DialogActions` (the buttons). They give the dialog its spacing: do not write padding around them |

### Forms

| Need                                      | Use                                                                                                                                                                                                                                                                                                                        |
| ----------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Label, help, control and error together   | `FormField` (or `Field`, `FieldLabel`, `FieldDescription`, `FieldError`, `RequiredMark` for another layout; `useFieldControl` for a control of your own)                                                                                                                                                                   |
| Text                                      | `Input`, `Textarea`, `EmailInput` (`suggestEmails`), `CharacterCount`                                                                                                                                                                                                                                                      |
| One of a few                              | `Select`, `RadioGroup` with `Radio`                                                                                                                                                                                                                                                                                        |
| One of many                               | `Combobox`                                                                                                                                                                                                                                                                                                                 |
| Yes or no                                 | `Checkbox` (part of what is sent), `Switch` (takes effect at once)                                                                                                                                                                                                                                                         |
| A group of controls                       | `Fieldset`                                                                                                                                                                                                                                                                                                                 |
| A date                                    | `DateInput` (a known date, such as a birthday), `DatePicker`, `DateRangePicker`; `Calendar` and `RangeCalendar` on their own; `toIsoDate`, `toDateParts`                                                                                                                                                                   |
| Files                                     | `FileUpload` (`useFileUpload`, `FileDropzone`, `FileList`, `FileItem`, `createS3Uploader`, `S3UploadError`; wording with `fileListLabelsOf`, `fileUploadMessagesOf`, `defaultFileListLabels`, `defaultFileUploadMessages`; names and sizes with `normalizeFileName`, `fileExtension`, `formatBytes`, `contentDisposition`) |
| All errors at the top after a failed send | `ErrorSummary`                                                                                                                                                                                                                                                                                                             |
| What was entered, read-only               | `SummaryList`                                                                                                                                                                                                                                                                                                              |
| After a successful send                   | `CompletionMessage`                                                                                                                                                                                                                                                                                                        |
| Checking an email address                 | `emailPattern`, `isEmail`                                                                                                                                                                                                                                                                                                  |

The flow of a form: fill in → `ErrorSummary` on a failed send → `ConfirmDialog` with a `SummaryList`
before sending → `CompletionMessage` in place of the form.

### Messages and states

| Need                                        | Use                                                                                                                                          |
| ------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| A message that stays in the page            | `Banner` (`info`, `success`, `warning`, `error`)                                                                                             |
| A message that goes away by itself          | `ToastProvider` once, then `useToast()`. Shows at the top; `placement="bottom"` only when nothing is typed or sent at the bottom of the page |
| A short state on a row                      | `Badge`                                                                                                                                      |
| Waiting, nothing to show yet                | `Spinner`                                                                                                                                    |
| Waiting, the shape of what comes is known   | `Skeleton`                                                                                                                                   |
| Nothing here                                | `EmptyState`                                                                                                                                 |
| How much of a limit is used                 | `UsageMeter`                                                                                                                                 |
| How far work has come, as a count and a bar | `ProgressCount` ("Handled 2 / 6")                                                                                                            |
| A word that needs explaining                | `Term`                                                                                                                                       |
| Questions and answers, settings in groups   | `Accordion` of `AccordionItem`s                                                                                                              |
| Something small with more to say on hover   | `Tooltip`                                                                                                                                    |

### Data

| Need                                           | Use                                                                            |
| ---------------------------------------------- | ------------------------------------------------------------------------------ |
| A set of things to choose from, with a picture | `CardGrid` with `Card`                                                         |
| A table                                        | `DataTable` (`fit` and `sortable` columns, `CellText` for two lines in a cell) |
| Doing something with several rows              | `DataTable` with `selection`, and a `SelectionBar` above it                    |
| Searching and filtering a list                 | `FilterBar` with a `SearchBox` and `FilterField`s                              |
| Label and value pairs                          | `SummaryList`                                                                  |
| Something that opens to show more              | `Disclosure`                                                                   |
| A value to copy                                | `CopyField`                                                                    |
| Ways to share a link (email, chat apps)        | `ShareTargetList`                                                              |
| A person or an assistant                       | `Avatar`                                                                       |

### Chat and AI

| Need                                             | Use                                                                                                                                                                |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| The page of a conversation                       | `ChatLayout`                                                                                                                                                       |
| The messages                                     | `MessageList` with `Message`                                                                                                                                       |
| Buttons under a message (copy, write again)      | `MessageActions` with `IconButton`s, in the `footer` of a `Message`                                                                                                |
| Writing a message                                | `Composer` (`maxLength`, `busy` + `onStop`)                                                                                                                        |
| A file with a message                            | `AttachmentList` of `Attachment`s: in `Composer` (`attachments`, with `onRemove`), in `Message` (`attachments`, with `href`)                                       |
| The state of a conversation and the backend      | `useConversation({ send })`                                                                                                                                        |
| An answer, piece by piece                        | `AnswerParts` (`applyAnswerEvent`, `emptyAnswer`, `answerText`, `isAnswerEvent`)                                                                                   |
| A step the assistant took with a tool            | `ToolCall`                                                                                                                                                         |
| Asking before an action                          | `ApprovalRequest`                                                                                                                                                  |
| Was this answer useful                           | `AnswerRating`                                                                                                                                                     |
| Formatted text of an answer (HTML from Markdown) | `Prose`                                                                                                                                                            |
| Code                                             | `CodeBlock`                                                                                                                                                        |
| Earlier conversations in the sidebar             | `ConversationList`, `ConversationGroup`, `ConversationItem`, `groupConversations`                                                                                  |
| Sources of an answer                             | `SourceList` with `SourceCard`, `Score`, `CitationMark`, `Highlight`                                                                                               |
| A correction shown in place                      | `TextDiff` (`diffText`)                                                                                                                                            |
| Corrections to accept or dismiss                 | `SuggestionList` with `Suggestion`                                                                                                                                 |
| What a review found in a document                | `FindingSummary`, then a `FindingList` for `required` and one for `recommended`, with `Finding`s; `FindingMark` on the words in the document, with the same number |

## Screens to start from

Open the Storybook example, then build the screen from the same parts.

| Screen                 | Storybook                                        | Parts                                                                |
| ---------------------- | ------------------------------------------------ | -------------------------------------------------------------------- |
| List                   | Examples / Screens / App shell                   | `AppShell`, `DataTable`, `Pagination`                                |
| One record             | Examples / Screens / Record page                 | `Breadcrumbs`, `Tabs`, `SummaryList`, `DataTable`                    |
| Form                   | Examples / Forms                                 | `FormField`, `ErrorSummary`, `ConfirmDialog`, `CompletionMessage`    |
| Assistant              | Examples / Chat and AI / Assistant               | `ChatLayout`, `MessageList`, `AnswerParts`, `Composer`               |
| Assistant with history | Examples / Chat and AI / Conversation list       | the above in `AppShell`, `ConversationList`, `ActionMenu`            |
| Agent that asks first  | Examples / Chat and AI / Agent                   | `Disclosure`, `ToolCall`, `Prose`, `ApprovalRequest`, `AnswerRating` |
| Agent on a long task   | Examples / Chat and AI / Long task               | `StepNavigation`, `ToolCall`, `Banner`, `UsageMeter`                 |
| Answer with sources    | Examples / Chat and AI / Content with side panel | `SplitLayout`, `SidePanel`, `SourceList`, `TextDiff`                 |

## State and the backend

- **Parts keep no state of the app.** What is open, which tab, which page, which row is current:
  keep it in the app (state, a store, the URL) and pass it in. `open` in, `onClose` out.
- **A turn of a conversation is a `memo` component**, and the functions it gets stay the same
  (outside the component, or `useCallback`). An answer arrives word by word: without this every
  earlier turn is drawn again for every word.
- **A screen never builds a request and never reads the wire.** One adapter file turns what the
  backend sends into `AnswerEvent`s (`text`, `toolStart`, `toolEnd`, `usage`, `done`, `error`), with
  a test that everything it gives passes `isAnswerEvent`.
- **The backend is one function.** `useConversation({ send })`: `send(question, emit, signal)`.
  For the AWS AgentCore template, copy `agentcoreStream.ts` and `agentcoreBinding.ts` from
  `examples/aws/` of the mzj-ui-kit repository (they are not in the package).
- **A screen stays thin.** It holds state and passes props. Fetching goes in a hook, the wire in
  the adapter, labels and formatting in their own module. Split a screen that mixes these and
  grows past about 300 lines.

## How the code is written

- One component per file. Props are a named `interface XProps` above the component, never a type
  written inside the signature. `interface` for props and object shapes; `type` for unions,
  function types and aliases.
- No handler written inside JSX: `const handleSave = () => ...` above, `onClick={handleSave}` below.
- No ternary that chooses between two elements in JSX, and none inside `.map()`. Work the element
  out above, or make a small component.
- No nested ternaries, no chains of `?.` three deep. Early returns and named variables.
- One condition to an `if`: not `if (a || b || c) return`, but one line for each reason to stop.
  When conditions belong together, name the combination first and test the name.
- No keyframes of your own. Something that appears takes a movement from `enter` (`fade`, `rise`,
  `drop`, `settle`, `grow`, `pop`, `fromRight`, `fromEdge`), something that goes away from `leave` (`fade`,
  `toRight`, `shrink`): `<Card className={enter.rise} />`.
- No length of time in a style. A change takes `vars.motion.change`, `.enter` or `.leave` (0.1
  second everywhere).
- Words on buttons say what happens ("Send", "Delete the file"), not "OK" or "Yes".
- An error says what to do next.
