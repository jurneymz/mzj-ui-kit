import { useState } from 'react';
import { Button } from '@/button/Button';
import { enter, type Enter } from '@/theme/motion.css';
import { cx } from '@/theme/cx';
import * as st from '@/storybook/story.css';
import { T } from '@/storybook/T';

const KINDS: Enter[] = ['fade', 'rise', 'drop', 'settle', 'grow', 'pop', 'fromRight', 'fromEdge'];

/**
 * Every way of appearing, side by side. Nothing moves when the page opens; "Play" puts the boxes
 * on the page anew, which is when a movement plays.
 */
export function MotionSample() {
  const [round, setRound] = useState(0);
  const handleAgain = () => setRound(round + 1);

  return (
    <div className={st.page}>
      <div className={st.buttons}>
        <Button variant="outline" onClick={handleAgain}>
          <T>Play</T>
        </Button>
      </div>
      <ul key={round} className={st.motionBoxes}>
        {KINDS.map((kind) => (
          <li key={kind} className={cx(st.motionBox, round > 0 && enter[kind])}>
            <code>enter.{kind}</code>
          </li>
        ))}
      </ul>
    </div>
  );
}
