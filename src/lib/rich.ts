/** Render supplied text safely: escape HTML, then turn the source's **bold** markers into <strong>. Nothing else. */
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const rich = (s: string) => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
/** Plain text (for meta tags, JSON-LD, tests): drop the bold markers. */
export const plain = (s: string) => s.replace(/\*\*(.+?)\*\*/g, '$1');
