import type { PauseKind } from './types/types'

export interface PauseSettings {
  comma: number        // ms
  fullStop: number     // ms
  question: number     // ms
  exclamation: number  // ms
  paragraph: number    // ms
}

// Placeholder values; tune them to taste.
export const DEFAULT_PAUSE_SETTINGS: PauseSettings = {
  comma: 1500,
  fullStop: 1500,
  question: 1500,
  exclamation: 1500,
  paragraph: 4500,
}

/**
 * Maps a token's pause kind to a duration in milliseconds.
 * Pure: no DOM, no timers, no mutation.
 */
export function pauseDurationMs(
  kind: PauseKind,
  settings: PauseSettings = DEFAULT_PAUSE_SETTINGS,
): number {
  switch (kind) {
    case 'none':
      return 0
    case 'comma':
      return settings.comma
    case 'fullStop':
      return settings.fullStop
    // An ellipsis has no setting of its own. It pauses once, for the full-stop value.
    case 'ellipsis':
      return settings.fullStop
    case 'question':
      return settings.question
    case 'exclamation':
      return settings.exclamation
    case 'paragraph':
      return settings.paragraph
    case 'dash':
    case 'quote':
    case 'bracket':
    case 'guillemets':
    case 'other':
      // These pause kinds are structural separators without a dedicated pause setting.
      return 0

    default: {
      // Compile-time check: fails to build if a PauseKind case is missing.
      const _exhaustive: never = kind
      return _exhaustive
    }
  }
}