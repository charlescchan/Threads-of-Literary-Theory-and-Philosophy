import type { ScholarlyMonograph } from '../../types/theory';
import { VOL1A_MONOGRAPHS } from './vol1a_antiquity_early_modern';
import { VOL1B_MONOGRAPHS } from './vol1b_enlightenment';
import { VOL2A_MONOGRAPHS } from './vol2a_modernity';
import { VOL2B_MONOGRAPHS } from './vol2b_formalism';
import { VOL3A_MONOGRAPHS } from './vol3a_critical_theory';
import { VOL3B_MONOGRAPHS } from './vol3b_critical_theory';
import { VOL4A_MONOGRAPHS } from './vol4a_poststructuralism';
import { VOL4B_MONOGRAPHS } from './vol4b_poststructuralism';
import { VOL5A_MONOGRAPHS } from './vol5a_contemporary';
import { VOL5B_MONOGRAPHS } from './vol5b_contemporary';
import { VOL6_MONOGRAPHS } from './vol6_contemporary_late';
import { VOL7_MONOGRAPHS } from './vol7_expanding_canon';

export const MONOGRAPHS: Record<string, ScholarlyMonograph> = {
  ...VOL1A_MONOGRAPHS,
  ...VOL1B_MONOGRAPHS,
  ...VOL2A_MONOGRAPHS,
  ...VOL2B_MONOGRAPHS,
  ...VOL3A_MONOGRAPHS,
  ...VOL3B_MONOGRAPHS,
  ...VOL4A_MONOGRAPHS,
  ...VOL4B_MONOGRAPHS,
  ...VOL5A_MONOGRAPHS,
  ...VOL5B_MONOGRAPHS,
  ...VOL6_MONOGRAPHS,
  ...VOL7_MONOGRAPHS,
};

export function getScholarlyMonograph(id: string): ScholarlyMonograph {
  const monograph = MONOGRAPHS[id];
  if (!monograph) {
    throw new Error(`Missing scholarly monograph for theorist ID: ${id}`);
  }
  return monograph;
}
