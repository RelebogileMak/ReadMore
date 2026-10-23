export type TokenKind = 'word' | 'hyphenated' | 'punctuation-bearing'

// The pause that follows a token. 'none' means no extra pause.
export type PauseKind = 'none' | 'comma' | 'fullStop' | 'paragraph'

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

