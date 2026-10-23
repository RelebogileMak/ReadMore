import { describe, expect, it } from 'vitest'
import { parseText } from './parseText'

const raw = `"I'm not going to wait," she said. "Fine." He turned away — a well-known habit — and then... nothing.

The door opened... slowly. Someone whispered, "Hello?"

Rain-soaked streets glowed.`

describe('parseText', () => {
  it('splits dialogue, ellipses, hyphenated words, and paragraphs', () => {
    const doc = parseText(raw)

    expect(doc.paragraphs.map((p) => p.sentences)).toEqual([
      [
        '"I\'m not going to wait," she said.',
        '"Fine."',
        'He turned away — a well-known habit — and then... nothing.',
      ],
      ['The door opened... slowly.', 'Someone whispered, "Hello?"'],
      ['Rain-soaked streets glowed.'],
    ])
  })

  it('normalises CRLF and joins single line breaks inside a paragraph', () => {
    const doc = parseText('Line one\r\nline two.\r\n\r\nNext.')

    expect(doc.paragraphs.map((p) => p.text)).toEqual(['Line one line two.', 'Next.'])
    expect(doc.paragraphs[0].sentences).toEqual(['Line one line two.'])
    expect(doc.paragraphs[1].sentences).toEqual(['Next.'])
  })
})