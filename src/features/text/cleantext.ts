// Non-breaking and other space-like characters that should become a regular space.
const SPACE_LIKE = /[\u00A0\u2007\u202F]/g

export function cleanText(input: string): string {
  return input
    // 1. Normalize \r\n and lone \r to \n first, so the later steps only see \n.
    .replace(/\r\n?/g, '\n')
    // 2. Strip invisible characters: control chars (\p{Cc}) and format chars (\p{Cf}),
    //    which cover zero-width spaces, BOM, soft hyphens, bidi marks, word joiners.
    //    Tabs and newlines are kept because later steps need them.
    .replace(/[\p{Cc}\p{Cf}]/gu, (ch) => (ch === '\t' || ch === '\n' ? ch : ''))
    // 3. Turn non-breaking spaces into regular spaces.
    .replace(SPACE_LIKE, ' ')
    // 4. Collapse runs of spaces/tabs within each line, then trim the line.
    .split('\n')
    .map((line) => line.replace(/[ \t]+/g, ' ').trim())
    .join('\n')
}