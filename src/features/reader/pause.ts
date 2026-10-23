import { DEFAULT_PAUSE_SETTINGS } from './types/types'
import type { PauseKind, PauseSettings } from './types/types'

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
      return settings.fullStop
    case 'paragraph':
      return settings.paragraph
    case 'dash':
      // These pause kinds are structural separators without a dedicated pause setting.
      return 0

    default: {
      // Compile-time check: fails to build if a PauseKind case is missing.
      const _exhaustive: never = kind
      return _exhaustive
    }
  }
}