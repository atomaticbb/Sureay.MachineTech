/*
 * Navbar.tsx — Swiss Brutalist Navigation
 *
 * Desktop: Industrial Blades ▾ · Mixer Wear Parts ▾ · Company ▾ · News · Contact · CTA
 * Mobile:  MobileNavigation provides the header and full-screen menu
 *
 * Two product mega menus:
 *   Industrial Blades — blade categories by type (icon + name + top variants)
 *   Mixer Wear Parts  — plant-type nav + part grid + scene image (parallel line)
 * Industry is surfaced on the homepage, not in the nav.
 * Data: getCategories / getBlades (locales) + mixerParts.
 */

import { useState, useEffect, useRef, useMemo } from "react";
import { useLocation } from "wouter";
import Link from "@/components/common/SiteLink";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronRight } from "lucide-react";
import {
  getBlades,
  getCategories,
  getMixerCategories,
  getMixerPartsByCategory,
} from "@/data/locales";
import { useLang } from "@/contexts/LangContext";
import { useTranslation } from "@/lib/useTranslation";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import MobileNavigation from "./MobileNavigation";
import type { Blade } from "@/data/blades";

// Categories with a dedicated, curated 4:3 nav thumbnail
// (client/public/images/categories/*-nav.webp). All other categories keep
// showing their first product's own photo, as before.
const CURATED_ICON_SLUGS = new Set([
  "slitter-knives",
  "shredder-blades",
  "shear-blades",
  "paper-cutting-knives",
  "other-custom-blades",
]);

function categoryThumbnail(
  slug: string,
  heroImage: string,
  firstBlade: Blade | undefined
) {
  if (CURATED_ICON_SLUGS.has(slug)) return heroImage;
  if (
    firstBlade?.imageDimensions?.smallerWidths.includes(320) &&
    firstBlade.image.endsWith(".webp")
  ) {
    return firstBlade.image.replace(/\.webp$/, "-320w.webp");
  }
  return firstBlade?.image ?? heroImage;
}

// Desktop and mobile order the tail categories differently.
const DESKTOP_CATEGORY_ORDER = [
  "slitter-knives",
  "shredder-blades",
  "log-saw-blades",
  "shear-blades",
  "paper-cutting-knives",
  "wood-chipper-blades",
  "other-custom-blades",
];

const FEATURED_BLADE_IDS: Record<string, readonly string[]> = {
  "slitter-knives": [
    "nonwoven-slitter-knives",
    "metal-coil-slitting-knives",
    "corrugated-slitter-scorer-blades",
  ],
  "shredder-blades": [
    "twin-shaft-blades-recycling",
    "tire-shredder-blades",
    "single-shaft-shredder-blades",
  ],
};

const megaMenuHeading =
  "font-sans text-[18px] font-semibold leading-6 tracking-normal text-navy hover:text-action-hover transition-colors";
const megaMenuItem =
  "font-sans text-[16px] font-normal leading-6 tracking-normal text-muted-foreground hover:text-action-hover transition-colors";
const megaMenuBrowseLink =
  "inline-flex items-center gap-1 font-sans text-[16px] font-semibold leading-6 tracking-normal text-navy hover:text-action-hover transition-colors";

function ProductsMegaMenu({ onClose }: { onClose: () => void }) {
  const lang = useLang();
  const { t } = useTranslation();

  const groups = useMemo(() => {
    const categories = getCategories(lang);
    const blades = getBlades(lang);
    const ordered = [...categories].sort(
      (a, b) =>
        DESKTOP_CATEGORY_ORDER.indexOf(a.slug) -
        DESKTOP_CATEGORY_ORDER.indexOf(b.slug)
    );
    return ordered.map(category => {
      const catBlades = blades.filter(b => b.category === category.category);
      const featuredIds = FEATURED_BLADE_IDS[category.slug];
      const links = featuredIds
        ? featuredIds.flatMap(id => catBlades.filter(blade => blade.id === id))
        : catBlades.slice(0, 3);
      return {
        slug: category.slug,
        shortName: category.shortName,
        href: `/categories/${category.slug}`,
        // Curated categories use their dedicated 4:3 nav thumbnail; everything
        // else keeps the original behavior (first product's own photo, falling
        // back to category.heroImage) so untouched categories don't shift.
        icon: categoryThumbnail(
          category.slug,
          category.heroImage,
          catBlades[0]
        ),
        links,
        hasMore: catBlades.length > links.length,
      };
    });
  }, [lang]);

  return (
    <div className="absolute top-full left-0 right-0 max-h-[calc(100dvh-74px)] overflow-y-auto overscroll-contain bg-white border-t-2 border-[#001f4d] border-b border-slate-200 shadow-none z-50">
      <div className="home-content max-w-7xl mx-auto px-6 py-3">
        <div className="grid grid-cols-3 gap-x-5 gap-y-2">
          {groups.map(group => (
            <div
              key={group.slug}
              className="flex min-w-0 gap-2 min-[1440px]:gap-3"
            >
              <Link
                href={group.href}
                onClick={onClose}
                aria-label={group.shortName}
                className="group/card block shrink-0"
              >
                <img
                  src={group.icon}
                  alt=""
                  loading="eager"
                  decoding="async"
                  width={128}
                  height={96}
                  className="h-[72px] w-24 object-contain min-[1440px]:h-24 min-[1440px]:w-32 min-[1440px]:p-1.5 motion-safe:group-hover/card:scale-105 transition-transform duration-300"
                />
              </Link>
              <div className="min-w-0 flex-1">
                <Link
                  href={group.href}
                  onClick={onClose}
                  className={`${megaMenuHeading} mb-1 block`}
                >
                  {group.shortName}
                </Link>
                <ul className="space-y-1">
                  {group.links.map(blade => (
                    <li key={blade.id}>
                      <Link
                        href={blade.link}
                        onClick={onClose}
                        className={`${megaMenuItem} block ${lang === "en" ? "whitespace-nowrap" : ""}`}
                      >
                        <span aria-hidden="true">· </span>
                        {blade.name}
                      </Link>
                    </li>
                  ))}
                </ul>
                {group.hasMore && (
                  <Link
                    href={group.href}
                    onClick={onClose}
                    className={`${megaMenuBrowseLink} mt-1`}
                  >
                    {t("navbar.viewAll")}
                    <ChevronRight
                      aria-hidden="true"
                      className="size-3.5"
                      strokeWidth={2}
                    />
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom link — View All Products */}
        <div className="mt-2 pt-2 border-t border-slate-200 text-end">
          <Link href="/products">
            <span onClick={onClose} className={megaMenuBrowseLink}>
              {t("cta.viewAllProducts")}
              <ChevronRight className="w-3 h-3" strokeWidth={2.5} />
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
}

// ── Mixer Wear Parts mega menu (Industry-style: plant-type nav + grid + image) ──
function MixerMenu({ onClose }: { onClose: () => void }) {
  const { t, lang } = useTranslation();
  const [activeIdx, setActiveIdx] = useState(0);
  const mixerCategories = getMixerCategories(lang);
  const active = mixerCategories[activeIdx];
  const parts = getMixerPartsByCategory(active.category, lang);
  const scene = `/images/mixer-parts/hero/${active.id}-scene.webp`;

  return (
    <div className="absolute top-full left-0 right-0 bg-white border-t-2 border-[#001f4d] border-b border-slate-200 shadow-none z-50 max-h-[calc(100dvh-74px)] overflow-y-auto overscroll-contain">
      <div className="home-content max-w-7xl mx-auto px-6 sm:px-8 py-7 flex gap-0">
        {/* ── Col 1: Browse by plant type (20%) ────────────────────────── */}
        <div className="w-[24%] flex-shrink-0 flex flex-col border-e border-slate-200 pe-5">
          <nav className="flex flex-col gap-0.5 flex-1">
            {mixerCategories.map((cat, i) => {
              const isActive = i === activeIdx;
              return (
                <Link key={cat.id} href={cat.link}>
                  <div
                    onMouseEnter={() => setActiveIdx(i)}
                    onClick={onClose}
                    className={`flex items-center gap-2 py-2 px-3 border-s-2 transition-colors duration-150 group ${
                      isActive
                        ? "border-[#001f4d] bg-slate-50 text-[#001f4d]"
                        : "border-transparent text-muted-foreground hover:border-[#001f4d] hover:bg-slate-50 hover:text-[#001f4d]"
                    }`}
                  >
                    <span className={megaMenuHeading}>{cat.name}</span>
                    <ChevronRight
                      className={`w-3 h-3 ms-auto flex-shrink-0 transition-opacity ${
                        isActive
                          ? "opacity-60"
                          : "opacity-0 group-hover:opacity-40"
                      }`}
                      strokeWidth={2}
                    />
                  </div>
                </Link>
              );
            })}
          </nav>
          <Link href="/mixer-wear-parts">
            <div
              onClick={onClose}
              className={`${megaMenuBrowseLink} mt-5 ps-3`}
            >
              {t("navbar.viewAllMixerParts")}
              <ChevronRight className="w-3 h-3" strokeWidth={2.5} />
            </div>
          </Link>
        </div>

        {/* ── Col 2: Part grid for the active plant type ───────────────── */}
        <div className="flex-1 min-w-0 px-8">
          <div className="grid grid-cols-3 gap-x-4 gap-y-4">
            {parts.map(p => (
              <Link key={p.id} href={p.link}>
                <div onClick={onClose} className="group cursor-pointer">
                  <div className="w-full aspect-[4/3] bg-slate-50 overflow-hidden mb-2 flex items-center justify-center">
                    <img
                      src={p.image}
                      alt={p.name}
                      loading="eager"
                      decoding="async"
                      className="w-full h-full object-contain p-2 mix-blend-multiply group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <p
                    className={`${megaMenuItem} text-center ${lang === "en" ? "whitespace-nowrap" : ""}`}
                  >
                    {p.name.replace(/^(Concrete|Asphalt)\s+/, "")}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* ── Col 3: active plant scene + CTA (28%) ────────────────────── */}
        <div className="w-[28%] flex-shrink-0 flex flex-col justify-center border-s border-slate-200 ps-6">
          <Link href={active.link} className="block w-full">
            <div
              onClick={onClose}
              className="relative aspect-[4/3] overflow-hidden cursor-pointer group bg-slate-100"
            >
              <img
                src={scene}
                alt={active.name}
                loading="eager"
                decoding="async"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#001f4d]/85 via-[#001f4d]/25 to-transparent" />
              <div className="absolute bottom-0 start-0 p-4">
                <p className="font-sans text-[18px] font-semibold leading-6 tracking-normal text-white">
                  {active.name}
                </p>
                <p className="mt-1 inline-flex items-center gap-1 font-sans text-[16px] font-normal leading-6 tracking-normal text-white">
                  {t("navbar.browse")} {parts.length} {t("navbar.parts")}
                  <ChevronRight className="w-3 h-3" strokeWidth={2} />
                </p>
              </div>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}

// ── Navbar ────────────────────────────────────────────────────────────────────
export default function Navbar() {
  const { t, lang } = useTranslation();
  const categories = getCategories(lang);
  const [location, navigate] = useLocation();

  // Company pages share the same navigation across published languages.
  const NAV_LINKS = [
    { label: t("nav.news"), path: "/news" },
    { label: t("nav.contact"), path: "/contact" },
  ];
  const [productsOpen, setProductsOpen] = useState(false);
  const [mixerOpen, setMixerOpen] = useState(false);
  const [companyOpen, setCompanyOpen] = useState(false);
  const companyContainer = useRef<HTMLDivElement>(null);
  const companyTrigger = useRef<HTMLButtonElement>(null);
  const companyMenu = useRef<HTMLDivElement>(null);
  const productsTrigger = useRef<HTMLButtonElement>(null);
  const mixerTrigger = useRef<HTMLButtonElement>(null);
  const productsMenu = useRef<HTMLDivElement>(null);
  const mixerMenu = useRef<HTMLDivElement>(null);
  const keyboardMenu = useRef<"products" | "mixer" | "company" | null>(null);
  const [hidden, setHidden] = useState(false);
  const lastScrollY = useRef(0);
  const productsCloseTimer = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined
  );
  const mixerCloseTimer = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined
  );
  const companyCloseTimer = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined
  );
  const lastProdClickTime = useRef(0);

  useEffect(() => {
    clearTimeout(companyCloseTimer.current);
    setCompanyOpen(false);
  }, [location]);

  useEffect(
    () => () => {
      clearTimeout(productsCloseTimer.current);
      clearTimeout(mixerCloseTimer.current);
      clearTimeout(companyCloseTimer.current);
    },
    []
  );

  useEffect(() => {
    if (!companyOpen) return;
    const closeOutside = (event: globalThis.PointerEvent) => {
      if (!companyContainer.current?.contains(event.target as Node)) {
        setCompanyOpen(false);
      }
    };
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, [companyOpen]);

  useEffect(() => {
    const target = keyboardMenu.current;
    if (
      (target === "products" && productsOpen) ||
      (target === "mixer" && mixerOpen) ||
      (target === "company" && companyOpen)
    ) {
      keyboardMenu.current = null;
      const frame = requestAnimationFrame(() => {
        (target === "products"
          ? productsMenu
          : target === "mixer"
            ? mixerMenu
            : companyMenu
        ).current
          ?.querySelector<HTMLElement>("a[href], button:not([disabled])")
          ?.focus();
      });
      return () => cancelAnimationFrame(frame);
    }
  }, [productsOpen, mixerOpen, companyOpen]);

  // Hide on scroll-down, reveal on scroll-up
  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      if (y < 10) {
        setHidden(false);
      } else if (y > lastScrollY.current + 4) {
        setHidden(true);
        setProductsOpen(false);
        setMixerOpen(false);
        setCompanyOpen(false);
      } else if (y < lastScrollY.current - 4) {
        setHidden(false);
      }
      lastScrollY.current = y;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Preload category thumbnails so the Products dropdown is instant.
  // Mirrors the icon source logic in ProductsMegaMenu above.
  useEffect(() => {
    const allBlades = getBlades(lang);
    categories.forEach(cat => {
      const src = categoryThumbnail(
        cat.slug,
        cat.heroImage,
        allBlades.find(b => b.category === cat.category)
      );
      if (src) {
        const img = new Image();
        img.src = src;
      }
    });
  }, [lang, categories]);

  // Debounced hover handlers — Industrial Blades mega menu
  const openProducts = () => {
    clearTimeout(productsCloseTimer.current);
    clearTimeout(mixerCloseTimer.current);
    clearTimeout(companyCloseTimer.current);
    setMixerOpen(false);
    setCompanyOpen(false);
    setProductsOpen(true);
  };
  const closeProducts = () => {
    productsCloseTimer.current = setTimeout(() => setProductsOpen(false), 120);
  };

  // Debounced hover handlers — Mixer Wear Parts dropdown
  const openMixer = () => {
    clearTimeout(mixerCloseTimer.current);
    clearTimeout(productsCloseTimer.current);
    clearTimeout(companyCloseTimer.current);
    setProductsOpen(false);
    setCompanyOpen(false);
    setMixerOpen(true);
  };
  const closeMixer = () => {
    mixerCloseTimer.current = setTimeout(() => setMixerOpen(false), 120);
  };

  const openCompany = () => {
    clearTimeout(companyCloseTimer.current);
    clearTimeout(productsCloseTimer.current);
    clearTimeout(mixerCloseTimer.current);
    setProductsOpen(false);
    setMixerOpen(false);
    setCompanyOpen(true);
  };
  const closeCompany = () => {
    clearTimeout(companyCloseTimer.current);
    companyCloseTimer.current = setTimeout(() => {
      if (!companyMenu.current?.contains(document.activeElement)) {
        setCompanyOpen(false);
      }
    }, 180);
  };

  const handleProductsClick = () => {
    const now = Date.now();
    if (now - lastProdClickTime.current < 300) {
      setProductsOpen(false);
      navigate("/products");
    }
    lastProdClickTime.current = now;
  };

  const isActive = (path: string) => location === path;
  // Industrial Blades now also owns the blade-industry landing pages.
  const isProductsRoute =
    location.startsWith("/products") ||
    location.startsWith("/categories") ||
    location.endsWith("-industry") ||
    location === "/custom";
  const isMixerRoute = location.startsWith("/mixer-wear-parts");

  const linkCls = (active: boolean) =>
    `text-[16px] whitespace-nowrap font-semibold transition-colors cursor-pointer ${
      active ? "text-[#003366]" : "text-muted-foreground hover:text-[#003366]"
    }`;

  return (
    <>
      <nav
        data-scroll-hidden={hidden}
        onKeyDown={event => {
          if (event.key !== "Escape") return;
          if (productsOpen) {
            setProductsOpen(false);
            productsTrigger.current?.focus();
          } else if (mixerOpen) {
            setMixerOpen(false);
            mixerTrigger.current?.focus();
          } else if (companyOpen) {
            setCompanyOpen(false);
            companyTrigger.current?.focus();
          }
        }}
        onBlur={event => {
          if (
            !event.currentTarget.contains(event.relatedTarget as Node | null)
          ) {
            setProductsOpen(false);
            setMixerOpen(false);
            setCompanyOpen(false);
          }
        }}
        className={`font-nav rtl:[&_.lucide-chevron-right]:rotate-180 fixed top-0 left-0 right-0 z-50 bg-white border-b border-slate-200 shadow-none transition-transform duration-300 ease-in-out ${
          hidden ? "-translate-y-full" : "translate-y-0"
        }`}
      >
        <MobileNavigation />
        <div className="home-content hidden max-w-[1536px] xl:block mx-auto px-6 sm:px-8 xl:max-2xl:px-5">
          <div className="flex items-center justify-between gap-4 xl:max-2xl:gap-2 h-[74px]">
            {/* ── Logo ──────────────────────────────────────────────────── */}
            <Link
              href="/"
              aria-label={`SUREAY · ${t("nav.home")}`}
              className="-ms-2.5 flex min-h-11 w-[180px] min-w-36 items-center"
            >
              <img
                src="/sureay-wordmark.svg"
                alt="SUREAY"
                className="h-auto w-full transition-transform duration-200 motion-safe:hover:scale-105"
                width={252}
                height={80}
              />
            </Link>

            {/* ── Desktop nav ────────────────────────────────────────────── */}
            <div className="hidden xl:flex flex-1 items-center gap-2 2xl:gap-4">
              <div
                className={`flex flex-1 items-center ${lang === "en" ? "justify-end gap-8 pr-4 2xl:gap-10 2xl:pr-6" : "justify-evenly gap-2 2xl:gap-3"}`}
              >
                {/* Industrial Blades — blade categories + by-industry mega menu */}
                {/* A scrolling header can pass under a stationary pointer. */}
                <div onMouseMove={openProducts} onMouseLeave={closeProducts}>
                  <button
                    ref={productsTrigger}
                    className={`${linkCls(isProductsRoute || productsOpen)} flex items-center gap-1`}
                    aria-expanded={productsOpen}
                    aria-controls="products-mega-menu"
                    onClick={event => {
                      if (event.detail === 0) {
                        if (productsOpen) {
                          productsMenu.current
                            ?.querySelector<HTMLElement>(
                              "a[href], button:not([disabled])"
                            )
                            ?.focus();
                        } else {
                          keyboardMenu.current = "products";
                          openProducts();
                        }
                      } else handleProductsClick();
                    }}
                    onDoubleClick={() => {
                      setProductsOpen(false);
                      navigate("/products");
                    }}
                  >
                    {t("nav.industrialBlades")}
                    <ChevronDown
                      className={`w-3 h-3 shrink-0 transition-transform duration-200 ${productsOpen ? "rotate-180" : ""}`}
                      strokeWidth={2.5}
                    />
                  </button>
                </div>

                {/* Mixer Wear Parts — parallel business line mega menu */}
                <div onMouseMove={openMixer} onMouseLeave={closeMixer}>
                  <button
                    ref={mixerTrigger}
                    className={`${linkCls(isMixerRoute || mixerOpen)} flex items-center gap-1`}
                    aria-expanded={mixerOpen}
                    aria-controls="mixer-mega-menu"
                    onClick={event => {
                      if (event.detail === 0) {
                        if (mixerOpen) {
                          mixerMenu.current
                            ?.querySelector<HTMLElement>(
                              "a[href], button:not([disabled])"
                            )
                            ?.focus();
                        } else {
                          keyboardMenu.current = "mixer";
                          openMixer();
                        }
                      } else {
                        setMixerOpen(false);
                        navigate("/mixer-wear-parts");
                      }
                    }}
                  >
                    <span className="text-balance whitespace-normal leading-tight">
                      {t("nav.mixerWearParts")}
                    </span>
                    <ChevronDown
                      className={`w-3 h-3 shrink-0 transition-transform duration-200 ${mixerOpen ? "rotate-180" : ""}`}
                      strokeWidth={2.5}
                    />
                  </button>
                </div>

                <div
                  ref={companyContainer}
                  onMouseEnter={openCompany}
                  onMouseLeave={closeCompany}
                  onFocusCapture={() => clearTimeout(companyCloseTimer.current)}
                  onBlur={event => {
                    if (
                      !event.currentTarget.contains(
                        event.relatedTarget as Node | null
                      )
                    ) {
                      setCompanyOpen(false);
                    }
                  }}
                >
                  <button
                    ref={companyTrigger}
                    type="button"
                    className={`${linkCls(companyOpen || location === "/about" || location === "/capabilities")} flex min-h-11 items-center gap-1`}
                    aria-expanded={companyOpen}
                    aria-controls="company-navigation"
                    onKeyDown={event => {
                      if (event.key !== "ArrowDown") return;
                      event.preventDefault();
                      if (companyOpen) {
                        companyMenu.current
                          ?.querySelector<HTMLElement>("a[href]")
                          ?.focus();
                      } else {
                        keyboardMenu.current = "company";
                        openCompany();
                      }
                    }}
                    onClick={() => {
                      if (companyOpen) {
                        setCompanyOpen(false);
                      } else {
                        openCompany();
                      }
                    }}
                  >
                    {t("nav.company")}
                    <ChevronDown
                      aria-hidden="true"
                      className={`size-3 shrink-0 transition-transform duration-200 ${companyOpen ? "rotate-180" : ""}`}
                      strokeWidth={2.5}
                    />
                  </button>
                  <div
                    ref={companyMenu}
                    id="company-navigation"
                    hidden={!companyOpen}
                    className="absolute inset-x-0 top-full max-h-[calc(100dvh-74px)] overflow-y-auto overscroll-contain border-t-2 border-navy border-b border-slate-200 bg-white"
                  >
                    <div className="home-content mx-auto grid max-w-7xl grid-cols-[1.1fr_0.8fr_1fr] items-center gap-12 px-6 py-7">
                      <div>
                        <p className="font-sans text-[24px] font-semibold leading-8 tracking-normal text-navy">
                          {t("navbar.companyTitle")}
                        </p>
                        <p className="mt-4 max-w-[36ch] font-sans text-[16px] font-normal leading-6 tracking-normal text-muted-foreground">
                          {t("navbar.companyDescription")}
                        </p>
                      </div>
                      <div className="flex flex-col items-start gap-5 border-s border-slate-200 ps-10">
                        <Link
                          href="/about"
                          aria-current={
                            location === "/about" ? "page" : undefined
                          }
                          onClick={() => setCompanyOpen(false)}
                          className={`${megaMenuHeading} inline-flex min-h-11 items-center hover:no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0068ad] aria-[current=page]:text-action-hover`}
                        >
                          {t("nav.about")}
                        </Link>
                        <Link
                          href="/capabilities"
                          aria-current={
                            location === "/capabilities" ? "page" : undefined
                          }
                          onClick={() => setCompanyOpen(false)}
                          className={`${megaMenuHeading} inline-flex min-h-11 items-center hover:no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0068ad] aria-[current=page]:text-action-hover`}
                        >
                          {t("nav.capabilities")}
                        </Link>
                      </div>
                      <div className="aspect-[16/9] w-full max-w-[440px] justify-self-end overflow-hidden bg-slate-100">
                        <img
                          src="/images/about/factory-aerial-640w.webp"
                          srcSet="/images/about/factory-aerial-640w.webp 640w, /images/about/factory-aerial-960w.webp 960w"
                          sizes="(min-width: 1536px) 440px, 30vw"
                          alt={t("companyAbout.hero.alt")}
                          width={640}
                          height={364}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover object-bottom"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {NAV_LINKS.map(item => (
                  <Link key={item.path} href={item.path}>
                    <span className={linkCls(isActive(item.path))}>
                      {item.label}
                    </span>
                  </Link>
                ))}
              </div>

              <Link
                href="/contact"
                className="inline-flex min-h-11 items-center justify-center whitespace-nowrap bg-[#003366] hover:bg-[#001f4d] text-white text-[14px] font-bold tracking-wide px-4 py-2 rounded-none transition-colors duration-200 shadow-none"
              >
                {t("cta.getQuote")}
              </Link>

              <LanguageSwitcher variant="light" />
            </div>
          </div>
        </div>

        <AnimatePresence>
          {productsOpen && (
            <motion.div
              id="products-mega-menu"
              className="hidden xl:block"
              ref={productsMenu}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0, pointerEvents: "auto" }}
              exit={{ opacity: 0, y: -8, pointerEvents: "none" }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              onMouseEnter={openProducts}
              onMouseLeave={closeProducts}
            >
              <ProductsMegaMenu onClose={() => setProductsOpen(false)} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Mixer Wear Parts Mega Menu ─────────────────────────────────── */}
        <AnimatePresence>
          {mixerOpen && (
            <motion.div
              id="mixer-mega-menu"
              className="hidden xl:block"
              ref={mixerMenu}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0, pointerEvents: "auto" }}
              exit={{ opacity: 0, y: -8, pointerEvents: "none" }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              onMouseEnter={openMixer}
              onMouseLeave={closeMixer}
            >
              <MixerMenu onClose={() => setMixerOpen(false)} />
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
}
