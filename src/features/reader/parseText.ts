import { cleanText } from '../text/cleantext'
import { splitParagraphs } from './splitParagraphs'
import { splitSentences } from './splitSentences'

export interface Paragraph {
  text: string
  sentences: string[]
}

export interface Document {
  paragraphs: Paragraph[]
}

// Reserved for reader options. Nothing reads these yet; add fields as needed.
export type ParseSettings = Record<string, unknown>

export function parseText(raw: string, _settings: ParseSettings = {}): Document {
  const paragraphs = splitParagraphs(cleanText(raw)).map((text) => ({
    text,
    sentences: splitSentences(text),
  }))
  return { paragraphs }
}