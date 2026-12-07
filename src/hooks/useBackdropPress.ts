import { useRef, type MouseEvent } from 'react';

/**
 * For a native <dialog>: calls `onPress` when the person presses the dimmed page behind it.
 * A press on the backdrop lands on the <dialog> element itself; a press inside lands on a child.
 *
 * The press has to start there too. A drag that starts inside (selecting text in a box) and
 * ends on the backdrop is not a press beside the dialog.
 *
 * Spread what it returns onto the <dialog>.
 */
export function useBackdropPress(onPress: () => void) {
  const startedOnBackdrop = useRef(false);

  const onMouseDown = (event: MouseEvent<HTMLDialogElement>) => {
    startedOnBackdrop.current = event.target === event.currentTarget;
  };
  const onClick = (event: MouseEvent<HTMLDialogElement>) => {
    const endedOnBackdrop = event.target === event.currentTarget;
    const pressed = startedOnBackdrop.current && endedOnBackdrop;
    startedOnBackdrop.current = false;
    if (pressed) onPress();
  };

  return { onMouseDown, onClick };
}
