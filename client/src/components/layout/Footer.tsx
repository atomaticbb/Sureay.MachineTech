import { Facebook, Mail, Minus, Phone, Plus } from "lucide-react";
import Link from "@/components/common/SiteLink";
import { useIsMobile } from "@/hooks/useMobile";
import { useTranslation } from "@/lib/useTranslation";
import { getMixerCategories } from "@/data/locales";

const PRODUCT_LINKS = [
  {
    // "Rotary slitter knives" is a family term covering every slitter variant,
    // so this site-wide anchor points at the category hub, not the film & tape
    // product page. The hub is the page that should rank for it.
    labelKey: "footer.productLinks.rotarySlitter",
    href: "/categories/slitter-knives",
  },
  {
    labelKey: "footer.productLinks.shredder",
    href: "/products/twin-shaft-blades-recycling",
  },
  {
    labelKey: "footer.productLinks.metalShear",
    href: "/categories/shear-blades#metal-shearing",
  },
  {
    labelKey: "footer.productLinks.paperCutting",
    href: "/categories/paper-cutting-knives",
  },
  {
    labelKey: "footer.productLinks.tissueLogSaw",
    href: "/products/tissue-log-saw-blades",
  },
];

const LINK =
  "inline-flex items-center min-h-11 md:min-h-8 hover:text-white hover:underline underline-offset-4";
const SOCIAL =
  "flex size-11 items-center justify-center text-white hover:text-slate-300 transition-colors";
const LEGAL =
  "inline-flex min-h-11 items-center hover:text-white hover:underline underline-offset-4";

export default function Footer() {
  const { t, lang } = useTranslation();
  const isMobile = useIsMobile();
  const year = new Date().getFullYear();
  const columns = [
    {
      title: t("nav.industrialBlades"),
      all: { label: t("cta.viewAllProducts"), href: "/products" },
      links: PRODUCT_LINKS.map(({ labelKey, href }) => ({
        label: t(labelKey),
        href,
      })),
    },
    {
      title: t("nav.mixerWearParts"),
      all: { label: t("footer.viewAllWearParts"), href: "/mixer-wear-parts" },
      links: getMixerCategories(lang).map(c => ({
        label: c.name,
        href: c.link,
      })),
    },
    {
      title: t("footer.company"),
      links: [
        { label: t("nav.about"), href: "/about" },
        { label: t("nav.capabilities"), href: "/capabilities" },
        { label: t("nav.news"), href: "/news" },
        { label: t("nav.contact"), href: "/contact" },
      ],
    },
  ];

  return (
    <footer className="border-t border-slate-800 bg-[#0a1219] text-[14px] leading-5 text-slate-300 [overflow-wrap:anywhere] [&_:focus-visible]:outline-white">
      <div className="home-content max-w-7xl mx-auto px-6 sm:px-8">
        <div className="grid gap-x-4 pt-8 md:grid-cols-[1.3fr_1fr_1.2fr_0.7fr] md:py-12 lg:gap-x-6">
          <div className="flex flex-col items-start gap-5 pb-8 md:gap-6 md:pb-0">
            <Link href="/" className="-ms-2.5 -my-3">
              <img
                src="/sureay-wordmark.svg"
                alt="SUREAY"
                className="h-auto w-[180px] brightness-0 invert"
                width={252}
                height={80}
              />
            </Link>
            <div className="space-y-3">
              <p className="flex items-center gap-2">
                <Mail className="size-4" strokeWidth={1.6} aria-hidden="true" />
                <span dir="ltr">lynn@sureay.com</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone
                  className="size-4"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
                <span dir="ltr">+86 180 0555 0657</span>
              </p>
            </div>
            <div className="-ms-3 flex gap-1">
              <a
                href="https://www.linkedin.com/in/lynn-shang-sureay"
                aria-label="LinkedIn"
                target="_blank"
                rel="noreferrer noopener"
                className={SOCIAL}
              >
                <svg
                  aria-hidden="true"
                  className="size-5 fill-current"
                  viewBox="0 0 24 24"
                >
                  <path d="M4.98 3.5c0 1.381-1.11 2.5-2.48 2.5S0 4.881 0 3.5C0 2.12 1.11 1 2.5 1s2.48 1.12 2.48 2.5zM5 8H0v16h5V8zm7.982 0H8.014v16h4.969v-8.399c0-4.67 6.029-5.052 6.029 0V24H24V13.869c0-7.88-8.922-7.593-11.018-3.714V8z" />
                </svg>
              </a>
              <a
                href="https://www.youtube.com/@SureayBlades"
                aria-label="YouTube"
                target="_blank"
                rel="noreferrer noopener"
                className={SOCIAL}
              >
                <svg
                  aria-hidden="true"
                  className="size-6 fill-current"
                  viewBox="0 0 24 24"
                >
                  <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z" />
                </svg>
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=61597594679189"
                aria-label="Facebook"
                target="_blank"
                rel="noreferrer noopener"
                className={SOCIAL}
              >
                <Facebook
                  aria-hidden="true"
                  className="size-6 fill-current"
                  strokeWidth={0}
                />
              </a>
            </div>
          </div>

          {columns.map(({ title, links, all }) => {
            const list = (
              <ul>
                {links.map(({ href, label }) => (
                  <li key={href}>
                    <Link href={href} className={LINK}>
                      {label}
                    </Link>
                  </li>
                ))}
                {isMobile && all && (
                  <li>
                    <Link href={all.href} className={LINK}>
                      {all.label}
                    </Link>
                  </li>
                )}
              </ul>
            );

            return isMobile ? (
              <details
                key={title}
                className="group border-t border-slate-700 open:pb-2"
              >
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 font-semibold text-white [&::-webkit-details-marker]:hidden">
                  {title}
                  <Plus
                    className="size-4 shrink-0 group-open:hidden"
                    aria-hidden="true"
                  />
                  <Minus
                    className="hidden size-4 shrink-0 group-open:block"
                    aria-hidden="true"
                  />
                </summary>
                {list}
              </details>
            ) : (
              <div key={title}>
                <h3 className="mb-4 font-semibold leading-6 text-white">
                  {all ? (
                    <Link
                      href={all.href}
                      className="hover:underline underline-offset-4"
                    >
                      {title}
                    </Link>
                  ) : (
                    title
                  )}
                </h3>
                {list}
              </div>
            );
          })}
        </div>

        <div className="flex flex-col items-center justify-between gap-x-4 border-t border-slate-700 pt-6 pb-3 text-[12px] text-slate-300 md:flex-row md:py-4">
          <p className="text-center md:text-start">
            © {year} {t("footer.copyrightCompany")}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-4 md:gap-x-6">
            <button
              type="button"
              className={LEGAL}
              onClick={() =>
                window.dispatchEvent(new window.Event("sureay:cookie-settings"))
              }
            >
              {t("cookieConsent.title")}
            </button>
            <Link href="/privacy-policy" className={LEGAL}>
              {t("footer.privacyPolicy")}
            </Link>
            <Link href="/terms" className={LEGAL}>
              {t("footer.terms")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
