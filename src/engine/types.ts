export type ComponentSection = 'motion' | 'apple' | 'app' | 'web';

export type StageTheme = 'light' | 'dark';

export type ParamType = 'range' | 'color' | 'text' | 'select' | 'toggle';

export interface ParamDefinition {
  key: string;
  labelZh: string;
  labelEn: string;
  type: ParamType;
  defaultValue: number | string | boolean;
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  options?: { value: string; labelZh: string; labelEn: string }[];
}

export interface DesignNotes {
  intentZh: string;
  intentEn: string;
  useCasesZh: string[];
  useCasesEn: string[];
  engineeringZh: string[];
  engineeringEn: string[];
}

export interface ComponentItem {
  slug: string;
  section: ComponentSection;
  group: string;
  titleZh: string;
  titleEn: string;
  summaryZh: string;
  summaryEn: string;
  tags: string[];
  isNew?: boolean;
  dateAdded: string;
  defaultStageTheme: StageTheme;
  usesWebGL?: boolean;
  params: ParamDefinition[];
  designNotes?: DesignNotes;
  visualPromptSpec?: string;
  /**
   * Component HTML body markup inside #stage (zero external deps).
   */
  html: string;
  /**
   * Scoped CSS for the standalone component sandbox.
   */
  css: string;
  /**
   * Vanilla JS module code executed inside the sandbox.
   * Receives `window.FORMA` helper (LiquidGlass, Spring, Bridge, params, speed, theme).
   */
  js: string;
}

export interface AppScreenDefinition {
  index: string; // '01' | '02' | '03' | '04'
  titleZh: string;
  titleEn: string;
  subtitleZh: string;
  subtitleEn: string;
  html: string;
  css: string;
  js: string;
}

export interface AppSuiteItem {
  slug: string;
  section: 'app';
  titleZh: string;
  titleEn: string;
  summaryZh: string;
  summaryEn: string;
  tags: string[];
  isNew?: boolean;
  dateAdded: string;
  defaultStageTheme: StageTheme;
  accentColor: string;
  params: ParamDefinition[];
  designNotes?: DesignNotes;
  screens: [AppScreenDefinition, AppScreenDefinition, AppScreenDefinition, AppScreenDefinition];
}

export type AnyCatalogItem = ComponentItem | AppSuiteItem;

export interface CatalogMeta {
  slug: string;
  section: ComponentSection;
  group: string;
  titleZh: string;
  titleEn: string;
  summaryZh: string;
  summaryEn: string;
  tags: string[];
  isNew?: boolean;
  dateAdded: string;
  defaultStageTheme: StageTheme;
  usesWebGL?: boolean;
  accentColor?: string;
  /** Relative Vite glob key such as './apple/apple-comms.ts' */
  moduleKey: string;
}

export function isAppSuite(item: AnyCatalogItem): item is AppSuiteItem {
  return item.section === 'app' && 'screens' in item;
}

export function isAppSuiteMeta(item: CatalogMeta | AnyCatalogItem): boolean {
  return item.section === 'app';
}
