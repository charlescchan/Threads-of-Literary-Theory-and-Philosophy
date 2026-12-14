import { Check, ChevronDown, Compass, Monitor, Moon, Palette, RotateCcw, Smartphone, Sun } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { DisplayMode, ThemeMode } from '../types/theory';
import { getNextThemeMode, getThemePalette } from '../utils/themePalette';

export type MenuPanel = 'none' | 'reality' | 'threads' | 'schools' | 'works';
export type GuideTab = Exclude<MenuPanel, 'none'>;

interface TopBarProps {
  activeMenu: MenuPanel;
  selectedTheoristName: string;
  isLayoutModified: boolean;
  onResetOrder: () => void;
  onSelectMenu: (menu: MenuPanel) => void;
  onToggleGuide: () => void;
  displayMode: DisplayMode;
  onSelectDisplayMode: (mode: DisplayMode) => void;
  themeMode: ThemeMode;
  onCycleThemeMode: () => void;
}

function SeroIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect x="4" y="1.5" width="8" height="12" rx="1" stroke="currentColor" strokeWidth="1.35" />
      <line x1="6" y1="15" x2="10" y2="15" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
    </svg>
  );
}

function ThemeIcon({ mode }: { mode: ThemeMode }) {
  if (mode === 'light') return <Sun className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />;
  if (mode === 'colourful') return <Palette className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />;
  return <Moon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />;
}

function DisplayModeIcon({ mode }: { mode: DisplayMode }) {
  if (mode === 'regular') return <Monitor className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />;
  if (mode === 'phone') return <Smartphone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />;
  return <SeroIcon />;
}

const DISPLAY_MODE_OPTIONS: Array<{
  id: DisplayMode;
  shortLabel: string;
  label: string;
  description: string;
}> = [
  {
    id: 'sero',
    shortLabel: 'Sero 9:16',
    label: 'Sero 9:16 View',
    description: '43″ vertical exhibition monolith',
  },
  {
    id: 'regular',
    shortLabel: 'Regular',
    label: 'Regular Screen',
    description: 'Widescreen horizontal river',
  },
  {
    id: 'phone',
    shortLabel: 'Phone',
    label: 'Phone View',
    description: 'Mobile vertical + pinch-to-zoom',
  },
];

export function TopBar({
  activeMenu,
  selectedTheoristName,
  isLayoutModified,
  onResetOrder,
  onSelectMenu,
  onToggleGuide,
  displayMode,
  onSelectDisplayMode,
  themeMode,
  onCycleThemeMode,
}: TopBarProps) {
  const [modeMenuOpen, setModeMenuOpen] = useState(false);
  const modeMenuRef = useRef<HTMLDivElement | null>(null);
  const palette = getThemePalette(themeMode);
  const nextTheme = getThemePalette(getNextThemeMode(themeMode));
  const activeModeMeta =
    DISPLAY_MODE_OPTIONS.find((opt) => opt.id === displayMode) ?? DISPLAY_MODE_OPTIONS[0];

  useEffect(() => {
    if (!modeMenuOpen) return;
    const handleOutside = (e: PointerEvent) => {
      if (modeMenuRef.current && !modeMenuRef.current.contains(e.target as Node)) {
        setModeMenuOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setModeMenuOpen(false);
      }
    };
    window.addEventListener('pointerdown', handleOutside);
    window.addEventListener('keydown', handleEscape);
    return () => {
      window.removeEventListener('pointerdown', handleOutside);
      window.removeEventListener('keydown', handleEscape);
    };
  }, [modeMenuOpen]);

  return (
    <header
      className="relative z-40 shrink-0 border-b transition-colors duration-200"
      style={{
        backgroundColor: palette.headerBg,
        borderColor: palette.border,
      }}
    >
      <div className="h-14 px-3 sm:px-6 flex items-center justify-between gap-2 sm:gap-6">
        {/* Zone 1: Single text wordmark */}
        <button
          type="button"
          onClick={() => onSelectMenu('none')}
          className="font-serif text-base sm:text-lg lg:text-xl xl:text-2xl font-semibold tracking-tight transition-colors whitespace-nowrap truncate min-w-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4"
          style={{ color: palette.textPrimary }}
        >
          Threads of Literary Theory and Philosophy
        </button>

        {/* Zone 2: Consolidated Canvas + Dynamic Thinker Atlas & Guide */}
        <nav
          aria-label="Exhibition menus"
          className="hidden md:flex items-center gap-5 lg:gap-6 text-sm font-medium shrink-0"
        >
          <button
            type="button"
            onClick={() => onSelectMenu('none')}
            aria-current={activeMenu === 'none' ? 'page' : undefined}
            className="py-1 transition-colors whitespace-nowrap shrink-0 border-b cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4"
            style={{
              color: activeMenu === 'none' ? palette.textPrimary : palette.textMuted,
              borderBottomColor: activeMenu === 'none' ? palette.textPrimary : 'transparent',
            }}
          >
            Canvas
          </button>

          <button
            type="button"
            data-testid="guide-menu-toggle"
            onClick={onToggleGuide}
            aria-expanded={activeMenu !== 'none'}
            title="Open Nucleus, Strands, Schools & Works for the selected thinker"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 border text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{
              backgroundColor:
                activeMenu !== 'none' ? palette.surfaceElevatedBg : 'transparent',
              borderColor: activeMenu !== 'none' ? palette.accent : palette.borderStrong,
              color: activeMenu !== 'none' ? palette.textPrimary : palette.textSecondary,
            }}
          >
            <Compass
              className="w-3.5 h-3.5 shrink-0"
              style={{ color: activeMenu !== 'none' ? palette.accent : palette.textMuted }}
              aria-hidden="true"
            />
            <span>Atlas &amp; Guide</span>
            <span className="hidden lg:inline font-serif italic" style={{ color: palette.accent }}>
              · {selectedTheoristName}
            </span>
          </button>

          <button
            type="button"
            data-testid="reset-order-button"
            onClick={onResetOrder}
            disabled={!isLayoutModified}
            title={
              isLayoutModified
                ? 'Restore all philosopher circles to their original chronological order'
                : 'Philosophers are in original chronological order — press and hold any circle to drag'
            }
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 border text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 ${
              isLayoutModified ? 'cursor-pointer' : 'opacity-45 cursor-default'
            }`}
            style={{
              backgroundColor: isLayoutModified ? palette.surfaceElevatedBg : 'transparent',
              borderColor: isLayoutModified ? palette.accent : palette.border,
              color: isLayoutModified ? palette.textPrimary : palette.textMuted,
            }}
          >
            <RotateCcw
              className="w-3.5 h-3.5 shrink-0"
              style={{ color: isLayoutModified ? palette.accent : palette.textMuted }}
              aria-hidden="true"
            />
            <span>Reset Order</span>
          </button>
        </nav>

        {/* Zone 3: Theme Switcher (Dark / Light / Colourful) + Display Mode Selector (Sero 9:16 / Regular / Phone) */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={onCycleThemeMode}
            data-testid="theme-mode-toggle"
            aria-label={`Color theme: ${palette.label}. Switch to ${nextTheme.label}`}
            title={`Theme: ${palette.label} — click for ${nextTheme.label}`}
            className="inline-flex items-center gap-1.5 px-2 sm:px-3 py-1.5 sm:py-2 min-h-[34px] sm:min-h-[38px] text-[11px] sm:text-xs font-medium border transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{
              backgroundColor: palette.surfaceElevatedBg,
              borderColor: themeMode === 'colourful' ? palette.accent : palette.borderStrong,
              color: palette.textPrimary,
            }}
          >
            <ThemeIcon mode={themeMode} />
            <span>{palette.shortLabel}</span>
          </button>

          <div ref={modeMenuRef} className="relative">
            <button
              type="button"
              onClick={() => setModeMenuOpen((o) => !o)}
              aria-haspopup="menu"
              aria-expanded={modeMenuOpen}
              aria-label={`Screen layout: ${activeModeMeta.label}. Choose Sero 9:16, Regular Screen, or Phone View`}
              data-testid="display-mode-toggle"
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 py-1.5 sm:py-2 min-h-[34px] sm:min-h-[38px] text-[11px] sm:text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{
                backgroundColor: palette.primaryButtonBg,
                color: palette.primaryButtonText,
              }}
            >
              <DisplayModeIcon mode={displayMode} />
              <span className="sm:hidden">{activeModeMeta.shortLabel}</span>
              <span className="hidden sm:inline">{activeModeMeta.label}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 shrink-0 transition-transform ${modeMenuOpen ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>

            {modeMenuOpen && (
              <div
                role="menu"
                aria-label="Choose display layout"
                data-testid="display-mode-menu"
                className="absolute right-0 top-full mt-1.5 w-60 border shadow-2xl py-1 z-50"
                style={{
                  backgroundColor: palette.surfaceBg,
                  borderColor: palette.borderStrong,
                  color: palette.textPrimary,
                }}
              >
                {DISPLAY_MODE_OPTIONS.map((opt) => {
                  const isActive = opt.id === displayMode;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      role="menuitemradio"
                      aria-checked={isActive}
                      data-testid={`display-mode-option-${opt.id}`}
                      onClick={() => {
                        onSelectDisplayMode(opt.id);
                        setModeMenuOpen(false);
                      }}
                      className="w-full text-left px-3 py-2.5 flex items-start justify-between gap-2 transition-colors cursor-pointer"
                      style={{
                        backgroundColor: isActive ? palette.surfaceElevatedBg : 'transparent',
                        color: palette.textPrimary,
                      }}
                    >
                      <span className="flex items-start gap-2.5 min-w-0">
                        <span className="pt-0.5 shrink-0" style={{ color: isActive ? palette.accent : palette.textMuted }}>
                          <DisplayModeIcon mode={opt.id} />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-xs font-medium leading-tight">
                            {opt.label}
                          </span>
                          <span className="block text-[10.5px] mt-0.5" style={{ color: palette.textMuted }}>
                            {opt.description}
                          </span>
                        </span>
                      </span>
                      {isActive && (
                        <Check
                          className="w-3.5 h-3.5 shrink-0 mt-0.5"
                          style={{ color: palette.accent }}
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Compact single-line mobile/portrait menu strip in document flow so it never covers panel controls */}
      <nav
        aria-label="Exhibition menus mobile"
        className="md:hidden h-9 px-3 flex items-center justify-between gap-2 border-t"
        style={{
          backgroundColor: palette.headerBg,
          borderColor: palette.border,
        }}
      >
        <button
          type="button"
          onClick={() => onSelectMenu('none')}
          aria-current={activeMenu === 'none' ? 'page' : undefined}
          className="px-2 py-1 text-xs font-medium whitespace-nowrap shrink-0 border-b-2 transition-colors cursor-pointer"
          style={{
            color: activeMenu === 'none' ? palette.textPrimary : palette.textMuted,
            borderBottomColor: activeMenu === 'none' ? palette.textPrimary : 'transparent',
          }}
        >
          Canvas
        </button>

        <div className="flex items-center gap-1.5 min-w-0">
          <button
            type="button"
            data-testid="reset-order-button-mobile"
            onClick={onResetOrder}
            disabled={!isLayoutModified}
            aria-label="Reset philosopher circles to original order"
            className={`inline-flex items-center gap-1 px-2 py-1 text-[11px] font-medium border whitespace-nowrap shrink-0 transition-colors ${
              isLayoutModified ? 'cursor-pointer' : 'opacity-45 cursor-default'
            }`}
            style={{
              backgroundColor: isLayoutModified ? palette.surfaceElevatedBg : 'transparent',
              borderColor: isLayoutModified ? palette.accent : palette.border,
              color: isLayoutModified ? palette.textPrimary : palette.textMuted,
            }}
          >
            <RotateCcw
              className="w-3 h-3 shrink-0"
              style={{ color: isLayoutModified ? palette.accent : palette.textMuted }}
              aria-hidden="true"
            />
            <span>Reset</span>
          </button>

          <button
            type="button"
            data-testid="guide-menu-toggle-mobile"
            onClick={onToggleGuide}
            aria-expanded={activeMenu !== 'none'}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium border whitespace-nowrap truncate max-w-[165px] transition-colors cursor-pointer"
            style={{
              backgroundColor:
                activeMenu !== 'none' ? palette.surfaceElevatedBg : 'transparent',
              borderColor: activeMenu !== 'none' ? palette.accent : palette.border,
              color: activeMenu !== 'none' ? palette.textPrimary : palette.textSecondary,
            }}
          >
            <Compass
              className="w-3 h-3 shrink-0"
              style={{ color: activeMenu !== 'none' ? palette.accent : palette.textMuted }}
              aria-hidden="true"
            />
            <span className="truncate">Guide · {selectedTheoristName}</span>
          </button>
        </div>
      </nav>
    </header>
  );
}
