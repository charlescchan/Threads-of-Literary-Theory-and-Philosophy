import type { EraId, LineageRelation, ThemeMode, ThreadId } from '../types/theory';

export interface ThemePalette {
  mode: ThemeMode;
  label: string;
  shortLabel: string;
  description: string;
  canvasBg: string;
  gridLine: string;
  headerBg: string;
  surfaceBg: string;
  surfaceElevatedBg: string;
  surfaceHoverBg: string;
  backdropScrim: string;
  border: string;
  borderStrong: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  accent: string;
  primaryButtonBg: string;
  primaryButtonText: string;
  primaryButtonHoverBg: string;
  medallionFill: string;
  medallionSelectedFill: string;
  sigilSelectedStroke: string;
  textHaloStroke: string;
  cropMarkColor: string;
  threadColors: Record<ThreadId, string>;
  relationColors: Record<LineageRelation, string>;
  eraAuras: Record<EraId, string>;
  eraAuraOpacity: number;
  silkOpacity: number;
  silkFocusedOpacity: number;
  spotlightAlpha: string;
}

export const THEME_PALETTES: Record<ThemeMode, ThemePalette> = {
  dark: {
    mode: 'dark',
    label: 'Dark Observatory',
    shortLabel: 'Dark',
    description: 'Deep obsidian gallery with luminous threads for evening or Sero ambient viewing.',
    canvasBg: '#0D0E11',
    gridLine: 'rgba(244,239,230,0.036)',
    headerBg: 'rgba(13,14,17,0.96)',
    surfaceBg: '#111319',
    surfaceElevatedBg: '#181B24',
    surfaceHoverBg: '#202431',
    backdropScrim: 'rgba(7,8,11,0.78)',
    border: '#282B33',
    borderStrong: '#3C4150',
    textPrimary: '#F4EFE6',
    textSecondary: '#C8C2B6',
    textMuted: '#9B9488',
    accent: '#6495ED',
    primaryButtonBg: '#F4EFE6',
    primaryButtonText: '#0D0E11',
    primaryButtonHoverBg: '#6495ED',
    medallionFill: '#0E1015',
    medallionSelectedFill: '#171C28',
    sigilSelectedStroke: '#F4EFE6',
    textHaloStroke: '#0D0E11',
    cropMarkColor: '#F4EFE6',
    threadColors: {
      'reality-hyperreality': '#F3E3B1',
      mimesis: '#6495ED',
      'form-sign': '#4CC9A0',
      'power-history': '#E06D5A',
      'psyche-subject': '#B388EB',
      'reader-play': '#E5B454',
      'body-media': '#4DB8C4',
      'gender-identity': '#F27EA9',
      'race-empire': '#F0935B',
      'nature-ecology': '#6FD17A',
      'ethics-value': '#C7A97B',
      'aesthetics-sublime': '#A7A6F5',
      'world-translation': '#5CC9E6',
    },
    relationColors: {
      extends: '#4CC9A0',
      ruptures: '#E06D5A',
      reframes: '#E5B454',
    },
    eraAuras: {
      antiquity: 'transparent',
      enlightenment: 'transparent',
      modernity: 'transparent',
      formalism: 'transparent',
      'critical-theory': 'transparent',
      poststructuralism: 'transparent',
      contemporary: 'transparent',
    },
    eraAuraOpacity: 0,
    silkOpacity: 0.14,
    silkFocusedOpacity: 0.48,
    spotlightAlpha: '26',
  },
  light: {
    mode: 'light',
    label: 'Archival Vellum',
    shortLabel: 'Light',
    description: 'Daylight museum folio on warm ivory paper with crisp mineral-ink typography.',
    canvasBg: '#F6F2EA',
    gridLine: 'rgba(24,23,21,0.055)',
    headerBg: 'rgba(246,242,234,0.97)',
    surfaceBg: '#FDFBF7',
    surfaceElevatedBg: '#F0EAE0',
    surfaceHoverBg: '#E7DFD2',
    backdropScrim: 'rgba(24,22,19,0.42)',
    border: '#DCD4C6',
    borderStrong: '#B9AF9E',
    textPrimary: '#181715',
    textSecondary: '#3F3B34',
    textMuted: '#655E53',
    accent: '#234C9A',
    primaryButtonBg: '#181715',
    primaryButtonText: '#FDFBF7',
    primaryButtonHoverBg: '#234C9A',
    medallionFill: '#FDFBF7',
    medallionSelectedFill: '#EFE8DA',
    sigilSelectedStroke: '#181715',
    textHaloStroke: '#F6F2EA',
    cropMarkColor: '#181715',
    threadColors: {
      'reality-hyperreality': '#8C5A0B',
      mimesis: '#234C9A',
      'form-sign': '#136F55',
      'power-history': '#B5382A',
      'psyche-subject': '#6D3AA8',
      'reader-play': '#9D670C',
      'body-media': '#0E6B7B',
      'gender-identity': '#B12B63',
      'race-empire': '#A84817',
      'nature-ecology': '#1F6F3A',
      'ethics-value': '#6E5532',
      'aesthetics-sublime': '#4C46A6',
      'world-translation': '#14628A',
    },
    relationColors: {
      extends: '#136F55',
      ruptures: '#B5382A',
      reframes: '#9D670C',
    },
    eraAuras: {
      antiquity: 'transparent',
      enlightenment: 'transparent',
      modernity: 'transparent',
      formalism: 'transparent',
      'critical-theory': 'transparent',
      poststructuralism: 'transparent',
      contemporary: 'transparent',
    },
    eraAuraOpacity: 0,
    silkOpacity: 0.2,
    silkFocusedOpacity: 0.58,
    spotlightAlpha: '1B',
  },
  colourful: {
    mode: 'colourful',
    label: 'Chromatic Atlas',
    shortLabel: 'Colourful',
    description:
      'Meaningful spectral coding: each historical epoch casts a pigment wash while lineages encode extends (emerald), ruptures (vermilion), and reframes (amber).',
    canvasBg: '#0E1021',
    gridLine: 'rgba(180,200,255,0.055)',
    headerBg: 'rgba(14,16,33,0.96)',
    surfaceBg: '#13162D',
    surfaceElevatedBg: '#1B2040',
    surfaceHoverBg: '#242A52',
    backdropScrim: 'rgba(8,10,24,0.78)',
    border: '#2C335E',
    borderStrong: '#444E87',
    textPrimary: '#F8F5EE',
    textSecondary: '#D5D8EC',
    textMuted: '#9EA5C9',
    accent: '#49D5C4',
    primaryButtonBg: '#F8F5EE',
    primaryButtonText: '#0E1021',
    primaryButtonHoverBg: '#49D5C4',
    medallionFill: '#12152B',
    medallionSelectedFill: '#1E2447',
    sigilSelectedStroke: '#F8F5EE',
    textHaloStroke: '#0E1021',
    cropMarkColor: '#A9B6FF',
    threadColors: {
      'reality-hyperreality': '#FFF1B8',
      mimesis: '#5CA4FF',
      'form-sign': '#34D9A7',
      'power-history': '#FF6B6B',
      'psyche-subject': '#C78BFF',
      'reader-play': '#F7C244',
      'body-media': '#39D5E8',
      'gender-identity': '#FF75B5',
      'race-empire': '#FF9254',
      'nature-ecology': '#5CE67A',
      'ethics-value': '#D9B982',
      'aesthetics-sublime': '#A89CFF',
      'world-translation': '#5BD3FF',
    },
    relationColors: {
      extends: '#34D9A7',
      ruptures: '#FF5A6E',
      reframes: '#F7C244',
    },
    eraAuras: {
      antiquity: '#2962FF',
      enlightenment: '#F59E0B',
      modernity: '#E11D48',
      formalism: '#10B981',
      'critical-theory': '#7C3AED',
      poststructuralism: '#06B6D4',
      contemporary: '#EC4899',
    },
    eraAuraOpacity: 0.14,
    silkOpacity: 0.24,
    silkFocusedOpacity: 0.72,
    spotlightAlpha: '38',
  },
};

export const THEME_ORDER: ThemeMode[] = ['dark', 'light', 'colourful'];

export function getNextThemeMode(current: ThemeMode): ThemeMode {
  const idx = THEME_ORDER.indexOf(current);
  return THEME_ORDER[(idx + 1) % THEME_ORDER.length];
}

export function getThemePalette(mode: ThemeMode): ThemePalette {
  return THEME_PALETTES[mode] ?? THEME_PALETTES.dark;
}
