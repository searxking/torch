import { useState } from 'react';
import { Check, Copy, Download, Image as ImageIcon } from 'lucide-react';
import { APP_IDENTITY } from '../data/torchConstants';
import { PLAY_STORE_DOCS } from '../data/playStoreDocs';
import {
  PLAY_STORE_SCREENSHOT_SPECS,
  downloadAppIcon,
  downloadFeatureGraphic,
  downloadScreenshot,
  downloadTextFile,
} from '../utils/exportAssets';

export function PlayStoreKit() {
  const [selectedDocId, setSelectedDocId] = useState(PLAY_STORE_DOCS[0].id);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [exportNote, setExportNote] = useState<string | null>(null);

  const activeDoc =
    PLAY_STORE_DOCS.find((d) => d.id === selectedDocId) ?? PLAY_STORE_DOCS[0];

  const handleCopyDoc = async () => {
    try {
      await navigator.clipboard.writeText(activeDoc.content);
      setCopiedId(activeDoc.id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Clipboard blocked
    }
  };

  const runAssetExport = async (label: string, fn: () => Promise<void>) => {
    try {
      setExportNote(`Exporting ${label}...`);
      await fn();
      setExportNote(`Downloaded ${label}`);
      setTimeout(() => setExportNote(null), 2600);
    } catch {
      setExportNote(`Could not export ${label}`);
    }
  };

  return (
    <section className="max-w-7xl mx-auto px-6 py-10 space-y-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-white/10">
        <div>
          <p className="text-xs text-[#00BFFF] font-medium mb-2">
            Google Play Console Submission Kit
          </p>
          <h2 className="font-display font-bold text-3xl text-white tracking-tight text-balance">
            Store Graphics, Listing Copy & Signing Docs
          </h2>
          <p className="text-sm text-[#AAB4C5] mt-2 max-w-2xl">
            Every graphic and policy declaration reflects the real zero-permission Screen Torch
            edition — no camera LED or emergency-service overclaims.
          </p>
        </div>
        {exportNote && (
          <div className="text-xs font-mono text-[#DFFF00] whitespace-nowrap">{exportNote}</div>
        )}
      </div>

      {/* App Icon & Feature Graphic */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-4 rounded-2xl bg-[#111827] border border-white/10 p-6 flex flex-col justify-between gap-6">
          <div>
            <div className="flex items-center justify-between gap-2 mb-4">
              <h3 className="font-display font-bold text-lg text-white">App Icon</h3>
              <span className="font-mono tabular-nums text-xs text-[#AAB4C5]">512 × 512 PNG</span>
            </div>
            <div className="aspect-square max-w-[260px] mx-auto rounded-3xl overflow-hidden border border-white/15 bg-[#080B12] flex items-center justify-center">
              <img
                src={APP_IDENTITY.iconAssetUrl}
                alt="Torch Pro 512x512 app icon"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <p className="text-xs text-[#AAB4C5] mt-4 leading-relaxed">
              Black background with neon yellow flashlight beam and electric blue rim highlights.
              Includes adaptive vector XMLs in the Android project.
            </p>
          </div>
          <button
            type="button"
            onClick={() => runAssetExport('app_icon_512.png', downloadAppIcon)}
            className="w-full min-h-[44px] rounded-xl bg-[#DFFF00] text-[#080B12] font-display font-bold text-xs flex items-center justify-center gap-2 hover:brightness-95 transition cursor-pointer"
          >
            <Download className="w-4 h-4" />
            Download 512 × 512 PNG
          </button>
        </div>

        <div className="lg:col-span-8 rounded-2xl bg-[#111827] border border-white/10 p-6 flex flex-col justify-between gap-6">
          <div>
            <div className="flex items-center justify-between gap-2 mb-4">
              <h3 className="font-display font-bold text-lg text-white">Feature Graphic</h3>
              <span className="font-mono tabular-nums text-xs text-[#AAB4C5]">1024 × 500 PNG</span>
            </div>
            <div className="relative rounded-2xl overflow-hidden border border-white/15 bg-[#080B12] aspect-[1024/500]">
              <img
                src={APP_IDENTITY.featureGraphicUrl}
                alt="Torch Pro feature graphic banner"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#080B12]/70 to-[#080B12]/95 flex items-center justify-end px-8 sm:px-12">
                <div className="max-w-[52%] text-left">
                  <div className="text-[11px] font-display font-bold tracking-wider text-[#DFFF00]">
                    PROFESSIONAL SCREEN TORCH
                  </div>
                  <div className="font-display font-extrabold text-3xl sm:text-5xl text-white mt-1 leading-none">
                    Torch Pro
                  </div>
                  <div className="text-xs sm:text-sm text-[#AAB4C5] mt-3 leading-snug">
                    Zero Permissions · 100% Offline · 7 Light Colors · SOS & Strobe
                  </div>
                  <div className="w-16 h-1 bg-[#00BFFF] mt-4" />
                </div>
              </div>
            </div>
            <p className="text-xs text-[#AAB4C5] mt-4">
              Exported PNG composites the brand typography directly onto the studio artwork at
              exact Google Play dimensions (1024 × 500).
            </p>
          </div>
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() =>
                runAssetExport('feature_graphic_1024x500.png', downloadFeatureGraphic)
              }
              className="px-6 min-h-[44px] rounded-xl bg-[#DFFF00] text-[#080B12] font-display font-bold text-xs flex items-center justify-center gap-2 hover:brightness-95 transition cursor-pointer whitespace-nowrap"
            >
              <Download className="w-4 h-4" />
              Download 1024 × 500 PNG
            </button>
          </div>
        </div>
      </div>

      {/* 7 Exportable Screenshots */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h3 className="font-display font-bold text-xl text-white">
              Play Store Screenshots (Preview Renders)
            </h3>
            <p className="text-xs text-[#AAB4C5] mt-1">
              Exported at 9:16 from the live Screen Torch UI design. For final Play Store rollout,
              you can also capture directly from your Android device or emulator after Gradle build.
            </p>
          </div>
          <span className="font-mono tabular-nums text-xs text-[#AAB4C5]">7 PNG files</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3">
          {PLAY_STORE_SCREENSHOT_SPECS.map((spec) => (
            <button
              key={spec.filename}
              type="button"
              onClick={() => runAssetExport(spec.filename, () => downloadScreenshot(spec))}
              className="group text-left rounded-2xl bg-[#111827] border border-white/10 hover:border-[#DFFF00] p-3.5 transition-colors cursor-pointer flex flex-col justify-between gap-3"
            >
              <div className="flex items-center justify-between text-[#00BFFF]">
                <ImageIcon className="w-4 h-4" />
                <Download className="w-3.5 h-3.5 text-[#AAB4C5] group-hover:text-[#DFFF00]" />
              </div>
              <div>
                <div className="text-xs font-semibold text-white leading-snug">{spec.label}</div>
                <div className="font-mono text-[10px] text-[#AAB4C5] truncate mt-1">
                  {spec.filename}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Docs Reader */}
      <div className="grid grid-cols-1 lg:grid-cols-12 rounded-2xl overflow-hidden border border-white/10 bg-[#111827]">
        <aside className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-white/10">
          {PLAY_STORE_DOCS.map((doc) => {
            const active = doc.id === activeDoc.id;
            return (
              <button
                key={doc.id}
                type="button"
                onClick={() => setSelectedDocId(doc.id)}
                className={`w-full text-left px-4 py-3.5 border-b border-white/5 transition-colors cursor-pointer ${
                  active ? 'bg-[#182235] text-[#DFFF00]' : 'text-white hover:bg-white/[0.03]'
                }`}
              >
                <div className="text-sm font-semibold">{doc.title}</div>
                <div className="font-mono text-[11px] text-[#AAB4C5] truncate mt-0.5">
                  {doc.folderPath}
                </div>
              </button>
            );
          })}
        </aside>

        <div className="lg:col-span-8 flex flex-col min-w-0">
          <div className="px-5 py-3.5 bg-[#080B12] border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="text-sm font-semibold text-white">{activeDoc.title}</div>
              <div className="font-mono text-[11px] text-[#AAB4C5] truncate">
                Torch_Pro_Project/{activeDoc.folderPath}
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleCopyDoc}
                className="px-3 py-1.5 rounded-lg bg-[#182235] text-white text-xs font-medium hover:bg-white/15 flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                {copiedId === activeDoc.id ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#DFFF00]" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Copy
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() =>
                  downloadTextFile(
                    activeDoc.content,
                    activeDoc.folderPath.split('/').pop() ?? 'document.txt'
                  )
                }
                className="px-3 py-1.5 rounded-lg bg-[#DFFF00] text-[#080B12] text-xs font-semibold hover:brightness-95 flex items-center gap-1.5 transition cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                Download .txt
              </button>
            </div>
          </div>
          <pre className="p-6 text-sm leading-relaxed text-[#E6ECF5] whitespace-pre-wrap font-sans bg-[#080B12]/60 overflow-auto max-h-[520px] thin-scroll">
            {activeDoc.content}
          </pre>
        </div>
      </div>
    </section>
  );
}
