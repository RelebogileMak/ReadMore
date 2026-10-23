const TERMINATORS = new Set(['.', '?', '!', '…'])
// Closing quotes stay with the sentence they end, so `"Stop."` keeps its quote.
const CLOSING_QUOTES = new Set(['"', "'", '”', '’', '»'])
const isSpace = (ch: string | undefined) => ch !== undefined && /\s/.test(ch)

type SentenceBoundary =
  | { end: number; next: number }
  | { resumeAt: number }

function findSentenceBoundary(paragraph: string, start: number): SentenceBoundary {
  let end = start
  while (end < paragraph.length && TERMINATORS.has(paragraph[end])) end++
  const run = paragraph.slice(start, end)
  const isEllipsis = run.includes('…') || /\.{3,}/.test(run)

  let close = end
  while (close < paragraph.length && CLOSING_QUOTES.has(paragraph[close])) close++

  if (close < paragraph.length && !isSpace(paragraph[close])) {
    return { resumeAt: close }
  }

  let next = close
  while (next < paragraph.length && isSpace(paragraph[next])) next++
  const following = paragraph[next]

  if (isEllipsis && following !== undefined && /\p{Ll}/u.test(following)) {
    return { resumeAt: close }
  }

  return { end: close, next }
}

/**
 * Splits one paragraph into sentences. Each sentence keeps its terminator.
 * Known limitation: abbreviations such as "Mr." are split as if they ended a sentence.
 */
export function splitSentences({ paragraph }: { paragraph: string }): string[] {
  const sentences: string[] = []
  let start = 0
  let i = 0

  while (i < paragraph.length) {
    if (!TERMINATORS.has(paragraph[i])) {
      i++
      continue
    }

    const boundary = findSentenceBoundary(paragraph, i)
    if ('resumeAt' in boundary) {
      i = boundary.resumeAt
      continue
    }

    sentences.push(paragraph.slice(start, boundary.end).trim())
    start = boundary.next
    i = boundary.next
  }

  // Trailing text with no terminator is its own sentence.
  const tail = paragraph.slice(start).trim()
  if (tail) sentences.push(tail)

  return sentences
}