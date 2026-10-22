
// Focal offset (0-based) for a word core of n characters.
// Core lengths above the table use the last entry.
const FOCAL_OFFSETS = [0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4] as const

// Matches from the first letter or digit to the last one within a segment.
const CORE = /[\p{L}\p{N}](?:.*[\p{L}\p{N}])?/u

function focalOffset(coreLength: number): number {
  return FOCAL_OFFSETS[Math.min(coreLength, FOCAL_OFFSETS.length - 1)]
}

/**
 * Returns one focal index per hyphen-separated part of `token`.
 * Indices are offsets into the full token. Leading and trailing punctuation
 * is excluded from length. Parts with no letters or digits are skipped.
 */
export function focalIndices(token: string): number[] {
  const indices: number[] = []

  for (const part of token.matchAll(/[^-]+/g)) {
    const core = CORE.exec(part[0])
    if (!core) continue

    indices.push(part.index + core.index + focalOffset(core[0].length))
  }

  return indices
}