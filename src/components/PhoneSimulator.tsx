import {
  AlertTriangle,
  ArrowLeft,
  Check,
  Flashlight,
  Maximize2,
  Palette,
  Power,
  RotateCcw,
  Settings,
  ShieldCheck,
  Sparkles,
  Sun,
  Zap,
} from 'lucide-react';
import {
  APP_IDENTITY,
  BRIGHTNESS_PRESETS,
  LIGHT_COLORS,
  SOS_SPEEDS,
  STROBE_PRESETS,
  type LightColorOption,
  type SosSpeedId,
  type TorchSettings,
  type TorchTab,
} from '../data/torchConstants';
import { TorchLogo } from './TorchLogo';

interface PhoneSimulatorProps {
  activeTab: TorchTab;
  onChangeTab: (tab: TorchTab) => void;
  isTorchOn: boolean;
  onTogglePower: () => void;
  onOpenFullScreen: () => void;
  selectedColor: LightColorOption;
  onSelectColor: (colorId: string) => void;
  brightness: number;
  onChangeBrightness: (value: number) => void;
  sosRunning: boolean;
  sosLightOn: boolean;
  sosStageLabel: string;
  sosSpeed: SosSpeedId;
  onChangeSosSpeed: (speed: SosSpeedId) => void;
  onToggleSos: () => void;
  strobeRunning: boolean;
  strobeLightOn: boolean;
  strobeHz: number;
  onChangeStrobeHz: (hz: number) => void;
  onToggleStrobe: () => void;
  settings: TorchSettings;
  onUpdateSettings: (patch: Partial<TorchSettings>) => void;
  onResetSettings: () => void;
}

export function PhoneSimulator({
  activeTab,
  onChangeTab,
  isTorchOn,
  onTogglePower,
  onOpenFullScreen,
  selectedColor,
  onSelectColor,
  brightness,
  onChangeBrightness,
  sosRunning,
  sosLightOn,
  sosStageLabel,
  sosSpeed,
  onChangeSosSpeed,
  onToggleSos,
  strobeRunning,
  strobeLightOn,
  strobeHz,
  onChangeStrobeHz,
  onToggleStrobe,
  settings,
  onUpdateSettings,
  onResetSettings,
}: PhoneSimulatorProps) {
  const screenBg = settings.themeMode === 'amoled' ? '#000000' : '#080B12';
  const showBottomBar = ['home', 'colors', 'sos', 'strobe'].includes(activeTab);

  return (
    <div className="w-full max-w-[392px] mx-auto rounded-[44px] p-3 bg-[#111827] border border-white/15 shadow-[0_32px_80px_rgba(0,0,0,0.65)]">
      <div
        className="relative rounded-[34px] overflow-hidden flex flex-col border border-white/10"
        style={{ backgroundColor: screenBg, height: '740px' }}
      >
        {/* Subtle camera notch bar */}
        <div className="h-7 shrink-0 flex items-center justify-between px-6 pt-1 text-[11px] font-mono tabular-nums text-[#AAB4C5]">
          <span>9:41</span>
          <div className="w-16 h-4 rounded-full bg-black/80" />
          <span>Offline</span>
        </div>

        {/* App Top Bar inside phone */}
        <div className="px-5 py-3 flex items-center justify-between shrink-0">
          {['settings', 'about', 'privacy'].includes(activeTab) ? (
            <button
              type="button"
              onClick={() => onChangeTab(activeTab === 'settings' ? 'home' : 'settings')}
              className="min-h-[40px] flex items-center gap-2 text-white hover:text-[#DFFF00] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="font-display font-bold text-base">
                {activeTab === 'settings'
                  ? 'Settings'
                  : activeTab === 'about'
                    ? 'About App'
                    : 'Privacy Policy'}
              </span>
            </button>
          ) : (
            <div className="flex items-center gap-2.5">
              <TorchLogo size={32} />
              <div>
                <div className="font-display font-bold text-[15px] leading-tight text-white">
                  Torch Pro
                </div>
                <div className="text-[11px] text-[#AAB4C5] leading-tight">Screen Torch</div>
              </div>
            </div>
          )}

          {showBottomBar && (
            <button
              type="button"
              onClick={() => onChangeTab('settings')}
              aria-label="Open settings"
              className="min-h-[40px] min-w-[40px] rounded-xl flex items-center justify-center text-[#AAB4C5] hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
            >
              <Settings className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Scrollable screen body */}
        <div className="flex-1 overflow-y-auto thin-scroll px-5 pb-4">
          {activeTab === 'home' && (
            <div className="flex flex-col gap-5 pt-2">
              {/* Power Button Hero */}
              <div className="flex flex-col items-center justify-center py-2">
                <div className="relative w-48 h-48 flex items-center justify-center">
                  {isTorchOn && (
                    <div
                      className={`absolute inset-0 rounded-full pointer-events-none ${
                        settings.animationsEnabled ? 'torch-glow-anim' : ''
                      }`}
                      style={{
                        background: `radial-gradient(circle, ${selectedColor.hex}55 0%, rgba(223,255,0,0.22) 45%, rgba(0,191,255,0.12) 68%, transparent 78%)`,
                      }}
                    />
                  )}
                  <button
                    type="button"
                    onClick={onTogglePower}
                    aria-label={isTorchOn ? 'Turn Screen Torch off' : 'Turn Screen Torch on'}
                    className={`relative w-36 h-36 rounded-full flex flex-col items-center justify-center gap-1.5 border-2 transition-all duration-200 cursor-pointer active:scale-95 ${
                      isTorchOn
                        ? 'bg-[#DFFF00] border-[#00BFFF] text-[#080B12]'
                        : 'bg-[#182235] border-[#DFFF00]/45 text-[#DFFF00] hover:border-[#DFFF00]'
                    }`}
                  >
                    <Power className="w-12 h-12" strokeWidth={2.4} />
                    <span className="font-display font-bold text-xs tracking-wide">
                      {isTorchOn ? 'ON' : 'OFF'}
                    </span>
                  </button>
                </div>

                <div className="mt-2 text-center">
                  <div
                    className={`font-display font-bold text-lg ${
                      isTorchOn ? 'text-[#DFFF00]' : 'text-white'
                    }`}
                  >
                    {isTorchOn ? 'Screen Torch ON' : 'Screen Torch OFF'}
                  </div>
                  <div className="text-xs text-[#AAB4C5] mt-1 font-mono tabular-nums">
                    {selectedColor.name} · {brightness}% · Zero Permissions
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onOpenFullScreen}
                  className="mt-3.5 px-4 py-2 rounded-xl bg-[#DFFF00] text-[#080B12] font-display font-semibold text-xs flex items-center gap-2 hover:brightness-95 transition cursor-pointer whitespace-nowrap"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                  Full-Screen Light
                </button>
              </div>

              {/* Brightness Card */}
              <div className="rounded-2xl bg-[#182235] border border-white/10 p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2 text-sm font-semibold text-white">
                    <Sun className="w-4 h-4 text-[#DFFF00]" />
                    <span>Brightness</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono tabular-nums text-sm font-semibold text-[#DFFF00]">
                      {brightness}%
                    </span>
                    <button
                      type="button"
                      onClick={() => onChangeBrightness(100)}
                      className="px-2.5 py-1 rounded-lg bg-[#00BFFF]/15 text-[#00BFFF] text-xs font-semibold hover:bg-[#00BFFF]/25 transition-colors cursor-pointer"
                    >
                      Max
                    </button>
                  </div>
                </div>

                <input
                  type="range"
                  min={10}
                  max={100}
                  step={1}
                  value={brightness}
                  aria-label="Preview brightness slider"
                  onChange={(e) => onChangeBrightness(Number(e.target.value))}
                  className="torch-slider"
                />

                <div className="grid grid-cols-5 gap-1.5 mt-3">
                  {BRIGHTNESS_PRESETS.map((level) => (
                    <button
                      key={level}
                      type="button"
                      onClick={() => onChangeBrightness(level)}
                      className={`py-1.5 rounded-lg font-mono tabular-nums text-[11px] transition-colors cursor-pointer ${
                        brightness === level
                          ? 'bg-[#DFFF00] text-[#080B12] font-semibold'
                          : 'bg-[#080B12] text-[#AAB4C5] hover:text-white'
                      }`}
                    >
                      {level}%
                    </button>
                  ))}
                </div>
              </div>

              {/* Color Selection Card */}
              <div className="rounded-2xl bg-[#182235] border border-white/10 p-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-semibold text-white">Light Color</span>
                  <span className="text-xs text-[#00BFFF] font-medium">{selectedColor.name}</span>
                </div>
                <div className="flex items-center justify-between gap-1.5">
                  {LIGHT_COLORS.map((item) => {
                    const active = item.id === selectedColor.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => onSelectColor(item.id)}
                        title={item.name}
                        aria-label={`Color ${item.name}`}
                        className={`w-9 h-9 rounded-full flex items-center justify-center transition-transform cursor-pointer ${
                          active
                            ? 'ring-2 ring-[#DFFF00] scale-110'
                            : 'ring-1 ring-white/25 hover:scale-105'
                        }`}
                        style={{ backgroundColor: item.hex }}
                      >
                        {active && (
                          <Check
                            className={`w-3.5 h-3.5 ${
                              item.isDarkText ? 'text-[#080B12]' : 'text-white'
                            }`}
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'colors' && (
            <div className="flex flex-col gap-3 pt-1">
              <div>
                <h3 className="font-display font-bold text-lg text-white">Color Light Modes</h3>
                <p className="text-xs text-[#AAB4C5] mt-0.5">
                  Switch screen light colors instantly at{' '}
                  <span className="font-mono tabular-nums">{brightness}%</span> brightness.
                </p>
              </div>
              <div className="flex flex-col gap-2.5">
                {LIGHT_COLORS.map((item) => {
                  const active = item.id === selectedColor.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onSelectColor(item.id)}
                      className={`w-full text-left rounded-2xl p-3 flex items-center gap-3.5 border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#182235] border-[#DFFF00]'
                          : 'bg-[#182235]/80 border-white/10 hover:border-white/25'
                      }`}
                    >
                      <span
                        className="w-10 h-10 rounded-full shrink-0 ring-1 ring-white/25 flex items-center justify-center"
                        style={{ backgroundColor: item.hex }}
                      >
                        {active && (
                          <Check
                            className={`w-4 h-4 ${
                              item.isDarkText ? 'text-[#080B12]' : 'text-white'
                            }`}
                          />
                        )}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="text-sm font-semibold text-white">{item.name}</div>
                        <div className="text-[11px] text-[#AAB4C5] truncate">{item.description}</div>
                      </div>
                      <span className="font-mono text-[11px] text-[#AAB4C5]">{item.hex}</span>
                    </button>
                  );
                })}
              </div>
              <button
                type="button"
                onClick={onOpenFullScreen}
                className="w-full min-h-[44px] mt-1 rounded-xl bg-[#DFFF00] text-[#080B12] font-display font-bold text-xs flex items-center justify-center gap-2 hover:brightness-95 transition cursor-pointer"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                Illuminate Full Screen
              </button>
            </div>
          )}

          {activeTab === 'sos' && (
            <div className="flex flex-col gap-4 pt-1">
              <div>
                <h3 className="font-display font-bold text-lg text-white">SOS Signal</h3>
                <p className="text-xs text-[#AAB4C5] mt-1 leading-relaxed">
                  International Morse screen signal (··· --- ···). Stops automatically when you
                  switch tabs, hide the app, or lock the screen.
                </p>
              </div>

              <div
                className="h-44 rounded-3xl flex flex-col items-center justify-center border border-white/10 transition-colors duration-75"
                style={{
                  backgroundColor: sosRunning && sosLightOn ? selectedColor.hex : '#182235',
                }}
              >
                <div
                  className={`font-mono font-bold text-2xl tracking-widest ${
                    sosRunning && sosLightOn && selectedColor.isDarkText
                      ? 'text-[#080B12]'
                      : 'text-white'
                  }`}
                >
                  {sosRunning ? sosStageLabel : '··· --- ···'}
                </div>
                <div
                  className={`text-xs mt-2 ${
                    sosRunning && sosLightOn && selectedColor.isDarkText
                      ? 'text-[#080B12]/75'
                      : 'text-[#AAB4C5]'
                  }`}
                >
                  {sosRunning ? 'Transmitting visual pattern' : 'SOS Ready'}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {SOS_SPEEDS.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => onChangeSosSpeed(option.id)}
                    className={`py-2.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                      sosSpeed === option.id
                        ? 'bg-[#DFFF00] border-[#DFFF00] text-[#080B12]'
                        : 'bg-[#182235] border-white/10 text-[#AAB4C5] hover:text-white'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={onToggleSos}
                className={`w-full min-h-[48px] rounded-xl font-display font-bold text-sm transition cursor-pointer ${
                  sosRunning
                    ? 'bg-[#FF4D4F] text-white'
                    : 'bg-[#DFFF00] text-[#080B12] hover:brightness-95'
                }`}
              >
                {sosRunning ? 'Stop SOS Signal' : 'Start SOS Signal'}
              </button>

              <p className="text-[11px] text-[#AAB4C5] leading-relaxed">
                Important: Screen-based visual signaling only. Torch Pro does not call, message, or
                contact emergency services.
              </p>
            </div>
          )}

          {activeTab === 'strobe' && (
            <div className="flex flex-col gap-4 pt-1">
              <div>
                <h3 className="font-display font-bold text-lg text-white">Strobe Mode</h3>
                <p className="text-xs text-[#AAB4C5] mt-1">
                  Adjustable screen flashing with automatic stop on exit or background.
                </p>
              </div>

              <div className="rounded-2xl bg-[#182235] border border-[#DFFF00]/35 p-3 flex items-start gap-2.5">
                <AlertTriangle className="w-4 h-4 text-[#DFFF00] shrink-0 mt-0.5" />
                <p className="text-[11px] text-[#DFFF00] leading-relaxed">
                  Safety warning: Rapid flashing lights may affect individuals with photosensitive
                  epilepsy. Stop immediately if you feel discomfort.
                </p>
              </div>

              <div
                className="h-36 rounded-3xl flex flex-col items-center justify-center border border-white/10"
                style={{
                  backgroundColor: strobeRunning && strobeLightOn ? selectedColor.hex : '#182235',
                }}
              >
                <div
                  className={`font-mono tabular-nums font-bold text-3xl ${
                    strobeRunning && strobeLightOn && selectedColor.isDarkText
                      ? 'text-[#080B12]'
                      : 'text-[#00BFFF]'
                  }`}
                >
                  {strobeHz} Hz
                </div>
                <div
                  className={`text-xs mt-1 ${
                    strobeRunning && strobeLightOn && selectedColor.isDarkText
                      ? 'text-[#080B12]/75'
                      : 'text-[#AAB4C5]'
                  }`}
                >
                  {strobeRunning ? 'Flashing active' : 'Strobe Off'}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {STROBE_PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => onChangeStrobeHz(preset.hz)}
                    className={`py-2.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                      strobeHz === preset.hz
                        ? 'bg-[#DFFF00] border-[#DFFF00] text-[#080B12]'
                        : 'bg-[#182235] border-white/10 text-[#AAB4C5] hover:text-white'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>

              <div>
                <div className="flex justify-between text-xs mb-2">
                  <span className="text-[#AAB4C5]">Blinking speed</span>
                  <span className="font-mono tabular-nums text-white">{strobeHz} Hz</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={15}
                  step={1}
                  value={strobeHz}
                  aria-label="Strobe frequency"
                  onChange={(e) => onChangeStrobeHz(Number(e.target.value))}
                  className="torch-slider"
                />
              </div>

              <button
                type="button"
                onClick={onToggleStrobe}
                className={`w-full min-h-[48px] rounded-xl font-display font-bold text-sm transition cursor-pointer ${
                  strobeRunning
                    ? 'bg-[#FF4D4F] text-white'
                    : 'bg-[#DFFF00] text-[#080B12] hover:brightness-95'
                }`}
              >
                {strobeRunning ? 'Stop Strobe' : 'Start Strobe'}
              </button>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="flex flex-col gap-4 pt-1">
              <div className="rounded-2xl bg-[#182235] border border-white/10 p-4">
                <div className="text-xs text-[#AAB4C5] mb-2">Application Theme</div>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: 'dark', label: 'Dark Premium' },
                    { id: 'amoled', label: 'AMOLED Black' },
                  ].map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() =>
                        onUpdateSettings({ themeMode: option.id as 'dark' | 'amoled' })
                      }
                      className={`py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                        settings.themeMode === option.id
                          ? 'bg-[#DFFF00] border-[#DFFF00] text-[#080B12]'
                          : 'bg-[#080B12] border-white/10 text-[#AAB4C5]'
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl bg-[#182235] border border-white/10 p-4">
                <div className="flex justify-between text-xs mb-2">
                  <span className="text-[#AAB4C5]">Default Brightness</span>
                  <span className="font-mono tabular-nums text-[#DFFF00]">
                    {settings.defaultBrightness}%
                  </span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={100}
                  step={5}
                  value={settings.defaultBrightness}
                  onChange={(e) => onUpdateSettings({ defaultBrightness: Number(e.target.value) })}
                  className="torch-slider"
                />
              </div>

              <div className="rounded-2xl bg-[#182235] border border-white/10 p-4">
                <div className="text-xs text-[#AAB4C5] mb-2.5">Default Light Color</div>
                <div className="flex items-center justify-between gap-1">
                  {LIGHT_COLORS.map((item) => {
                    const active = item.id === settings.defaultColorId;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => onUpdateSettings({ defaultColorId: item.id })}
                        title={item.name}
                        className={`w-8 h-8 rounded-full flex items-center justify-center cursor-pointer ${
                          active ? 'ring-2 ring-[#DFFF00]' : 'ring-1 ring-white/25'
                        }`}
                        style={{ backgroundColor: item.hex }}
                      >
                        {active && (
                          <Check
                            className={`w-3.5 h-3.5 ${
                              item.isDarkText ? 'text-[#080B12]' : 'text-white'
                            }`}
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-2xl bg-[#182235] border border-white/10 divide-y divide-white/10">
                <label className="flex items-center justify-between p-3.5 cursor-pointer">
                  <span className="text-xs font-medium text-white flex items-center gap-2">
                    <Sparkles className="w-3.5 h-3.5 text-[#00BFFF]" />
                    UI Glow Animations
                  </span>
                  <input
                    type="checkbox"
                    checked={settings.animationsEnabled}
                    onChange={(e) => onUpdateSettings({ animationsEnabled: e.target.checked })}
                    className="accent-[#DFFF00] w-4 h-4"
                  />
                </label>
                <label className="flex items-center justify-between p-3.5 cursor-pointer">
                  <span className="text-xs font-medium text-white">
                    Full-Screen on Power ON
                  </span>
                  <input
                    type="checkbox"
                    checked={settings.launchFullScreenOnPower}
                    onChange={(e) =>
                      onUpdateSettings({ launchFullScreenOnPower: e.target.checked })
                    }
                    className="accent-[#DFFF00] w-4 h-4"
                  />
                </label>
              </div>

              <div className="rounded-2xl bg-[#182235] border border-white/10 divide-y divide-white/10">
                <button
                  type="button"
                  onClick={() => onChangeTab('about')}
                  className="w-full text-left px-4 py-3 text-xs font-medium text-white hover:text-[#DFFF00] transition-colors cursor-pointer"
                >
                  About Application
                </button>
                <button
                  type="button"
                  onClick={() => onChangeTab('privacy')}
                  className="w-full text-left px-4 py-3 text-xs font-medium text-white hover:text-[#DFFF00] transition-colors flex items-center gap-2 cursor-pointer"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-[#00BFFF]" />
                  Privacy Policy
                </button>
                <button
                  type="button"
                  onClick={onResetSettings}
                  className="w-full text-left px-4 py-3 text-xs font-medium text-[#DFFF00] hover:opacity-80 transition-opacity flex items-center gap-2 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset Preferences
                </button>
              </div>

              <div className="text-center text-[11px] text-[#AAB4C5] font-mono tabular-nums pt-1">
                v{APP_IDENTITY.versionName} · {APP_IDENTITY.packageName}
              </div>
            </div>
          )}

          {activeTab === 'about' && (
            <div className="flex flex-col gap-3 pt-2 text-xs text-[#AAB4C5] leading-relaxed">
              <div className="font-display font-bold text-base text-white">{APP_IDENTITY.name}</div>
              <div className="font-mono text-[11px] text-[#00BFFF]">
                v{APP_IDENTITY.versionName} · {APP_IDENTITY.packageName}
              </div>
              <p>
                Torch Pro is a 100% offline, zero-permission Android Screen Torch utility written in
                Kotlin and Jetpack Compose.
              </p>
              <p>
                This edition uses the device screen as its light source with adjustable brightness,
                seven instant colors, Morse SOS visual signaling, and strobe controls.
              </p>
              <p>
                It intentionally omits CAMERA permission and does not control the physical rear
                camera LED.
              </p>
            </div>
          )}

          {activeTab === 'privacy' && (
            <div className="flex flex-col gap-3 pt-2 text-xs text-[#AAB4C5] leading-relaxed">
              <div className="font-display font-bold text-base text-white">Privacy Policy</div>
              <p>
                Torch Pro collects, transmits, or shares zero personal information. No account, no
                analytics, no ads, and no network calls exist in the app.
              </p>
              <p>
                Display preferences are stored privately on-device inside app-private
                SharedPreferences (with Android cloud backup disabled).
              </p>
              <p>
                Final manifest declares zero permissions — no CAMERA, INTERNET, LOCATION, STORAGE,
                or WRITE_SETTINGS.
              </p>
            </div>
          )}
        </div>

        {/* Bottom Navigation Bar */}
        {showBottomBar && (
          <nav
            aria-label="Phone preview navigation"
            className="shrink-0 h-16 grid grid-cols-4 bg-[#111827] border-t border-white/10"
          >
            {[
              { id: 'home' as TorchTab, label: 'Torch', Icon: Flashlight },
              { id: 'colors' as TorchTab, label: 'Colors', Icon: Palette },
              { id: 'sos' as TorchTab, label: 'SOS', Icon: AlertTriangle },
              { id: 'strobe' as TorchTab, label: 'Strobe', Icon: Zap },
            ].map(({ id, label, Icon }) => {
              const active = activeTab === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => onChangeTab(id)}
                  className={`flex flex-col items-center justify-center gap-1 transition-colors cursor-pointer ${
                    active ? 'text-[#DFFF00]' : 'text-[#AAB4C5] hover:text-white'
                  }`}
                >
                  <Icon className="w-[18px] h-[18px]" />
                  <span className="text-[10px] font-semibold tracking-tight">{label}</span>
                </button>
              );
            })}
          </nav>
        )}
      </div>
    </div>
  );
}
