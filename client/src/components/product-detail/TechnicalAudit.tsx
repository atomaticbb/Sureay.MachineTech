/**
 * TechnicalAudit — ZONE 3: Engineering Advantages grid.
 * Renders blade.components[] as an equal-height 3-column card grid on desktop.
 */

import { Link } from "wouter";
import { useLang } from "@/contexts/LangContext";
import { getWebpImageSrcSet, type Blade } from "@/data/blades";
import { getBladeById } from "@/data/locales";
import { useTranslation } from "@/lib/useTranslation";

interface TechnicalAuditProps {
  blade: Blade;
}

/** Split description into [first sentence, remainder]. */
function splitFirstSentence(text: string): [string, string] {
  const match = text.match(/^(.+?[.!?])\s+([\s\S]+)$/);
  return match ? [match[1], match[2]] : [text, ""];
}

export default function TechnicalAudit({ blade }: TechnicalAuditProps) {
  const lang = useLang();
  const { t } = useTranslation();
  const showMixerLabels = lang !== "en" && blade.link.startsWith("/mixer-wear-parts/");
  if (!blade.components || blade.components.length === 0) return null;
  const { caseStudy } = blade;

  return (
    <section
      aria-label={t("productDetail.technicalAudit.headline")}
      className="site-section site-content max-w-7xl mx-auto px-6 sm:px-8"
    >
      {/* Section header */}
      {showMixerLabels && (
        <p className="font-mono text-[12px] text-slate-700  tracking-widest mb-3">
          {t("productDetail.technicalAudit.eyebrow")}
        </p>
      )}
      <h2 className="font-black text-4xl text-[#001f4d]  tracking-tight mb-8">
        {t("productDetail.technicalAudit.headline")}
      </h2>

      {blade.componentsIntro && (
        <p className="text-description text-slate-600 leading-relaxed max-w-[80ch] mb-8">
          {blade.componentsIntro}
        </p>
      )}

      {/* 3-column card grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {blade.components.slice(0, 3).map(comp => {
          const [lead, rest] = splitFirstSentence(comp.description);

          return (
            <div
              key={comp.id}
              className="border border-slate-200 border-t-4 border-t-slate-900 p-8 bg-white flex flex-col"
            >
              {showMixerLabels && (
                <div className="mb-4">
                  <span className="font-mono text-[12px] text-[#003366] font-bold  bg-[#003366]/10 px-2 py-0.5 tracking-widest">
                    {comp.tag}
                  </span>
                </div>
              )}

              {/* Title */}
              <h3 className="text-base font-black text-[#001f4d]  tracking-tight leading-tight mb-4">
                {comp.title}
              </h3>

              {/* Description — first sentence bolded as a scannable TL;DR */}
              <p className="text-description text-slate-600 leading-relaxed">
                <span className="font-semibold text-slate-900">{lead}</span>
                {rest && <> {rest}</>}
              </p>
              {comp.relatedBladeIds?.map(id => {
                const relatedBlade = getBladeById(id, lang);
                return relatedBlade && (
                  <Link
                    key={id}
                    href={relatedBlade.link}
                    className="mt-3 self-start text-sm font-semibold text-[#003366] underline underline-offset-4"
                  >
                    {relatedBlade.name}
                  </Link>
                );
              })}
            </div>
          );
        })}
      </div>

      {caseStudy && (
        <figure className="mt-6 grid items-center gap-6 bg-slate-50 md:grid-cols-[16rem_1fr] lg:gap-10 xl:grid-cols-[24rem_1fr]">
          <img
            src={caseStudy.image}
            srcSet={getWebpImageSrcSet(caseStudy.image, caseStudy.dimensions)}
            sizes="auto, (min-width: 1280px) 384px, (min-width: 768px) 256px, (min-width: 416px) 384px, calc(100vw - 32px)"
            width={caseStudy.dimensions.width}
            height={caseStudy.dimensions.height}
            loading="lazy"
            decoding="async"
            alt={caseStudy.alt}
            className="mx-auto h-auto w-full max-w-sm"
          />
          <figcaption className="max-w-[68ch] px-6 pb-6 md:py-6 md:ps-0">
            <h3 className="text-xl font-black leading-tight text-[#001f4d] lg:text-2xl">
              {caseStudy.title}
            </h3>
            <p className="mt-3 text-description leading-relaxed text-slate-700">
              {caseStudy.description}
            </p>
            <Link
              href={`/news/${caseStudy.articleId}`}
              className="mt-4 inline-block font-semibold text-[#003366] underline underline-offset-4 hover:text-[#001f4d]"
            >
              {caseStudy.linkLabel}
            </Link>
          </figcaption>
        </figure>
      )}
    </section>
  );
}
