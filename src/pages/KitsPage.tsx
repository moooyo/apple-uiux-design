import React, { useState } from 'react';
import { Check, Copy, Download, Package, Sparkles } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { ComponentCard } from '../components/ComponentCard';
import { SCENE_KITS, type SceneKitItem } from '../data/guidesAndKits';
import { getMetaBySlug, isAppSuite, loadItemBySlug } from '../catalog';
import { buildAppScreenHtml, buildStandaloneHtml } from '../engine/sandboxBuilder';
import { useApp } from '../context/AppContext';
import type { AnyCatalogItem, CatalogMeta } from '../engine/types';

export const KitsPage: React.FC = () => {
  const { lang } = useApp();
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  const flashCopied = (key: string) => {
    setCopiedId(key);
    window.setTimeout(() => {
      setCopiedId((curr) => (curr === key ? null : curr));
    }, 1800);
  };

  const buildKitPromptText = (kit: SceneKitItem, resolvedItems: CatalogMeta[]) => {
    const title = lang === 'zh' ? kit.titleZh : kit.titleEn;
    const assembly = lang === 'zh' ? kit.assemblyPromptZh : kit.assemblyPromptEn;
    const list = resolvedItems
      .map(
        (item, idx) =>
          `${idx + 1}. **${lang === 'zh' ? item.titleZh : item.titleEn}** (\`${item.slug}\`): ${
            lang === 'zh' ? item.summaryZh : item.summaryEn
          }`
      )
      .join('\n');

    return `# Forma Scene Kit — ${title}\n\n## ${
      lang === 'zh' ? '组装指令' : 'Assembly Prompt'
    }\n${assembly}\n\n## ${
      lang === 'zh' ? '包含组件' : 'Included Components'
    }\n${list}\n`;
  };

  const handleCopyKitPrompt = async (kit: SceneKitItem, resolvedItems: CatalogMeta[]) => {
    const text = buildKitPromptText(kit, resolvedItems);
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    flashCopied(`prompt-${kit.id}`);
  };

  const handleDownloadKitZip = async (kit: SceneKitItem, resolvedItems: CatalogMeta[]) => {
    if (downloadingId) return;
    setDownloadingId(kit.id);
    try {
      const [{ default: JSZip }, loadedList] = await Promise.all([
        import('jszip'),
        Promise.all(resolvedItems.map((m) => loadItemBySlug(m.slug))),
      ]);
      const fullItems = loadedList.filter((x): x is AnyCatalogItem => Boolean(x));
      const zip = new JSZip();
      const folder = zip.folder(kit.id) || zip;

      for (const item of fullItems) {
        if (isAppSuite(item)) {
          const sub = folder.folder(item.slug) || folder;
          for (const screen of item.screens) {
            sub.file(
              `${screen.index}-${item.slug}.html`,
              buildAppScreenHtml(item, screen)
            );
          }
        } else {
          folder.file(`${item.slug}.html`, buildStandaloneHtml(item));
        }
      }

      const readme = `${buildKitPromptText(kit, resolvedItems)}\n## How to Use\nOpen any \`.html\` file directly in your browser to preview the standalone 60fps interaction, or paste the Assembly Prompt together with the HTML files into your AI coding assistant.\n`;
      folder.file('ASSEMBLY-PROMPT.md', readme);

      const blob = await zip.generateAsync({ type: 'blob' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `forma-kit-${kit.id}.zip`;
      a.click();
      URL.revokeObjectURL(url);
      flashCopied(`zip-${kit.id}`);
    } finally {
      setDownloadingId(null);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg)] text-[var(--ink)]">
      <Navbar />

      <main className="flex-1 mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8 pt-10 pb-20 space-y-12">
        {/* Hero */}
        <section className="pb-8 border-b border-[var(--hairline)] max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-[var(--surface)] text-[var(--ink-secondary)] border border-[var(--hairline)]">
            <Package className="w-3.5 h-3.5 text-[var(--accent)]" />
            <span>
              {lang === 'zh'
                ? '4 套开箱即用场景组合包 · 100% 免费下载 ZIP'
                : '4 Ready-to-Ship Scene Kits · Free Instant ZIP Download'}
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.03em] leading-[1.12]">
            {lang === 'zh'
              ? '精选场景组合包 Scene Kits'
              : 'Curated Scene Kits'}
          </h1>
          <p className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed">
            {lang === 'zh'
              ? '每一套组合包将 5 个风格、物理弹簧与光学材质高度统一的组件打包为完整场景。一键复制组合提示词，或直接导出包含全部单文件 HTML 源码的 ZIP。'
              : 'Each kit bundles 5 visually cohesive components with unified spring physics and material tokens. Copy the assembly prompt or download a standalone HTML ZIP in one click.'}
          </p>
        </section>

        {/* Scene Kit Sections */}
        <div className="space-y-14">
          {SCENE_KITS.map((kit, kitIdx) => {
            const resolvedItems = kit.slugs
              .map((slug) => getMetaBySlug(slug))
              .filter((x): x is CatalogMeta => Boolean(x));

            const isPromptCopied = copiedId === `prompt-${kit.id}`;
            const isZipCopied = copiedId === `zip-${kit.id}`;
            const isDownloading = downloadingId === kit.id;

            return (
              <section
                key={kit.id}
                className="rounded-[28px] border border-[var(--hairline)] bg-[var(--surface)]/45 p-5 sm:p-7 space-y-6"
              >
                {/* Kit Header */}
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
                  <div className="space-y-2 max-w-2xl">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono-code font-semibold text-[var(--ink-muted)] tabular-nums">
                        0{kitIdx + 1}
                      </span>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[var(--bg)] text-[var(--ink-secondary)] border border-[var(--hairline)]">
                        {lang === 'zh' ? kit.badgeZh : kit.badgeEn}
                      </span>
                    </div>
                    <h2 className="text-2xl font-semibold tracking-[-0.02em] text-[var(--ink)]">
                      {lang === 'zh' ? kit.titleZh : kit.titleEn}
                    </h2>
                    <p className="text-[13.5px] leading-relaxed text-[var(--ink-secondary)]">
                      {lang === 'zh' ? kit.subtitleZh : kit.subtitleEn}
                    </p>
                  </div>

                  {/* Kit Actions */}
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleCopyKitPrompt(kit, resolvedItems)}
                      className="press-tactile inline-flex items-center gap-1.5 h-9 px-4 rounded-full text-xs font-medium border border-[var(--hairline-strong)] bg-[var(--bg)] hover:bg-[var(--surface-hover)] text-[var(--ink)] cursor-pointer"
                    >
                      {isPromptCopied ? (
                        <Check className="w-3.5 h-3.5 text-[var(--accent-green)]" />
                      ) : (
                        <Sparkles className="w-3.5 h-3.5 text-[var(--accent)]" />
                      )}
                      <span>
                        {isPromptCopied
                          ? lang === 'zh'
                            ? '已复制组合提示词'
                            : 'Copied Kit Prompt'
                          : lang === 'zh'
                            ? '复制组合提示词'
                            : 'Copy Kit Prompt'}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDownloadKitZip(kit, resolvedItems)}
                      disabled={isDownloading}
                      className="press-tactile inline-flex items-center gap-1.5 h-9 px-4 rounded-full text-xs font-medium bg-[var(--ink)] text-[var(--bg)] hover:opacity-90 cursor-pointer disabled:opacity-50"
                    >
                      {isZipCopied ? (
                        <Check className="w-3.5 h-3.5 text-[#34c759]" />
                      ) : (
                        <Download className="w-3.5 h-3.5" />
                      )}
                      <span>
                        {isDownloading
                          ? lang === 'zh'
                            ? '打包 ZIP 中…'
                            : 'Building ZIP…'
                          : isZipCopied
                            ? lang === 'zh'
                              ? 'ZIP 已开始下载'
                              : 'ZIP Downloaded'
                            : lang === 'zh'
                              ? '下载组合包 ZIP'
                              : 'Download Kit ZIP'}
                      </span>
                    </button>
                  </div>
                </div>

                {/* Assembly Prompt Preview Pill */}
                <div className="p-3.5 rounded-2xl bg-[var(--bg)] border border-[var(--hairline)] flex items-start gap-3">
                  <Copy className="w-3.5 h-3.5 text-[var(--ink-muted)] mt-0.5 shrink-0" />
                  <p className="text-xs leading-relaxed text-[var(--ink-secondary)]">
                    <span className="font-semibold text-[var(--ink)] mr-1.5">
                      {lang === 'zh' ? '场景串联提示：' : 'Assembly brief:'}
                    </span>
                    {lang === 'zh' ? kit.assemblyPromptZh : kit.assemblyPromptEn}
                  </p>
                </div>

                {/* 5-Card Horizontal Preview Strip */}
                <div className="overflow-x-auto pb-2 -mx-1 px-1">
                  <div className="grid grid-cols-5 gap-4 min-w-[1060px] xl:min-w-0">
                    {resolvedItems.map((item) => (
                      <ComponentCard key={item.slug} item={item} />
                    ))}
                  </div>
                </div>
              </section>
            );
          })}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default KitsPage;
