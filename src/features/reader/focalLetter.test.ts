import { describe, it, expect } from 'vitest'
import { focalIndices } from './focalLetter'

describe('focalIndices', () => {
  describe('short words', () => {
    it.each([
      ['a', [0]],     // length 1 → offset 0
      ['it', [1]],    // length 2 → offset 1
      ['the', [1]],   // length 3 → offset 1
    ])('%s', (word, expected) => {
      expect(focalIndices(word)).toEqual(expected)
    })
  })

  describe('long words', () => {
    it.each([
      ['reading', [2]],                  // length 7 → offset 2
      ['extraordinary', [3]],            // length 13 → offset 3
      ['incomprehensibilities', [4]],    // length 21 → capped at 4
    ])('%s', (word, expected) => {
      expect(focalIndices(word)).toEqual(expected)
    })
  })

  describe('hyphenated tokens', () => {
    it('returns one index per part, relative to the full token', () => {
      // "well-known": "well" → offset 1 (index 1); "known" starts at 5, offset 1 → index 6
      expect(focalIndices('well-known')).toEqual([1, 6])
    })

    it('returns two indices for a two-part token with trailing punctuation', () => {
      // "self-explanatory,": "self" → index 1; "explanatory" starts at 5, offset 3 → index 8
      expect(focalIndices('self-explanatory,')).toEqual([1, 8])
    })

    it('skips parts with no letters or digits', () => {
      expect(focalIndices('--')).toEqual([])
      expect(focalIndices('—')).toEqual([])
    })
  })

  describe('punctuation', () => {
    it('ignores trailing punctuation when measuring length', () => {
      expect(focalIndices('reading,')).toEqual([2])
      expect(focalIndices('reading...')).toEqual([2])
    })

    it('ignores leading punctuation and offsets the index past it', () => {
      // "(reading)": core starts at 1, offset 2 → index 3 ('a')
      expect(focalIndices('(reading)')).toEqual([3])
    })

    it('handles curly quotes', () => {
      expect(focalIndices('“reading”')).toEqual([3])
    })
  })
})