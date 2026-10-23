import type { ParsedDocument, ReadingDocument, Paragraph, Sentence, Token } from './types/types'
import { tokenizeWords } from './tokenizeWords'
import { focalIndices } from './focalLetter'

/**
 * Converts parser output (plain sentence strings) into the tokenized structure
 * the reading engine uses. Pure: the caller supplies the document id.
 *
 * Requires tokenizeWords to no longer assign the 'paragraph' pause itself.
 * This function assigns it to the last token of each paragraph.
 */
export function buildReadingDocument(parsed: ParsedDocument, id: string): ReadingDocument {
  let sentenceIndex = 0
  let wordCount = 0

  const paragraphs: Paragraph[] = parsed.paragraphs
    .map((paragraph) => paragraph.sentences.filter((text) => text.length > 0))
    .filter((sentenceTexts) => sentenceTexts.length > 0)
    .map((sentenceTexts) => {
      const sentences: Sentence[] = sentenceTexts.map((text, sentenceInParagraph) => {
        const tokens: Token[] = tokenizeWords(text).map((token) => ({
          text: token.text,
          kind: token.kind,
          pause: token.pause,
          focal: focalIndices(token.text),
        }))

        const isLastSentence = sentenceInParagraph === sentenceTexts.length - 1
        if (isLastSentence && tokens.length > 0) {
          const last = tokens.length - 1
          tokens[last] = { ...tokens[last], pause: 'paragraph' }
        }

        wordCount += tokens.filter(
          (token) => token.kind === 'word' || token.kind === 'hyphenated',
        ).length

        return { index: sentenceIndex++, tokens }
      })

      return { text: '', sentences }
    })

  return {
    id,
    paragraphs,
    paragraphCount: paragraphs.length,
    sentenceCount: sentenceIndex,
    wordCount,
  }
}