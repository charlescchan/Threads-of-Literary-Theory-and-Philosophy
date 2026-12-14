import type { ThreadId, ThreadIllumination } from '../types/theory';

/**
 * Pure state machine governing conceptual thread illumination on the canvas.
 *
 * - 'ambient': Quiet initial weave on first load (threads visible at soft resting opacity)
 * - 'all':     All 13 conceptual strands illuminated vividly at full chromatic presence
 * - 'off':     All background silk threads switched completely off for an uncluttered view
 * - 'single':  Exactly one conceptual strand illuminated; other 12 dim to near-invisible
 */
export function toggleAllThreads(current: ThreadIllumination): ThreadIllumination {
  if (current.kind === 'all') {
    return { kind: 'off' };
  }
  return { kind: 'all' };
}

/**
 * Toggling an individual strand lights it up; pressing the already-lit strand again turns it off.
 */
export function toggleSingleThread(
  current: ThreadIllumination,
  threadId: ThreadId
): ThreadIllumination {
  if (current.kind === 'single' && current.threadId === threadId) {
    return { kind: 'off' };
  }
  return { kind: 'single', threadId };
}

/**
 * Returns the single focused thread ID when filtering by one strand, or null otherwise.
 */
export function getActiveThreadId(state: ThreadIllumination): ThreadId | null {
  return state.kind === 'single' ? state.threadId : null;
}

/**
 * Computes visual stroke opacity and width for a given silk thread lane under the active illumination mode.
 */
export function getSilkThreadVisuals(
  state: ThreadIllumination,
  threadId: ThreadId,
  baseAmbientOpacity: number,
  focusedOpacity: number
): { opacity: number; strokeWidth: number; glowOpacity: number; glowWidth: number } {
  const isCentral = threadId === 'reality-hyperreality';

  if (state.kind === 'off') {
    return {
      opacity: 0,
      strokeWidth: 0,
      glowOpacity: 0,
      glowWidth: 0,
    };
  }

  if (state.kind === 'all') {
    return {
      opacity: isCentral ? 0.88 : Math.max(0.58, Math.min(0.72, focusedOpacity * 0.92)),
      strokeWidth: isCentral ? 2.4 : 1.75,
      glowOpacity: isCentral ? 0.16 : 0.08,
      glowWidth: isCentral ? 8.5 : 5.5,
    };
  }

  if (state.kind === 'single') {
    const focused = state.threadId === threadId;
    return {
      opacity: focused ? Math.max(0.84, focusedOpacity) : isCentral ? 0.11 : 0.035,
      strokeWidth: focused ? 2.65 : isCentral ? 1.25 : 0.9,
      glowOpacity: focused ? 0.18 : 0,
      glowWidth: focused ? 8.5 : 0,
    };
  }

  // 'ambient'
  return {
    opacity: isCentral ? Math.min(0.54, baseAmbientOpacity * 2.1) : baseAmbientOpacity * 0.68,
    strokeWidth: isCentral ? 1.65 : 1.0,
    glowOpacity: isCentral ? 0.05 : 0,
    glowWidth: isCentral ? 5.5 : 0,
  };
}
