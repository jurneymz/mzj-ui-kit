---
'mzj-ui-kit': minor
---

New, and changed by default:

- Toasts show at the top of the screen. `<ToastProvider placement="bottom">` puts them back at the bottom.
- A card sizes and cuts its text with CSS: the title shows two lines and the description three, and the text size follows the width of the card. Cards of one row are the same height; rows can differ.
- The focus indicator follows the key colour. `FocusColorScope` and `createFocusColor` set it by hand.
- `Dialog` and `ConfirmDialog` take `focusAfterClose`, for a dialog that deletes what it was opened from. Enter in a text box of a `ConfirmDialog` presses its main button.
- A whole date pasted into a `DateInput` fills its three boxes, and full-width digits are taken as digits.
- `MessageList` scrolls a new message into view, wherever the person had scrolled to.
- A toast waits while it is pointed at or holds the focus.
