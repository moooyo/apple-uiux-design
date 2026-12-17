import { useEffect, useState } from 'react';
import type { AnyCatalogItem, CatalogMeta, ComponentSection } from '../engine/types';
import { isAppSuite, isAppSuiteMeta } from '../engine/types';
import { CATALOG_META } from './metadata.generated';

const catalogLoaders = import.meta.glob('./{apple,apps,motion,web}/*.ts') as Record<
  string,
  () => Promise<Record<string, unknown>>
>;

export const ALL_CATALOG_ITEMS: CatalogMeta[] = CATALOG_META;
export const APPLE_COMPONENTS: CatalogMeta[] = CATALOG_META.filter((i) => i.section === 'apple');
export const APP_SUITES: CatalogMeta[] = CATALOG_META.filter((i) => i.section === 'app');
export const WEB_COMPONENTS: CatalogMeta[] = CATALOG_META.filter((i) => i.section === 'web');
export const MOTION_COMPONENTS: CatalogMeta[] = CATALOG_META.filter((i) => i.section === 'motion');

export const ITEM_META_BY_SLUG: Record<string, CatalogMeta> = Object.fromEntries(
  CATALOG_META.map((item) => [item.slug, item])
);

export function getMetaBySlug(slug: string): CatalogMeta | undefined {
  return ITEM_META_BY_SLUG[slug];
}

export function getTagCounts(section: ComponentSection): { tag: string; count: number }[] {
  const items =
    section === 'apple'
      ? APPLE_COMPONENTS
      : section === 'app'
        ? APP_SUITES
        : section === 'web'
          ? WEB_COMPONENTS
          : MOTION_COMPONENTS;
  const counts = new Map<string, number>();
  for (const item of items) {
    for (const tag of item.tags) {
      counts.set(tag, (counts.get(tag) || 0) + 1);
    }
  }
  return Array.from(counts.entries())
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag, 'zh-CN'));
}

export function getNewItems(): CatalogMeta[] {
  return ALL_CATALOG_ITEMS.filter((item) => item.isNew);
}

// Runtime in-memory cache for lazily loaded full component definitions
const itemCache = new Map<string, AnyCatalogItem>();
const inflightModules = new Map<string, Promise<void>>();

async function loadModuleByKey(moduleKey: string): Promise<void> {
  const existing = inflightModules.get(moduleKey);
  if (existing) return existing;

  const loader = catalogLoaders[moduleKey];
  if (!loader) return;

  const task = loader()
    .then((mod) => {
      for (const val of Object.values(mod)) {
        if (!Array.isArray(val)) continue;
        for (const entry of val) {
          if (entry && typeof (entry as AnyCatalogItem).slug === 'string') {
            itemCache.set((entry as AnyCatalogItem).slug, entry as AnyCatalogItem);
          }
        }
      }
    })
    .finally(() => {
      inflightModules.delete(moduleKey);
    });

  inflightModules.set(moduleKey, task);
  return task;
}

export function getCachedItemBySlug(slug: string): AnyCatalogItem | undefined {
  return itemCache.get(slug);
}

export async function loadItemBySlug(slug: string): Promise<AnyCatalogItem | undefined> {
  const cached = itemCache.get(slug);
  if (cached) return cached;

  const meta = ITEM_META_BY_SLUG[slug];
  if (!meta) return undefined;

  await loadModuleByKey(meta.moduleKey);
  return itemCache.get(slug);
}

export function preloadItemBySlug(slug: string): void {
  if (itemCache.has(slug)) return;
  const meta = ITEM_META_BY_SLUG[slug];
  if (!meta) return;
  void loadModuleByKey(meta.moduleKey);
}

export function useCatalogItem(slug: string | undefined): {
  item: AnyCatalogItem | undefined;
  meta: CatalogMeta | undefined;
  loading: boolean;
} {
  const meta = slug ? ITEM_META_BY_SLUG[slug] : undefined;
  const [item, setItem] = useState<AnyCatalogItem | undefined>(() =>
    slug ? itemCache.get(slug) : undefined
  );
  const [loading, setLoading] = useState<boolean>(() =>
    Boolean(slug && meta && !itemCache.has(slug))
  );

  useEffect(() => {
    if (!slug || !meta) {
      setItem(undefined);
      setLoading(false);
      return;
    }

    const cached = itemCache.get(slug);
    if (cached) {
      setItem(cached);
      setLoading(false);
      return;
    }

    let cancelled = false;
    setItem(undefined);
    setLoading(true);

    loadItemBySlug(slug).then((loaded) => {
      if (cancelled) return;
      setItem(loaded);
      setLoading(false);
    });

    return () => {
      cancelled = true;
    };
  }, [slug, meta]);

  return { item, meta, loading };
}

export { isAppSuite, isAppSuiteMeta };
