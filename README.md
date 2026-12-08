# mzj-ui-kit

React parts for screens where a person works with an AI: a conversation, an answer with its
sources, a document under review. Built on the tokens of the
[Digital Agency Design System (DADS)](https://design.digital.go.jp/), and bound to any backend
with one function.

## What is different

- **Any backend, one function.** The parts show what they are given: they call no server and
  have no AWS, OpenAI or other SDK inside. A conversation is bound to a backend by one function,
  `send(question, emit, signal)`, and nothing else in the screen knows what is behind it. The
  binding for the AWS "Fullstack solution template for AgentCore" is in
  [`examples/aws`](https://github.com/jurneymz/mzj-ui-kit/tree/main/examples/aws), with its
  tests, to copy. See [Connecting a backend](#connecting-a-backend-aws-or-any-other).

  ```tsx
  const chat = useConversation({ send: agentCoreSend(client, getSession) });

  <ChatLayout composer={<Composer onSend={chat.ask} busy={chat.busy} onStop={chat.stop} />}>
    <MessageList>{chat.turns.map(renderTurn)}</MessageList>
  </ChatLayout>;
  ```

- **The screens AI products keep rebuilding, as parts.** An answer that arrives piece by piece
  with its tool calls, sources with scores and citation marks, corrections to accept or dismiss,
  an approval before an action, a document with what a review found in it, a long task and what
  it costs. Next to the usual ones: forms, dates, uploads to S3, tables, dialogs.
- **Rules an AI assistant follows.** `AI_RULES.md` ships with the package and tells Claude Code,
  Cursor or Copilot which part to use for what, so a screen is built from these parts instead of
  being drawn again. A check keeps the rules in step with the exports.
- **Accessible, and tested as a person uses it.** Every story is checked in a browser in English
  and Japanese: at 320px, at 200% zoom, with wider text spacing, in forced colours, with axe.
  The parts are then pressed, typed into and tabbed through by tests (Japanese input, Esc inside
  a dialog, the focus after a delete).
- **Looks like DADS, in your colour.** One key colour in, eight colours out with contrast kept;
  English and Japanese text built in.

## Use it in an app

```
pnpm add mzj-ui-kit
```

```tsx
import { Button } from 'mzj-ui-kit';
import 'mzj-ui-kit/styles.css'; // once, at the app entry
```

The package ships compiled JavaScript and one CSS file. The app does not need vanilla-extract or the DADS token package.
Works in Next.js App Router: the bundle is marked `'use client'`.

## For AI assistants

`AI_RULES.md` tells an AI assistant (Claude Code, Cursor, Copilot) to build screens from the parts
of this library instead of writing new ones: what to use for what, which screen to start from, what
not to do, and how the code is written. It ships with the package.

In the app that uses the library, add this to `CLAUDE.md` (or `AGENTS.md`, or the rules file of the
tool in use):

```md
## UI

Before writing or changing any UI, read `node_modules/mzj-ui-kit/AI_RULES.md` and follow it.
Build screens from the parts of `mzj-ui-kit`. Do not write new styled components, and do not add
another UI library. If no part fits, say so and ask.
```

`pnpm lint` fails when something the package exports is not named in `AI_RULES.md`, so the rules
cannot fall behind the library.

## Components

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
| Overlays          | `Dialog` (+ `DialogTitle`, `DialogDescription`, `DialogClose`)                                                                                                               |
| Screen            | `AppShell`, `NavList`, `NavItem`, `SplitLayout`, `SidePanel`, `DataTable`, `SelectionBar`, `FilterBar`, `FilterField`, `SearchBox`, `CopyField`, `CardGrid`, `Card`          |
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

### A screen

```tsx
<AppShell
  title="Application Desk"
  actions={
    <Button variant="text" size="sm">
      Sign out
    </Button>
  }
  nav={
    <NavList>
      <NavItem href="/" icon={<HouseIcon />}>
        Home
      </NavItem>
      <NavItem href="/applications" icon={<ApplicationIcon />} current>
        Applications
      </NavItem>
    </NavList>
  }
>
  <h1>Applications</h1>
</AppShell>
```

The header is a band in the key colour; put `variant="text"` buttons and ghost icon buttons in
`actions`. Under 768px the navigation moves into a drawer behind a "Menu" button. The first Tab stop is
a "Skip to main content" link. With a router, pass its link: `<NavItem as={Link} href="/">`.

### A form from start to finish

Check, confirm, then replace the form with the result (see Examples / Forms / Contact form):

```tsx
<form noValidate onSubmit={check}>
  <ErrorSummary errors={[{ name: 'email', message: 'Enter an email address that includes @.' }]} />
  ...fields...
  <ConfirmDialog
    open={checking}
    title="Send this message?"
    confirmLabel="Send"
    cancelLabel="Back"
    onConfirm={send}
    onCancel={back}
  >
    <SummaryList items={[{ label: 'Name', value: name }]} />
  </ConfirmDialog>
</form>

// once sent, in place of the form
<CompletionMessage title="Message sent">We will reply within 3 business days.</CompletionMessage>
```

- While Japanese, Korean or Chinese text is being composed, Enter and the arrows are left to the
  input method: `Composer` does not send, and a list under a text box does not move or choose.
- In a `ConfirmDialog` with a text box (a new name, a reason), Enter in the box presses the main
  button. When the dialog deletes the thing it was opened from, say where the focus goes next
  with `focusAfterClose={listRef}`: the row and its button are gone, and the focus would
  otherwise fall back to the top of the page.
- Keys go to the innermost thing that is open. Enter on a highlighted row of a list, on a day
  of a calendar or on a menu item does that; otherwise Enter in a text box sends the form. Esc
  closes an open list, calendar, menu or tooltip, and only then the dialog around it (see Guides
  / Keys in a form and in a dialog).
- While the request is on its way, give the submit button `busy`: it greys out, keeps the focus
  and does nothing when pressed again, so the form is not sent twice. `aria-disabled` does the
  same on `Button`, `IconButton`, `Switch`, `Checkbox`, `Radio`, `Input` and `Textarea`: the
  control stays reachable by keyboard and screen reader, and cannot be pressed or changed.

### Dates

```tsx
<Fieldset legend="Date of birth" error={error}>
  <DateInput birthday value={date} onChange={setDate} />   {/* three boxes to type into */}
</Fieldset>

<Fieldset legend="Period of stay" error={error}>
  <DateRangePicker value={period} onChange={setPeriod} min="2025-01-01" />
</Fieldset>
```

- The value is what is typed: `{ year, month, day }` as text. `toIsoDate(value)` gives "YYYY-MM-DD", or
  "" while the date is incomplete or not real (31 February). Validate with it.
- The boxes take digits only. Full-width digits from a Japanese keyboard (２０２５) become the
  usual ones, and a whole date pasted into any box (2025/4/15, 2025年4月15日, 20250415) fills all
  three.
- `DatePicker` and `DateRangePicker` add a calendar button; typing and the calendar fill the same value.
- The error comes from the `Fieldset` around it. The components do not decide what is wrong: compare
  the two dates of a range yourself and pass the message.
- Weeks start on Sunday. In Japanese the year list shows the era: 2025年(令和7年).

### Messages

```tsx
<Banner tone="warning" title="Your session ends in 5 minutes" onClose={hide}>Save your work.</Banner>

// once, around the app
<ToastProvider><App /></ToastProvider>
// anywhere inside
const toast = useToast();
toast({ message: 'Saved.' });
```

- `Banner` stays until closed; set `announce` when it appears after something the person did.
- A toast is for a short result that needs no answer. It closes itself after 6 seconds. The time
  does not run while the person points at it or has the focus in it. It shows at
  the top of the screen, so it never covers a chat box or a form's buttons at the bottom;
  `<ToastProvider placement="bottom">` for a page whose bottom edge is free.
- `Badge` is a state label; the text says the state, the colour only helps to scan.
- `Term` puts the meaning of a word in a tooltip: `<Term description="Monday to Friday.">business days</Term>`.

### Chat and assistant

There is no chat-only screen component: a conversation is put together from parts.

```tsx
<MessageList>
  <Message variant="other" author="Sora" avatar={<Avatar name="Sora" />} time="9:02">Good morning.</Message>
  <Message variant="own" author="You" time="9:05">Almost done.</Message>
</MessageList>
<Composer onSend={send} busy={writing} onStop={stop} />
```

- `Message` has three looks: `own` (right, pale key colour), `other` (left, grey) and `plain` (full
  width, no bubble) for the long answers of an assistant. `footer` takes buttons or an error.
- `MessageList` announces new messages to screen readers. It follows an answer while it is
  written, unless the person has scrolled up to read; a new message always scrolls into view, so
  what was just sent is never out of sight. Give its place a height so it can scroll.
- `Composer`: Enter sends, Shift+Enter starts a new line, Enter that confirms Japanese input does not
  send. With `busy` and `onStop` the Send button becomes Stop. `tools` and `attachments` take a file
  button and an `AttachmentList` (the files come from `useFileUpload`).
- A file with a message is an `Attachment` in an `AttachmentList`. In the `Composer`
  (`attachments`) give it `onRemove`, and `status="uploading"` or `"error"` while it is on its
  way; in a `Message` (`attachments`) give it `href`, and its name is a link.
- While an answer is written the conversation is drawn again for every word, so keep that cheap:
  `useConversation` gives back the same turn objects for the turns that did not change and the
  same `ask`, `stop` and `regenerate`, and `AnswerParts` skips the pieces that did not change.
  Draw a turn with a `memo` component and give it functions that stay the same (defined outside
  the component, or with `useCallback`), as the Assistant example does: then a word draws one
  turn, not all of them. The same goes for `toolLabel` and `renderText`.
- `ToolCall` shows a step the assistant took with a tool, inside its answer:
  `<ToolCall name="Searching the application guide" status="running" />`. The states are `running`,
  `done` and `failed`. Name it in the reader's words, not after the function. With children it opens
  to show what went in and what came out.
- Examples / Chat and AI / Chat and Examples / Chat and AI / Assistant show the two put together with `AppShell`, `Spinner`,
  `Banner`, `IconButton` and `useToast`.

### Agents: long answers, steps, approval

```tsx
<Message variant="plain" author="Assistant" footer={<AnswerRating onRate={save} />}>
  <Disclosure summary="3 tools used">
    <ToolCall name="Checking the application" status="done" />
    <ToolCall name="Writing the email" status="done" />
  </Disclosure>
  <Prose>{htmlFromMarkdown}</Prose>
  <CodeBlock language="SQL" code={query} />
  <ApprovalRequest
    title="Send this email?"
    approveLabel="Send"
    status={status}
    onApprove={send}
    onReject={skip}
  >
    <SummaryList items={[{ label: 'To', value: email }]} />
  </ApprovalRequest>
</Message>
```

- `Prose` styles ordinary HTML (headings, lists, links, tables, quotes, inline code) the DADS way. It
  does not parse Markdown: turn it into HTML in the app (react-markdown, marked, the server) and put
  the result inside.
- `CodeBlock` is a block of code with a copy button. Long lines scroll sideways. No syntax colouring.
- `Disclosure` is the DADS disclosure: a line that opens. Use it for reasoning, or to fold several
  `ToolCall`s into one line.
- `ApprovalRequest` asks before an action that cannot be taken back. It is `pending` until you set
  `status` to `approved` or `rejected`; then the buttons give way to the outcome.
- `AnswerRating` asks whether an answer helped, with words on the buttons. "Not helpful" opens a box
  to say why.
- `Skeleton` stands in for text that is on its way; `EmptyState` says why a list or a conversation is
  empty and what to do next.
- Examples / Chat and AI / Agent shows them together.

### Accordion

```tsx
<Accordion>
  <AccordionItem title="Who can apply?" defaultOpen>
    ...
  </AccordionItem>
  <AccordionItem title="What documents do I need?">...</AccordionItem>
</Accordion>
```

- The DADS accordion, on the browser's own `<details>`: it works with the keyboard and "find in
  page" opens the item that holds the word.
- Several items can be open at once. Give them the same `name` and opening one closes the others.
- `open` and `onOpenChange` let the app keep which are open; left out, each item keeps it itself.
- The heading is an `h3` (`headingLevel`). For one line that hides a detail, use `Disclosure`.

### Cards

```tsx
<CardGrid>
  <Card
    title="Application guide"
    href="/guide"
    thumbnail={<img src="/guide.jpg" alt="" />}
    description="How to apply online, step by step."
    tags={['Guide', { label: 'Open', tone: 'info' }]}
  />
</CardGrid>
```

- A thumbnail, a title, a description and tags: four props, no children. The DADS card: a white
  box with a line and 16px corners, no shadow.
- The card is two golden rectangles (1.618 : 1) of the same size, one on the other: the picture,
  cropped to fill, and the words. It keeps that shape at any width.
- `<CardGrid orientation="horizontal">` lays the cards down: the picture beside the words, the
  width divided 38.2% to 61.8% (the golden section). As many go to a row as fit at 30em each. A
  card alone in its row stops at 47.5em (`proportion.column`) and does not stretch across the
  page.
- On a phone a lying card stays lying, with less space around the words, so four of them fit a
  screen where four standing ones take more than two. Only under 20em (320px, or text enlarged
  to twice its size) does it stand up.
- For a finger: the "+2" of the tags is touched over 44px, and the look of a card pointed at only
  shows where a pointer can rest on things, not after a tap.
- A lying card without a picture is a low row of one set height (11.25em), so these are all the
  same height too.
- A card with `href` answers the pointer as a whole: a dark line around it and a grey ground,
  darker while it is pressed. No shadow and no lift.
- `columns={1}` puts one card to a row, as wide as the grid: a list of results, with more room
  for the words. Left out, the grid fits as many cards to a row as it can.
- The cards of a row are the same height, whatever they say. The title shows up to two lines and
  the description up to three (two in a lying card); a longer text ends in an ellipsis and the
  whole of it shows when the pointer rests on it.
- The text sizes follow the width of the card: the title is 17px in a narrow card and 20px in a
  wide one, the description 14px to 16px. The cards of a grid are equally wide, so they all use
  the same sizes. This is CSS (`clamp` and `line-clamp`); no script measures the text.
- `tags` is a list of names, or of names with a `tone`. They keep to one line; those that do not
  fit are counted in a "+2" at the end, which names them in a `Tooltip` when it is
  pointed at, focused or tapped (screen readers hear them as its description).
- This is the one part that cuts text off, because a grid of cards has to stay even. Write the
  title and the description for the room there is; the page the card leads to has the rest.
- With `href` the title is a link and the whole card can be pressed. `linkAs={Link}` takes the link
  of a router. A card holds no buttons of its own.
- `headingLevel` sets the heading of the title (default `h3`).

### Finding the way: breadcrumbs, tabs, pages

```tsx
<Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Applications', href: '/applications' }, { label: 'A-1024' }]} />

<Tabs
  label="Application details"
  value={tab}
  onChange={setTab}
  items={[
    { id: 'details', label: 'Details', content: <SummaryList items={details} /> },
    { id: 'history', label: 'History', content: <History /> },
  ]}
/>

<Pagination page={page} pageCount={10} onPageChange={setPage} />
```

- `Breadcrumbs`: the pages above as links, the last item as the current page. `linkAs={Link}` takes
  the link of a router.
- `Tabs` are for views of the same thing, not for going to another page. Arrow keys move between
  them. Leave out `value` and the tabs keep the choice themselves.
  `position` puts the tabs above (default), below, left or right of the panel.
- A `DataTable` column with `sortable: true` has a button for a header. The table shows `sort`
  and calls `onSortChange`; it does not sort. Sort `rows` in the app or on the server.
- A `DataTable` column with `fit: true` is as narrow as its content (a date, a state, a button);
  the other columns share the rest.
- `Pagination` follows the DADS page navigation: previous, "3 / 10", next, and no row of page
  numbers. It keeps no state: `page` comes from the app (state, a store, the URL).
- Examples / Screens / Record page shows the three together.
- `StepNavigation` shows where the person is in a task with several steps (the DADS step
  navigation): `steps`, and `current` starting at 0. Steps before it are done, steps after it are
  ahead; `current={steps.length}` when all are done. `orientation="vertical"` for many steps or a
  narrow place. It shows the steps and does not move between them. A step can carry a `state`:
  `error` (it failed), `editing` (a finished step is being changed) or `skipped`.
- `CharacterCount` is "120 / 500" under a text box. Give it to the field:
  `<FormField count={<CharacterCount count={text.length} max={500} />}>`. The error starts at the
  left and the count stays at the right, on one line. It never cuts the text off; the form says no when it is
  too long. `Composer` has it built in: `maxLength={500}` shows the count and holds Send back.

### A list to search, filter and select from

```tsx
<FilterBar label="Filter applications" result={`${rows.length} of ${total} applications`} onClear={clearFilters}>
  <SearchBox label="Search applications" value={query} onValueChange={setQuery} />
  <FilterField label="State">
    <Select value={state} onChange={handleState}>...</Select>
  </FilterField>
</FilterBar>

<SelectionBar count={selected.length} onClear={clearSelection}>
  <Button variant="outline" size="sm">Download</Button>
  <Button variant="outline" size="sm">Delete</Button>
</SelectionBar>
<DataTable
  rows={rows}
  rowKey={(row) => row.id}
  selection={{ selected, onChange: setSelected, rowName: (row) => row.applicant }}
  ...
/>
```

- Nothing here finds or keeps anything. What was typed, the filters and the selected rows are
  props, so a store, the address bar or a server can hold them; the rows that match are worked
  out by the app or the server and given to the table.
- `SearchBox` is the DADS search box. With `onSearch` it has a Search button and asks on Enter
  and on the button; without it there is no button and the list follows the typing.
- `FilterBar` says what was found under the controls (`result`), and reads it out when it
  changes. "Clear filters" shows when `onClear` is given.
- `selection` puts a box before every row and one in the header for all the rows that show
  (a dash when only some are selected). Rows are selected by key, so a row stays selected on
  another page or while a filter hides it.
- Keep the `SelectionBar` above the table with nothing selected too: it says how to begin, and
  the table does not jump when the first row is selected. Its buttons only show with a selection.

### How fast things change

Everything that changes takes 0.1 second: a button under the pointer, a card, a menu or a dialog
that appears, the side panel sliding in and out. There is one length, in the theme:

```css
:root {
  --mzj-motion-duration: 100ms; /* the default; set another and every change follows */
}
```

- In a style, write `vars.motion.change` (something that stays changes colour, size or place),
  `vars.motion.enter` (something appears) or `vars.motion.leave` (something goes away). Never a
  length of your own: `pnpm lint` fails on `transition: 'color 200ms'`.
- How things appear and go away is kept in one file, `src/theme/motion.css.ts`, and given to the
  parts from there: `fade` (a tab panel, a row added to a list), `rise` (a message, a toast, a
  tooltip), `drop` (a menu, a calendar, a list of choices), `settle` (a new line of a log), `grow` (a dialog), `pop` (the tick of something done), `fromRight` (the
  side panel), `fromEdge` (the drawer); going away, `fade`, `toRight` and `shrink` (words leaving a sentence). Change one there and
  every part that uses it follows.
- What was closed fades out before it leaves the page: a toast, a menu, a tooltip, and the side
  panel (which slides away). `usePresence` keeps a part in the page until its way out has ended.
- An app gives one to anything with a class: `import { enter } from 'mzj-ui-kit'`, then
  `<Card className={enter.rise} />`. In a style of the library: `style([enter.rise, { ... }])`,
  or inside a selector `'&[open]': entering.grow`. No keyframes anywhere else.
- Nothing plays its entrance when a page opens: what is there is simply there, and a refresh
  does not make the screen flicker in. A movement belongs to something that happens while the
  person is looking. A message, a file or an attachment moves in only when it is added to a list
  that was already on the page (`EntranceScope` around the items, `useArrivedLater` in an item);
  a tab panel, a decided suggestion or the side panel only when that changed after the part was
  put on the page (`useChangedSinceMount`); a disclosure only when the person opens it.
- What keeps turning has a period of its own and is not part of this: the spinner, the skeleton,
  the running marks of the deploy pipeline, and its progress bar, which flows with the timer.
- With reduced motion asked for, nothing moves.

### Proportions of a screen

The parts of a screen are sized from one another, each step the one before times the golden ratio
(1.618), rounded to the DADS 8px grid. `proportion` holds the values; `AppShell`, `NavList`
and `ChatLayout` already use them.

|                    | Size           | From                | Used by                                                                    |
| ------------------ | -------------- | ------------------- | -------------------------------------------------------------------------- |
| Inset of the frame | 24px           |                     | header band, rows and top of the sidebar, side panel                       |
| Inset of the page  | 40px           | 24 x 1.618          | around the content of `AppShell`, on all four sides                        |
| Sidebar            | 288px (18em)   | the DADS drawer     | sidebar, drawer, tooltip of `Term`, `ActionMenu`                           |
| Narrow column      | 472px (29.5em) | 760 / 1.618         | `Dialog`, toast, a chat bubble, a short form, the side panel at its widest |
| Reading column     | 760px (47.5em) | 288 x 1.618 x 1.618 | `ChatLayout`, an article                                                   |
| Wide page          | 1232px (77em)  | 760 x 1.618         | a table, a dashboard                                                       |

- Content and `SidePanel` share the row 61.8% to 38.2%.
- Sizes inside a component (a 48px button, a 44px row, 8px corners) are the DADS values and are not
  part of this: the proportions are for how the parts of a screen sit next to one another.
- The product name in the header and the rows of the sidebar start on the same line (24px).
- `ChatLayout` is the page of a conversation: `title`, the messages as children, `composer`. One
  centred column of the reading width, as tall as the window; only the messages scroll, and the
  title, the bubbles and the composer share the same left and right edge.

### Earlier conversations

```tsx
<AppShell
  title="Application Desk"
  nav={
    <ConversationList>
      {groupConversations(conversations, new Date()).map((group) => (
        <ConversationGroup key={group.period} period={group.period}>
          {group.items.map((conversation) => (
            <ConversationItem
              key={conversation.id}
              href={`/chat/${conversation.id}`}
              current={conversation.id === currentId}
              actions={
                <ActionMenu
                  label={`Actions for ${conversation.title}`}
                  items={items}
                  onSelect={act}
                />
              }
            >
              {conversation.title}
            </ConversationItem>
          ))}
        </ConversationGroup>
      ))}
    </ConversationList>
  }
/>
```

- `groupConversations` sorts anything with an `updatedAt` into Today, Yesterday, Last 7 days and
  Earlier. It is a plain function: give it the day, it gives the groups.
- `ConversationItem` is a row of the DADS menu list with room for its actions. Titles wrap; they are
  never cut off. `as={Link}` takes the link of a router.
- `ActionMenu` is a button that opens a few actions for one thing, anywhere (a table row, a card).
  Arrow keys, Enter, Esc. `open` + `onOpenChange` when the app keeps the state. Mark what cannot be
  taken back `danger`, and still ask first with `ConfirmDialog`.
- The list keeps no state: which conversation is current, renaming and deleting are the app's.

### Connecting a backend (AWS or any other)

The components only show what they are given. They call no server and keep no answer. Three pieces
connect them to a backend, and only the first knows the backend:

| Piece                                           | Where                            | Knows               |
| ----------------------------------------------- | -------------------------------- | ------------------- |
| Adapter: what the backend sends → `AnswerEvent` | one file in the app, with a test | AgentCore, your API |
| `applyAnswerEvent(answer, event)` → `Answer`    | this package, a plain function   | nothing             |
| `<AnswerParts parts={answer.parts} />`          | this package                     | nothing             |

```tsx
import {
  AnswerParts,
  ChatLayout,
  Composer,
  Message,
  MessageList,
  useConversation,
} from 'mzj-ui-kit';
import { agentCoreSend } from './agentcoreBinding'; // the binding: one function

const chat = useConversation({ send: agentCoreSend(client, getSession) });

<ChatLayout
  title="Application guide"
  composer={<Composer onSend={chat.ask} busy={chat.busy} onStop={chat.stop} />}
>
  <MessageList>
    {chat.turns.map((turn) => (
      <Turn key={turn.id} turn={turn} /> // a question: turn.text; an answer: <AnswerParts parts={turn.answer.parts} />
    ))}
  </MessageList>
</ChatLayout>;
```

- `useConversation` keeps the turns, whether an answer is being written, and gives `ask`, `stop`
  and `regenerate`. The backend is one function, `send(question, emit, signal)`: send the question,
  call `emit` for every event that comes back, return when the answer has ended. The stories run on
  the same hook with a made-up `send`.
- `examples/aws/agentcoreBinding.ts` is that function for the AgentCore template: it wraps the
  template's `AgentCoreClient`. Copy it with `agentcoreStream.ts`.
- `AnswerEvent` is five things: `text`, `toolStart`, `toolEnd`, `done`, `error`. An adapter is a
  function that gives these and nothing else.
- `examples/aws/agentcoreStream.ts` is the adapter for a frontend built on the AWS template
  "Fullstack solution template for AgentCore". There the browser calls AgentCore Runtime with
  `fetch` and reads server-sent events; the template's parsers give `StreamEvent`s, and the adapter
  turns those into `AnswerEvent`s. No AWS SDK is involved, and the package has no AWS dependency.
  For another backend, write the same kind of file for its events.
- Every adapter needs one test: what it gives passes `isAnswerEvent`. It runs without a browser or a
  server (`pnpm test:unit` here), and it is what fails first when the backend changes.
- The other direction needs no file here: the template's `AgentCoreClient.invoke` builds the
  request. For an API of your own (a rating, an approval), write an adapter from what the person
  decided to the request, with a test against its contract.
- `applyAnswerEvent` does not change the answer it is given, so it works in `useReducer`, Zustand,
  Redux or anything else. Open and closed work the same way everywhere: `open` in, `onClose` out.
- `toolLabel` turns the name of a function into words for the reader (`search_guide` → "Searching
  the guide"). `renderText` draws the text another way, for example Markdown inside `Prose`.
- The screen stays thin: it holds the reducer and passes props. Anything that knows the wire goes
  in the adapter; anything drawn more than twice becomes a part.

### A long task, and what it costs

- `UsageMeter` shows how much of a limit is used (tokens, requests, storage): the numbers, a flat
  bar, and the share in words. From 80% the words say the limit is close, at 100% that it is
  reached. `<UsageMeter label="Tokens this month" used={84000} limit={200000} unit="tokens" />`
- An answer can carry its cost: a `usage` event (`inputTokens`, `outputTokens`) adds up in
  `answer.usage`. The backend has to send it; the AgentCore template does not by default.
- Examples / Chat and AI / Long task shows an agent working through a plan for many minutes:
  `StepNavigation` (down) with the `ToolCall`s of the current step under it, a `Banner` that says
  how long it takes and that the page can be left, and a `UsageMeter` for the cost so far.

### Sources and corrections (RAG)

General parts for showing what a search found and what it suggests. They go anywhere: inside a
`Message`, beside a document, in a table.

```tsx
<p>
  The guide asks for the deadline as a date.<CitationMark index={1} href="#source-1" />
</p>
<TextDiff before="Submit the form until Friday." after="Submit the form by Friday, 14 March." />
<SourceList>
  <SourceCard id="source-1" index={1} title="Application guide" href="/guide" meta="Page 12" score={0.92}>
    <Highlight>Write the deadline as a date.</Highlight> Applications are accepted online.
  </SourceCard>
</SourceList>
```

- `SourceList` has two looks, both from the DADS resource list: `variant="list"` (default) is rows with
  a line under each, for inside an answer or a side panel; `variant="frame"` is framed cards side by
  side, for a page of results of its own.
- `SourceCard`: the name of a document, how well it matched (`score`, 0 to 1), and the passage that was
  used. `Highlight` marks the words that matched.
- `Score` is also usable on its own: "Similarity 92%" with a short bar. The number is always shown.
- `CitationMark` is the numbered mark in the text. It jumps to the `SourceCard` with that `id`.
- `TextDiff` shows a correction in place: removed text stays readable under a red line, added text is
  underlined and bold, the way an office document shows a revision. No coloured boxes. `diffText(before, after, lang)` gives the runs
  if you want to draw them yourself.
- Examples / Chat and AI / Answer with sources shows them together with `ToolCall` and `Message`.
- `Suggestion` is one correction to decide on: the change in place (`TextDiff`), the reason, and
  "Apply" / "Dismiss". `status` (`pending`, `accepted`, `dismissed`) is kept by the app, which also
  changes the text when a suggestion is applied. With `onUndo` a decision can be taken back. Put them
  in a `SuggestionList`.
- When a suggestion is decided, its text settles before the eye: what lost shrinks out of the
  sentence and the words after it close up, and the mark on what won fades to plain text. It
  takes three times the usual length (`vars.motion.follow`), because the words around it move.
  On its own, `<TextDiff settle="after" />` (or `"before"`) does the same.

### Reviewing a document

A document at the left, what a review found in it at the right, and a bar at the bottom that
says how far the person is (see Examples / Chat and AI / Document review):

```tsx
<SplitLayout
  panel={
    <SidePanel title="Findings">
      <FindingSummary required={2} recommended={1} />
      <FindingList severity="required" note="Deal with these before you confirm.">
        <Finding id="finding-1" index={1} severity="required" where="1 Purpose" basis="Rule"
          title="It says no building work is planned, but the budget lists building work.">
          The purpose and the budget of an application must agree.
        </Finding>
      </FindingList>
    </SidePanel>
  }
>
  <p>
    We will make our shop easier to enter.{' '}
    <FindingMark index={1} severity="required" href="#finding-1">No building work is planned.</FindingMark>
  </p>
</SplitLayout>

<ActionBar action={<Button aria-disabled={left > 0}>{left > 0 ? `Required findings left: ${left}` : 'Confirm'}</Button>}>
  <ProgressCount label="Handled" value={handled} max={3} />
</ActionBar>
```

- A `Finding` and its `FindingMark` share a number; the mark is a link to the finding (`href` to
  its `id`). The severity is `required` or `recommended`, always written as a word: the red and
  the yellow only add to it.
- `Finding` takes anything as children: the reason, a `CitationMark`, a `TextDiff` of the
  correction, buttons or a `Checkbox` to mark it as dealt with. What "dealt with" means is the
  app's.
- `ActionBar` stays at the bottom of the window, from edge to edge (inside `AppShell` too). Put
  it last in the page. A `SidePanel` beside the content ends above it, and what is jumped to or
  takes the focus stops above it too: nothing is left behind the bar. While its button cannot be used, mark the button `aria-disabled` and let
  its text say what is left: a grey button that does not say why is a dead end.
- `ProgressCount` is a count and a bar ("Handled 2 / 6") for work done one thing at a time.
  `UsageMeter` is for how much of a limit is used.
- A part of the document that is still empty needs no part of its own: a `Badge tone="error"`
  beside its name and a `Button` to fill it in.

### Content with a panel at the right

```tsx
<SplitLayout
  open={open}
  panel={
    <SidePanel title="Sources" onClose={close}>
      ...
    </SidePanel>
  }
>
  ...the document, the form, the conversation...
</SplitLayout>
```

- `SidePanel` is for what belongs to the content but is not part of it: the sources of an answer,
  suggested corrections, the details of a selected row. It is a grey column that reaches the top,
  the right and the bottom of the window (the mirror of the menu of `AppShell`), not a card over the
  page, and it does not take the focus away as a dialog does.
- `open` is yours: keep it in `useState`, a store (Zustand, Redux) or the URL and pass it in.
  `SplitLayout` has no state of its own. It slides the panel in, and out before removing it; with
  reduced motion there is no animation.
- It stays in view while the content scrolls (under the header of an `AppShell`), and moves under the
  content on a narrow screen.
- To show which item was asked for, give `SourceCard` `selected`. See Examples / Chat and AI / Content with side panel:
  pressing a `CitationMark` opens the panel and marks its source.

### Checking an email address

```tsx
import { emailPattern, isEmail } from 'mzj-ui-kit';

register('email', {
  pattern: { value: emailPattern, message: 'Enter an email address such as name@example.com.' },
});
if (!isEmail(answers.email)) errors.email = '...';
```

One pattern for every form, so nobody writes their own. It is loose on purpose: it catches a
missing @ or dot, allows `.`, `+`, `_` and `-` before the @, and puts no upper limit on the ending
(.cloud, .technology). Whether the address is real is shown by sending it a message, not by a
stricter pattern. `Input` and `EmailInput` do not check anything themselves: the form decides.

### Choosing from a list

`Select` for a list short enough to scan. `Combobox` for a long one: type to narrow it down.

```tsx
<FormField label="Prefecture">
  <Combobox options={[{ value: 'tokyo', label: 'Tokyo' }]} value={value} onChange={setValue} />
</FormField>
```

Only an option can be chosen. The value, not the label, is what `onChange` and the form receive.

## Key colour

Blue, the DADS key colour, is built in. To use another colour, wrap the app (or one section) in
`KeyColorScope`. Text, borders and errors stay. The focus indicator follows the key colour: a
line in the key colour, a white ring inside it, and the palest key colour behind focused text.

To choose the focus colours yourself, wrap the app (or a part of a page) in `FocusColorScope`:

```tsx
import { FocusColorScope, focusColors } from 'mzj-ui-kit';

// One colour: the line, the ring and the ground behind focused text are made from it.
<FocusColorScope color="#0f766e">
  <App />
</FocusColorScope>

// The three written out. What is left out keeps following the key colour:
<FocusColorScope color={{ outline: '#0f766e', fill: '#ccfbf1' }}>...</FocusColorScope>

// The DADS indicator, black with yellow:
<FocusColorScope color={focusColors.dads}>...</FocusColorScope>
```

- From one colour (`createFocusColor`, as `createKeyColor` does for the key colour): the line is
  your colour made as dark as it takes to stand out from white (a pale colour keeps its hue and
  becomes dark), the ring is white, the ground is a pale tint of the same hue.
- `outline`: the line round what has the focus. `ring`: the thin ring between the line and the
  thing, usually the colour of the page. `fill`: the ground behind a focused link or line of text.
- The three written out are used as given: there the line must stand out from what is around
  it by 3:1 or more, and nothing checks that for you.
- Without a wrapper: the same colours are three CSS variables, `--mzj-focus-outline`,
  `--mzj-focus-ring` and `--mzj-focus-fill`. Set them in your own CSS on `:root`, or get them
  from `focusColorVariables(color)` to put on an element of your own.

```tsx
import { KeyColorScope, keyColors, createKeyColor } from 'mzj-ui-kit';

<KeyColorScope color={keyColors.green}>
  <App />
</KeyColorScope>

// your own brand colour: give the fill, the other seven are made from it
<KeyColorScope color={createKeyColor('#0f766e')}>

// or start from a preset and change some of the eight colours
<KeyColorScope color={{ ...keyColors.ink, fill: '#222222', text: '#222222' }}>
```

- Presets: `blue`, `lightBlue`, `green`, `purple`, `magenta`, `orange`, `ink`. See them side by side in
  Storybook under Theme / Key colours, or try one on any story with the Key colour switch in the toolbar.
- `createKeyColor(fill)` makes hover and active one and two steps darker and the pale backgrounds from the
  same hue. A colour too light for white text is darkened just enough to reach 4.5:1, so the result is
  always readable. In Storybook, the colour picker in the toolbar does this for any story; Theme / Key
  colour maker shows the eight values it made.
- Colours you write by hand must keep 4.5:1 contrast: white on `fill`, and `text` on white, `subtle` and `subtleActive`.
- The theme is plain CSS variables with stable names (`--mzj-color-key`, `--mzj-text-body-size`, ...), so
  any of them can also be overridden in your own stylesheet.

## Language

The text the components write themselves ("Required", "Choose files", "Uploading 40%", error reasons)
comes in English and Japanese. English is the default.

```tsx
import { LocaleProvider } from 'mzj-ui-kit';

<LocaleProvider locale="ja">
  <App />
</LocaleProvider>;
```

- Your own labels and messages are yours to translate; the provider covers only what the library supplies.
- A prop still wins: `<RequiredMark>必ず入力</RequiredMark>`, `labels` on `FileList`, and so on.
- Another language: pass a complete `Messages` object instead of `"ja"`. `en` and `ja` are exported as a start.
- Set `lang` on `<html>` too, so screen readers pronounce the page correctly.
- Storybook has a Language switch in the toolbar. It changes the components and the sample text of the
  form, file upload, dialog and button stories. `pnpm audit:a11y` checks both languages.
- Japanese wording rules (noun-form buttons, 「を」 on buttons and 「の」 in titles, how to write an error)
  are in Storybook under Guides / Wording (Japanese).
- Not translated: the reasons `createS3Uploader` gives for a failed upload, and sample data
  (recipient names, log lines).

## Fonts

```tsx
import 'mzj-ui-kit/styles.css';
import 'mzj-ui-kit/fonts.css'; // Noto Sans JP 400/700 and Noto Sans Mono 400, self-hosted
```

The theme asks for the DADS typefaces. `fonts.css` provides them from the `@fontsource` packages that
install with this library: no request to Google Fonts, and the browser fetches only the character
ranges a page uses. Without it the components fall back to the device's `sans-serif`.

Typography is set by purpose in `src/theme/typography.ts`:

```ts
const text = {
  body: style(16, 'normal', 'base'), // running text, input values, table cells
  caption: style(14, 'normal', 'base'), // hints, timestamps, "Required"
  label: style(16, 'bold', 'base'), // button text, field labels, legends
  labelSmall: style(14, 'bold', 'base'), // table headers, status badges
  title: style(20, 'bold', 'tight'), // dialog and section titles
  // bodyLarge, labelLarge, headingMedium, headingLarge
};
```

Components use these (`vars.text.label.size`), never a raw size, so one edit changes every place with
that purpose. The same file holds the typefaces and the size steps (14 to 64) the styles are built from.
Storybook shows all of it under Theme / Typography.

- Using `next/font` or your own font files instead? Skip `fonts.css` and load a family named
  `Noto Sans JP` yourself.
- Korean text: Noto Sans JP has no hangul, so it falls back to the device font. For a Korean screen add
  `@fontsource/noto-sans-kr` and put `'Noto Sans KR'` after `'Noto Sans JP'` in your page's font stack.
- Cost: the font packages add about 85 MB to `node_modules` (every weight is in there). What reaches the
  browser is far smaller: a few 30 to 100 KB pieces per page.

## Forms

```tsx
import { FormField, Input, Select, Textarea, RadioGroup, Radio, Fieldset, Checkbox } from 'mzj-ui-kit';

<FormField label="Email address" required description="Example: name@example.com" error={errors.email}>
  <Input name="email" type="email" />
</FormField>

<RadioGroup legend="How should we reply?" name="reply" required error={errors.reply}>
  <Radio value="email">Email</Radio>
  <Radio value="phone">Phone</Radio>
</RadioGroup>
```

`FormField` connects the label, description and error to the control, so you never write `htmlFor`,
`aria-describedby` or `aria-invalid` by hand. For another layout, build from `Field`, `FieldLabel`,
`FieldDescription` and `FieldError`. To plug in your own control, call `useFieldControl`. Rules from DADS:

- `EmailInput` completes the domain after "@" from the `domains` you pass, in a list that floats under the field
  (Down/Up, Enter, Esc).
- No placeholders (the `placeholder` prop is blocked by the types). Put examples in `description`.
- Write "Required" as text. Do not use an asterisk or colour alone.
- An error says what is wrong and how to fix it, and sits right under the control.
- `required` sets `aria-required`, not the browser's own validation. Validate in your submit handler,
  add `noValidate` to the form, and move focus to the first field with an error (see Examples / Forms / Contact form).

## React Hook Form

Optional. Install `react-hook-form` and import from `mzj-ui-kit/react-hook-form`.
You call `useForm()` yourself; the adapter removes `register`, `errors.x?.message` and the focus code.

```tsx
import { useForm } from 'react-hook-form';
import {
  Form,
  RhfField,
  RhfRadioGroup,
  RhfCheckbox,
  RhfFieldset,
  RhfFileUpload,
} from 'mzj-ui-kit/react-hook-form';

const form = useForm<Values>({ resolver: zodResolver(schema), defaultValues });
const Field = RhfField<Values>; // typed `name`

<Form form={form} onSubmit={save}>
  <Field name="email" label="Email address" required>
    <EmailInput domains={['example.co.jp']} />
  </Field>
  <RhfRadioGroup<Values> name="reply" legend="How should we reply?" required>
    <Radio value="email">Email</Radio>
    <Radio value="phone">Phone</Radio>
  </RhfRadioGroup>
  <Button type="submit">Send</Button>
</Form>;
```

Add `<RhfErrorSummary<Values> names={['email', 'reply']} />` at the top of the form to list every
problem there too, in the order of the fields.

The parts whose value is not one text input have their own adapters: `RhfSwitch` (a boolean),
`RhfCombobox` (the option value; it brings its own label and error), and `RhfDateInput`,
`RhfDatePicker`, `RhfDateRangePicker` (put them in an `RhfFieldset` with the same `name`, which shows
the error). Check a date with `toIsoDate` in a rule or a resolver. See Examples / Forms / Booking form.

On a failed submit, focus moves to the first field with an error. Without the adapter the components
still work with plain `register`: `<FormField label="Name" error={errors.name?.message}><Input {...register('name')} /></FormField>`.
See Examples / Forms / Contact form (React Hook Form).

## File upload

```tsx
import { FileUpload, createS3Uploader } from 'mzj-ui-kit';

const upload = createS3Uploader({
  // Your server signs; the browser never sees AWS keys.
  presign: (file, signal) =>
    fetch('/api/uploads/presign', { method: 'POST', body: JSON.stringify(file), signal }).then(
      (r) => r.json(),
    ),
});

<FileUpload
  label="Attachments"
  upload={upload}
  accept=".pdf,image/*"
  maxSize={10 * 1024 * 1024}
  maxFiles={5}
/>;
```

Several files upload at once (three in parallel), each with its own progress, cancel and retry.
Inside a form use `RhfFileUpload`: the value is the list of uploaded results, and the form cannot be
sent while a file is still uploading. For another layout use `useFileUpload`, `FileDropzone` and `FileList`.
Any backend works: `upload` is just `(file, { signal, onProgress, name }) => Promise<result>`.

### Already using Uppy

Keep your Uppy instance and its upload plugin (S3 multipart, tus, ...). `mzj-ui-kit/uppy` only replaces
Uppy's UI with this one. Uppy stays in charge of the queue, limits, retries and the upload itself.

```tsx
import { FileUpload } from 'mzj-ui-kit';
import { useUppyUpload, uppyAccept } from 'mzj-ui-kit/uppy';

const [uppy] = useState(() => new Uppy({ restrictions }).use(AwsS3, {/* your settings */}));
const controller = useUppyUpload(uppy);

<FileUpload label="Attachments" controller={controller} accept={uppyAccept(uppy)} />;
// in a form: <RhfFileUpload name="files" label="Attachments" controller={controller} />
```

File names are NFC-normalised before they reach Uppy. The adapter imports nothing from Uppy and uses
only `getFiles`, `addFile`, `removeFile`, `retryUpload`, `upload` and the `state-update` event.
Tested with @uppy/core and @uppy/aws-s3 6.3; older majors have the same methods but were not run here.

### Without Uppy: `createS3Uploader`

What `createS3Uploader` does so uploads do not break:

- Sends the file's raw bytes as the request body. No base64, no text conversion.
- Sends the same `Content-Type` it gave to `presign` (`application/octet-stream` when the browser knows none).
  A different value than the signed one is the usual cause of `SignatureDoesNotMatch`.
- Gives `presign` the file name in NFC. macOS sends Korean and Japanese names decomposed (NFD).
- Retries network errors and 5xx with a fresh signature; turns S3 error codes into readable messages.
- One request per file: 5 GB at most, no resume. Multipart upload is not included.

Server side (Node, AWS SDK v3). Not run against a real bucket from this repo: check it in yours.

```ts
import { PutObjectCommand, S3Client } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import { contentDisposition, fileExtension } from 'mzj-ui-kit';

export async function presign({ name, contentType, size }: PresignRequest) {
  // Never use the file name as the key: generate one, keep the name in your database.
  const key = `uploads/${crypto.randomUUID()}${fileExtension(name)}`;
  const disposition = contentDisposition(name); // ASCII-safe, carries the original name for downloads
  const url = await getSignedUrl(
    new S3Client({}),
    new PutObjectCommand({
      Bucket: BUCKET,
      Key: key,
      ContentType: contentType,
      ContentDisposition: disposition,
    }),
    { expiresIn: 300 },
  );
  // Headers that were signed must be sent back unchanged.
  return { url, key, headers: { 'Content-Type': contentType, 'Content-Disposition': disposition } };
}
```

Also check `size` and `contentType` on the server before signing; the browser-side limits are for
convenience, not security. The bucket needs a CORS rule that allows `PUT` from your origin, allows the
`Content-Type` and `Content-Disposition` headers, and exposes `ETag`.

## Icons

```tsx
import { AddIcon, CompleteFillIcon } from 'mzj-ui-kit/icons';

<AddIcon />                       // 24px, decorative, takes the text colour
<AddIcon size={16} />             // 16, 24, 32 or 40
<AddIcon label="Add item" />      // meaningful on its own: read out by screen readers
```

135 icons: every DADS icon in line and fill, plus 15 Material Symbols (weight 300, sharp) for what DADS
does not cover. Browse them in Storybook under Theme / Icons. Rules, from the DADS icon guideline:

- Use line icons. Use fill only to mark an active state, together with bold text.
- Colour carries meaning. Do not colour icons for decoration.
- Sizes are 16, 24, 32 or 40, always square.
- If an icon is missing, add it from Material Symbols weight 300 (sharp): put the SVG in
  `icons-src/material-symbols/`, list it in `THIRD_PARTY_NOTICES.md`, and run `pnpm icons`.
- Component props that take an icon are typed `ReactNode`, so any icon (or a brand logo you are allowed to use) fits.

Sources and licence terms are in `THIRD_PARTY_NOTICES.md`.

## Code style

Readable comes first. If a shorter or cleverer version is harder to follow, the longer one wins.
Written so the next person can follow a value from where it is decided to where it is used.

- No nested ternaries. A ternary is for one plain either/or; anything more is `if` with early returns,
  a `switch`, or a small named function (`statusOf`, `stateText`, `messageOf`).
- One condition to an `if`. Several reasons to stop are several lines (`if (a) return; if (b)
return;`), each with its reason beside it. When conditions do belong together, the combination
  gets a name first (`const isComplete = ...`) and the `if` reads the name. `pnpm lint` enforces
  this.
- A default is resolved once, near the top, into a named variable. No chains like `a ?? b?.c ?? d`.
- A context that may be missing has a complete default value (`noField`, `noGroup`), so readers of it
  never write `?.`. The "am I inside a Field?" question is answered in one place.
- `?.()` is kept for one thing: calling an optional callback prop (`onChange?.(event)`).
- Shared plumbing lives in `theme/`: `useMergedRefs` (a component's own ref plus the caller's),
  `useControllableState` (a value the parent may or may not own), `joinIds`.
- A file in another folder is imported through the alias `@/`, which is `src`:
  `import { cx } from '@/theme/cx'`, never `'../../theme/cx'`. A file in the same folder is
  `./Button.css`. `pnpm lint` enforces this. (The alias is set in `tsconfig.json` and
  `vite.shared.ts`; the build writes it back as relative paths in the published type files.)
- One component per file, named after it (`FieldLabel.tsx`, `EmailSuggestion.tsx`). Context and hooks sit in
  their own files next to it (`FieldContext.ts`, `useFieldControl.ts`). `pnpm lint` enforces this.
- Write `:hover` as usual. The build wraps every hover rule in `@media (hover: hover)`, so it never sticks
  after a tap on a phone. Give anything pressable an `:active` style too: that is what touch users see.
  A target under 44px grows on touch screens with the `touch` query from `theme/focus.css.ts`.
- Repeated style fragments come from `theme/common.css.ts`: `...text.caption` (size, weight and line
  height of a text style), `...listReset`, `...row(gap)`, `...stack(gap)`, `...centered`, and the selector
  pieces `disabled` / `enabled` for "cannot be used right now". Set a single property by hand
  only when the element must inherit the rest, and say so in a comment.
- Style names: the outermost element of a component is always `root` (`s.root`). The other parts are
  named after what they are (`title`, `list`, `close`), not after how they look.
- Sizes that repeat are tokens: `vars.size.target` (44px, the smallest thing a finger can press),
  `vars.size.control.sm/md/lg` (heights of inputs and buttons) and `vars.size.icon.sm/md/lg/xl`.
  A width or height used in one place stays a number in that place.
- Story text goes through `<T>` or `useStoryText()` and must have a Japanese entry in
  `storybook/storyDictionary.ts`. `pnpm lint` and `pnpm typecheck` fail when one is missing.
- No `style={{ ... }}` for looks, in components or in stories. Styles go in a `.css.ts` file
  (stories share `storybook/story.css.ts`). Inline style is only for a value computed at run time or one
  that is the data itself, such as a progress amount or the colour of a swatch.
- Props are always a named interface right above the component: `export interface AvatarProps { ... }`
  then `function Avatar({ name }: AvatarProps)`. Never an inline type in the signature
  (`({ name }: { name: string })`), not even for one prop. To add to another component's props, extend:
  `interface ExampleProps extends DateInputProps { wrong?: boolean }`.
- `interface` for props and any other object shape; `type` only for what an interface cannot say: a
  union (`type Tone = 'info' | 'error'`), a function type, an alias. `extends` reports a property that
  clashes with the one it inherits, where `&` would let it through.
- No ternary that picks between two elements inside JSX (`{a ? <X /> : <Y />}`), least of all inside a
  `.map()`. Move the choice into a small component of its own that returns early:
  `if (part.kind === 'tool') return <ToolCall ... />; return <p>...</p>;`. `{condition && <X />}` is fine.
- Event handlers are named functions above the `return` (`handleClick`, `handleDrop`), not logic written
  inside the JSX. An inline arrow is only for handing an argument to one: `onClick={() => choose(email)}`.
- `pnpm lint` runs the React team's own rules (Rules of Hooks, effect dependencies, the React Compiler
  checks such as "no refs during render" and "no setState straight inside an effect") and the JSX
  accessibility rules. A rule is only switched off on a single line, with the reason written above it.

## Commands

This repo uses pnpm (`corepack enable` picks up the pinned version).

| Command                | What it does                                                                                                                                                                                                                                                                   |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `pnpm install`         | Install dependencies. Once per computer, also `pnpm exec playwright install chromium` for the tests                                                                                                                                                                            |
| `pnpm storybook`       | Open Storybook at http://localhost:6006                                                                                                                                                                                                                                        |
| `pnpm build-storybook` | Build the static Storybook into `storybook-static/`                                                                                                                                                                                                                            |
| `pnpm icons`           | Regenerate `src/icons/generated.tsx` from the SVG files in `icons-src/`                                                                                                                                                                                                        |
| `pnpm build`           | Build the package into `dist/` (JS, CSS, type declarations)                                                                                                                                                                                                                    |
| `pnpm lint:package`    | Check the package layout with publint                                                                                                                                                                                                                                          |
| `pnpm typecheck`       | Type-check the library and the stories                                                                                                                                                                                                                                         |
| `pnpm test`            | Everything a change must pass: the unit tests, then builds Storybook and runs the accessibility audit and the behaviour tests                                                                                                                                                  |
| `pnpm test:unit`       | Tests of the pure functions (colours, text differences, file rules) and of the example adapters in `examples/`. No browser                                                                                                                                                     |
| `pnpm test:behaviour`  | Uses the components in a real browser: forms, email suggestions, uploads (with a stand-in S3), Uppy, Japanese, touch, dialog. `node scripts/behaviour.cjs "dialog"` runs one                                                                                                   |
| `pnpm check`           | The quick checks before a commit: `typecheck`, `lint`, `format:check` and `test:unit`. No browser, a few seconds                                                                                                                                                               |
| `pnpm lint`            | `lint:code` (React rules: hooks, compiler checks, JSX accessibility; no warnings allowed) and `lint:rules` (the house rules: one condition per `if`, motion from the theme, every export named in `AI_RULES.md`, every story text translated, `@/` for imports across folders) |
| `pnpm format`          | Format every file with Prettier (`pnpm format:check` only reports)                                                                                                                                                                                                             |
| `pnpm audit:a11y`      | After `build-storybook`: checks every story for reflow at 320px, clipped text, text and target size, focus indicators, forced colours and more (needs `pnpm exec playwright install chromium` once)                                                                            |
| `pnpm chromatic`       | Publish to Chromatic (needs `CHROMATIC_PROJECT_TOKEN`)                                                                                                                                                                                                                         |

`pnpm audit:a11y` opens every story at six settings in both languages: a few minutes, and it says
how far it has got as it goes. It looks at three settings at the same time;
`AUDIT_AT_ONCE=6 pnpm audit:a11y` is faster on a machine with memory to spare.

The scripts behind these are in `scripts/`: the behaviour tests in `scripts/behaviour/` (one file
for each part of the library: forms, dates, files, chat, data, screens), the checks of the audit in
`scripts/audit/inspectPage.cjs`, and what both share in `scripts/lib/`. They follow the same code
rules as the library; `pnpm lint` checks them too.

## Releasing

Git flow, with the checks and the release run by CI: `feature/<name>` into `develop`, a
`release-<x.y.z>` branch into `main`, a tag and a GitHub Release from there. The whole cycle,
step by step, is in [RELEASING.md](./RELEASING.md).

1. `pnpm changeset` with each change: patch, minor or major, and a sentence for the changelog.
2. `pnpm version-packages` on the release branch bumps the version and writes `CHANGELOG.md`.
3. Merging the release branch into `main` releases it.

## Chromatic

1. Create a project at chromatic.com and copy its project token.
2. Locally: `CHROMATIC_PROJECT_TOKEN=<token> pnpm chromatic`.
3. In GitHub: add the token as the repository secret `CHROMATIC_PROJECT_TOKEN`. `.github/workflows/chromatic.yml` then type-checks, builds, audits and publishes on every push to `main` and on every pull request.

## Rules for new components

- Colours, fonts, radii and shadows come from `src/theme/tokens.css.ts`. Never write a raw colour in a component.
- A transition or an animation that plays once takes its length from `vars.motion` (`change`, `enter`, `leave`): 0.1 second everywhere.
- Text uses a purpose-named style (`vars.text.body`, `vars.text.label`, ...), not a size step.
- A project may only replace the key colour, in `src/theme/key-color.ts`.
- Every interactive element spreads `focusRing` from `src/theme/focus.css.ts`.
- Text is 14px or larger. Click targets are 44px or larger where layout allows.
- Public prop types are written by hand, not derived from vanilla-extract types, so the published types stay self-contained (the build fails otherwise).
- A prop that takes an icon is typed `ReactNode`. In its story, use `iconArg` from `src/storybook/` so the Controls panel shows a dropdown of icon names instead of a raw object.
- Each component has a `.tsx`, a `.css.ts` and a `.stories.tsx`. Stories use made-up data only.
- Status is never shown by colour or icon alone: add the words with `VisuallyHidden`.
- No fixed heights around text. Content must survive 320px width, 200% text and forced colours (`pnpm audit:a11y` checks this).
- Accessibility violations fail a story (`a11y: { test: 'error' }` in `.storybook/preview.tsx`).

## Layout

```
src/
  theme/            DADS tokens, key and focus colours, motion (movements and the hooks that play them), VisuallyHidden
  storybook/        What Storybook itself needs, and every story uses: T, story.css.ts,
                    storyLocale.ts, storyDictionary.ts, iconControl.tsx. Not in the package.
    guides/         Stories that explain a rule, not a part (keys, state, wording)
  samples/          Made-up screens and data that the stories show. Not in the package.
    chat/ data/ feedback/ forms/ guides/ review/ theme/
  hooks/            Behaviour shared by the parts, with no look of its own: useLatest, useControllableState,
                    useMergedRefs, useCopy, useModalDialog, usePressOutside, and the arrow-key maths (roving.ts)
  button/           Button, IconButton
  dialog/           Dialog, DialogTitle, DialogDescription, DialogClose
  copy-field/       CopyField
  form/             One folder per part:
    field/          Field, FieldLabel, FieldDescription, FieldError, RequiredMark, FormField, useFieldControl
    input/  textarea/  select/  email-input/
    checkbox/  radio/  fieldset/
    control.css.ts  choice.css.ts   (looks shared by the text controls / by checkbox and radio)
  file-upload/      FileUpload and its parts, useFileUpload, createS3Uploader, file-name helpers
  uppy/             Optional adapter: useUppyUpload drives FileUpload from an Uppy instance
  react-hook-form/  Optional adapter: Form, RhfField, RhfRadioGroup, RhfCheckbox, RhfFieldset, RhfFileUpload
  locale/           Built-in text in English and Japanese, LocaleProvider
  icons/            Icon components generated from icons-src/ (DADS + Material Symbols)
  share/            ShareTargetList
  avatar-orbit/     AvatarOrbit (decorative)
  table/            DataTable, CellText
  payment-links/    Example: recipients table and share dialog
  deploy-pipeline/  Pipeline parts, usePipelineRun hook, DeployPipeline example
```
