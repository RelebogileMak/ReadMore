import { cleanText } from '../text/cleantext'
import { splitParagraphs } from './splitParagraphs'
import { splitSentences } from './splitSentences'
import type {ParsedParagraph, ParsedDocument} from './types/types'

// Reserved for reader options. Nothing reads these yet; add fields as needed.
export type ParseSettings = Record<string, unknown>

export function parseText(raw: string, _settings: ParseSettings = {}): ParsedDocument {
  const paragraphs: ParsedParagraph[] = splitParagraphs(cleanText(raw)).map((text) => ({
    text,
    sentences: splitSentences(text),
  }))
  return { paragraphs }
}