import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Download, Loader2, Maximize2, ShieldCheck } from 'lucide-react';
import {
  APP_IDENTITY,
  DEFAULT_SETTINGS,
  LIGHT_COLORS,
  SOS_PATTERN,
  SOS_SPEEDS,
  type SosSpeedId,
  type TorchSettings,
  type TorchTab,
} from './data/torchConstants';
import { ALL_ANDROID_FILES } from './data/playStoreDocs';
import { downloadFullProjectZip } from './utils/exportAssets';
import { PhoneSimulator } from './components/PhoneSimulator';
import { FullScreenTorchOverlay } from './components/FullScreenTorchOverlay';
import { AndroidCodeExplorer } from './components/AndroidCodeExplorer';
import { PlayStoreKit } from './components/PlayStoreKit';
import { ReleaseAudit } from './components/ReleaseAudit';

type WorkspaceSection = 'torch' | 'code' | 'store' | 'audit';

const STORAGE_KEY = 'torch_pro_settings_v1';

function loadSavedSettings(): TorchSettings {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    const parsed = JSON.parse(raw) as Partial<TorchSettings>;
    return {
      themeMode: parsed.themeMode === 'amoled' ? 'amoled' : 'dark',
      defaultColorId: LIGHT_COLORS.some((c) => c.id === parsed.defaultColorId)
        ? (parsed.defaultColorId as string)
        : DEFAULT_SETTINGS.defaultColorId,
      defaultBrightness:
        typeof parsed.defaultBrightness === 'number'
          ? Math.max(10, Math.min(100, Math.round(parsed.defaultBrightness)))
          : DEFAULT_SETTINGS.defaultBrightness,
      animationsEnabled:
        typeof parsed.animationsEnabled === 'boolean'
          ? parsed.animationsEnabled
          : DEFAULT_SETTINGS.animationsEnabled,
      launchFullScreenOnPower:
        typeof parsed.launchFullScreenOnPower === 'boolean'
          ? parsed.launchFullScreenOnPower
          : DEFAULT_SETTINGS.launchFullScreenOnPower,
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export default function App() {
  const [section, setSection] = useState<WorkspaceSection>('torch');
  const [settings, setSettings] = useState<TorchSettings>(() => loadSavedSettings());
  const [phoneTab, setPhoneTab] = useState<TorchTab>('home');
  const [isTorchOn, setIsTorchOn] = useState(false);
  const [isFullScreenOpen, setIsFullScreenOpen] = useState(false);
  const [selectedColorId, setSelectedColorId] = useState(settings.defaultColorId);
  const [brightness, setBrightness] = useState(settings.defaultBrightness);

  // SOS state
  const [sosRunning, setSosRunning] = useState(false);
  const [sosLightOn, setSosLightOn] = useState(false);
  const [sosStageLabel, setSosStageLabel] = useState('Ready');
  const [sosSpeed, setSosSpeed] = useState<SosSpeedId>('standard');
  const sosTimerRef = useRef<number | null>(null);
  const sosIndexRef = useRef(0);

  // Strobe state
  const [strobeRunning, setStrobeRunning] = useState(false);
  const [strobeLightOn, setStrobeLightOn] = useState(false);
  const [strobeHz, setStrobeHz] = useState(5);
  const strobeTimerRef = useRef<number | null>(null);

  // ZIP export status
  const [zipBusy, setZipBusy] = useState(false);
  const [zipMessage, setZipMessage] = useState<string | null>(null);

  const selectedColor = useMemo(
    () => LIGHT_COLORS.find((c) => c.id === selectedColorId) ?? LIGHT_COLORS[0],
    [selectedColorId]
  );

  const stopAllSignals = useCallback(() => {
    if (sosTimerRef.current !== null) {
      window.clearTimeout(sosTimerRef.current);
      sosTimerRef.current = null;
    }
    if (strobeTimerRef.current !== null) {
      window.clearInterval(strobeTimerRef.current);
      strobeTimerRef.current = null;
    }
    setSosRunning(false);
    setSosLightOn(false);
    setSosStageLabel('Ready');
    setStrobeRunning(false);
    setStrobeLightOn(false);
  }, []);

  // Lifecycle safety: stop flashing / full-screen light when tab hidden or unloaded
  useEffect(() => {
    const handleVisibility = () => {
      if (document.hidden) {
        stopAllSignals();
        setIsFullScreenOpen(false);
        setIsTorchOn(false);
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
      stopAllSignals();
    };
  }, [stopAllSignals]);

  // SOS Morse loop
  useEffect(() => {
    if (!sosRunning) return;
    const speedObj = SOS_SPEEDS.find((s) => s.id === sosSpeed) ?? SOS_SPEEDS[1];

    const runStep = () => {
      const step = SOS_PATTERN[sosIndexRef.current % SOS_PATTERN.length];
      setSosLightOn(step.on);
      setSosStageLabel(step.symbol);
      sosIndexRef.current = (sosIndexRef.current + 1) % SOS_PATTERN.length;
      sosTimerRef.current = window.setTimeout(runStep, step.units * speedObj.unitMs);
    };

    sosIndexRef.current = 0;
    runStep();

    return () => {
      if (sosTimerRef.current !== null) {
        window.clearTimeout(sosTimerRef.current);
        sosTimerRef.current = null;
      }
    };
  }, [sosRunning, sosSpeed]);

  // Strobe loop
  useEffect(() => {
    if (!strobeRunning) return;
    const halfPeriodMs = Math.max(33, Math.round(500 / Math.max(1, Math.min(15, strobeHz))));
    setStrobeLightOn(true);
    strobeTimerRef.current = window.setInterval(() => {
      setStrobeLightOn((prev) => !prev);
    }, halfPeriodMs);

    return () => {
      if (strobeTimerRef.current !== null) {
        window.clearInterval(strobeTimerRef.current);
        strobeTimerRef.current = null;
      }
    };
  }, [strobeRunning, strobeHz]);

  const handleUpdateSettings = (patch: Partial<TorchSettings>) => {
    setSettings((prev) => {
      const next = { ...prev, ...patch };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage quota errors
      }
      return next;
    });
  };

  const handleResetSettings = () => {
    setSettings(DEFAULT_SETTINGS);
    setSelectedColorId(DEFAULT_SETTINGS.defaultColorId);
    setBrightness(DEFAULT_SETTINGS.defaultBrightness);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  const handlePhoneTabChange = (nextTab: TorchTab) => {
    if (nextTab !== 'sos' && sosRunning) setSosRunning(false);
    if (nextTab !== 'strobe' && strobeRunning) setStrobeRunning(false);
    setPhoneTab(nextTab);
  };

  const handleTogglePower = () => {
    stopAllSignals();
    if (isTorchOn) {
      setIsTorchOn(false);
      setIsFullScreenOpen(false);
    } else {
      setIsTorchOn(true);
      if (settings.launchFullScreenOnPower) {
        setIsFullScreenOpen(true);
      }
    }
  };

  const handleDownloadZip = async () => {
    if (zipBusy) return;
    setZipBusy(true);
    try {
      await downloadFullProjectZip((msg) => setZipMessage(msg));
      setTimeout(() => setZipMessage(null), 2600);
    } catch {
      setZipMessage('ZIP export failed');
    } finally {
      setZipBusy(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#080B12] text-white flex flex-col">
      {/* Strict 3-zone Top Bar Contract */}
      <header className="sticky top-0 z-30 h-16 bg-[#080B12]/90 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl h-full mx-auto px-6 flex items-center justify-between gap-8">
          {/* Zone 1: Single text wordmark */}
          <button
            type="button"
            onClick={() => setSection('torch')}
            className="font-display font-extrabold text-lg tracking-tight text-white whitespace-nowrap shrink-0 cursor-pointer"
          >
            Torch Pro
          </button>

          {/* Zone 2: 4 clean single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium"
          >
            {[
              { id: 'torch' as WorkspaceSection, label: 'Screen Torch' },
              { id: 'code' as WorkspaceSection, label: 'Android Code' },
              { id: 'store' as WorkspaceSection, label: 'Play Store Kit' },
              { id: 'audit' as WorkspaceSection, label: 'Release Audit' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  if (item.id !== 'torch') stopAllSignals();
                  setSection(item.id);
                }}
                className={`whitespace-nowrap shrink-0 transition-colors cursor-pointer py-1 border-b-2 ${
                  section === item.id
                    ? 'text-[#DFFF00] border-[#DFFF00]'
                    : 'text-[#AAB4C5] border-transparent hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handleDownloadZip}
              disabled={zipBusy}
              className="px-4 py-2 rounded-xl bg-[#DFFF00] text-[#080B12] font-display font-bold text-xs flex items-center gap-2 hover:brightness-95 active:scale-[0.99] transition whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-70"
            >
              {zipBusy ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Download className="w-3.5 h-3.5" />
              )}
              {zipBusy ? 'Packing ZIP...' : 'Download Project ZIP'}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile section switcher (kept compact inside main flow) */}
      <div className="md:hidden px-4 pt-3">
        <div className="grid grid-cols-4 gap-1 p-1 rounded-xl bg-[#111827] border border-white/10">
          {[
            { id: 'torch' as WorkspaceSection, label: 'Torch' },
            { id: 'code' as WorkspaceSection, label: 'Code' },
            { id: 'store' as WorkspaceSection, label: 'Store' },
            { id: 'audit' as WorkspaceSection, label: 'Audit' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                if (item.id !== 'torch') stopAllSignals();
                setSection(item.id);
              }}
              className={`py-2 rounded-lg text-xs font-medium whitespace-nowrap ${
                section === item.id
                  ? 'bg-[#DFFF00] text-[#080B12] font-semibold'
                  : 'text-[#AAB4C5]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1">
        {section === 'torch' && (
          <section className="max-w-7xl mx-auto px-6 py-10 lg:py-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              {/* Left: Dominant Interactive Android Phone Preview */}
              <div className="lg:col-span-5">
                <PhoneSimulator
                  activeTab={phoneTab}
                  onChangeTab={handlePhoneTabChange}
                  isTorchOn={isTorchOn}
                  onTogglePower={handleTogglePower}
                  onOpenFullScreen={() => {
                    stopAllSignals();
                    setIsTorchOn(true);
                    setIsFullScreenOpen(true);
                  }}
                  selectedColor={selectedColor}
                  onSelectColor={setSelectedColorId}
                  brightness={brightness}
                  onChangeBrightness={setBrightness}
                  sosRunning={sosRunning}
                  sosLightOn={sosLightOn}
                  sosStageLabel={sosStageLabel}
                  sosSpeed={sosSpeed}
                  onChangeSosSpeed={setSosSpeed}
                  onToggleSos={() => {
                    setStrobeRunning(false);
                    setIsTorchOn(false);
                    setSosRunning((prev) => !prev);
                  }}
                  strobeRunning={strobeRunning}
                  strobeLightOn={strobeLightOn}
                  strobeHz={strobeHz}
                  onChangeStrobeHz={setStrobeHz}
                  onToggleStrobe={() => {
                    setSosRunning(false);
                    setIsTorchOn(false);
                    setStrobeRunning((prev) => !prev);
                  }}
                  settings={settings}
                  onUpdateSettings={handleUpdateSettings}
                  onResetSettings={handleResetSettings}
                />
              </div>

              {/* Right: Clear Product Brief, Jump Controls & Honest Platform Status */}
              <div className="lg:col-span-7 flex flex-col gap-8 pt-2">
                <div>
                  <p className="text-xs font-medium text-[#00BFFF] mb-3">
                    {APP_IDENTITY.packageName} · Kotlin & Jetpack Compose · Zero Permissions
                  </p>
                  <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-white tracking-tight leading-[1.08] text-balance">
                    Professional offline Screen Torch built for Android privacy.
                  </h1>
                  <p className="text-base text-[#AAB4C5] mt-5 max-w-2xl leading-relaxed">
                    Try the interactive Screen Torch interface on the left, launch full-screen
                    illumination right now, inspect all {ALL_ANDROID_FILES.length} native Kotlin
                    and Gradle source files, or download the complete Play Store release package.
                    This zero-permission edition uses the display as its light source and never
                    requests <span className="font-mono text-white">CAMERA</span> or{' '}
                    <span className="font-mono text-white">INTERNET</span> permissions.
                  </p>
                </div>

                {/* Primary interactive launch buttons */}
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      stopAllSignals();
                      setIsTorchOn(true);
                      setIsFullScreenOpen(true);
                    }}
                    className="px-6 min-h-[48px] rounded-xl bg-[#DFFF00] text-[#080B12] font-display font-bold text-sm flex items-center gap-2 hover:brightness-95 transition cursor-pointer whitespace-nowrap"
                  >
                    <Maximize2 className="w-4 h-4" />
                    Test Full-Screen Light
                  </button>
                  <button
                    type="button"
                    onClick={() => setSection('code')}
                    className="px-6 min-h-[48px] rounded-xl bg-[#111827] border border-white/15 text-white font-display font-semibold text-sm hover:border-[#00BFFF] transition cursor-pointer whitespace-nowrap"
                  >
                    Browse Kotlin Source
                  </button>
                  {zipMessage && (
                    <span className="text-xs font-mono text-[#DFFF00]">{zipMessage}</span>
                  )}
                </div>

                {/* Quick Screen Preview Selector */}
                <div className="pt-4 border-t border-white/10">
                  <div className="text-xs font-medium text-[#AAB4C5] mb-3">
                    Jump phone preview to screen
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {[
                      { id: 'home' as TorchTab, label: '01 Home' },
                      { id: 'colors' as TorchTab, label: '02 Color Modes' },
                      { id: 'sos' as TorchTab, label: '03 SOS Signal' },
                      { id: 'strobe' as TorchTab, label: '04 Strobe Mode' },
                      { id: 'settings' as TorchTab, label: '05 Settings' },
                      { id: 'about' as TorchTab, label: '06 About' },
                      { id: 'privacy' as TorchTab, label: '07 Privacy' },
                    ].map((btn) => (
                      <button
                        key={btn.id}
                        type="button"
                        onClick={() => handlePhoneTabChange(btn.id)}
                        className={`px-3.5 py-2 rounded-xl text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                          phoneTab === btn.id
                            ? 'bg-[#182235] border-[#DFFF00] text-[#DFFF00]'
                            : 'bg-[#111827] border-white/10 text-[#AAB4C5] hover:text-white'
                        }`}
                      >
                        {btn.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 4-item Spec Strip */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-6 border-t border-white/10">
                  <div>
                    <div className="font-mono tabular-nums text-2xl font-bold text-white">0</div>
                    <div className="text-xs text-[#AAB4C5] mt-1">Android permissions</div>
                  </div>
                  <div>
                    <div className="font-mono tabular-nums text-2xl font-bold text-white">7</div>
                    <div className="text-xs text-[#AAB4C5] mt-1">Screen light colors</div>
                  </div>
                  <div>
                    <div className="font-mono tabular-nums text-2xl font-bold text-white">
                      API 26+
                    </div>
                    <div className="text-xs text-[#AAB4C5] mt-1">Android 8.0 compatible</div>
                  </div>
                  <div>
                    <div className="font-mono tabular-nums text-2xl font-bold text-white">
                      {ALL_ANDROID_FILES.length}
                    </div>
                    <div className="text-xs text-[#AAB4C5] mt-1">Source & test files</div>
                  </div>
                </div>

                {/* Honest Android Build Disclosure */}
                <div className="rounded-2xl bg-[#111827] border border-white/10 p-5 flex items-start gap-3.5">
                  <ShieldCheck className="w-5 h-5 text-[#00BFFF] shrink-0 mt-0.5" />
                  <div className="text-xs text-[#AAB4C5] leading-relaxed">
                    <span className="text-white font-semibold">Build transparency:</span> This
                    environment builds web apps and cannot execute Gradle,{' '}
                    <span className="font-mono text-white">keytool</span>, or Android APK/AAB
                    compilation. The ZIP archive delivers the complete Kotlin project, Play Store
                    graphics, zero-permission manifest, and local signing instructions — without
                    faking binary APK, AAB, or JKS files.
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {section === 'code' && <AndroidCodeExplorer />}
        {section === 'store' && <PlayStoreKit />}
        {section === 'audit' && <ReleaseAudit />}
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-white/10 py-6 px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#AAB4C5]">
          <div>
            Torch Pro – Flashlight · v{APP_IDENTITY.versionName} · Zero Permissions · Screen Torch
            Edition
          </div>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => {
                setSection('torch');
                setPhoneTab('privacy');
              }}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setSection('audit')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Manifest Audit
            </button>
          </div>
        </div>
      </footer>

      {/* Real full-screen viewport Screen Torch */}
      <FullScreenTorchOverlay
        open={isFullScreenOpen}
        color={selectedColor}
        brightness={brightness}
        onSelectColor={setSelectedColorId}
        onChangeBrightness={setBrightness}
        onClose={() => {
          setIsFullScreenOpen(false);
          setIsTorchOn(false);
        }}
      />
    </div>
  );
}
