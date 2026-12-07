import { useCallback, useEffect, useRef, useState } from 'react';
import { useLatest } from '../hooks/useLatest';
import { applyAnswerEvent, emptyAnswer, type Answer, type AnswerEvent } from './answer';

/** One turn of a conversation: what the person asked, or what the assistant answered. */
export interface ConversationTurn {
  id: number;
  role: 'user' | 'assistant';
  /** What the person asked. Empty for an answer. */
  text: string;
  /** The answer, built from the events of the backend. `status: 'done'` and no parts for a question. */
  answer: Answer;
}

/**
 * The one place where a backend is bound. Send the question, call `emit` for everything that
 * comes back, and return when the answer has ended. Throw, or let the request fail, to break the
 * answer off. `signal` is aborted when the person presses Stop: pass it to `fetch` when you can.
 */
export type SendQuestion = (
  question: string,
  emit: (event: AnswerEvent) => void,
  signal: AbortSignal,
) => Promise<void>;

export interface ConversationOptions {
  send: SendQuestion;
  /** Turns to start with, for a conversation that is opened again. */
  initialTurns?: ConversationTurn[];
}

const NO_ANSWER: Answer = { parts: [], status: 'done' };
const DONE: AnswerEvent = { type: 'done' };
const FAILED: AnswerEvent = { type: 'error' };

function lastQuestion(turns: ConversationTurn[]) {
  for (let index = turns.length - 1; index >= 0; index -= 1) {
    if (turns[index].role === 'user') return turns[index].text;
  }
  return '';
}

/**
 * A conversation with an assistant, whatever is behind it: the turns, whether an answer is being
 * written, and `ask`, `stop` and `regenerate`. The backend is one function, `send`.
 * Give `turns` to a `MessageList`, and `busy`, `ask` and `stop` to a `Composer`.
 *
 * While an answer is written, only its own turn is a new object: the others are the same as
 * before, and `ask`, `stop` and `regenerate` are the same functions. A turn drawn by a `memo`
 * component is therefore not drawn again for every word of another turn.
 */
export function useConversation({ send, initialTurns = [] }: ConversationOptions) {
  const [turns, setTurns] = useState(initialTurns);
  const nextId = useRef(initialTurns.length);
  // The answer being written: its turn, and the switch that stops it. `null` when nothing runs.
  const running = useRef<{ id: number; abort: AbortController } | null>(null);

  // Leaving the screen stops what is being written.
  useEffect(
    () => () => {
      running.current?.abort.abort();
      running.current = null;
    },
    [],
  );

  // The newest `send` and turns, for the functions below: they keep their identity from one
  // render to the next, so a turn drawn with them does not have to be drawn again.
  const latest = useLatest({ send, turns });

  /** The one way an answer changes: an event, through the reducer. */
  const apply = useCallback((id: number, event: AnswerEvent) => {
    setTurns((before) =>
      before.map((turn) => {
        if (turn.id !== id) return turn;
        return { ...turn, answer: applyAnswerEvent(turn.answer, event) };
      }),
    );
  }, []);

  /** Ends the answer `id` if it is still the one being written. */
  const end = useCallback(
    (id: number, event: AnswerEvent) => {
      if (running.current === null) return;
      if (running.current.id !== id) return;
      running.current = null;
      apply(id, event);
    },
    [apply],
  );

  const answer = useCallback(
    async (question: string) => {
      nextId.current += 1;
      const id = nextId.current;
      const abort = new AbortController();
      running.current = { id, abort };

      setTurns((before) => [...before, { id, role: 'assistant', text: '', answer: emptyAnswer }]);

      // Events of an answer that was stopped, or replaced by a newer one, are dropped.
      const emit = (event: AnswerEvent) => {
        if (running.current === null) return;
        if (running.current.id !== id) return;
        // The two events that end an answer also free the conversation for the next question.
        if (event.type === 'done') {
          end(id, event);
          return;
        }
        if (event.type === 'error') {
          end(id, event);
          return;
        }
        apply(id, event);
      };

      try {
        await latest.current.send(question, emit, abort.signal);
        end(id, DONE);
      } catch {
        end(id, FAILED);
      }
    },
    [apply, end, latest],
  );

  const ask = useCallback(
    (text: string) => {
      nextId.current += 1;
      const id = nextId.current;
      setTurns((before) => [...before, { id, role: 'user', text, answer: NO_ANSWER }]);
      void answer(text);
    },
    [answer],
  );

  /** Stops the answer where it is. What was written stays. */
  const stop = useCallback(() => {
    const current = running.current;
    if (current === null) return;
    current.abort.abort();
    end(current.id, DONE);
  }, [end]);

  /** Drops the last answer and asks the same question again. */
  const regenerate = useCallback(() => {
    const question = lastQuestion(latest.current.turns);
    setTurns((before) => before.slice(0, -1));
    void answer(question);
  }, [answer, latest]);

  // Not kept apart from the turns: an answer is being written exactly when the last turn says so.
  const last = turns[turns.length - 1];
  const busy = last !== undefined && last.answer.status === 'writing';

  return { turns, busy, ask, stop, regenerate };
}
