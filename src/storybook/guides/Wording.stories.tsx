import type { Meta, StoryObj } from '@storybook/react-vite';
import * as s from './Wording.stories.css';

interface Rule {
  title: string;
  /** Why, in one or two sentences. */
  body: string;
  good: string[];
  bad?: string[];
}

// Summarised from the SmartHR application writing guideline, which the team follows for wording.
// DADS covers colour, size and accessibility; it does not set button wording.
const rules: Rule[] = [
  {
    title: 'Buttons, screen titles and item names end in a noun',
    body: 'The noun form (体言止め) is the default for anything that names an action or a thing. It is short and reads the same on every button.',
    good: ['保存', '送信', '追加', '取り込み'],
    bad: ['保存します', '送信してください'],
  },
  {
    title: 'With an object: 「を」 on buttons and links, 「の」 in titles',
    body: 'A button says what it does to something; a title names the screen or dialog.',
    good: [
      'ファイルを選択 (button)',
      'リンクをコピー (button)',
      '権限を追加 (button)',
      '権限の追加 (title)',
    ],
    bad: ['ファイルの選択 (button)', '権限を追加 (title)'],
  },
  {
    title: 'One style per product: no 「する」 here',
    body: 'The guideline does not use the 「〜する」 form for buttons, and does not forbid it either. This library uses the noun form everywhere. If a client already writes 「保存する」, switch every button to that form rather than mixing the two.',
    good: ['保存 / 削除 / 送信 (all noun form)', '保存する / 削除する / 送信する (all verb form)'],
    bad: ['保存 / 削除する / 送信 (mixed)'],
  },
  {
    title: 'An error says what to do next, politely',
    body: 'Use です・ます. Say what is needed, not only that something is wrong, and put the message right under the field.',
    good: ['氏名を入力してください。', '「@」を含むメールアドレスを入力してください。'],
    bad: ['入力エラー', '不正な値です'],
  },
  {
    title: 'Required is written as a word',
    body: 'An asterisk or a colour alone is not read out and is not understood by everyone.',
    good: ['氏名 必須'],
    bad: ['氏名 *'],
  },
  {
    title: 'Examples go in the description, not in a placeholder',
    body: 'A placeholder disappears while typing and looks like a value. Start the example with 「例：」.',
    good: ['例：name@example.com', 'ハイフンなしの7桁。例：1000001'],
  },
];

/**
 * How Japanese text is written in this library and in screens built with it.
 * The built-in Japanese (`src/locale/ja.ts`) and the sample text of the stories follow these rules.
 */
function Wording() {
  return (
    <div className={s.page}>
      <p className={s.paragraph}>
        Wording follows the{' '}
        <a href="https://smarthr.design/products/contents/app-writing/" className={s.link}>
          SmartHR application writing guideline
        </a>
        . These are the rules that come up most when building a form. Read the guideline itself for
        the rest.
      </p>
      {rules.map((rule) => (
        <section key={rule.title} className={s.rule}>
          <h2 className={s.title}>{rule.title}</h2>
          <p className={s.paragraph}>{rule.body}</p>
          <div className={s.examples}>
            <div lang="ja">
              <p className={s.label.good} lang="en">
                Write
              </p>
              <ul className={s.list}>
                {rule.good.map((text) => (
                  <li key={text}>{text}</li>
                ))}
              </ul>
            </div>
            {rule.bad && (
              <div lang="ja">
                <p className={s.label.bad} lang="en">
                  Avoid
                </p>
                <ul className={s.list}>
                  {rule.bad.map((text) => (
                    <li key={text}>{text}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>
      ))}
    </div>
  );
}

const meta = {
  title: 'Guides/Wording (Japanese)',
  component: Wording,
} satisfies Meta<typeof Wording>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
