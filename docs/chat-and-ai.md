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

- `useConversation`: Keeps the turns and whether an answer is being written. Gives `ask`, `stop`
  and `regenerate`.
- `send(question, emit, signal)`: The one function that knows the backend. Send the question,
  call `emit` for every event that comes back, and return when the answer has ended.
- `AnswerEvent`: One of five kinds: `text`, `toolStart`, `toolEnd`, `done`, `error`. An adapter
  gives these and nothing else.
- `applyAnswerEvent`: Builds the answer from the events. It does not change the answer it is
  given, so it works in `useReducer`, Zustand, Redux or anything else.
- `toolLabel`: Turns the name of a function into words for the reader: `search_guide` becomes
  "Searching the guide".
- `renderText`: Draws the text another way, for example Markdown inside `Prose`.
- `examples/aws/agentcoreBinding.ts`: `send` for the AWS "Fullstack solution template for
  AgentCore". It wraps the template's `AgentCoreClient`. Copy it together with
  `agentcoreStream.ts`.
- `examples/aws/agentcoreStream.ts`: The adapter for that template. The browser calls AgentCore
  Runtime with `fetch` and reads server-sent events; the adapter turns the template's
  `StreamEvent`s into `AnswerEvent`s. No AWS SDK is involved.
- Another backend: Write the same kind of file for its events.
- Tests: Every adapter needs one: what it gives passes `isAnswerEvent`. It runs without a
  browser or a server, and it is what fails first when the backend changes.
- Requests of your own: For a rating or an approval, write an adapter from what the person
  decided to the request, with a test against its contract.
- The screen: Stays thin. It holds the state and passes props. Anything that knows the wire goes
  in the adapter.

## Chat and assistant

There is no chat-only screen component: a conversation is put together from parts.

```tsx
<MessageList>
  <Message variant="other" author="Sora" avatar={<Avatar name="Sora" />} time="9:02">Good morning.</Message>
  <Message variant="own" author="You" time="9:05">Almost done.</Message>
</MessageList>
<Composer onSend={send} busy={writing} onStop={stop} />
```

- `Message`: Three looks. `own` is at the right in the pale key colour, `other` at the left in
  grey, and `plain` is full width with no bubble, for long answers. `footer` takes buttons or
  an error.
- `MessageList`: Announces new messages to screen readers. It follows an answer while it is
  written, unless the person has scrolled up. A new message always scrolls into view. Give its
  place a height so it can scroll.
- `Composer`: Enter sends, Shift+Enter starts a new line. Enter that confirms Japanese input
  does not send. With `busy` and `onStop`, Send becomes Stop.
- `Attachment`: A file with a message, inside an `AttachmentList`. In a `Composer`, give it
  `onRemove`, and `status="uploading"` or `"error"` while it is on its way. In a `Message`, give
  it `href` and its name is a link.
- `ToolCall`: A step the assistant took with a tool. Its states are `running`, `done` and
  `failed`. Name it in the reader's words, not after the function. With children it opens to
  show what went in and what came out.
- Speed: While an answer is written, the conversation is drawn again for every word.
  `useConversation` gives back the same objects for the turns that did not change, and
  `AnswerParts` skips the pieces that did not change. Draw a turn with a `memo` component, pass
  it functions that stay the same, and a word draws one turn instead of all of them.
- Examples: Chat and AI / Chat, and Chat and AI / Assistant.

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

- `Prose`: Styles ordinary HTML the DADS way: headings, lists, links, tables, quotes, inline
  code. It does not parse Markdown. Turn Markdown into HTML in the app and put the result
  inside.
- `CodeBlock`: Code with a copy button. Long lines scroll sideways. No syntax colouring.
- `Disclosure`: A line that opens. For reasoning, or to fold several `ToolCall`s into one line.
- `ApprovalRequest`: Asks before an action that cannot be taken back. It is `pending` until you
  set `status` to `approved` or `rejected`. Then the buttons give way to the outcome.
- `AnswerRating`: Asks whether an answer helped. "Not helpful" opens a box to say why.
- `Skeleton`: Stands in for text that is on its way.
- `EmptyState`: Says why a list or a conversation is empty, and what to do next.
- Example: Chat and AI / Agent.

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

- `groupConversations`: Sorts anything with an `updatedAt` into Today, Yesterday, Last 7 days
  and Earlier. A plain function: give it the day, it gives the groups.
- `ConversationItem`: A row with room for its actions. Titles wrap and are never cut off.
  `as={Link}` takes the link of a router.
- `ActionMenu`: A button that opens a few actions for one thing, such as a row or a card. Arrow
  keys, Enter and Esc work. Use `open` and `onOpenChange` when the app keeps the state. Mark
  what cannot be taken back `danger`, and still ask first with `ConfirmDialog`.
- State: The list keeps none. Which conversation is current, renaming and deleting are the
  app's.

## A long task, and what it costs

- `UsageMeter`: How much of a limit is used: tokens, requests, storage. It shows the numbers, a
  bar, and the share in words. From 80% it says the limit is close; at 100%, that it is reached.
- Cost of an answer: A `usage` event (`inputTokens`, `outputTokens`) adds up in `answer.usage`.
  The backend has to send it. The AgentCore template does not by default.
- Example: Chat and AI / Long task. An agent works through a plan: `StepNavigation` with the
  `ToolCall`s of the current step, a `Banner` that says the page can be left, and a `UsageMeter`
  for the cost so far.

```tsx
<UsageMeter label="Tokens this month" used={84000} limit={200000} unit="tokens" />
```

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

- `SourceList`: Two looks. `variant="list"` (default) is rows with a line under each, for
  inside an answer or a side panel. `variant="frame"` is framed cards side by side, for a page
  of results.
- `SourceCard`: The name of a document, how well it matched (`score`, 0 to 1), and the passage
  that was used.
- `Highlight`: Marks the words that matched.
- `Score`: "Similarity 92%" with a short bar. The number is always shown. Usable on its own.
- `CitationMark`: The numbered mark in the text. It jumps to the `SourceCard` with that `id`.
- `TextDiff`: A correction shown in place. Removed text stays readable under a red line; added
  text is underlined and bold. No coloured boxes.
- `diffText(before, after, lang)`: Gives the runs of a `TextDiff`, to draw them yourself.
- `Suggestion`: One correction to decide on: the change, the reason, and "Apply" / "Dismiss".
  Put them in a `SuggestionList`.
- `status`: `pending`, `accepted` or `dismissed`. The app keeps it, and changes the text when a
  suggestion is applied. With `onUndo` a decision can be taken back.
- Motion: When a suggestion is decided, the words that lost shrink out of the sentence and the
  mark on what won fades. `<TextDiff settle="after" />` (or `"before"`) does the same on its
  own.
- Example: Chat and AI / Answer with sources.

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

- `Finding`: One thing the review found. Its children can be anything: the reason, a
  `CitationMark`, a `TextDiff`, buttons, a `Checkbox` to mark it as dealt with.
- `FindingMark`: The words in the document that a finding is about. It has the same number as
  its `Finding` and links to it (`href` to the `id` of the finding).
- `severity`: `required` or `recommended`. Always written as a word. The red and the yellow
  only add to it.
- `FindingList`: The findings of one severity, under a heading.
- `FindingSummary`: How many findings there are of each severity.
- `ActionBar`: Stays at the bottom of the window, from edge to edge. Put it last in the page. A
  `SidePanel` ends above it, and nothing that takes the focus is hidden behind it.
- The button of the bar: While it cannot be used, mark it `aria-disabled` and let its text say
  what is left. A grey button that does not say why is a dead end.
- `ProgressCount`: A count and a bar, "Handled 2 / 6", for work done one thing at a time. For
  how much of a limit is used, there is `UsageMeter`.
- Empty parts of the document: They need no part of their own. Put a `Badge tone="error"`
  beside the name, and a `Button` to fill it in.
- Dealt with: What that means is the app's. The parts keep no state.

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

- `SidePanel`: For what belongs to the content but is not part of it: sources, suggested
  corrections, the details of a selected row. It is a grey column at the right of the window,
  not a card over the page, and it does not take the focus as a dialog does.
- `SplitLayout`: Puts the panel beside the content, and slides it in and out. It has no state
  of its own.
- `open`: Yours. Keep it in `useState`, a store or the URL, and pass it in.
- Scrolling: The panel stays in view while the content scrolls, and its title stays at its top.
  On a narrow screen the panel moves under the content.
- `selected` on `SourceCard`: Shows which item was asked for. In the example, pressing a
  `CitationMark` opens the panel and marks its source.
- Example: Chat and AI / Content with side panel.
