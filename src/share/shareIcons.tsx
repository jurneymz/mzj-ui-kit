const base = { width: 24, height: 24, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

/** Neutral glyphs. Replace with each service's official icon where its brand rules allow. */
export const MailGlyph = () => <svg {...base}><rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="m4 7 8 6 8-6" /></svg>;
export const MessageGlyph = () => <svg {...base}><path d="M12 4c5 0 9 3.3 9 7.500S17 19 12 19c-1 0-2-.1-2.9-.4L5 20.500l1-3.600C4.2 15.5 3 13.6 3 11.5 3 7.3 7 4 12 4Z" /></svg>;
export const NetworkGlyph = () => <svg {...base}><circle cx="6" cy="7" r="2.5" /><circle cx="18" cy="7" r="2.5" /><circle cx="12" cy="17" r="2.5" /><path d="M8.3 8 10.5 15M15.7 8 13.5 15M8.5 7h7" /></svg>;
export const PostGlyph = () => <svg {...base}><path d="M4 10v4l3 .500V9.500L4 10ZM7 9.5 18 5v14L7 14.500M10 15.700V19h3v-2.1" /></svg>;
export const ChatGlyph = () => <svg {...base}><path d="M5 4h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-7l-5 4v-4H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z" /><path d="M8 9h8M8 12.500h5" /></svg>;
export const LinkGlyph = () => <svg {...base}><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.700l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.700l1-1" /></svg>;
