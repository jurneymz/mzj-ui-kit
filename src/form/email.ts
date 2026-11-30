/**
 * The shape of an email address, to catch slips of the hand: no @, no dot in the domain.
 *
 * It is loose on purpose. Before the @: letters, digits and . _ + - (so `hana.kim+test@…` passes).
 * After it: any number of labels, and a last one of two letters or more with no upper limit, because
 * endings such as .cloud and .technology exist. A strict pattern turns real addresses away and
 * still lets made-up ones through; whether an address is real is shown by sending it a message.
 *
 * With React Hook Form: `register('email', { pattern: { value: emailPattern, message } })`.
 */
export const emailPattern = /^[A-Za-z0-9._+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/;

/** Whether the text has the shape of an email address. Spaces around it are ignored. */
export function isEmail(value: string): boolean {
  return emailPattern.test(value.trim());
}
