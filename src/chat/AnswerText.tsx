import * as s from './AnswerParts.css';

export interface AnswerTextProps {
  text: string;
}

/** Plain text of an answer: a paragraph for each block between empty lines. */
export function AnswerText({ text }: AnswerTextProps) {
  const blocks = text.split(/\n{2,}/).filter((block) => block.trim() !== '');

  return blocks.map((block, index) => (
    <p key={index} className={s.paragraph}>
      {block}
    </p>
  ));
}
