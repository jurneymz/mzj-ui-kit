import { useState } from 'react';
import { Button } from '../button/Button';
import { enter, type Enter } from '../theme/motion.css';
import { cx } from '../theme/cx';
import * as st from './story.css';
import { T } from './T';

const KINDS: Enter[] = ['fade', 'rise', 'drop', 'settle', 'grow', 'fromRight', 'fromEdge'];

/**
 * Every way of appearing, side by side. "Play again" puts the boxes on the page anew, which is
 * when a movement plays.
 */
export function MotionSample() {
  const [round, setRound] = useState(0);
  const handleAgain = () => setRound(round + 1);

  return (
    <div className={st.page}>
      <div className={st.buttons}>
        <Button variant="outline" onClick={handleAgain}>
          <T>Play again</T>
        </Button>
      </div>
      <ul key={round} className={st.motionBoxes}>
        {KINDS.map((kind) => (
          <li key={kind} className={cx(st.motionBox, enter[kind])}>
            <code>enter.{kind}</code>
          </li>
        ))}
      </ul>
    </div>
  );
}
