import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  Check,
  ChevronDown,
  Copy,
  Layers,
  Sparkles,
  Wand2,
} from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { DESIGN_GUIDES, type DesignGuideItem } from '../data/guidesAndKits';
import { useApp } from '../context/AppContext';

type CategoryFilter = 'all' | 'case' | 'essay' | 'skill';
type TopicFilter = 'all' | DesignGuideItem['topic'];

const CATEGORIES: { id: CategoryFilter; labelZh: string; labelEn: string }[] = [
  { id: 'all', labelZh: '全部指南', labelEn: 'All Guides' },
  { id: 'case', labelZh: '案例拆解', labelEn: 'Case Studies' },
  { id: 'essay', labelZh: '深度规范', labelEn: 'Deep Specs' },
  { id: 'skill', labelZh: 'AI 文档与技巧', labelEn: 'AI Docs & Tips' },
];

const TOPICS: { id: TopicFilter; labelZh: string; labelEn: string }[] = [
  { id: 'all', labelZh: '全部主题', labelEn: 'All Topics' },
  { id: 'UI/UX', labelZh: 'UI/UX', labelEn: 'UI/UX' },
  { id: 'UI Motion', labelZh: 'UI Motion', labelEn: 'UI Motion' },
  { id: 'Logo', labelZh: 'Logo', labelEn: 'Logo' },
  { id: 'Brand VI', labelZh: 'Brand VI', labelEn: 'Brand VI' },
];

const POSTER_THEMES: Record<string, { bg: string; ink: string; subtle: string; accent: string }> = {
  'color-90-8-2': {
    bg: 'linear-gradient(135deg, #ffffff 0%, #f2f2f7 100%)',
    ink: '#111111',
    subtle: '#6e6e73',
    accent: '#0088ff',
  },
  'spring-240ms': {
    bg: 'linear-gradient(135deg, #0b0b0f 0%, #17171c 100%)',
    ink: '#f5f5f7',
    subtle: '#a1a1a6',
    accent: '#0091ff',
  },
  'concentric-r-p': {
    bg: 'linear-gradient(135deg, #f5f5f7 0%, #e9eaee 100%)',
    ink: '#111111',
    subtle: '#6e6e73',
    accent: '#0088ff',
  },
  'press-097': {
    bg: 'linear-gradient(135deg, #111114 0%, #1e1e24 100%)',
    ink: '#f5f5f7',
    subtle: '#a1a1a6',
    accent: '#34c759',
  },
  'webgl2-sdf': {
    bg: 'linear-gradient(135deg, #070b14 0%, #121c2f 100%)',
    ink: '#f5f5f7',
    subtle: '#94a3b8',
    accent: '#0091ff',
  },
  'uiux-130-terms': {
    bg: 'linear-gradient(135deg, #fafafa 0%, #f0f2f5 100%)',
    ink: '#111111',
    subtle: '#6e6e73',
    accent: '#0088ff',
  },
  'stroke-1-1': {
    bg: 'linear-gradient(135deg, #f8f8fa 0%, #ededf2 100%)',
    ink: '#111111',
    subtle: '#6e6e73',
    accent: '#111111',
  },
  'brand-vi-mono': {
    bg: 'linear-gradient(135deg, #050507 0%, #141416 100%)',
    ink: '#f5f5f7',
    subtle: '#a1a1a6',
    accent: '#a1a1a6',
  },
};

export const SpecPage: React.FC = () => {
  const { lang } = useApp();
  const [category, setCategory] = useState<CategoryFilter>('all');
  const [topic, setTopic] = useState<TopicFilter>('all');
  const [expandedIds, setExpandedIds] = useState<string[]>(() => [
    DESIGN_GUIDES[0]?.id || '',
    DESIGN_GUIDES[1]?.id || '',
  ]);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredGuides = useMemo(() => {
    return DESIGN_GUIDES.filter((g) => {
      if (category !== 'all' && g.category !== category) return false;
      if (topic !== 'all' && g.topic !== topic) return false;
      return true;
    });
  }, [category, topic]);

  const categoryCounts = useMemo(() => {
    const map: Record<CategoryFilter, number> = {
      all: DESIGN_GUIDES.length,
      case: 0,
      essay: 0,
      skill: 0,
    };
    for (const g of DESIGN_GUIDES) {
      map[g.category]++;
    }
    return map;
  }, []);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const copyPrompt = async (id: string, prompt: string) => {
    try {
      await navigator.clipboard.writeText(prompt);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = prompt;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopiedId(id);
    window.setTimeout(() => {
      setCopiedId((curr) => (curr === id ? null : curr));
    }, 1800);
  };

  const copyAllVisiblePrompts = () => {
    const bundle = filteredGuides
      .map(
        (g) =>
          `## ${g.metric} — ${lang === 'zh' ? g.titleZh : g.titleEn}\n${g.aiPrompt}`
      )
      .join('\n\n');
    copyPrompt('all-prompts', bundle);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg)] text-[var(--ink)]">
      <Navbar />

      <main className="flex-1 mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8 pt-10 pb-20">
        {/* Editorial Hero */}
        <section className="pb-10 border-b border-[var(--hairline)] flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-[var(--surface)] text-[var(--ink-secondary)] border border-[var(--hairline)]">
              <BookOpen className="w-3.5 h-3.5 text-[var(--accent)]" />
              <span>
                {lang === 'zh'
                  ? '开放式 AI 设计规范 · 零门槛复制'
                  : 'Open AI Design Specification · Copy Directly'}
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.03em] leading-[1.12]">
              {lang === 'zh'
                ? 'Apple 级视觉工艺与 AI 提示词规范'
                : 'Apple-Grade Craft & AI Prompt Specification'}
            </h1>
            <p className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed">
              {lang === 'zh'
                ? '把模糊的“高级感”拆解为可量化、可验证的工程指标——色彩比例、阻尼弹簧、同心圆角、按压景深与 WebGL2 光学折射。每条规范都附带一键复制给 AI 的精准指令。'
                : 'Distill taste into verifiable engineering metrics: color restraint ratios, damped spring settle windows, concentric geometry, tactile press depth, and WebGL2 refraction.'}
            </p>
          </div>

          <button
            type="button"
            onClick={copyAllVisiblePrompts}
            className="press-tactile self-start lg:self-end inline-flex items-center gap-2 h-10 px-4 rounded-full text-xs font-medium bg-[var(--ink)] text-[var(--bg)] hover:opacity-90 cursor-pointer shrink-0"
          >
            {copiedId === 'all-prompts' ? (
              <Check className="w-4 h-4 text-[var(--apple-green)]" />
            ) : (
              <Wand2 className="w-4 h-4" />
            )}
            <span>
              {copiedId === 'all-prompts'
                ? lang === 'zh'
                  ? '已复制全部规范给 AI'
                  : 'Copied All Rules'
                : lang === 'zh'
                  ? `一键复制当前 ${filteredGuides.length} 条规范给 AI`
                  : `Copy All ${filteredGuides.length} Specs for AI`}
            </span>
          </button>
        </section>

        {/* Sidebar + Metric Poster Grid */}
        <div className="pt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Category & Topic Sidebar */}
          <aside className="lg:col-span-3 lg:sticky lg:top-20 space-y-6">
            <div className="space-y-2">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)] px-2">
                {lang === 'zh' ? '指南分类' : 'Categories'}
              </div>
              <nav className="flex flex-wrap lg:flex-col gap-1">
                {CATEGORIES.map((cat) => {
                  const active = category === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setCategory(cat.id)}
                      className={`press-tactile flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-xs font-medium cursor-pointer transition-colors ${
                        active
                          ? 'bg-[var(--ink)] text-[var(--bg)]'
                          : 'bg-[var(--surface)]/70 lg:bg-transparent text-[var(--ink-secondary)] hover:text-[var(--ink)] hover:bg-[var(--surface)]'
                      }`}
                    >
                      <span>{lang === 'zh' ? cat.labelZh : cat.labelEn}</span>
                      <span
                        className={`text-[11px] font-mono-code tabular-nums ${
                          active ? 'opacity-80' : 'text-[var(--ink-muted)]'
                        }`}
                      >
                        {categoryCounts[cat.id]}
                      </span>
                    </button>
                  );
                })}
              </nav>
            </div>

            <div className="space-y-2 pt-2 border-t border-[var(--hairline)]">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)] px-2">
                {lang === 'zh' ? '专业主题' : 'Topics'}
              </div>
              <div className="flex flex-wrap gap-1.5 px-1">
                {TOPICS.map((t) => {
                  const active = topic === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setTopic(t.id)}
                      className={`press-tactile px-3 py-1.5 rounded-full text-xs font-medium border cursor-pointer ${
                        active
                          ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                          : 'border-[var(--hairline)] bg-[var(--surface)] text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                      }`}
                    >
                      {lang === 'zh' ? t.labelZh : t.labelEn}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="hidden lg:block p-4 rounded-2xl border border-[var(--hairline)] bg-[var(--surface)]/65 space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--ink)]">
                <Layers className="w-3.5 h-3.5 text-[var(--accent)]" />
                <span>{lang === 'zh' ? '如何使用这些指标？' : 'How to use'}</span>
              </div>
              <p className="text-xs leading-relaxed text-[var(--ink-secondary)]">
                {lang === 'zh'
                  ? '点击任意海报卡片的「复制给 AI」，即可将精确数值约束注入 Cursor、Claude Code 或 v0 系统提示词中，告别泛泛而谈。'
                  : 'Click "Copy for AI" on any poster card to inject exact numerical constraints directly into Cursor, Claude Code, or your design system prompt.'}
              </p>
            </div>
          </aside>

          {/* Right Poster Cards Grid */}
          <div className="lg:col-span-9">
            {filteredGuides.length === 0 ? (
              <div className="p-12 rounded-3xl border border-[var(--hairline)] bg-[var(--surface)]/50 text-center space-y-2">
                <p className="text-sm font-medium text-[var(--ink)]">
                  {lang === 'zh' ? '当前筛选组合下暂无指南' : 'No guides match these filters'}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setCategory('all');
                    setTopic('all');
                  }}
                  className="press-tactile mt-2 inline-flex items-center px-4 py-1.5 rounded-full text-xs font-medium bg-[var(--ink)] text-[var(--bg)] cursor-pointer"
                >
                  {lang === 'zh' ? '重置筛选' : 'Reset filters'}
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredGuides.map((guide) => {
                  const poster = POSTER_THEMES[guide.id] || POSTER_THEMES['color-90-8-2'];
                  const expanded = expandedIds.includes(guide.id);
                  const copied = copiedId === guide.id;
                  const rules = lang === 'zh' ? guide.rulesZh : guide.rulesEn;

                  return (
                    <article
                      key={guide.id}
                      className="rounded-[24px] border border-[var(--hairline)] bg-[var(--bg)] overflow-hidden flex flex-col transition-shadow duration-200 hover:shadow-[var(--shadow-card-hover)]"
                      style={{ boxShadow: 'var(--shadow-card)' }}
                    >
                      {/* Bold Typographic Metric Poster Header */}
                      <div
                        className="relative p-6 pb-5 flex flex-col justify-between min-h-[168px] border-b border-[var(--hairline)]"
                        style={{ background: poster.bg, color: poster.ink }}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium border"
                            style={{
                              borderColor:
                                poster.ink === '#111111'
                                  ? 'rgba(0,0,0,0.1)'
                                  : 'rgba(255,255,255,0.16)',
                              backgroundColor:
                                poster.ink === '#111111'
                                  ? 'rgba(255,255,255,0.7)'
                                  : 'rgba(255,255,255,0.08)',
                            }}
                          >
                            {guide.topic}
                          </span>
                          <span
                            className="text-[11px] font-mono-code uppercase tracking-wider"
                            style={{ color: poster.subtle }}
                          >
                            {guide.category === 'case'
                              ? lang === 'zh'
                                ? '案例拆解'
                                : 'Case'
                              : guide.category === 'essay'
                                ? lang === 'zh'
                                  ? '深度规范'
                                  : 'Spec'
                                : lang === 'zh'
                                  ? 'AI 技巧'
                                  : 'AI Skill'}
                          </span>
                        </div>

                        <div className="mt-4 flex items-baseline justify-between gap-3">
                          <div className="text-5xl sm:text-[56px] font-semibold tracking-[-0.04em] leading-none font-mono-code tabular-nums">
                            {guide.metric}
                          </div>
                          <div
                            className="text-xs font-medium text-right"
                            style={{ color: poster.subtle }}
                          >
                            {lang === 'zh' ? guide.metricUnitZh : guide.metricUnitEn}
                          </div>
                        </div>
                      </div>

                      {/* Card Body */}
                      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                        <div className="space-y-2">
                          <h2 className="text-base font-semibold tracking-[-0.015em] text-[var(--ink)]">
                            {lang === 'zh' ? guide.titleZh : guide.titleEn}
                          </h2>
                          <p className="text-[13px] leading-relaxed text-[var(--ink-secondary)]">
                            {lang === 'zh' ? guide.summaryZh : guide.summaryEn}
                          </p>
                        </div>

                        {/* Expandable Engineering Rules */}
                        <div className="space-y-3">
                          <button
                            type="button"
                            onClick={() => toggleExpand(guide.id)}
                            className="w-full flex items-center justify-between py-2 px-3 rounded-xl bg-[var(--surface)] hover:bg-[var(--surface-hover)] text-xs font-medium text-[var(--ink)] cursor-pointer transition-colors"
                          >
                            <span>
                              {lang === 'zh'
                                ? `工程执行细则 (${rules.length} 条)`
                                : `Engineering Rules (${rules.length})`}
                            </span>
                            <ChevronDown
                              className={`w-4 h-4 text-[var(--ink-secondary)] transition-transform duration-200 ${
                                expanded ? 'rotate-180' : ''
                              }`}
                            />
                          </button>

                          {expanded && (
                            <ul className="space-y-2 px-1 text-xs text-[var(--ink-secondary)]">
                              {rules.map((rule, idx) => (
                                <li key={idx} className="flex items-start gap-2 leading-relaxed">
                                  <span className="font-mono-code text-[10px] font-semibold text-[var(--accent)] mt-0.5 tabular-nums">
                                    0{idx + 1}
                                  </span>
                                  <span>{rule}</span>
                                </li>
                              ))}
                            </ul>
                          )}

                          {/* Copy for AI Action */}
                          <div className="pt-1 flex items-center justify-between gap-2 border-t border-[var(--hairline)]">
                            <span className="text-[11px] text-[var(--ink-muted)] truncate font-mono-code">
                              {guide.aiPrompt.slice(0, 42)}…
                            </span>
                            <button
                              type="button"
                              onClick={() => copyPrompt(guide.id, guide.aiPrompt)}
                              className="press-tactile shrink-0 inline-flex items-center gap-1.5 h-8 px-3.5 rounded-full text-xs font-medium bg-[var(--ink)] text-[var(--bg)] hover:opacity-90 cursor-pointer"
                            >
                              {copied ? (
                                <>
                                  <Check className="w-3.5 h-3.5 text-[var(--apple-green)]" />
                                  <span>{lang === 'zh' ? '已复制' : 'Copied'}</span>
                                </>
                              ) : (
                                <>
                                  <Sparkles className="w-3.5 h-3.5" />
                                  <span>{lang === 'zh' ? '复制给 AI' : 'Copy for AI'}</span>
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default SpecPage;
