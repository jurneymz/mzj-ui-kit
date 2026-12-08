# Chat and AI screens

## Connecting a backend (AWS or any other)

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

## Chat and assistant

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

## Agents: long answers, steps, approval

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

## Earlier conversations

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

## A long task, and what it costs

- `UsageMeter` shows how much of a limit is used (tokens, requests, storage): the numbers, a flat
  bar, and the share in words. From 80% the words say the limit is close, at 100% that it is
  reached. `<UsageMeter label="Tokens this month" used={84000} limit={200000} unit="tokens" />`
- An answer can carry its cost: a `usage` event (`inputTokens`, `outputTokens`) adds up in
  `answer.usage`. The backend has to send it; the AgentCore template does not by default.
- Examples / Chat and AI / Long task shows an agent working through a plan for many minutes:
  `StepNavigation` (down) with the `ToolCall`s of the current step under it, a `Banner` that says
  how long it takes and that the page can be left, and a `UsageMeter` for the cost so far.

## Sources and corrections (RAG)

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

## Reviewing a document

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

## Content with a panel at the right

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
