export interface LightColorOption {
  id: string;
  name: string;
  hex: string;
  kotlinEnum: string;
  description: string;
  isDarkText: boolean;
}

export const LIGHT_COLORS: LightColorOption[] = [
  {
    id: 'pure_white',
    name: 'Pure White',
    hex: '#FFFFFF',
    kotlinEnum: 'PURE_WHITE',
    description: 'Maximum daylight-neutral screen output',
    isDarkText: true,
  },
  {
    id: 'warm_white',
    name: 'Warm White',
    hex: '#FFF1D6',
    kotlinEnum: 'WARM_WHITE',
    description: 'Gentle tungsten tone for night reading',
    isDarkText: true,
  },
  {
    id: 'soft_yellow',
    name: 'Soft Yellow',
    hex: '#FFF6A1',
    kotlinEnum: 'SOFT_YELLOW',
    description: 'Low-glare amber-yellow screen glow',
    isDarkText: true,
  },
  {
    id: 'red',
    name: 'Red',
    hex: '#FF2A2A',
    kotlinEnum: 'RED',
    description: 'Helps preserve dark adaptation',
    isDarkText: false,
  },
  {
    id: 'blue',
    name: 'Blue',
    hex: '#1E90FF',
    kotlinEnum: 'BLUE',
    description: 'High-visibility electric blue beacon',
    isDarkText: false,
  },
  {
    id: 'green',
    name: 'Green',
    hex: '#22C55E',
    kotlinEnum: 'GREEN',
    description: 'Balanced contrast for maps and trails',
    isDarkText: true,
  },
  {
    id: 'purple',
    name: 'Purple',
    hex: '#A855F7',
    kotlinEnum: 'PURPLE',
    description: 'Soft ambient purple screen tint',
    isDarkText: false,
  },
];

export const BRIGHTNESS_PRESETS = [10, 25, 50, 75, 100] as const;

export type TorchTab = 'home' | 'colors' | 'sos' | 'strobe' | 'settings' | 'about' | 'privacy';

export type SosSpeedId = 'slow' | 'standard' | 'fast';

export interface SosSpeedConfig {
  id: SosSpeedId;
  label: string;
  unitMs: number;
  note: string;
}

export const SOS_SPEEDS: SosSpeedConfig[] = [
  { id: 'slow', label: 'Slow', unitMs: 320, note: '320 ms base dot' },
  { id: 'standard', label: 'Standard', unitMs: 220, note: '220 ms base dot' },
  { id: 'fast', label: 'Fast', unitMs: 140, note: '140 ms base dot' },
];

export interface SosStep {
  on: boolean;
  units: number;
  symbol: string;
}

// International Morse code for SOS: ··· --- ···
export const SOS_PATTERN: SosStep[] = [
  // S (3 dots)
  { on: true, units: 1, symbol: 'S ·' },
  { on: false, units: 1, symbol: 'S' },
  { on: true, units: 1, symbol: 'S ··' },
  { on: false, units: 1, symbol: 'S' },
  { on: true, units: 1, symbol: 'S ···' },
  { on: false, units: 3, symbol: '—' },
  // O (3 dashes)
  { on: true, units: 3, symbol: 'O —' },
  { on: false, units: 1, symbol: 'O' },
  { on: true, units: 3, symbol: 'O ——' },
  { on: false, units: 1, symbol: 'O' },
  { on: true, units: 3, symbol: 'O ———' },
  { on: false, units: 3, symbol: '—' },
  // S (3 dots)
  { on: true, units: 1, symbol: 'S ·' },
  { on: false, units: 1, symbol: 'S' },
  { on: true, units: 1, symbol: 'S ··' },
  { on: false, units: 1, symbol: 'S' },
  { on: true, units: 1, symbol: 'S ···' },
  { on: false, units: 7, symbol: 'Pause' },
];

export type StrobePresetId = 'slow' | 'medium' | 'fast';

export interface StrobePreset {
  id: StrobePresetId;
  label: string;
  hz: number;
  description: string;
}

export const STROBE_PRESETS: StrobePreset[] = [
  { id: 'slow', label: 'Slow', hz: 2, description: '2 Hz · 250 ms pulse' },
  { id: 'medium', label: 'Medium', hz: 5, description: '5 Hz · 100 ms pulse' },
  { id: 'fast', label: 'Fast', hz: 10, description: '10 Hz · 50 ms pulse' },
];

export interface TorchSettings {
  themeMode: 'dark' | 'amoled';
  defaultColorId: string;
  defaultBrightness: number;
  animationsEnabled: boolean;
  launchFullScreenOnPower: boolean;
}

export const DEFAULT_SETTINGS: TorchSettings = {
  themeMode: 'dark',
  defaultColorId: 'pure_white',
  defaultBrightness: 100,
  animationsEnabled: true,
  launchFullScreenOnPower: true,
};

export const APP_IDENTITY = {
  name: 'Torch Pro – Flashlight',
  shortName: 'Torch Pro',
  subtitle: 'Professional Flashlight',
  packageName: 'com.torchpro.flashlight',
  versionName: '1.0.0',
  versionCode: 1,
  minSdk: 26,
  targetSdk: 35,
  compileSdk: 35,
  iconAssetUrl: '/src/assets/images/torch_pro_icon_1798017293076.jpg',
  featureGraphicUrl: '/src/assets/images/torch_pro_feature_graphic_1798017295657.jpg',
} as const;

export const FORBIDDEN_PERMISSIONS = [
  'android.permission.CAMERA',
  'android.permission.INTERNET',
  'android.permission.ACCESS_FINE_LOCATION',
  'android.permission.ACCESS_COARSE_LOCATION',
  'android.permission.ACCESS_BACKGROUND_LOCATION',
  'android.permission.RECORD_AUDIO',
  'android.permission.READ_CONTACTS',
  'android.permission.READ_SMS',
  'android.permission.WRITE_EXTERNAL_STORAGE',
  'android.permission.READ_EXTERNAL_STORAGE',
  'android.permission.CALL_PHONE',
  'android.permission.POST_NOTIFICATIONS',
  'android.permission.WRITE_SETTINGS',
] as const;
