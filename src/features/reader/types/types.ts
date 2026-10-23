export type TokenKind = 'word' | 'hyphenated' | 'punctuation-bearing'

// The pause that follows a token. 'none' means no extra pause.
export type PauseKind =
  | 'none'
  | 'comma'
  | 'fullStop'
  | 'ellipsis'
  | 'dash'
  | 'paragraph'
  | 'question'
  | 'exclamation'
  | 'quote' // a quote that closes a sentence, e.g. `"Stop."` or `“Stop.”`
  | 'bracket' // a bracket that closes a sentence, e.g. `(Stop.)` or `[Stop.]`
  | 'guillemets' // a guillemet that closes a sentence, e.g. `«Stop.»`
  | 'other' // any other punctuation that closes a sentence, e.g. `Stop.)` or `Stop.]`
  


export interface Token {
  text: string
  kind: TokenKind
  trailingPause: PauseKind
}

export interface Sentence {
  // Index within the whole document, not just its paragraph
  index: number
  tokens: Token[]
}

export interface Paragraph {
  text: string
  sentences: Sentence[]
}

// Named ReadingDocument rather than Document to avoid shadowing the DOM's global Document type
export interface ReadingDocument {
  id: string
  paragraphs: Paragraph[]
  paragraphCount: number
  sentenceCount: number
  wordCount: number
}

export interface PauseSettings {
  comma: number
  fullStop: number
  paragraph: number
}

export const DEFAULT_PAUSE_SETTINGS: PauseSettings = {
  comma: 1.5,
  fullStop: 1.5,
  paragraph: 4.
}

export interface ReadingPosition {
  documentId: string
  sentenceIndex: number
}
// Output of parseText: plain sentence strings, before tokenization.
export interface ParsedParagraph {
  text: string
  sentences: string[]
}

export interface ParsedDocument {
  paragraphs: ParsedParagraph[]
}