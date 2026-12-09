# mzj-ui-kit

React components for products where people work with an AI: chat, answers with sources,
document review. The look follows Japan's
[Digital Agency Design System](https://design.digital.go.jp/) (DADS).

![A conversation with an assistant: earlier conversations at the left, an answer with the two tools it used, and a box to write in.](docs/images/assistant.png)

```bash
pnpm add mzj-ui-kit
```

```tsx
import { Button } from 'mzj-ui-kit';
import 'mzj-ui-kit/styles.css'; // once, at the app entry
```

Works with React 18 and 19, and with the Next.js App Router.

The parts have no space around themselves. Put them in a `Stack` to set them apart, and use
`DialogHeader`, `DialogContent` and `DialogActions` inside a `Dialog`.

## Why we made it

Every proof of concept needed the same screens: a chat, a form, a table, a place to check what
the AI wrote. We kept asking an AI to draw them again, and each time they came out a little
different and a little off. This kit is those screens, built once and tested, so the next
project starts from parts that already work.

## Bring your own backend

The components never call a server. You give `useConversation` one function, and that function
is the only code that knows what your backend is.

```tsx
import {
  AnswerParts,
  ChatLayout,
  Composer,
  Message,
  MessageList,
  useConversation,
  type ConversationTurn,
  type SendQuestion,
} from 'mzj-ui-kit';

// The only code that knows your backend.
const send: SendQuestion = async (question, emit, signal) => {
  const response = await fetch('/api/ask', { method: 'POST', body: question, signal });
  emit({ type: 'text', text: await response.text() });
};

function Turn({ turn }: { turn: ConversationTurn }) {
  if (turn.role === 'user') {
    return (
      <Message variant="own" author="You">
        {turn.text}
      </Message>
    );
  }
  return (
    <Message variant="plain" author="Assistant">
      <AnswerParts parts={turn.answer.parts} />
    </Message>
  );
}

export function Chat() {
  const chat = useConversation({ send });

  return (
    <ChatLayout
      title="Help"
      composer={<Composer onSend={chat.ask} busy={chat.busy} onStop={chat.stop} />}
    >
      <MessageList>
        {chat.turns.map((turn) => (
          <Turn key={turn.id} turn={turn} />
        ))}
      </MessageList>
    </ChatLayout>
  );
}
```

For a streaming backend, call `emit` once for each piece as it arrives. Tool calls are events
too, and Stop aborts `signal`.

Using AWS? [`examples/aws`](https://github.com/jurneymz/mzj-ui-kit/tree/main/examples/aws) has
a `send` for the "Fullstack solution template for AgentCore", with tests. Copy the two files.
The package itself has no AWS dependency, and no SDK of any other provider.

More in [Chat and AI screens](https://github.com/jurneymz/mzj-ui-kit/blob/main/docs/chat-and-ai.md).

## What's inside

| For             | Components                                                                    |
| --------------- | ----------------------------------------------------------------------------- |
| Chat            | `ChatLayout`, `MessageList`, `Message`, `Composer`, `ToolCall`, `AnswerParts` |
| Answers         | `SourceCard`, `CitationMark`, `Score`, `TextDiff`, `Suggestion`               |
| Agents          | `ApprovalRequest`, `AnswerRating`, `StepNavigation`, `UsageMeter`             |
| Document review | `Finding`, `FindingMark`, `FindingList`, `ActionBar`, `ProgressCount`         |
| Forms           | `Input`, `Select`, `Combobox`, `DatePicker`, `FileUpload`, `ErrorSummary`     |
| Screens         | `AppShell`, `SplitLayout`, `SidePanel`, `Dialog`, `Tabs`, `ToastProvider`     |
| Data            | `DataTable`, `FilterBar`, `SearchBox`, `CardGrid`, `Pagination`               |

A document under review. The numbers in the text lead to what was found, and the bar at the
bottom says what is left to do:

![An application at the left with three numbered marks in its text; at the right, the findings with the same numbers, two required and one recommended; at the bottom, a bar that says one required finding is left.](docs/images/document-review.png)

An assistant that asks before it acts, and an answer that shows where it comes from:

<p>
  <img src="docs/images/approval.png" width="58%" alt="An assistant asks whether to send an email, with the address and the subject, and two buttons: Reject and Send." />
  <img src="docs/images/sources.png" width="40%" alt="An answer with numbered marks after its sentences, a suggested correction with the changed words marked, and the two sources with their similarity." />
</p>

That is about half of them. The
[full list](https://github.com/jurneymz/mzj-ui-kit/blob/main/docs/components.md) has the rest,
and every component has a Storybook page with its states and props (`pnpm storybook`).

## With an AI coding assistant

The package ships `AI_RULES.md`: which component to use for what, and what not to do. Point
your assistant at it and it builds screens from the kit instead of inventing new ones. In
`CLAUDE.md`, `AGENTS.md` or the rules file of your tool:

```md
## UI

Before writing or changing any UI, read `node_modules/mzj-ui-kit/AI_RULES.md` and follow it.
Build screens from the parts of `mzj-ui-kit`. Do not write new styled components, and do not add
another UI library. If no part fits, say so and ask.
```

## Accessibility

Every story is checked in a real browser, in English and Japanese: at 320px wide, at 200% zoom,
with wider text spacing, in forced colours, and with axe. Then tests use the components the way
a person does. They type Japanese, press Esc inside a dialog, and check where the focus goes
after a delete.

Colour is never the only signal. A state is always a word or an icon as well.

## Make it yours

```tsx
<KeyColorScope color={createKeyColor('#0f766e')}>
  <LocaleProvider locale="ja">
    <App />
  </LocaleProvider>
</KeyColorScope>
```

One colour in, a full set out, with contrast kept. English and Japanese text is built in. See
[Colour, language, fonts and motion](https://github.com/jurneymz/mzj-ui-kit/blob/main/docs/theming.md).

## Documentation

- [Components](https://github.com/jurneymz/mzj-ui-kit/blob/main/docs/components.md): the full list
- [Chat and AI screens](https://github.com/jurneymz/mzj-ui-kit/blob/main/docs/chat-and-ai.md):
  conversations, agents, sources, document review, connecting a backend
- [Forms, dates and files](https://github.com/jurneymz/mzj-ui-kit/blob/main/docs/forms.md):
  validation, React Hook Form, uploads to S3, Uppy
- [Screens, navigation and data](https://github.com/jurneymz/mzj-ui-kit/blob/main/docs/screens.md):
  the app shell, tables, cards, tabs
- [Colour, language, fonts and motion](https://github.com/jurneymz/mzj-ui-kit/blob/main/docs/theming.md)

## Working on the kit

```bash
pnpm install
pnpm storybook     # http://localhost:6006
pnpm check         # types, lint, formatting, unit tests
pnpm test          # everything, in a browser too
```

How the code is written is in
[Working on the kit](https://github.com/jurneymz/mzj-ui-kit/blob/main/docs/contributing.md), and
how a change becomes a release in
[RELEASING.md](https://github.com/jurneymz/mzj-ui-kit/blob/main/RELEASING.md).

## License

MIT. The icons and fonts of others that the kit includes are listed in
`THIRD_PARTY_NOTICES.md`.
