import { useMemo, useState } from 'react';
import { Check, Copy, Download, FileCode2, Search } from 'lucide-react';
import { ALL_ANDROID_FILES } from '../data/playStoreDocs';
import { downloadTextFile } from '../utils/exportAssets';

const CATEGORIES = [
  'All',
  'Gradle & Signing',
  'Manifest & Resources',
  'Core Kotlin',
  'Compose UI',
  'Tests',
] as const;

export function AndroidCodeExplorer() {
  const [selectedPath, setSelectedPath] = useState(
    'app/src/main/AndroidManifest.xml'
  );
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('All');
  const [copied, setCopied] = useState(false);

  const filteredFiles = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_ANDROID_FILES.filter((file) => {
      const catMatch = category === 'All' || file.category === category;
      const textMatch =
        !q ||
        file.path.toLowerCase().includes(q) ||
        file.content.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [query, category]);

  const activeFile = useMemo(
    () =>
      ALL_ANDROID_FILES.find((f) => f.path === selectedPath) ??
      filteredFiles[0] ??
      ALL_ANDROID_FILES[0],
    [selectedPath, filteredFiles]
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeFile.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard blocked in restricted context
    }
  };

  return (
    <section className="max-w-7xl mx-auto px-6 py-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-white/10">
        <div>
          <p className="text-xs text-[#00BFFF] font-medium mb-2">
            Torch_Pro_Project / 01_Android_Source_Code
          </p>
          <h2 className="font-display font-bold text-3xl text-white tracking-tight text-balance">
            Native Android Kotlin & Jetpack Compose Source
          </h2>
          <p className="text-sm text-[#AAB4C5] mt-2 max-w-2xl">
            Complete Android Studio project targeting SDK 35 with minimum SDK 26 (Android 8.0),
            zero runtime permissions, private local preferences, and unit plus instrumentation tests.
          </p>
        </div>
        <div className="text-sm text-[#AAB4C5] font-mono tabular-nums whitespace-nowrap shrink-0">
          {ALL_ANDROID_FILES.length} source files
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4 py-6">
        <div className="flex items-center gap-1 p-1 rounded-xl bg-[#111827] border border-white/10 overflow-x-auto">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                category === cat
                  ? 'bg-[#DFFF00] text-[#080B12] font-semibold'
                  : 'text-[#AAB4C5] hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <label className="relative flex items-center w-full sm:w-72">
          <Search className="w-4 h-4 text-[#AAB4C5] absolute left-3.5 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter files or symbols..."
            className="w-full h-10 pl-10 pr-4 rounded-xl bg-[#111827] border border-white/10 text-sm text-white placeholder:text-[#AAB4C5]/60 focus:outline-none focus:border-[#00BFFF]"
          />
        </label>
      </div>

      {/* Explorer Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 rounded-2xl overflow-hidden border border-white/10 bg-[#111827]">
        {/* File list */}
        <aside className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-white/10 max-h-[620px] overflow-y-auto thin-scroll">
          {filteredFiles.length === 0 ? (
            <div className="p-6 text-sm text-[#AAB4C5]">No files match your filter.</div>
          ) : (
            filteredFiles.map((file) => {
              const selected = activeFile.path === file.path;
              const name = file.path.split('/').pop() ?? file.path;
              const dir = file.path.includes('/')
                ? file.path.slice(0, file.path.lastIndexOf('/'))
                : 'root';
              return (
                <button
                  key={file.path}
                  type="button"
                  onClick={() => setSelectedPath(file.path)}
                  className={`w-full text-left px-4 py-3 border-b border-white/5 flex items-start gap-3 transition-colors cursor-pointer ${
                    selected
                      ? 'bg-[#182235] text-[#DFFF00]'
                      : 'text-white hover:bg-white/[0.03]'
                  }`}
                >
                  <FileCode2
                    className={`w-4 h-4 mt-0.5 shrink-0 ${
                      selected ? 'text-[#DFFF00]' : 'text-[#00BFFF]/70'
                    }`}
                  />
                  <div className="min-w-0">
                    <div className="font-mono text-xs font-medium truncate">{name}</div>
                    <div className="font-mono text-[10px] text-[#AAB4C5] truncate mt-0.5">
                      {dir}
                    </div>
                  </div>
                </button>
              );
            })
          )}
        </aside>

        {/* Code Pane */}
        <div className="lg:col-span-8 flex flex-col min-w-0">
          <div className="px-5 py-3.5 bg-[#080B12] border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="font-mono text-xs text-white truncate">{activeFile.path}</div>
              <div className="text-[11px] text-[#AAB4C5] mt-0.5 font-mono tabular-nums">
                {activeFile.category} · {activeFile.content.split('\n').length} lines
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleCopy}
                className="px-3 py-1.5 rounded-lg bg-[#182235] text-white text-xs font-medium hover:bg-white/15 flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
              >
                {copied ? (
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
                    activeFile.content,
                    activeFile.path.split('/').pop() ?? 'file.txt'
                  )
                }
                className="px-3 py-1.5 rounded-lg bg-[#DFFF00] text-[#080B12] text-xs font-semibold hover:brightness-95 flex items-center gap-1.5 transition cursor-pointer whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5" />
                Download File
              </button>
            </div>
          </div>

          <pre className="p-5 overflow-auto thin-scroll max-h-[560px] text-[12.5px] leading-relaxed font-mono text-[#E6ECF5] bg-[#080B12]/70">
            <code>{activeFile.content}</code>
          </pre>
        </div>
      </div>
    </section>
  );
}
