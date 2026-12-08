import { createKeyColor, isHexColor } from '../../theme/createKeyColor';
import { KeyColorScope } from '../../theme/KeyColorScope';
import { KeyColorSample } from './KeyColorSample';
import * as s from './KeyColors.css';

export interface KeyColorMakerProps {
  /** The one colour you choose. The other five are made from it. */
  fill: string;
}

/** Shows what `createKeyColor(fill)` returns, and the parts drawn with it. */
export function KeyColorMaker({ fill }: KeyColorMakerProps) {
  if (!isHexColor(fill)) return <p className={s.note}>Choose a hex colour such as #0f766e.</p>;

  const color = createKeyColor(fill);
  return (
    <div className={s.page}>
      <KeyColorScope color={color}>
        <KeyColorSample name="made" />
      </KeyColorScope>
      <div className={s.section}>
        <p className={s.note}>
          <code className={s.code}>createKeyColor(&apos;{fill}&apos;)</code> returns:
        </p>
        <pre className={s.output}>{JSON.stringify(color, null, 2)}</pre>
      </div>
    </div>
  );
}
