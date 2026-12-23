import { useEffect, useState } from 'react';
import { Power, Sun, Check, X } from 'lucide-react';
import { BRIGHTNESS_PRESETS, LIGHT_COLORS, type LightColorOption } from '../data/torchConstants';

interface FullScreenTorchOverlayProps {
  open: boolean;
  color: LightColorOption;
  brightness: number;
  onSelectColor: (colorId: string) => void;
  onChangeBrightness: (value: number) => void;
  onClose: () => void;
}

export function FullScreenTorchOverlay({
  open,
  color,
  brightness,
  onSelectColor,
  onChangeBrightness,
  onClose,
}: FullScreenTorchOverlayProps) {
  const [controlsVisible, setControlsVisible] = useState(true);

  useEffect(() => {
    if (!open) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const handleVisibility = () => {
      if (document.hidden) onClose();
    };

    window.addEventListener('keydown', handleKey);
    document.addEventListener('visibilitychange', handleVisibility);

    let wakeLock: { release: () => Promise<void> } | null = null;
    const nav = navigator as Navigator & {
      wakeLock?: { request: (type: 'screen') => Promise<{ release: () => Promise<void> }> };
    };
    if (nav.wakeLock) {
      nav.wakeLock
        .request('screen')
        .then((lock) => {
          wakeLock = lock;
        })
        .catch(() => {
          // Safe ignore when wake lock is unsupported or blocked inside iframe
        });
    }

    return () => {
      window.removeEventListener('keydown', handleKey);
      document.removeEventListener('visibilitychange', handleVisibility);
      if (wakeLock) {
        wakeLock.release().catch(() => {});
      }
    };
  }, [open, onClose]);

  if (!open) return null;

  // Simulate screen dimming cleanly by blending black scrim proportional to (100 - brightness)
  const dimOpacity = Math.max(0, Math.min(0.86, ((100 - brightness) / 100) * 0.86));

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Full-Screen Torch Light"
      className="fixed inset-0 z-50 select-none"
      style={{ backgroundColor: color.hex }}
      onClick={() => setControlsVisible((v) => !v)}
    >
      {/* Dimming scrim simulating window brightness level */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-150"
        style={{ backgroundColor: '#000000', opacity: dimOpacity }}
      />

      {/* Minimal top bar toggle hint */}
      {controlsVisible && (
        <div
          className="absolute top-5 left-5 right-5 flex items-center justify-between gap-4"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="px-4 py-2 rounded-full bg-[#080B12]/80 text-white text-xs font-medium backdrop-blur-md">
            {color.name} · <span className="font-mono tabular-nums">{brightness}%</span> · Tap screen to hide controls
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close full-screen light"
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full bg-[#080B12]/85 text-white hover:bg-[#080B12] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      )}

      {/* Accessible bottom dock with quick OFF, brightness slider, and 7 color modes */}
      <div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[min(92vw,520px)] rounded-3xl bg-[#080B12]/90 backdrop-blur-md p-5 border border-white/15 shadow-2xl transition-opacity duration-200"
        style={{ opacity: controlsVisible ? 1 : 0.16 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-2 mb-4 overflow-x-auto pb-1">
          {LIGHT_COLORS.map((item) => {
            const active = item.id === color.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectColor(item.id)}
                title={item.name}
                aria-label={`Select ${item.name}`}
                className={`shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-transform cursor-pointer ${
                  active ? 'ring-2 ring-[#DFFF00] scale-105' : 'ring-1 ring-white/25 hover:scale-105'
                }`}
                style={{ backgroundColor: item.hex }}
              >
                {active && (
                  <Check className={`w-4 h-4 ${item.isDarkText ? 'text-[#080B12]' : 'text-white'}`} />
                )}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3 mb-4">
          <Sun className="w-4 h-4 text-[#DFFF00] shrink-0" />
          <input
            type="range"
            min={10}
            max={100}
            step={1}
            value={brightness}
            aria-label="Screen brightness"
            onChange={(e) => onChangeBrightness(Number(e.target.value))}
            className="torch-slider"
          />
          <span className="font-mono tabular-nums text-sm text-[#DFFF00] w-11 text-right">
            {brightness}%
          </span>
        </div>

        <div className="grid grid-cols-5 gap-1.5 mb-4">
          {BRIGHTNESS_PRESETS.map((level) => (
            <button
              key={level}
              type="button"
              onClick={() => onChangeBrightness(level)}
              className={`py-1.5 rounded-lg font-mono tabular-nums text-xs transition-colors cursor-pointer ${
                brightness === level
                  ? 'bg-[#DFFF00] text-[#080B12] font-semibold'
                  : 'bg-white/10 text-[#AAB4C5] hover:bg-white/20 hover:text-white'
              }`}
            >
              {level}%
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={onClose}
          className="w-full min-h-[48px] rounded-xl bg-[#DFFF00] text-[#080B12] font-display font-bold text-sm flex items-center justify-center gap-2 hover:brightness-95 active:scale-[0.99] transition cursor-pointer"
        >
          <Power className="w-4 h-4" />
          Turn Off Screen Light
        </button>
      </div>
    </div>
  );
}
