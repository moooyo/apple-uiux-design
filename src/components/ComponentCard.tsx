import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, Layers } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getCachedItemBySlug, loadItemBySlug, preloadItemBySlug } from '../catalog';
import type { AnyCatalogItem, CatalogMeta } from '../engine/types';
import { isAppSuiteMeta } from '../engine/types';
import { SandboxFrame } from './SandboxFrame';

export interface ComponentCardProps {
  item: CatalogMeta | AnyCatalogItem;
  className?: string;
}

function isFullItem(item: CatalogMeta | AnyCatalogItem): item is AnyCatalogItem {
  return 'html' in item || 'screens' in item;
}

export const ComponentCard: React.FC<ComponentCardProps> = ({ item, className = '' }) => {
  const { lang, isBookmarked, toggleBookmark } = useApp();
  const cardRef = useRef<HTMLDivElement | null>(null);
  const hoverTimerRef = useRef<number | null>(null);

  const [coverFailed, setCoverFailed] = useState(false);
  const [coverLoaded, setCoverLoaded] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [liveMounted, setLiveMounted] = useState(false);
  const [loadedFullItem, setLoadedFullItem] = useState<AnyCatalogItem | undefined>(() =>
    isFullItem(item) ? item : getCachedItemBySlug(item.slug)
  );

  const suite = isAppSuiteMeta(item);
  const bookmarked = isBookmarked(item.slug);
  const isDarkStage = item.defaultStageTheme === 'dark';

  // Reset cover & lazy item state if slug changes
  useEffect(() => {
    setCoverFailed(false);
    setCoverLoaded(false);
    setIsHovered(false);
    setLiveMounted(false);
    setLoadedFullItem(isFullItem(item) ? item : getCachedItemBySlug(item.slug));
  }, [item]);

  // IntersectionObserver for graceful live fallback when cover image is missing
  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setIsVisible(entry.isIntersecting);
        }
      },
      { rootMargin: '120px 0px', threshold: 0.01 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Cleanup hover intent timer on unmount
  useEffect(() => {
    return () => {
      if (hoverTimerRef.current !== null) {
        window.clearTimeout(hoverTimerRef.current);
      }
    };
  }, []);

  const handlePointerEnter = () => {
    setIsHovered(true);
    preloadItemBySlug(item.slug);
    if (hoverTimerRef.current !== null) {
      window.clearTimeout(hoverTimerRef.current);
    }
    hoverTimerRef.current = window.setTimeout(() => {
      setLiveMounted(true);
    }, 65);
  };

  const handlePointerLeave = () => {
    setIsHovered(false);
    if (hoverTimerRef.current !== null) {
      window.clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
    // Keep mounted briefly during opacity fade-out, then unmount if poster is healthy
    hoverTimerRef.current = window.setTimeout(() => {
      setLiveMounted(false);
    }, 260);
  };

  const shouldRenderSandbox = (coverFailed && isVisible) || liveMounted;

  // Lazily fetch the single catalog chunk only when live preview is actually needed
  useEffect(() => {
    if (!shouldRenderSandbox || loadedFullItem) return;
    let cancelled = false;
    loadItemBySlug(item.slug).then((loaded) => {
      if (!cancelled && loaded) {
        setLoadedFullItem(loaded);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [shouldRenderSandbox, loadedFullItem, item.slug]);

  const showSandboxOpaque = (coverFailed || isHovered) && Boolean(loadedFullItem);

  const title = lang === 'zh' ? item.titleZh : item.titleEn;
  const primaryTags = item.tags.slice(0, 2);
  const subtitle = suite
    ? `${lang === 'zh' ? 'App 套系' : 'App Suite'}${primaryTags.length ? ` · ${primaryTags.join(' · ')}` : ''}`
    : primaryTags.join(' · ');

  return (
    <div
      ref={cardRef}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      className={['group flex flex-col', className].join(' ')}
    >
      <Link
        to={`/design/${item.slug}`}
        className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-[20px]"
      >
        {/* 16:10 Optical Stage */}
        <div
          className={[
            'forma-card-stage relative aspect-[16/10] w-full overflow-hidden rounded-[20px]',
            isDarkStage ? 'bg-[#050507]' : 'bg-[#efeff4]',
          ].join(' ')}
        >
          {/* Instant WebP Cover Poster */}
          {!coverFailed && (
            <img
              src={`/covers/${item.slug}.webp`}
              alt={title}
              loading="lazy"
              decoding="async"
              onLoad={() => setCoverLoaded(true)}
              onError={() => setCoverFailed(true)}
              className={[
                'absolute inset-0 w-full h-full object-cover transition-opacity duration-300',
                coverLoaded ? 'opacity-100' : 'opacity-0',
              ].join(' ')}
            />
          )}

          {/* Subtle shimmer placeholder while loading cover or live fallback */}
          {!coverLoaded && !shouldRenderSandbox && (
            <div
              className={[
                'absolute inset-0',
                isDarkStage
                  ? 'bg-gradient-to-br from-[#0e0e11] via-[#141418] to-[#08080a]'
                  : 'bg-gradient-to-br from-[#f6f6f9] via-[#efeff4] to-[#e8e8ee]',
              ].join(' ')}
            />
          )}

          {/* Live 60fps Sandbox (hover crossfade OR visible fallback when cover unavailable) */}
          {shouldRenderSandbox && loadedFullItem && (
            <div
              className={[
                'pointer-events-none absolute inset-0 transition-opacity duration-300',
                showSandboxOpaque ? 'opacity-100' : 'opacity-0',
              ].join(' ')}
            >
              <SandboxFrame
                item={loadedFullItem}
                stageTheme={item.defaultStageTheme}
                interactive={false}
                className="w-full h-full"
              />
            </div>
          )}

          {/* Top-left pills: NEW + 4-Screen badge */}
          <div className="pointer-events-none absolute top-2.5 left-2.5 z-10 flex items-center gap-1.5">
            {item.isNew && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-black/70 px-2.5 py-0.5 text-[11px] font-medium tracking-[0.01em] text-white backdrop-blur-md border border-white/15">
                <span className="h-1.5 w-1.5 rounded-full bg-[#30d158]" />
                {lang === 'zh' ? '上新' : 'NEW'}
              </span>
            )}
            {suite && (
              <span className="inline-flex items-center gap-1 rounded-full bg-black/65 px-2.5 py-0.5 text-[11px] font-medium text-white/95 backdrop-blur-md border border-white/15">
                <Layers className="h-3 w-3 opacity-85" />
                {lang === 'zh' ? '4 屏画布' : '4 Screens'}
              </span>
            )}
          </div>

          {/* Top-right subtle bookmark control */}
          <button
            type="button"
            aria-label={
              bookmarked
                ? lang === 'zh'
                  ? '取消收藏'
                  : 'Remove bookmark'
                : lang === 'zh'
                  ? '加入收藏'
                  : 'Bookmark component'
            }
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleBookmark(item.slug);
            }}
            className={[
              'press-tactile absolute top-2.5 right-2.5 z-10 flex h-7 w-7 items-center justify-center rounded-full backdrop-blur-md border transition-opacity duration-200',
              bookmarked
                ? 'opacity-100 bg-black/75 border-white/20 text-[#38bdf8]'
                : 'opacity-0 group-hover:opacity-100 bg-black/55 border-white/15 text-white/85 hover:bg-black/75 hover:text-white',
            ].join(' ')}
          >
            <Bookmark className="h-3.5 w-3.5" fill={bookmarked ? 'currentColor' : 'none'} />
          </button>
        </div>

        {/* Metadata below stage */}
        <div className="mt-2.5 px-0.5">
          <h3
            className="truncate text-[13.5px] font-medium leading-[1.35] tracking-[-0.01em] transition-colors group-hover:text-[var(--accent)]"
            style={{ color: 'var(--ink-card)' }}
          >
            {title}
          </h3>
          <p
            className="mt-0.5 truncate text-[12px] leading-[1.35]"
            style={{ color: 'var(--ink-secondary)' }}
          >
            {subtitle}
          </p>
        </div>
      </Link>
    </div>
  );
};

export default ComponentCard;
