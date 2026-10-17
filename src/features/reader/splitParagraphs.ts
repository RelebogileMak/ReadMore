export function splitParagraphs(text: string): string[] {
  return text
    .split(/\n\s*\n/)                          // blank line(s) = paragraph break
    .map((block) => block.replace(/[^\S\n]*\n[^\S\n]*/g, ' ').trim()) // single newline → space
    .filter((paragraph) => paragraph.length > 0) // drop empties
}