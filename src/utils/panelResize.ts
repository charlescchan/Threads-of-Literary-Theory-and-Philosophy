export const SPLIT_PRESET_PCT = 48;
export const WIDE_PRESET_PCT = 62;
export const DEFAULT_RESET_PCT = 50;
export const MIN_DOSSIER_PX = 380;
export const MIN_CANVAS_PX = 280;
export const MIN_DOSSIER_PCT = 30;
export const MAX_DOSSIER_PCT = 78;

/**
 * Clamps a requested right-side dossier width percentage so both the interactive
 * threaded canvas on the left and the reading panel on the right remain usable.
 */
export function clampDossierWidthPct(requestedPct: number, containerWidthPx: number): number {
  const safeWidth = Math.max(1, containerWidthPx);
  const minPct = Math.max(MIN_DOSSIER_PCT, (MIN_DOSSIER_PX / safeWidth) * 100);
  const maxPct = Math.min(MAX_DOSSIER_PCT, ((safeWidth - MIN_CANVAS_PX) / safeWidth) * 100);

  if (maxPct <= minPct) {
    return Math.round(minPct * 10) / 10;
  }

  const clamped = Math.max(minPct, Math.min(maxPct, requestedPct));
  return Math.round(clamped * 10) / 10;
}

/**
 * Converts a pointer's horizontal clientX coordinate into a clamped right-side panel percentage.
 */
export function computeDraggedDossierPct(
  clientX: number,
  containerLeft: number,
  containerWidth: number
): number {
  const safeWidth = Math.max(1, containerWidth);
  const containerRight = containerLeft + safeWidth;
  const rawPct = ((containerRight - clientX) / safeWidth) * 100;
  return clampDossierWidthPct(rawPct, safeWidth);
}

/**
 * Derives whether the current custom width corresponds to "wide" or "split" for toggle button state.
 */
export function derivePanelWidthMode(widthPct: number): 'split' | 'wide' {
  return widthPct >= 56 ? 'wide' : 'split';
}
