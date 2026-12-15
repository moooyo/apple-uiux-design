import type { AnyCatalogItem, AppSuiteItem, ComponentItem, ComponentSection } from '../engine/types';
import { isAppSuite } from '../engine/types';

const appleModules = import.meta.glob('./apple/*.ts', { eager: true }) as Record<string, Record<string, unknown>>;
const appModules = import.meta.glob('./apps/*.ts', { eager: true }) as Record<string, Record<string, unknown>>;
const motionModules = import.meta.glob('./motion/*.ts', { eager: true }) as Record<string, Record<string, unknown>>;

function extractItems<T>(mods: Record<string, Record<string, unknown>>): T[] {
  const out: T[] = [];
  const keys = Object.keys(mods).sort();
  for (const key of keys) {
    const mod = mods[key];
    for (const val of Object.values(mod)) {
      if (Array.isArray(val)) {
        out.push(...(val as T[]));
      }
    }
  }
  return out;
}

export const APPLE_COMPONENTS: ComponentItem[] = extractItems<ComponentItem>(appleModules);
export const APP_SUITES: AppSuiteItem[] = extractItems<AppSuiteItem>(appModules);
export const MOTION_COMPONENTS: ComponentItem[] = extractItems<ComponentItem>(motionModules);

export const ALL_CATALOG_ITEMS: AnyCatalogItem[] = [
  ...APPLE_COMPONENTS,
  ...APP_SUITES,
  ...MOTION_COMPONENTS,
];

export const ITEM_BY_SLUG: Record<string, AnyCatalogItem> = Object.fromEntries(
  ALL_CATALOG_ITEMS.map((item) => [item.slug, item])
);

export function getItemBySlug(slug: string): AnyCatalogItem | undefined {
  return ITEM_BY_SLUG[slug];
}

export function getTagCounts(section: ComponentSection): { tag: string; count: number }[] {
  const items =
    section === 'apple'
      ? APPLE_COMPONENTS
      : section === 'app'
        ? APP_SUITES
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

export function getNewItems(): AnyCatalogItem[] {
  return ALL_CATALOG_ITEMS.filter((item) => item.isNew);
}

export { isAppSuite };
