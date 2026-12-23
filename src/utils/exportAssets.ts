import JSZip from 'jszip';
import { APP_IDENTITY, LIGHT_COLORS } from '../data/torchConstants';
import { ALL_ANDROID_FILES, PLAY_STORE_DOCS } from '../data/playStoreDocs';

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load image: ${src}`));
    img.src = src;
  });
}

function canvasToBlob(canvas: HTMLCanvasElement): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(new Error('Failed to export PNG blob'));
    }, 'image/png');
  });
}

function triggerDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export async function renderAppIconPng(): Promise<Blob> {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D unavailable');

  ctx.fillStyle = '#080B12';
  ctx.fillRect(0, 0, 512, 512);

  try {
    const img = await loadImage(APP_IDENTITY.iconAssetUrl);
    ctx.drawImage(img, 0, 0, 512, 512);
  } catch {
    // Crisp vector fallback matching the Torch Pro icon palette
    ctx.strokeStyle = '#00BFFF';
    ctx.lineWidth = 14;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(286, 178);
    ctx.lineTo(352, 118);
    ctx.moveTo(314, 212);
    ctx.lineTo(394, 182);
    ctx.moveTo(306, 250);
    ctx.lineTo(390, 256);
    ctx.stroke();

    ctx.strokeStyle = '#DFFF00';
    ctx.lineWidth = 18;
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(148, 342);
    ctx.lineTo(246, 244);
    ctx.lineTo(256, 204);
    ctx.lineTo(286, 174);
    ctx.lineTo(342, 230);
    ctx.lineTo(312, 260);
    ctx.lineTo(272, 270);
    ctx.lineTo(174, 368);
    ctx.closePath();
    ctx.stroke();
  }

  return canvasToBlob(canvas);
}

export async function renderFeatureGraphicPng(): Promise<Blob> {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 500;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D unavailable');

  ctx.fillStyle = '#080B12';
  ctx.fillRect(0, 0, 1024, 500);

  try {
    const img = await loadImage(APP_IDENTITY.featureGraphicUrl);
    // Cover crop centered nicely for 1024x500
    const scale = Math.max(1024 / img.width, 500 / img.height);
    const dw = img.width * scale;
    const dh = img.height * scale;
    ctx.drawImage(img, (1024 - dw) / 2, (500 - dh) / 2, dw, dh);
  } catch {
    const grad = ctx.createLinearGradient(0, 0, 1024, 500);
    grad.addColorStop(0, '#080B12');
    grad.addColorStop(1, '#111827');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1024, 500);
  }

  // Right-side measured scrim for crisp text legibility
  const scrim = ctx.createLinearGradient(340, 0, 1024, 0);
  scrim.addColorStop(0, 'rgba(8, 11, 18, 0.1)');
  scrim.addColorStop(0.45, 'rgba(8, 11, 18, 0.78)');
  scrim.addColorStop(1, 'rgba(8, 11, 18, 0.94)');
  ctx.fillStyle = scrim;
  ctx.fillRect(0, 0, 1024, 500);

  // Clean Torch Pro wordmark & honest subtitle
  ctx.textAlign = 'left';
  ctx.fillStyle = '#DFFF00';
  ctx.font = '700 18px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('PROFESSIONAL SCREEN TORCH', 520, 194);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 66px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('Torch Pro', 518, 266);

  ctx.fillStyle = '#AAB4C5';
  ctx.font = '500 22px "Manrope", system-ui, sans-serif';
  ctx.fillText('Zero Permissions · 100% Offline', 520, 314);
  ctx.fillText('7 Light Colors · SOS · Strobe', 520, 348);

  // Subtle accent bar
  ctx.fillStyle = '#00BFFF';
  ctx.fillRect(520, 378, 86, 4);

  return canvasToBlob(canvas);
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

export interface ScreenshotSpec {
  filename: string;
  label: string;
  tab: 'home' | 'colors' | 'sos' | 'strobe' | 'settings';
  torchOn?: boolean;
  fullScreenPreview?: boolean;
  highlightBrightness?: boolean;
}

export const PLAY_STORE_SCREENSHOT_SPECS: ScreenshotSpec[] = [
  { filename: '01_Home.png', label: 'Home Screen', tab: 'home', torchOn: false },
  { filename: '02_Screen_Torch.png', label: 'Screen Torch ON', tab: 'home', torchOn: true, fullScreenPreview: true },
  { filename: '03_Brightness.png', label: 'Brightness Control', tab: 'home', torchOn: true, highlightBrightness: true },
  { filename: '04_Color_Modes.png', label: 'Color Light Modes', tab: 'colors' },
  { filename: '05_SOS_Mode.png', label: 'SOS Mode', tab: 'sos' },
  { filename: '06_Strobe_Mode.png', label: 'Strobe Mode', tab: 'strobe' },
  { filename: '07_Settings.png', label: 'Settings Screen', tab: 'settings' },
];

export async function renderScreenshotPng(spec: ScreenshotSpec): Promise<Blob> {
  const canvas = document.createElement('canvas');
  canvas.width = 540;
  canvas.height = 960;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D unavailable');

  if (spec.fullScreenPreview) {
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, 540, 960);

    // Floating control dock
    ctx.fillStyle = 'rgba(8,11,18,0.88)';
    drawRoundedRect(ctx, 36, 700, 468, 200, 28);
    ctx.fill();

    // Color swatches
    LIGHT_COLORS.forEach((c, idx) => {
      ctx.fillStyle = c.hex;
      ctx.beginPath();
      ctx.arc(82 + idx * 62, 760, 20, 0, Math.PI * 2);
      ctx.fill();
      if (idx === 0) {
        ctx.strokeStyle = '#DFFF00';
        ctx.lineWidth = 3;
        ctx.stroke();
      }
    });

    ctx.fillStyle = '#DFFF00';
    drawRoundedRect(ctx, 64, 816, 412, 56, 16);
    ctx.fill();
    ctx.fillStyle = '#080B12';
    ctx.font = '700 20px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Turn Off Screen Light (100%)', 270, 851);
    return canvasToBlob(canvas);
  }

  // Dark Premium base
  ctx.fillStyle = '#080B12';
  ctx.fillRect(0, 0, 540, 960);

  // Header
  ctx.textAlign = 'left';
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 28px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('Torch Pro', 36, 68);
  ctx.fillStyle = '#AAB4C5';
  ctx.font = '500 14px "Manrope", system-ui, sans-serif';
  ctx.fillText('Screen Torch · Zero Permissions · Offline', 36, 92);

  if (spec.tab === 'home') {
    const glow = ctx.createRadialGradient(270, 290, 40, 270, 290, 170);
    glow.addColorStop(0, spec.torchOn ? 'rgba(223,255,0,0.45)' : 'rgba(0,191,255,0.12)');
    glow.addColorStop(1, 'rgba(8,11,18,0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(270, 290, 170, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = spec.torchOn ? '#DFFF00' : '#182235';
    ctx.strokeStyle = spec.torchOn ? '#00BFFF' : 'rgba(223,255,0,0.45)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(270, 290, 102, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = spec.torchOn ? '#080B12' : '#DFFF00';
    ctx.font = '800 32px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(spec.torchOn ? 'ON' : 'POWER', 270, 300);

    ctx.fillStyle = spec.torchOn ? '#DFFF00' : '#FFFFFF';
    ctx.font = '700 22px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText(spec.torchOn ? 'Screen Torch ON' : 'Screen Torch OFF', 270, 434);
    ctx.fillStyle = '#AAB4C5';
    ctx.font = '500 15px "Manrope", system-ui, sans-serif';
    ctx.fillText(
      `Pure White · ${spec.highlightBrightness ? '75%' : '100%'} Brightness`,
      270,
      462
    );

    // Brightness Card
    ctx.fillStyle = '#182235';
    drawRoundedRect(ctx, 32, 504, 476, 152, 22);
    ctx.fill();
    if (spec.highlightBrightness) {
      ctx.strokeStyle = '#DFFF00';
      ctx.lineWidth = 2;
      ctx.stroke();
    }
    ctx.textAlign = 'left';
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '600 18px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText('Brightness', 56, 544);
    ctx.textAlign = 'right';
    ctx.fillStyle = '#DFFF00';
    ctx.fillText(spec.highlightBrightness ? '75%' : '100%', 484, 544);

    // Track
    ctx.fillStyle = 'rgba(255,255,255,0.16)';
    drawRoundedRect(ctx, 56, 574, 428, 10, 5);
    ctx.fill();
    ctx.fillStyle = '#DFFF00';
    drawRoundedRect(ctx, 56, 574, spec.highlightBrightness ? 320 : 428, 10, 5);
    ctx.fill();

    // Presets
    const presets = [10, 25, 50, 75, 100];
    presets.forEach((p, idx) => {
      const px = 56 + idx * 88;
      const active = spec.highlightBrightness ? p === 75 : p === 100;
      ctx.fillStyle = active ? '#DFFF00' : '#080B12';
      drawRoundedRect(ctx, px, 602, 74, 34, 10);
      ctx.fill();
      ctx.textAlign = 'center';
      ctx.fillStyle = active ? '#080B12' : '#AAB4C5';
      ctx.font = '600 14px "JetBrains Mono", monospace';
      ctx.fillText(`${p}%`, px + 37, 624);
    });

    // Color card
    ctx.fillStyle = '#182235';
    drawRoundedRect(ctx, 32, 680, 476, 152, 22);
    ctx.fill();
    ctx.textAlign = 'left';
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '600 18px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText('Light Color', 56, 720);
    LIGHT_COLORS.forEach((c, idx) => {
      ctx.fillStyle = c.hex;
      ctx.beginPath();
      ctx.arc(82 + idx * 62, 774, 21, 0, Math.PI * 2);
      ctx.fill();
      if (idx === 0) {
        ctx.strokeStyle = '#DFFF00';
        ctx.lineWidth = 3;
        ctx.stroke();
      }
    });
  } else if (spec.tab === 'colors') {
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 28px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText('Color Light Modes', 36, 156);
    LIGHT_COLORS.forEach((c, idx) => {
      const y = 186 + idx * 90;
      ctx.fillStyle = '#182235';
      drawRoundedRect(ctx, 32, y, 476, 76, 18);
      ctx.fill();
      if (idx === 0) {
        ctx.strokeStyle = '#DFFF00';
        ctx.lineWidth = 2;
        ctx.stroke();
      }
      ctx.fillStyle = c.hex;
      ctx.beginPath();
      ctx.arc(76, y + 38, 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.textAlign = 'left';
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '600 18px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText(c.name, 118, y + 35);
      ctx.fillStyle = '#AAB4C5';
      ctx.font = '400 13px "Manrope", system-ui, sans-serif';
      ctx.fillText(c.description, 118, y + 56);
    });
  } else if (spec.tab === 'sos') {
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 28px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText('SOS Visual Signal', 36, 156);
    ctx.fillStyle = '#182235';
    drawRoundedRect(ctx, 32, 194, 476, 300, 28);
    ctx.fill();
    ctx.fillStyle = '#DFFF00';
    ctx.textAlign = 'center';
    ctx.font = '700 54px "JetBrains Mono", monospace';
    ctx.fillText('··· --- ···', 270, 344);
    ctx.fillStyle = '#AAB4C5';
    ctx.font = '500 16px "Manrope", system-ui, sans-serif';
    ctx.fillText('Standard Morse Timing · Visual Only', 270, 390);
    ctx.fillStyle = '#DFFF00';
    drawRoundedRect(ctx, 32, 540, 476, 64, 18);
    ctx.fill();
    ctx.fillStyle = '#080B12';
    ctx.font = '700 20px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText('Start SOS Signal', 270, 579);
  } else if (spec.tab === 'strobe') {
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 28px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText('Strobe Mode', 36, 156);
    ctx.fillStyle = '#182235';
    drawRoundedRect(ctx, 32, 182, 476, 86, 16);
    ctx.fill();
    ctx.fillStyle = '#DFFF00';
    ctx.font = '600 14px "Manrope", system-ui, sans-serif';
    ctx.fillText('Safety Warning: Flashing lights may affect', 56, 218);
    ctx.fillText('people with photosensitive epilepsy.', 56, 240);

    ctx.fillStyle = '#182235';
    drawRoundedRect(ctx, 32, 294, 476, 230, 28);
    ctx.fill();
    ctx.textAlign = 'center';
    ctx.fillStyle = '#00BFFF';
    ctx.font = '700 52px "JetBrains Mono", monospace';
    ctx.fillText('5 Hz', 270, 420);

    ctx.fillStyle = '#DFFF00';
    drawRoundedRect(ctx, 32, 570, 476, 64, 18);
    ctx.fill();
    ctx.fillStyle = '#080B12';
    ctx.font = '700 20px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText('Start Strobe', 270, 609);
  } else {
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 28px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText('Settings', 36, 156);
    const rows = [
      ['Theme', 'Dark Premium'],
      ['Default Color', 'Pure White'],
      ['Default Brightness', '100%'],
      ['UI Animations', 'Enabled'],
      ['Full-Screen on Power', 'Enabled'],
      ['Permissions Requested', '0 (Zero)'],
      ['App Version', '1.0.0'],
    ];
    rows.forEach(([k, v], idx) => {
      const y = 194 + idx * 78;
      ctx.fillStyle = '#182235';
      drawRoundedRect(ctx, 32, y, 476, 62, 16);
      ctx.fill();
      ctx.textAlign = 'left';
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '600 17px "Manrope", system-ui, sans-serif';
      ctx.fillText(k, 56, y + 38);
      ctx.textAlign = 'right';
      ctx.fillStyle = '#00BFFF';
      ctx.font = '600 15px "JetBrains Mono", monospace';
      ctx.fillText(v, 484, y + 38);
    });
  }

  // Bottom bar
  ctx.fillStyle = '#111827';
  ctx.fillRect(0, 876, 540, 84);
  const tabs = ['Torch', 'Colors', 'SOS', 'Strobe'];
  tabs.forEach((t, idx) => {
    const active =
      (spec.tab === 'home' && idx === 0) ||
      (spec.tab === 'colors' && idx === 1) ||
      (spec.tab === 'sos' && idx === 2) ||
      (spec.tab === 'strobe' && idx === 3);
    ctx.textAlign = 'center';
    ctx.fillStyle = active ? '#DFFF00' : '#AAB4C5';
    ctx.font = `${active ? '700' : '500'} 15px "Plus Jakarta Sans", system-ui, sans-serif`;
    ctx.fillText(t, 67 + idx * 135, 924);
  });

  return canvasToBlob(canvas);
}

export async function downloadAppIcon() {
  const blob = await renderAppIconPng();
  triggerDownload(blob, 'app_icon_512.png');
}

export async function downloadFeatureGraphic() {
  const blob = await renderFeatureGraphicPng();
  triggerDownload(blob, 'feature_graphic_1024x500.png');
}

export async function downloadScreenshot(spec: ScreenshotSpec) {
  const blob = await renderScreenshotPng(spec);
  triggerDownload(blob, spec.filename);
}

export function downloadTextFile(content: string, filename: string) {
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  triggerDownload(blob, filename);
}

export async function downloadFullProjectZip(onProgress?: (msg: string) => void) {
  const zip = new JSZip();
  const root = zip.folder('Torch_Pro_Project');
  if (!root) throw new Error('Could not initialize ZIP archive');

  onProgress?.('Packing Android Kotlin source files...');
  for (const file of ALL_ANDROID_FILES) {
    root.file(`01_Android_Source_Code/${file.path}`, file.content);
  }

  onProgress?.('Packing Play Store docs and build instructions...');
  for (const doc of PLAY_STORE_DOCS) {
    root.file(doc.folderPath, doc.content);
  }

  onProgress?.('Rendering 512×512 app icon...');
  const iconBlob = await renderAppIconPng();
  root.file('05_App_Icon/app_icon_512.png', iconBlob);

  onProgress?.('Rendering 1024×500 feature graphic...');
  const featureBlob = await renderFeatureGraphicPng();
  root.file('06_Feature_Graphic/feature_graphic_1024x500.png', featureBlob);

  onProgress?.('Rendering 7 Play Store preview screenshots...');
  for (const spec of PLAY_STORE_SCREENSHOT_SPECS) {
    const shotBlob = await renderScreenshotPng(spec);
    root.file(`07_Play_Store_Screenshots/${spec.filename}`, shotBlob);
  }

  onProgress?.('Finalizing archive...');
  const zipBlob = await zip.generateAsync({ type: 'blob' });
  triggerDownload(zipBlob, 'Torch_Pro_Project.zip');
  onProgress?.('Complete');
}
