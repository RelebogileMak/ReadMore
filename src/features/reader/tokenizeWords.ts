export type TokenKind = 'word' | 'hyphenated' | 'punctuation'

export type PauseKind =
  | 'comma'
  | 'fullStop'
  | 'ellipsis'
  | 'dash'
  | 'paragraph'
  | 'none'

export interface Token {
  /** The token as it appears in the text, including any punctuation. */
  text: string
  kind: TokenKind
  pause: PauseKind
}

/** Punctuation at the end of a token, e.g. the "," in "Hello," or the `."` in `"Stop."` */
const TRAILING_PUNCT = /(?<!\p{P})\p{P}+$/u

function classify(core: string): TokenKind {
  // No letters or digits left once trailing punctuation is removed.
  if (!/[\p{L}\p{N}]/u.test(core)) return 'punctuation'
  // A hyphen between two letters, e.g. "well-known".
  if (/\p{L}-\p{L}/u.test(core)) return 'hyphenated'
  return 'word'
}

function pauseFor(trailing: string): PauseKind {
  if (trailing.includes('…') || trailing.includes('...')) return 'ellipsis'
  if (/[.!?]/.test(trailing)) return 'fullStop'
  if (/[,;:—]/.test(trailing)) return 'comma' // em dash reads as a comma
  if (/[–-]/.test(trailing)) return 'dash'    // en dash, hyphen, "--"
  return 'none'
}

/**
 * Splits one paragraph into word tokens. Pure: no side effects, same input gives same output.
 * The last token of a paragraph always gets the `paragraph` pause.
 */
export function tokenizeWords(paragraph: string): Token[] {
  const pieces = paragraph.split(/\s+/).filter((piece) => piece.length > 0)

  return pieces.map((text, index) => {
    const trailing = TRAILING_PUNCT.exec(text)?.[0] ?? ''
    const core = text.slice(0, text.length - trailing.length)
    const isLast = index === pieces.length - 1

    return {
      text,
      kind: classify(core),
      pause: isLast ? 'paragraph' : pauseFor(trailing),
    }
  })
}