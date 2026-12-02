/** "hana@g" with ['gmail.com', 'example.com'] gives ['hana@gmail.com']. Nothing before the "@". */
export function suggestEmails(value: string, domains: readonly string[], max = Infinity): string[] {
  const at = value.indexOf('@');
  if (at < 1) return []; // nothing before the "@" yet
  const local = value.slice(0, at);
  const typed = value.slice(at + 1).toLowerCase();

  const unique = [...new Set(domains)]; // a domain listed twice is offered once
  const matching = unique.filter((domain) => {
    const lower = domain.toLowerCase();
    if (lower === typed) return false; // already typed in full
    return lower.startsWith(typed);
  });
  return matching.slice(0, max).map((domain) => `${local}@${domain}`);
}

// Changes the value the way typing does, so `onChange` fires for controlled and uncontrolled use alike.
export function typeInto(input: HTMLInputElement, value: string) {
  const descriptor = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value');
  if (!descriptor) return;
  if (!descriptor.set) return;
  descriptor.set.call(input, value);
  input.dispatchEvent(new Event('input', { bubbles: true }));
}
