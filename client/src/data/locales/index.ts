/**
 * Language-aware data accessors.
 *
 *   getBlades(lang)               → Blade[]                in the target language
 *   getBladeById(id, lang)        → Blade | undefined
 *   getRelatedBlades(id, lang)    → Blade[]                (same shape as English helper)
 *   getFeaturedBlades(lang)       → Blade[]
 *   getCategories(lang)           → BladeCategoryMeta[]
 *   getSEO(pageKey, lang)         → PageSEO
 *
 * Missing languages fall back to English. Slugs (`id`) stay English in every
 * locale so routing and link generation never need to know the active lang.
 *
 * News intentionally has no per-locale variant; news.ts content was excluded
 * from automated translation (see scripts/translate-data.ts comments).
 *
 * Non-English locale data is loaded on demand via preloadLocale(lang) rather
 * than statically imported. This keeps the initial shared bundle small (~350 KB
 * instead of 2.8 MB) and allows Vite to emit per-language chunks (~500 KB each)
 * that are only fetched for the language actually needed.
 */

import { DEFAULT_LANG, type Lang } from "@/lib/i18n";
import { loadDictionary } from "@/lib/translations";
import {
  blades as bladesEn,
  draftBlades,
  getBladeById as getEnglishBladeById,
  type Blade,
  type BladeCategoryType,
  type BladeSectorType,
} from "../blades";
import {
  BLADE_CATEGORIES as catEn,
  type BladeCategoryMeta,
} from "../blade-categories";
import { SEO_CONFIG as seoEn, type PageSEO } from "../../utils/seo-config";
import {
  mixerParts as mixerPartsEn,
  mixerCategories as mixerCategoriesEn,
  mixerCompanyFaq as mixerCompanyFaqEn,
  type MixerPart,
  type MixerCategory,
  type MixerCategoryType,
  type MixerFaq,
} from "../mixerParts";
import {
  MIXER_CONTENT as mixerContentEn,
  type MixerContent,
} from "../mixerContent";

// English data is always synchronously available.
// Non-English entries are populated by preloadLocale() below.
const bladesByLang: Partial<Record<Lang, Blade[]>> = { en: bladesEn };
const listedBladeIds = new Set(bladesEn.map(blade => blade.id));
const categoriesByLang: Partial<Record<Lang, BladeCategoryMeta[]>> = {
  en: catEn,
};
const seoByLang: Partial<Record<Lang, Record<string, PageSEO>>> = {
  en: seoEn,
};

// Mixer Wear Parts — parallel business line, same per-locale pattern.
interface MixerLocale {
  parts: MixerPart[];
  categories: MixerCategory[];
  companyFaq: MixerFaq[];
  content: MixerContent;
}
const mixerByLang: Partial<Record<Lang, MixerLocale>> = {
  en: {
    parts: mixerPartsEn,
    categories: mixerCategoriesEn,
    companyFaq: mixerCompanyFaqEn,
    content: mixerContentEn,
  },
};

// ── Dynamic locale loaders ──────────────────────────────────────────────────
// Each import() becomes its own Vite chunk (~500 KB per language) instead of
// bundling all 6 language datasets (~2.8 MB) into the shared initial bundle.

type NonEnLang = Exclude<Lang, "en">;

const LOCALE_LOADERS: Record<NonEnLang, () => Promise<void>> = {
  es: () =>
    Promise.all([
      import("./blades.es"),
      import("./blade-categories.es"),
      import("./seo-config.es"),
      import("./mixer-parts.es"),
      import("./mixer-content.es"),
      loadDictionary("es"),
    ]).then(([b, c, s, mp, mc]) => {
      bladesByLang.es = b.blades;
      categoriesByLang.es = c.BLADE_CATEGORIES;
      seoByLang.es = s.SEO_CONFIG;
      mixerByLang.es = {
        parts: mp.mixerParts,
        categories: mp.mixerCategories,
        companyFaq: mp.mixerCompanyFaq,
        content: mc.MIXER_CONTENT,
      };
    }),
  fr: () =>
    Promise.all([
      import("./blades.fr"),
      import("./blade-categories.fr"),
      import("./seo-config.fr"),
      import("./mixer-parts.fr"),
      import("./mixer-content.fr"),
      loadDictionary("fr"),
    ]).then(([b, c, s, mp, mc]) => {
      bladesByLang.fr = b.blades;
      categoriesByLang.fr = c.BLADE_CATEGORIES;
      seoByLang.fr = s.SEO_CONFIG;
      mixerByLang.fr = {
        parts: mp.mixerParts,
        categories: mp.mixerCategories,
        companyFaq: mp.mixerCompanyFaq,
        content: mc.MIXER_CONTENT,
      };
    }),
  ru: () =>
    Promise.all([
      import("./blades.ru"),
      import("./blade-categories.ru"),
      import("./seo-config.ru"),
      import("./mixer-parts.ru"),
      import("./mixer-content.ru"),
      loadDictionary("ru"),
    ]).then(([b, c, s, mp, mc]) => {
      bladesByLang.ru = b.blades;
      categoriesByLang.ru = c.BLADE_CATEGORIES;
      seoByLang.ru = s.SEO_CONFIG;
      mixerByLang.ru = {
        parts: mp.mixerParts,
        categories: mp.mixerCategories,
        companyFaq: mp.mixerCompanyFaq,
        content: mc.MIXER_CONTENT,
      };
    }),
  vi: () =>
    Promise.all([
      import("./blades.vi"),
      import("./blade-categories.vi"),
      import("./seo-config.vi"),
      import("./mixer-parts.vi"),
      import("./mixer-content.vi"),
      loadDictionary("vi"),
    ]).then(([b, c, s, mp, mc]) => {
      bladesByLang.vi = b.blades;
      categoriesByLang.vi = c.BLADE_CATEGORIES;
      seoByLang.vi = s.SEO_CONFIG;
      mixerByLang.vi = {
        parts: mp.mixerParts,
        categories: mp.mixerCategories,
        companyFaq: mp.mixerCompanyFaq,
        content: mc.MIXER_CONTENT,
      };
    }),
  pt: () =>
    Promise.all([
      import("./blades.pt"),
      import("./blade-categories.pt"),
      import("./seo-config.pt"),
      import("./mixer-parts.pt"),
      import("./mixer-content.pt"),
      loadDictionary("pt"),
    ]).then(([b, c, s, mp, mc]) => {
      bladesByLang.pt = b.blades;
      categoriesByLang.pt = c.BLADE_CATEGORIES;
      seoByLang.pt = s.SEO_CONFIG;
      mixerByLang.pt = {
        parts: mp.mixerParts,
        categories: mp.mixerCategories,
        companyFaq: mp.mixerCompanyFaq,
        content: mc.MIXER_CONTENT,
      };
    }),
  tr: () =>
    Promise.all([
      import("./blades.tr"),
      import("./blade-categories.tr"),
      import("./seo-config.tr"),
      import("./mixer-parts.tr"),
      import("./mixer-content.tr"),
      loadDictionary("tr"),
    ]).then(([b, c, s, mp, mc]) => {
      bladesByLang.tr = b.blades;
      categoriesByLang.tr = c.BLADE_CATEGORIES;
      seoByLang.tr = s.SEO_CONFIG;
      mixerByLang.tr = {
        parts: mp.mixerParts,
        categories: mp.mixerCategories,
        companyFaq: mp.mixerCompanyFaq,
        content: mc.MIXER_CONTENT,
      };
    }),
  ar: () =>
    Promise.all([
      import("./blades.ar"),
      import("./blade-categories.ar"),
      import("./seo-config.ar"),
      import("./mixer-parts.ar"),
      import("./mixer-content.ar"),
      loadDictionary("ar"),
    ]).then(([b, c, s, mp, mc]) => {
      bladesByLang.ar = b.blades;
      categoriesByLang.ar = c.BLADE_CATEGORIES;
      seoByLang.ar = s.SEO_CONFIG;
      mixerByLang.ar = {
        parts: mp.mixerParts,
        categories: mp.mixerCategories,
        companyFaq: mp.mixerCompanyFaq,
        content: mc.MIXER_CONTENT,
      };
    }),
};

// Promise cache — same instance returned on re-renders so React Suspense
// (via use()) doesn't loop.
const _localePromises = new Map<NonEnLang, Promise<void>>();

/**
 * Eagerly load the locale data for `lang` and return a Promise that resolves
 * when it is ready. Returns a resolved Promise for English (always available).
 * Safe to call multiple times — subsequent calls return the cached promise.
 */
export function preloadLocale(lang: Lang): Promise<void> {
  if (lang === DEFAULT_LANG) return Promise.resolve();
  const nonEn = lang as NonEnLang;
  if (bladesByLang[nonEn]) return Promise.resolve(); // already loaded
  let p = _localePromises.get(nonEn);
  if (!p) {
    p = LOCALE_LOADERS[nonEn]().then(() => {
      // Reuse new responsive sizes only for the same catalog photo.
      bladesByLang[nonEn] = bladesByLang[nonEn]?.map(blade => {
        if (blade.imageDimensions) return blade;
        const source = getEnglishBladeById(blade.id);
        return source?.image === blade.image && source.imageDimensions
          ? { ...blade, imageDimensions: source.imageDimensions }
          : blade;
      });
    });
    _localePromises.set(nonEn, p);
  }
  return p;
}

// ── Accessors ───────────────────────────────────────────────────────────────

export function getBlades(lang: Lang): Blade[] {
  const localized = bladesByLang[lang];
  return localized && lang !== DEFAULT_LANG
    ? localized.filter(blade => listedBladeIds.has(blade.id))
    : bladesEn;
}

export function getBladeById(id: string, lang: Lang): Blade | undefined {
  if (lang !== DEFAULT_LANG) {
    if (!getEnglishBladeById(id)) return undefined;
    return bladesByLang[lang]?.find(blade => blade.id === id);
  }
  return getEnglishBladeById(id) ??
    (import.meta.env?.DEV ? draftBlades.find(blade => blade.id === id) : undefined);
}

export function getFeaturedBlades(lang: Lang): Blade[] {
  return getBlades(lang).filter(b => b.isFeatured);
}

export function getRelatedBlades(
  currentId: string,
  lang: Lang,
  limit = 4
): Blade[] {
  const blades = getBlades(lang);
  const current = getBladeById(currentId, lang);
  if (!current) return [];

  if (current.relatedBladeIds && current.relatedBladeIds.length > 0) {
    return current.relatedBladeIds
      .map(id => getBladeById(id, lang))
      .filter((b): b is Blade => !!b)
      .slice(0, limit);
  }

  return blades
    .filter(b => b.category === current.category && b.id !== currentId)
    .slice(0, limit);
}

export function getCategories(lang: Lang): BladeCategoryMeta[] {
  return (categoriesByLang[lang] ?? categoriesByLang[DEFAULT_LANG]!).filter(
    category => category.slug !== "cold-saw-blades"
  );
}

export function getCategoryBySlug(
  slug: string,
  lang: Lang
): BladeCategoryMeta | undefined {
  return getCategories(lang).find(c => c.slug === slug);
}

// ── Category-derived blade helpers (lang-aware versions of the helpers
//    in blade-categories.ts). They read from the localized blades array so
//    category landing pages render translated content. ──────────────────────

export function getBladesByCategory(
  category: BladeCategoryType,
  lang: Lang
): Blade[] {
  return getBlades(lang).filter(b => b.category === category);
}

export function getSectorsForCategory(
  category: BladeCategoryType,
  lang: Lang
): BladeSectorType[] {
  const seen = new Set<BladeSectorType>();
  for (const b of getBlades(lang)) {
    if (b.category === category) seen.add(b.sector);
  }
  return Array.from(seen);
}

export function getRepresentativeBlade(
  category: BladeCategoryType,
  lang: Lang
): Blade | undefined {
  return getBlades(lang).find(b => b.category === category);
}

/** Deduplicated, order-preserving union of compatibleMachines across the
 *  category. Brand names live untranslated so any locale returns the same
 *  list. */
export function getOemMachinesForCategory(
  category: BladeCategoryType,
  lang: Lang
): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const b of getBlades(lang)) {
    if (b.category !== category || !b.compatibleMachines) continue;
    for (const m of b.compatibleMachines) {
      if (!seen.has(m)) {
        seen.add(m);
        out.push(m);
      }
    }
  }
  return out;
}

/**
 * Per-page SEO config. Missing key in target lang falls back to English so
 * pages with newly-added keys never render with empty meta.
 */
export function getSEO(pageKey: string, lang: Lang): PageSEO {
  const localized = seoByLang[lang]?.[pageKey];
  if (lang !== DEFAULT_LANG) {
    const blade = getBladeById(pageKey, lang);
    if (blade) {
      return {
        ...localized,
        title: blade.seoTitle || blade.detailLayout?.seoTitle || blade.fullName || blade.name,
        description: blade.seoDescription || blade.description,
      };
    }
  }
  return localized ?? seoEn[pageKey] ?? {};
}

// ── Mixer Wear Parts accessors ──────────────────────────────────────────────
// Language-aware mirrors of the lookups in ../mixerParts.ts. Slugs (`id`),
// links and image paths stay English in every locale, exactly like blades.

function mixerLocale(lang: Lang): MixerLocale {
  return mixerByLang[lang] ?? mixerByLang[DEFAULT_LANG]!;
}

export function getMixerParts(lang: Lang): MixerPart[] {
  return mixerLocale(lang).parts;
}

export function getMixerCategories(lang: Lang): MixerCategory[] {
  return mixerLocale(lang).categories;
}

export function getMixerCompanyFaq(lang: Lang): MixerFaq[] {
  return mixerLocale(lang).companyFaq;
}

export function getMixerContent(lang: Lang): MixerContent {
  return mixerLocale(lang).content;
}

export function getMixerPartById(
  id: string,
  lang: Lang
): MixerPart | undefined {
  return getMixerParts(lang).find(p => p.id === id);
}

export function getMixerPartsByCategory(
  category: MixerCategoryType,
  lang: Lang
): MixerPart[] {
  return getMixerParts(lang).filter(p => p.category === category);
}

export function getRelatedMixerParts(
  id: string,
  lang: Lang,
  limit = 4
): MixerPart[] {
  const parts = getMixerParts(lang);
  const current = parts.find(p => p.id === id);
  if (!current) return [];
  return current.relatedIds
    .map(rid => parts.find(p => p.id === rid))
    .filter((p): p is MixerPart => !!p)
    .slice(0, limit);
}

export function getMixerCategoryBySlug(
  slug: string,
  lang: Lang
): MixerCategory | undefined {
  return getMixerCategories(lang).find(c => c.id === slug);
}

export function getMixerCategoryByType(
  category: MixerCategoryType,
  lang: Lang
): MixerCategory | undefined {
  return getMixerCategories(lang).find(c => c.category === category);
}

export function getFeaturedMixerParts(lang: Lang, limit = 4): MixerPart[] {
  return getMixerParts(lang)
    .filter(p => p.isFeatured)
    .slice(0, limit);
}
