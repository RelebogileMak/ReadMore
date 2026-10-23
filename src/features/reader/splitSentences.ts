
// src/features/reader/splitSentences.ts
const TERMINATORS = new Set(['.', '?', '!', '…'])
// Closing quotes/brackets that can sit between a sentence end and the next space.
const CLOSERS = new Set(['"', "'", '”', '’', ')', ']', '»'])
const isSpace = (ch: string | undefined) => ch !== undefined && /\s/.test(ch)

/**
 * Splits one paragraph into sentences. Each sentence keeps its terminator
 * and any closing quote or bracket that follows it.
 * Known limitation: abbreviations such as "Mr." are split as if they ended a sentence.
 */
export function splitSentences(paragraph: string): string[] {
  const sentences: string[] = []
  let start = 0
  let i = 0

  while (i < paragraph.length) {
    if (!TERMINATORS.has(paragraph[i])) {
      i++
      continue
    }

    // Consume the whole run of terminators, e.g. "?!" or "...".
    let end = i
    while (end < paragraph.length && TERMINATORS.has(paragraph[end])) end++
    const run = paragraph.slice(i, end)
    const isEllipsis = run.includes('…') || /\.{3,}/.test(run)

    // Closing quotes/brackets belong to the sentence: `"Stop."` ends after the quote.
    let close = 
    end
    while (close < paragraph.length && CLOSERS.has(paragraph[close])) close++

    // A terminator only ends a sentence when whitespace or end-of-text follows.
    // This keeps "3.14" intact.
    if (close < paragraph.length && !isSpace(paragraph[close])) {
      i = close
      continue
    }

    // Look past the whitespace to the next character.
    let next = close
    while (next < paragraph.length && isSpace(paragraph[next])) next++
    const following = paragraph[next]

    // An ellipsis followed by a lowercase letter continues the sentence.
    if (isEllipsis && following !== undefined && /\p{Ll}/u.test(following)) {
      i = close
      continue
    }

    sentences.push(paragraph.slice(start, close).trim())
    start = next
    i = next
  }

  // Trailing text with no terminator is its own sentence.
  const tail = paragraph.slice(start).trim()
  if (tail) sentences.push(tail)

  return sentences
}