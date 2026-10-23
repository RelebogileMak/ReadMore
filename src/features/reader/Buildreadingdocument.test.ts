import { describe, expect, it } from 'vitest'
import { buildReadingDocument } from './buildReadingDocument'
import type { ParsedDocument } from './types/types'

const parsed: ParsedDocument = {
  paragraphs: [
    {
      text: 'Hello there, friend. Well-known fact.',
      sentences: ['Hello there, friend.', 'Well-known fact.'],
    },
    {
      text: 'Wait -- what.',
      sentences: ['Wait -- what.'],
    },
  ],
}

const doc = buildReadingDocument(parsed, 'doc-1')

describe('buildReadingDocument', () => {
  it('keeps the id and counts paragraphs, sentences and words', () => {
    expect(doc.id).toBe('doc-1')
    expect(doc.paragraphCount).toBe(2)
    expect(doc.sentenceCount).toBe(3)
    // Hello, there, friend, Well-known, fact, Wait, what = 7.
    // The "--" token is punctuation and is not counted.
    expect(doc.wordCount).toBe(7)
  })

  it('numbers sentences globally across paragraphs', () => {
    const indices = doc.paragraphs.flatMap((p) => p.sentences.map((s) => s.index))
    expect(indices).toEqual([0, 1, 2])
  })

  it('gives the paragraph pause only to the last token of each paragraph', () => {
    const [first, second] = doc.paragraphs

    // Last token of the paragraph: "fact."
    const firstLast = first.sentences[1].tokens.at(-1)
    expect(firstLast?.text).toBe('fact.')
    expect(firstLast?.pause).toBe('paragraph')

    // Last token of the first sentence keeps its own full-stop pause.
    const firstSentenceEnd = first.sentences[0].tokens.at(-1)
    expect(firstSentenceEnd?.text).toBe('friend.')
    expect(firstSentenceEnd?.pause).toBe('fullStop')

    // Last token of the second paragraph: "what."
    const secondLast = second.sentences[0].tokens.at(-1)
    expect(secondLast?.text).toBe('what.')
    expect(secondLast?.pause).toBe('paragraph')
  })

  it('maps internal punctuation to the right pauses', () => {
    const tokens = doc.paragraphs[0].sentences[0].tokens
    expect(tokens[1].text).toBe('there,')
    expect(tokens[1].pause).toBe('comma')
  })

  it('gives a hyphenated word two focal indices', () => {
    const hyphenated = doc.paragraphs[0].sentences[1].tokens[0]
    expect(hyphenated.text).toBe('Well-known')
    expect(hyphenated.kind).toBe('hyphenated')
    expect(hyphenated.focal).toEqual([1, 6])
  })

  it('gives punctuation-only tokens no focal indices', () => {
    const dashToken = doc.paragraphs[1].sentences[0].tokens[1]
    expect(dashToken.text).toBe('--')
    expect(dashToken.kind).toBe('punctuation-bearing')
    expect(dashToken.focal).toEqual([])
  })

  it('drops empty sentences and paragraphs without shifting indices', () => {
    const withEmpties: ParsedDocument = {
      paragraphs: [
        { text: '', sentences: [] },
        { text: 'One.', sentences: ['', 'One.'] },
      ],
    }
    const result = buildReadingDocument(withEmpties, 'doc-2')
    expect(result.paragraphCount).toBe(1)
    expect(result.sentenceCount).toBe(1)
    expect(result.paragraphs[0].sentences[0].index).toBe(0)
  })
})