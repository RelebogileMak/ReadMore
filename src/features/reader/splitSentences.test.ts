import { describe, expect, it } from 'vitest'
import { splitSentences } from './splitSentences'

// Single place to adapt if the signature changes back to a positional string.
const split = (paragraph: string) => splitSentences({ paragraph })

describe('splitSentences: sentence boundaries (positive)', () => {
  it('splits on ., ? and ! and keeps each terminator', () => {
    expect(split('Hello world. Really? Yes! Ok.')).toEqual([
      'Hello world.',
      'Really?',
      'Yes!',
      'Ok.',
    ])
  })

  it('treats a run of terminators as one boundary', () => {
    expect(split('Wait?! Really?!')).toEqual(['Wait?!', 'Really?!'])
  })

  it('splits when the next sentence starts with a digit', () => {
    expect(split('It ended. 5 apples remain.')).toEqual([
      'It ended.',
      '5 apples remain.',
    ])
  })

  it('splits an ellipsis followed by an uppercase letter', () => {
    expect(split('It trailed off... Then it stopped.')).toEqual([
      'It trailed off...',
      'Then it stopped.',
    ])
  })

  it('splits an ellipsis followed by a digit', () => {
    expect(split('Wait... 5 apples.')).toEqual(['Wait...', '5 apples.'])
  })

  it('splits a mixed ellipsis-and-question run followed by an uppercase letter', () => {
    expect(split('Wait...? Yes.')).toEqual(['Wait...?', 'Yes.'])
  })

  it('treats two periods as a normal terminator, not an ellipsis', () => {
    expect(split('Wait.. then go.')).toEqual(['Wait..', 'then go.'])
  })

  it('splits a question followed by a lowercase letter', () => {
    expect(split('Really? yes')).toEqual(['Really?', 'yes'])
  })

  it('collapses multiple spaces and newlines after a terminator', () => {
    expect(split('Stop.   Go')).toEqual(['Stop.', 'Go'])
    expect(split('Stop.\nGo')).toEqual(['Stop.', 'Go'])
    expect(split('Stop.\tGo')).toEqual(['Stop.', 'Go'])
  })

  it('keeps trailing text with no terminator as its own sentence', () => {
    expect(split('First one. And then no end')).toEqual([
      'First one.',
      'And then no end',
    ])
  })

  it('treats text with no terminator at all as one sentence', () => {
    expect(split('no punctuation here')).toEqual(['no punctuation here'])
  })

  it('returns a lone terminator run as its own sentence', () => {
    expect(split('...')).toEqual(['...'])
    expect(split('?!')).toEqual(['?!'])
  })

  it('trims leading and trailing whitespace from each sentence', () => {
    expect(split('   Hi there.   Bye.   ')).toEqual(['Hi there.', 'Bye.'])
  })
})

describe('splitSentences: no boundary where one does not belong (negative)', () => {
  it('does not split a decimal number', () => {
    expect(split('It costs 3.14 dollars.')).toEqual(['It costs 3.14 dollars.'])
  })

  it('does not split when a terminator is directly followed by a letter', () => {
    expect(split('end.Next')).toEqual(['end.Next'])
  })

  it('does not split an ellipsis followed by a lowercase letter', () => {
    expect(split('Wait... then go.')).toEqual(['Wait... then go.'])
  })

  it('does not split an ellipsis followed by a lowercase letter after several spaces', () => {
    expect(split('Wait...   then go.')).toEqual(['Wait...   then go.'])
  })

  it('does not split a single-character ellipsis followed by a lowercase letter', () => {
    expect(split('Hmm… then')).toEqual(['Hmm… then'])
  })

  it('does not split a single-character ellipsis followed by a lowercase non-ASCII letter', () => {
    expect(split('Wait… élan.')).toEqual(['Wait… élan.'])
  })

  it('does not split a mixed ellipsis-and-question run followed by a lowercase letter', () => {
    expect(split('Wait...? yes')).toEqual(['Wait...? yes'])
  })

  it('does not split an ellipsis at the very end of the text', () => {
    expect(split('End...')).toEqual(['End...'])
  })

  it('returns an empty array for empty input', () => {
    expect(split('')).toEqual([])
  })

  it('returns an empty array for whitespace-only input', () => {
    expect(split('   ')).toEqual([])
    expect(split('\n\t ')).toEqual([])
  })

  // Known limitation, recorded as current behavior. Remove or flip this
  // expectation when abbreviation handling is added.
  it('splits after abbreviations like "Mr." (known limitation)', () => {
    expect(split('Mr. Smith arrived.')).toEqual(['Mr.', 'Smith arrived.'])
  })
})
