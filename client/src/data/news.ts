/**
 * news.ts — Corporate Dispatches Data Layer
 * Single source of truth for all news/dispatch articles.
 */

import { industrialBladeCatalogArticle } from "./industrialBladeCatalogArticle";
import { industrialBladeManufacturersArticle } from "./industrialBladeManufacturersArticle";
import { mixerLinerMaterialArticle } from "./mixerLinerMaterialArticle";
import { sicomaPolandShipmentArticle } from "./sicomaPolandShipmentArticle";
import { wearPartsLaunchArticle } from "./wearPartsLaunchArticle";

// ── Interfaces ────────────────────────────────────────────────────────────────

export interface NewsContent {
  type:
    | "paragraph"
    | "h2"
    | "h3"
    | "callout"
    | "image"
    | "table"
    | "faq"
    | "gallery"
    | "stats"
    | "cta"
    | "brandLogo"
    | "mainProducts"
    | "divider"
    | "list";
  value: string;
  id?: string;
  imageSrcSet?: string;
  imageWidth?: number;
  imageHeight?: number;
  tableCaption?: string;
  images?: { src: string; alt: string; caption: string; href?: string }[];
  stats?: { value: string; label: string }[];
  description?: string;
  links?: { label: string; href: string }[];
  /** Optional accessible description and visible caption for article figures. */
  imageAlt?: string;
  imageCaption?: string;
  alt?: string;
  caption?: string;
  items?: string[];
  ordered?: boolean;
  tableHeaders?: string[];
  tableRows?: string[][];
  /** Only used when type === "faq" — rendered as a visible Q&A list and
   *  collected into a matching FAQPage JSON-LD block by NewsDetail.tsx. */
  faqItems?: { question: string; answer: string }[];
}

export interface DispatchArticle {
  id: string;
  tag: string;
  date: string;
  modifiedDate?: string;
  authorType?: "Person" | "Organization";
  exactSeoTitle?: boolean;
  title: string;
  excerpt: string;
  image: string;
  imageLayout?: "catalog";
  imageSrcSet?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
  readTime: string;
  isFeatured?: boolean;
  seoTitle?: string;
  metaDescription?: string;
  keywords?: string;
  relatedProductIds?: string[];
  /** Answer-first key facts, rendered between the excerpt and author byline
   *  so AI engines and skimming readers get a direct answer above the fold. */
  keyFacts?: { label?: string; intro: string; bullets: string[] };
  content: NewsContent[];
}

export type DispatchAuthor =
  | "Amelia"
  | "Eric"
  | "lynn"
  | "Xu Zhengnan"
  | "Sureay Machinery Technology";

interface DispatchAuthorInfo {
  title: string;
  bio: string;
}

const DISPATCH_AUTHOR_INFO: Record<DispatchAuthor, DispatchAuthorInfo> = {
  Amelia: {
    title: "Delivery Manager",
    bio: "Amelia is the Delivery Manager at Sureay.",
  },
  "Sureay Machinery Technology": {
    title: "Mixer wear parts supplier",
    bio: "Sureay supplies cast liners, mixing blades, mixing arms and scrapers for concrete mixing plants. This guide combines our published product range with cited materials research and technical specifications.",
  },
  Eric: {
    title: "International Sales Manager",
    bio: "Eric specializes in the cross-border B2B trade of industrial machine blades, offering practical expertise in material selection (such as D2 and Tungsten Carbide) and customized cutting solutions to help global clients maximize production efficiency.",
  },
  lynn: {
    title: "International Sales Manager",
    bio: "Dedicated to providing seamless supply chain services and technical support for overseas buyers, Lynn is well-versed in global market standards for slitting knives and paper guillotine blades, ensuring clients receive highly cost-effective and professional products.",
  },
  "Xu Zhengnan": {
    title: "Foundry Engineer",
    bio: "Xu Zhengnan is a Foundry Engineer at Sureay, focused on material selection, casting geometry, and fitment for mixer wear parts.",
  },
};

const DISPATCH_MONTHS: Record<string, number> = {
  JAN: 0,
  FEB: 1,
  MAR: 2,
  APR: 3,
  MAY: 4,
  JUN: 5,
  JUL: 6,
  AUG: 7,
  SEP: 8,
  OCT: 9,
  NOV: 10,
  DEC: 11,
};

function parseDispatchDate(date: string): number {
  const [day, month, year] = date.split(".");
  const monthIndex = DISPATCH_MONTHS[month];

  if (!day || monthIndex === undefined || !year) {
    return 0;
  }

  return new Date(Number(year), monthIndex, Number(day)).getTime();
}

function sortDispatchesByDate(
  dispatches: DispatchArticle[]
): DispatchArticle[] {
  return [...dispatches].sort(
    (left, right) =>
      parseDispatchDate(right.date) - parseDispatchDate(left.date)
  );
}

// ── Data ──────────────────────────────────────────────────────────────────────

export const ALL_DISPATCHES: DispatchArticle[] = [
  industrialBladeCatalogArticle,
  wearPartsLaunchArticle,
  industrialBladeManufacturersArticle,
  sicomaPolandShipmentArticle,
  mixerLinerMaterialArticle,
  {
    id: "concrete-mixer-wear-parts",
    tag: "PRODUCT INSIGHT",
    date: "21.OCT.2026",
    title: "Concrete Mixer Wear Parts: Liners, Blades, Mixing Arms & Shaft Seals",
    excerpt:
      "Replacement liners, blades, mixing arms, scrapers and shaft seal components for concrete batching plants. Explore Sureay’s wear-part range and the casting capability behind it.",
    image: "/images/news/mixer-wear-parts-oem-matching-arms.webp",
    imageAlt:
      "Concrete mixer mixing arms and liner plates arranged on the workshop floor",
    readTime: "6 MIN",
    seoTitle: "Concrete Mixer Wear Parts: Liners, Blades & Arms | Sureay",
    metaDescription:
      "Explore Sureay concrete mixer wear parts: liners, blades, mixing arms, scrapers and shaft seals, backed by lost foam casting and wear-resistant materials.",
    keywords:
      "concrete mixer wear parts, concrete mixer spare parts, concrete mixer liners, concrete mixer blades, mixing arms, mixer shaft seals, twin shaft mixer wear parts, aftermarket concrete mixer parts, lost foam casting",
    content: [
      {
        type: "h2",
        value: "Concrete Mixer Wear Parts for Batching Plants",
      },
      {
        type: "paragraph",
        value:
          "Sureay supplies **concrete mixer wear parts** for the abrasive conditions inside concrete batching plant mixers. Our range brings together liner plates, mixing blades and paddles, mixing arms, scrapers and shaft seal components, with replacement options for widely used mixer brands and series.",
      },
      {
        type: "paragraph",
        value:
          "From an individual replacement blade to a complete liner set, the range covers the parts that keep material moving through the mixing chamber. Wear-resistant iron castings, tough cast-steel arms and shaft-end sealing components serve ready-mix and precast concrete production.",
      },
      {
        type: "cta",
        value: "Find Your Concrete Mixer Wear Parts",
        description: "Explore the range or contact Sureay for replacement parts.",
        links: [
          {
            label: "Request a Quote",
            href: "/contact",
          },
          {
            label: "View Concrete Mixer Parts",
            href: "/mixer-wear-parts/concrete-mixing-plant",
          },
        ],
      },
      {
        type: "h2",
        value: "Main Concrete Mixer Wear Parts We Supply",
      },
      {
        type: "list",
        value: "Main concrete mixer wear parts",
        items: [
          "[**Liner Plates**](/mixer-wear-parts/concrete-mixing-plant/concrete-liner-plate) — Chamber protection, supplied as individual plates or complete sets.",
          "[**Blades & Paddles**](/mixer-wear-parts/concrete-mixing-plant/concrete-mixer-blade) — Wear-resistant castings that move and mix the batch.",
          "[**Mixing Arms**](/mixer-wear-parts/concrete-mixing-plant/concrete-mixing-arm) — Tough cast-steel supports for mixer blades and scrapers.",
          "[**Scraper Blades**](/mixer-wear-parts/concrete-mixing-plant/concrete-scraper) — Replacement wear parts for chamber walls and floors.",
          "[**Shaft Seal Components**](/mixer-wear-parts/concrete-mixing-plant/concrete-wear-seal) — Sealing parts for slurry containment and shaft-end protection.",
        ],
      },
      {
        type: "gallery",
        value: "Concrete mixer wear parts gallery",
        images: [
          {
            src: "/images/news/concrete-mixer-wear-parts/liner-plates.webp",
            alt: "Concrete mixer liner plate with two recessed mounting holes",
            caption: "Concrete mixer liner plates",
            href: "/mixer-wear-parts/concrete-mixing-plant/concrete-liner-plate",
          },
          {
            src: "/images/news/concrete-mixer-wear-parts/mixer-blades.webp",
            alt: "Cast concrete mixer blade with two mounting holes",
            caption: "Mixing blades and paddles",
            href: "/mixer-wear-parts/concrete-mixing-plant/concrete-mixer-blade",
          },
          {
            src: "/images/news/concrete-mixer-wear-parts/mixing-arms.webp",
            alt: "Concrete mixer mixing arm with a split hub and slotted mounting holes",
            caption: "Concrete mixer mixing arm",
            href: "/mixer-wear-parts/concrete-mixing-plant/concrete-mixing-arm",
          },
          {
            src: "/images/news/concrete-mixer-wear-parts/scraper-blades.webp",
            alt: "Concrete mixer replacement scraper blade",
            caption: "Concrete mixer scrapers",
            href: "/mixer-wear-parts/concrete-mixing-plant/concrete-scraper",
          },
          {
            src: "/images/news/concrete-mixer-wear-parts/shaft-seal-components.webp",
            alt: "Concrete mixer inner seal ring for the shaft sealing assembly",
            caption: "Shaft seal components: inner seal ring",
            href: "/mixer-wear-parts/concrete-mixing-plant/concrete-wear-seal",
          },
          {
            src: "/images/news/concrete-mixer-wear-parts/mixing-paddles.webp",
            alt: "Cast paddle for a concrete mixer replacement application",
            caption: "Replacement mixing paddles",
            href: "/mixer-wear-parts/concrete-mixing-plant/concrete-mixer-blade",
          },
        ],
      },
      {
        type: "h2",
        value: "Replacement Parts for Popular Concrete Mixer Brands",
      },
      {
        type: "paragraph",
        value:
          "Sureay’s concrete mixer wear-part catalog covers replacement applications for **SICOMA, BHS, Liebherr, MEKA, Simem, SANY, Zoomlion, TEKA and Eirich** equipment. The range includes liners, blades, arms, scrapers and sealing components for the mixer configurations used in batching plants worldwide.",
      },
      {
        type: "h3",
        value: "Core Mixer Series and Model Examples",
      },
      {
        type: "table",
        value: "Popular concrete mixer brands and representative models",
        tableHeaders: ["Brand", "Core series / model examples", "Mixer type"],
        tableRows: [
          [
            "SICOMA",
            "MAO 1500, MAO 2000, MAO 3000; MPC 1000, MPC 1500, MPC 2000",
            "MAO: twin-shaft; MPC: planetary",
          ],
          ["BHS", "DKX 2.25, DKX 3.00, DKX 4.50", "Twin-shaft batch mixer"],
          [
            "Liebherr",
            "DW 2.5, DW 3.0, DW 4.5; RIM 1.5-D, RIM 2.25-D",
            "DW: twin-shaft; RIM: ring-pan",
          ],
          [
            "MEKA",
            "MB-T 1.0, MB-T 2.0, MB-T 3.33; MB-P 0.5, MB-P 1.0, MB-P 2.0",
            "MB-T: twin-shaft; MB-P: planetary",
          ],
          [
            "SIMEM",
            "MSO; SUN 751, SUN 1501, SUN 2501",
            "MSO: twin-shaft; SUN: planetary",
          ],
          [
            "TEKA",
            "THZ 1500, THZ 3000; TPZ 750, TPZ 2250",
            "THZ: pan; TPZ: planetary",
          ],
          ["Eirich", "R12, RV16, RV19, RV24", "Intensive mixer"],
          ["SANY", "JS1500, JS2000CK, JS3000E", "Twin-shaft mixer"],
          ["Zoomlion", "JS1000, JS1500, JS2000, JS3000", "Twin-shaft mixer"],
        ],
      },
      {
        type: "paragraph",
        value:
          "Our aftermarket range gives plant operators, spare-parts distributors and service companies access to individual components and grouped wear-part supply. Looking for replacement parts for your mixer brand or series? [Contact Sureay](/contact) for available options.",
      },
      {
        type: "h2",
        value: "Twin-Shaft and Planetary Mixer Wear Parts",
      },
      {
        type: "paragraph",
        value:
          "**Twin-shaft mixer wear parts** include chamber liners, mixing paddles, supporting arms, scrapers and shaft-end seals. Sureay brings these product families together for plants sourcing parts for both shafts and the surrounding mixing chamber.",
      },
      {
        type: "paragraph",
        value:
          "The range also serves planetary concrete mixer applications, with wear components for the chamber surfaces and rotating mixing tools. Whether the order is for replacement paddles or a wider set of chamber parts, our [concrete mixing plant range](/mixer-wear-parts/concrete-mixing-plant) provides a direct starting point.",
      },
      {
        type: "h2",
        value: "Wear-Resistant Materials for Mixer Parts",
      },
      {
        type: "h3",
        value: "High-Chromium Cast Iron",
      },
      {
        type: "paragraph",
        value:
          "High-chromium cast iron is available for liners, blades and scrapers exposed to abrasive aggregate. Its hard carbide structure provides wear resistance on the surfaces that work directly against the batch. Controlled casting and heat treatment support the intended properties of the finished wear component.",
      },
      {
        type: "h3",
        value: "Ni-Hard Cast Iron",
      },
      {
        type: "paragraph",
        value:
          "Ni-Hard is an established wear-resistant cast iron used in abrasive industrial service. Sureay offers Ni-Hard options within the concrete mixer wear-part range, including chamber liners. It provides another casting option for replacement components working in repeated mixing cycles.",
      },
      {
        type: "h3",
        value: "Tough Cast Steel for Mixing Arms",
      },
      {
        type: "paragraph",
        value:
          "Load-bearing mixing arms use tough cast steel, including ZG310-570, to carry the forces between the shaft and the mixing tools. The range combines abrasion-resistant iron for wear faces with cast-steel options for supporting components.",
      },
      {
        type: "h2",
        value: "Lost Foam Casting for Concrete Mixer Wear Parts",
      },
      {
        type: "paragraph",
        value:
          "Lost foam casting is a key process behind Sureay’s cast mixer wear parts. A shaped foam pattern defines the component, and molten metal replaces the pattern during pouring. This approach supports complex contours, shaped arm bodies and mounting features within a single casting.",
      },
      {
        type: "paragraph",
        value:
          "For mixer wear parts, that flexibility supports repeatable profiles across liners, blades and arms. Producing more of the component’s shape during casting can also reduce the amount of material that needs to be removed during finishing.",
      },
      {
        type: "paragraph",
        value:
          "Our manufacturing approach brings together **wear-resistant materials, controlled casting and heat treatment** to support consistent wear performance and long service life. The focus is a well-made finished component: the casting shape, material structure and working surfaces all contribute.",
      },
      {
        type: "h2",
        value: "Large-Scale Casting Capability",
      },
      {
        type: "paragraph",
        value:
          "Our mixer wear-part production combines multiple molding processes with **six automatic melting furnace systems**. Our annual casting capacity reaches **83,000 tonnes** across our production lines, including a dedicated lost foam casting line.",
      },
      {
        type: "stats",
        value: "Our casting capacity",
        stats: [
          {
            value: "83,000",
            label: "tonnes / year across casting lines",
          },
          {
            value: "6",
            label: "automatic melting furnace systems",
          },
          {
            value: "15,000",
            label: "tonnes / year in lost foam casting",
          },
        ],
      },
      {
        type: "table",
        value: "Our casting lines",
        tableHeaders: ["Casting process", "Annual capacity"],
        tableRows: [
          ["DISA vertical molding", "30,000 tonnes"],
          ["Automated digital cold-core-box / shell molding", "36,000 tonnes"],
          ["Lost foam casting", "15,000 tonnes"],
          ["Sodium silicate and coated-sand molding", "2,000 tonnes"],
        ],
      },
      {
        type: "paragraph",
        value:
          "This mix of casting processes provides the manufacturing base behind a broad range of wear-part shapes and batch production. Melting, molding and downstream finishing work together to support repeat replacement supply.",
      },
      {
        type: "h2",
        value: "Heat Treatment & Finished-Part Quality",
      },
      {
        type: "paragraph",
        value:
          "Heat treatment develops the intended material properties of wear-resistant castings. Our facilities include a tunnel-type heat-treatment line rated at **25 tonnes per day**, a gas-fired furnace at **50 tonnes per day**, a car-bottom furnace at **20 tonnes per day**, and additional heat-treatment equipment rated at **10 tonnes per day**.",
      },
      {
        type: "paragraph",
        value:
          "Alongside casting and heat treatment, our equipment range includes physical testing facilities and coordinate measurement. We use these capabilities to support material testing and dimensional inspection as castings move toward finished parts.",
      },
      {
        type: "h3",
        value: "From Casting to Finished Mixer Wear Parts",
      },
      {
        type: "gallery",
        value: "Our casting and heat-treatment facilities",
        images: [
          {
            src: "/images/news/concrete-mixer-wear-parts/shell-moulding-line.webp",
            alt: "Our automated shell molding production equipment",
            caption: "Our automated shell molding line",
          },
          {
            src: "/images/news/concrete-mixer-wear-parts/heat-treatment-line.webp",
            alt: "Our gas-fired tunnel heat-treatment line",
            caption: "Our gas-fired tunnel heat-treatment line",
          },
        ],
      },
      {
        type: "list",
        value: "Manufacturing stages",
        ordered: true,
        items: [
          "**Melting and molding:** prepare the alloy and form the part geometry through lost foam or other molding processes.",
          "**Heat treatment:** develop the specified material properties for the casting.",
          "**Cleaning and finishing:** remove molding residue and finish the surfaces and mounting features.",
          "**Inspection:** check the finished components before packing for supply.",
        ],
      },
      {
        type: "h2",
        value: "Why Choose Sureay for Concrete Mixer Wear Parts",
      },
      {
        type: "image",
        value:
          "/images/news/concrete-mixer-wear-parts/physical-testing-laboratory.webp",
        imageAlt: "Physical testing equipment in our laboratory",
        imageCaption:
          "Our physical testing laboratory supporting casting quality control.",
      },
      {
        type: "paragraph",
        value:
          "We combine a focused mixer wear-part range with casting expertise and established production facilities. Our team brings the main chamber wear components and shaft seal products together in one product range.",
      },
      {
        type: "list",
        value: "Sureay supply capabilities",
        items: [
          "**A broad product range:** concrete mixer liners, blades, paddles, arms, scrapers and shaft seal components.",
          "**Replacement supply for established mixer brands:** options across twin-shaft and planetary applications.",
          "**Wear-resistant material options:** high-chromium iron, Ni-Hard and tough cast steel for different component roles.",
          "**Casting and finishing capability:** lost foam casting, multiple molding processes, heat treatment and inspection.",
          "**Individual parts and grouped supply:** from a replacement component to liner sets and wider wear-part orders.",
        ],
      },
      {
        type: "cta",
        value: "Get Concrete Mixer Wear Parts from Sureay",
        description:
          "Contact our team for replacement liners, blades, mixing arms, scrapers and shaft seal components for your concrete plant.",
        links: [
          {
            label: "Request a Quote",
            href: "/contact",
          },
          {
            label: "Explore the Product Range",
            href: "/mixer-wear-parts/concrete-mixing-plant",
          },
        ],
      },
    ],
  },
  {
    id: "concrete-mixing-plant-parts-complete-guide",
    tag: "TECHNICAL GUIDE",
    date: "10.OCT.2026",
    title:
      "Concrete Mixing Plant Parts: A Complete Guide to Functions, Wear Points, and Replacement Planning",
    excerpt:
      "The mixing arm, liner plate, blade, scraper, and shaft seal wear for different reasons and should not be replaced by calendar alone. This guide explains what each part does, what failure looks like, and how to plan a practical shutdown scope.",
    image:
      "/images/mixer-parts/hero/concrete-mixing-plant-scene.webp",
    readTime: "8 MIN",
    seoTitle:
      "Concrete Mixing Plant Parts: Complete Wear Parts Guide | Sureay",
    metaDescription:
      "A practical guide to concrete mixing plant parts: mixing arms, liner plates, blades, scrapers, and shaft seals. Learn their functions, wear signals, materials, and replacement planning.",
    keywords:
      "concrete mixing plant parts, concrete mixer wear parts, concrete mixer liner plates, concrete mixing arms, concrete mixer blades, concrete scraper, mixer shaft seal, concrete plant replacement parts",
    relatedProductIds: [
      "concrete-mixing-arm",
      "concrete-liner-plate",
      "concrete-scraper",
      "concrete-mixer-blade",
      "concrete-wear-seal",
    ],
    content: [
      {
        type: "paragraph",
        value:
          "A concrete mixer can keep turning long after the mixing tool has stopped doing its job well. The first signs are usually quiet: a longer mix cycle, material left on the drum wall after discharge, a small slurry leak at a shaft end, or a blade that has reached the end of its adjustment slot. Leave those signs until something breaks, and a simple wear-part change becomes an unplanned shutdown with damage to adjacent parts.",
      },
      {
        type: "paragraph",
        value:
          "Scope and technical review: this guide applies to the wear parts inside twin-shaft and planetary concrete mixers: mixing arms, liner plates, blades, scrapers, and shaft wear seals. It is written by Sureay Foundry Engineer Xu Zhengnan. Use the current OEM service manual for your mixer model as the authority for clearance, torque, isolation, and any safety procedure.",
      },
      {
        type: "image",
        value:
          "/images/news/concrete-mixing-plant-parts-range.webp",
        imageAlt:
          "Concrete mixer wear parts including mixing arms, liner plates, scrapers, and blades",
        imageCaption:
          "Representative concrete mixer wear parts. Exact profiles and bolt patterns vary by mixer position and model.",
      },
      {
        type: "h2",
        value: "The Five Core Concrete Mixing Plant Wear Parts",
      },
      {
        type: "paragraph",
        value:
          "Every mixer design has its own part geometry, but the functions are consistent. The arm transfers the shaft load, the blades move the batch, the liners protect the chamber, the scrapers clean the wall and floor, and the seals protect the shaft ends. A part number tells you the fit; its position in this system tells you why it wears.",
      },
      {
        type: "table",
        value: "",
        tableHeaders: ["Part", "Primary job", "What normally ends its service life"],
        tableRows: [
          [
            "Mixing arm",
            "Carries blades and scrapers from the shaft into the batch",
            "Fatigue cracking at the hub, elongated bolt bosses, or distorted mounting faces",
          ],
          [
            "Liner plate",
            "Shields the drum wall and floor from aggregate abrasion",
            "Thinning, cracked edges, loose fasteners, or a raised lip between plates",
          ],
          [
            "Mixer blade / paddle",
            "Lifts, folds, and shears aggregate, cement, and water into a uniform batch",
            "Rounded leading edge, lost clearance, or worn-out adjustment travel",
          ],
          [
            "Scraper",
            "Keeps the chamber wall and floor clear for complete discharge",
            "A widened wall clearance, rounded edge, or residue building up after discharge",
          ],
          [
            "Shaft wear seal",
            "Keeps slurry inside the chamber and grit out of the bearing area",
            "Weeping slurry, hardened or split seal material, or cement dust at the shaft end",
          ],
        ],
      },
      {
        type: "h2",
        value: "1. Mixing Arms: Check for Fatigue, Not Abrasion",
      },
      {
        type: "paragraph",
        value:
          "The mixing arm is the structural link between the shaft and the moving tools. It sees the reversing torque of every loaded batch, so it needs toughness rather than a highly wear-resistant face. A hard iron that is suitable for a liner can be too brittle for an arm; the arm is commonly made in tough cast steel, such as ZG310-570 class material, to absorb shock instead of cracking at the hub.",
      },
      {
        type: "paragraph",
        value:
          "Inspect the hub, shaft connection, and bolt bosses whenever blades are removed. A crack near the hub, an oval bolt hole, or a mounting face that no longer holds the blade at its intended angle is a replacement signal. Installing fresh blades on an arm with worn bosses puts the new blade out of position from its first batch and shortens its useful life.",
      },
      {
        type: "image",
        value:
          "/images/mixer-parts/concrete-mixing-arm/concrete-mixing-arm-00.webp",
        imageAlt:
          "Cast steel concrete mixing arm with shaft hub and blade mounting points",
        imageCaption:
          "A concrete mixing arm transfers shaft load to the mixing tools; the hub and bolt bosses are key inspection points.",
      },
      {
        type: "h2",
        value: "2. Liner Plates: Protect the Chamber Before the Drum Wall Is Exposed",
      },
      {
        type: "paragraph",
        value:
          "Liner plates are the sacrificial wear surface inside the mixer. Sand, gravel, and recycled aggregate grind against them on every revolution, so Ni-Hard and high-chromium iron are common choices for their hard, abrasion-resistant working face. The correct grade depends on aggregate hardness, particle size, output, and the amount of impact in the mixer; hardness alone is not a complete specification.",
      },
      {
        type: "paragraph",
        value:
          "Look for uneven thinning, broken edges, loose bolts, and gaps between neighbouring plates. A single full-thickness replacement in a heavily worn row can stand proud of the adjacent plates and form a catch point for aggregate. For that reason, evaluate a liner row or high-wear section together. Replace it as a set when the remaining plates would leave a step against the new one.",
      },
      {
        type: "image",
        value:
          "/images/mixer-parts/concrete-liner-plate/concrete-liner-plate-00.webp",
        imageAlt:
          "Pair of concrete mixer liner plates with bolt holes",
        imageCaption:
          "Liner plates protect the chamber from aggregate abrasion and must seat flush with adjacent plates.",
      },
      {
        type: "callout",
        value:
          "Inspection note: do not wait until the drum wall is visible. Check liner thickness, fasteners, and seating faces together, because a loose liner can fail before the casting has reached its expected wear limit.",
      },
      {
        type: "h2",
        value: "3. Mixer Blades and Scrapers: Clearance Is Part of the Part",
      },
      {
        type: "paragraph",
        value:
          "The mixer blade or paddle lifts and folds the batch. The scraper works closer to the wall and floor, clearing the material that would otherwise remain after discharge. Both are abrasion parts, but their visible symptom is different: a worn blade usually appears first as longer cycle times, uneven mixing, or segregation; a worn scraper appears as residue on the chamber surfaces and incomplete discharge.",
      },
      {
        type: "paragraph",
        value:
          "For both parts, profile and clearance are as important as material grade. As the edge wears back, the gap to the liner opens. Slotted mounting holes may provide adjustment travel, but once that travel is used, further adjustment cannot restore the design clearance. Renew the part before it begins to wear its mounting surface or the liner behind it.",
      },
      {
        type: "image",
        value:
          "/images/mixer-parts/concrete-mixer-blade/concrete-mixer-blade-00.webp",
        imageAlt:
          "Concrete mixer blade with slotted mounting holes",
        imageCaption:
          "A mixer blade with slotted holes for clearance adjustment; replace it when its edge or adjustment travel is spent.",
      },
      {
        type: "table",
        value: "",
        tableHeaders: ["Observed condition", "Likely part to inspect", "Maintenance response"],
        tableRows: [
          [
            "Mix cycle is getting longer or batch texture is less uniform",
            "Mixer blades, arm mounting faces, and liner clearance",
            "Measure edge wear and clearance; replace blades that cannot be reset to the required position",
          ],
          [
            "Concrete remains on the drum wall or floor after discharge",
            "Scrapers, their adjustment slots, and adjacent liners",
            "Reset clearance where adjustment remains; replace the scraper when the edge or slots are spent",
          ],
          [
            "A new blade or scraper loosens unusually quickly",
            "Arm bosses, fasteners, and the mounting surface",
            "Correct the worn mounting point before fitting another wear casting",
          ],
          [
            "Liner is grooved only along one path",
            "Blade or scraper alignment",
            "Check the tool position and arm geometry before treating the liner as an isolated failure",
          ],
        ],
      },
      {
        type: "h2",
        value: "4. Shaft Wear Seals: Small Leaks Need an Early Response",
      },
      {
        type: "paragraph",
        value:
          "The shaft seal is not a cast wear face, but it is one of the most consequential service parts in the mixer. It separates wet slurry inside the chamber from the bearing area outside it. Once the seal hardens, splits, or loses its fit, slurry can escape and cement dust can work towards the bearing assembly. The seal may be inexpensive, while the bearing and shaft repair are not.",
      },
      {
        type: "paragraph",
        value:
          "Inspect both shaft ends for wetness, packed cement, abnormal bearing noise, and uneven seal seating. A planned blade or arm shutdown is often the best time to inspect and renew a seal that is approaching its service limit, because the chamber is already open and the labour overlap is real.",
      },
      {
        type: "h2",
        value: "Plan Replacements Around the Next Useful Shutdown",
      },
      {
        type: "paragraph",
        value:
          "A calendar is useful for scheduling inspection, but it should not be the only trigger for replacement. Aggregate type, water content, batch volume, cleaning practice, and machine alignment make two plants with the same model wear very differently. Record the condition of each part family at every planned stop and use the trend to decide what belongs in the next maintenance scope.",
      },
      {
        type: "table",
        value: "",
        tableHeaders: ["When the mixer is open for", "Also inspect", "Why it belongs in the same stop"],
        tableRows: [
          [
            "Blade or scraper replacement",
            "Arm bolt bosses, liner clearance, scraper adjustment travel",
            "The tools are already removed, making alignment and mounting checks accessible",
          ],
          [
            "A worn liner row",
            "Neighbouring liner thickness, bolts, blades, and scrapers",
            "A new liner needs a flush row and correct tool clearance to avoid premature damage",
          ],
          [
            "Shaft-end repair or leak investigation",
            "Wear seal, bearing-area cleanliness, and tool condition near the end wall",
            "Early seal work can prevent slurry and cement dust from reaching the bearing assembly",
          ],
          [
            "A full scheduled reline",
            "All arms, blades, scrapers, seals, and mounting hardware",
            "A chamber-wide inspection lets the plant reset the whole mixing tool to one predictable wear window",
          ],
        ],
      },
      {
        type: "h2",
        value: "What to Record Before You Order",
      },
      {
        type: "callout",
        value:
          "Specification note: a similar outline is not enough to prove fit. Confirm the part position, cast or OEM number, bolt pattern, curvature, and material requirement before production. Use your mixer OEM's current manual for torque values, clearances, lock-out steps, and other machine-specific instructions.",
      },
      {
        type: "paragraph",
        value:
          "A correct replacement depends on the exact position as well as the plant make and model. Photograph the part before it leaves the mixer: show the wear face, the mounting face, cast or stamped numbers, and a dimension reference for the bolt spacing. Record whether the holes are slotted or round, the part position, the aggregate being used, and the condition that prompted the change. These details tell a supplier both how to match the geometry and whether the material grade or maintenance plan should change.",
      },
      {
        type: "paragraph",
        value:
          "For a closer look at pattern numbers, position pads, and slotted bolt holes, see [our concrete mixing plant parts reorder guide](/news/concrete-mixing-plant-parts-reorder-guide). If an OEM drawing is unavailable, a worn sample can still provide the bolt pattern, profile, and wear evidence needed to reproduce a replacement.",
      },
      {
        type: "faq",
        value: "",
        faqItems: [
          {
            question: "What are the main wear parts in a concrete mixer?",
            answer:
              "The core wear system includes mixing arms, liner plates, mixer blades or paddles, scrapers, and shaft wear seals. Arms mainly face shock and fatigue, liners, blades, and scrapers face abrasive aggregate, and seals protect the shaft-end bearing area from slurry and cement dust.",
          },
          {
            question: "Should concrete mixer wear parts be replaced as a complete set?",
            answer:
              "Not every time. Replace parts as a set when their condition affects one another: a heavily worn liner row, for example, should be assessed together so a new plate does not stand proud of its neighbours. During a planned shutdown, inspect related arms, blades, scrapers, seals, and mounting hardware so a near-end-of-life part does not cause another stop soon after.",
          },
          {
            question: "How do I know when a concrete mixer blade needs replacing?",
            answer:
              "Inspect for a rounded leading edge, lost clearance to the liner, and exhausted adjustment travel. Operational signals include longer mix cycles, uneven batches, or segregation. Use the machine OEM's clearance and inspection criteria as the final setting reference.",
          },
          {
            question: "Why is my concrete mixer leaving material after discharge?",
            answer:
              "A worn scraper or an opened-up wall clearance is a common cause. Once the scraper edge no longer reaches the wall and floor closely enough, material remains behind and can harden into build-up. Inspect the scraper edge, adjustment slots, mounting hardware, and the adjacent liners together.",
          },
          {
            question: "What information is needed to order replacement concrete mixing plant parts?",
            answer:
              "Provide the plant make and model, clear photographs of both part faces, cast or stamped numbers, bolt-hole measurements, and the quantity or position of each part. A worn sample is especially useful when the original drawing or OEM part number is unavailable.",
          },
        ],
      },
      {
        type: "callout",
        value:
          "Need help defining a maintenance scope? Send photos of the worn parts, the plant make and model, and the aggregate type to [Sureay's engineering team](/contact). We can check fitment, review the wear pattern, and recommend a part set for the next shutdown.",
      },
    ],
  },
  {
    id: "shredder-screen-hole-size-vs-blade-configuration",
    tag: "TECHNICAL GUIDE",
    date: "07.OCT.2026",
    title:
      "Shredder Screen Hole Size vs Blade Configuration: Why Output Size Is Not Set by Blades Alone",
    excerpt:
      "If a recycling line is making oversize pieces or too many fines, the blade is only one suspect. Screen hole size, rotor bite, counter-knife clearance, and feed behaviour decide the real output size together.",
    image: "/images/products/shredder-screens/shredder-screens-04.webp",
    readTime: "7 MIN",
    seoTitle:
      "Shredder Screen Hole Size vs Blade Configuration | Sureay",
    metaDescription:
      "Output size in a plastic shredder is not set by blade sharpness alone. Learn how screen hole size, blade hook geometry, rotor speed, and bed knife clearance control oversize particles and fines.",
    keywords:
      "shredder screen hole size, shredder blade configuration, shredder output size, single shaft shredder screen, shredder blades and screens, reduce fines in shredding, plastic recycling shredder screen",
    relatedProductIds: [
      "shredder-screens",
      "single-shaft-shredder-blades",
      "single-shaft-bed-knives",
      "twin-shaft-blades-recycling",
    ],
    keyFacts: {
      intro:
        "On a recycling shredder, the blade starts the cut. The screen decides what is allowed to leave the chamber.",
      bullets: [
        "Screen hole diameter sets the maximum particle size that can pass out of a single-shaft shredder chamber.",
        "Blade hook depth, tooth count, and edge condition control how aggressively material is pulled and pre-cut before it reaches the screen.",
        "Counter-knife clearance changes cutting efficiency, heat, dust, and fines generation.",
        "Oversize output usually points to screen wear, broken screens, bypass gaps, or material leaving before it is fully cut.",
        "Excessive fines usually point to too many recuts, dull knives, tight clearance, high rotor speed, or a screen that is too small for the feedstock.",
      ],
    },
    content: [
      {
        type: "paragraph",
        value:
          "A buyer writes in with a familiar sentence: the shredder blades are not making the right particle size. Sometimes that is true. Often it is only half true.",
      },
      {
        type: "paragraph",
        value:
          "In a single-shaft plastic recycling shredder, output size is not set by blade sharpness alone. The rotor inserts cut, pull, and fracture the material. The bed knives create the shearing edge. The screen holds material in the chamber until it is small enough to pass. Change one part and the result may improve for a week, then drift back because the rest of the cutting system was never checked.",
      },
      {
        type: "image",
        value: "/images/products/shredder-screens/shredder-screens-04.webp",
      },
      {
        type: "h2",
        value: "What Does the Shredder Screen Actually Control?",
      },
      {
        type: "paragraph",
        value:
          "The screen controls the discharge limit. If the hole is 40 mm, a particle larger than the effective opening should stay in the cutting chamber until further cuts make it small enough to pass. That is the simple version. The practical version is less tidy, because screen wear, hole shape, plate thickness, open area, rotor speed, and bypass gaps all affect what happens before the material exits.",
      },
      {
        type: "paragraph",
        value:
          "A worn screen does not just get thinner. Hole edges round over, slots elongate, cracks open near bolt holes, and panels can lift away from the housing. Once that happens, oversize pieces may leave the machine even when the nominal screen size on the maintenance sheet has not changed. This is why [shredder screens](/products/shredder-screens) should be inspected as wear parts, not treated as fixed machine structure.",
      },
      {
        type: "callout",
        value:
          "Field rule: if oversize particles appear suddenly after months of stable output, inspect the screen and screen seating before changing blade material. Steel grade rarely changes overnight; a cracked screen panel can.",
      },
      {
        type: "h2",
        value: "What Does Blade Configuration Control?",
      },
      {
        type: "paragraph",
        value:
          "Blade configuration controls the first cut and the bite. On a single-shaft rotor, crown cutters or rotor inserts grab the feedstock, pull it against the fixed bed knives, and decide how much material is presented to the screen after each rotation. Hook depth, cutting face width, tooth count, and edge angle all change how the shredder behaves.",
      },
      {
        type: "image",
        value: "/images/news/single-shaft-shredder-face-profile-comparison.webp",
      },
      {
        type: "table",
        value: "",
        tableHeaders: [
          "Blade / rotor choice",
          "What it changes",
          "Typical result",
        ],
        tableRows: [
          [
            "Aggressive hook profile",
            "Pulls more material per bite",
            "Higher throughput, higher peak load, more risk of oversize chunks on tough feed",
          ],
          [
            "Smaller bite profile",
            "Limits the amount pulled into each cut",
            "More controlled particle size, usually lower throughput",
          ],
          [
            "More cutting edges around the rotor",
            "Raises cutting frequency per revolution",
            "More recutting, tighter size distribution, potentially more fines",
          ],
          [
            "Dull or rounded insert edge",
            "Crushes and tears instead of shearing",
            "Heat, dust, unstable output, higher motor load",
          ],
        ],
      },
      {
        type: "paragraph",
        value:
          "That is why a blade-only reorder can miss the cause. If the machine is producing oversize pieces, a more aggressive [single shaft rotor insert](/products/single-shaft-shredder-blades) may make throughput better and particle control worse. If the machine is producing too much dust, a sharper insert helps only if the screen size and bed-knife clearance are not forcing material to be cut again and again after it is already small enough for the downstream process.",
      },
      {
        type: "h2",
        value: "Screen Hole Size vs Blade Configuration: The Decision Table",
      },
      {
        type: "table",
        value: "",
        tableHeaders: [
          "Symptom on the line",
          "Check first",
          "Likely correction",
        ],
        tableRows: [
          [
            "Oversize pieces in the output",
            "Screen cracks, elongated holes, loose screen frame, bypass gaps",
            "Replace or reseat the screen before changing blade steel",
          ],
          [
            "Output is mostly correct but throughput is low",
            "Screen open area and hole size compared with target particle size",
            "Increase open area or review screen size if downstream process allows",
          ],
          [
            "Too many fines or powder",
            "Dull blade edge, tight clearance, small screen holes, high recut time",
            "Reset clearance, sharpen/replace knives, or use a larger screen where acceptable",
          ],
          [
            "Motor load spikes when bulky feed enters",
            "Blade hook depth and bite aggressiveness",
            "Use a less aggressive rotor profile or staged pre-cutting",
          ],
          [
            "Screen clogs with film or flexible scrap",
            "Hole shape, screen thickness, material temperature, rotor speed",
            "Use a screen geometry matched to film behaviour, not only smaller holes",
          ],
        ],
      },
      {
        type: "h2",
        value: "Why Smaller Screen Holes Can Create More Fines",
      },
      {
        type: "paragraph",
        value:
          "A smaller hole does not simply make a cleaner small particle. It keeps material in the chamber longer. Every extra second in the chamber is another chance for the rotor to hit material that is already close to target size. That repeated cutting creates fines, heat, and sometimes melted edges on thermoplastics.",
      },
      {
        type: "paragraph",
        value:
          "For rigid HDPE or PP crates, that may still be acceptable because the downstream granulator needs a controlled feed. For flexible film, agricultural film, or woven bags, a too-small screen can create heat and wrapping before it creates useful particle control. The right question is not the smallest particle size the shredder can make. It is the largest particle size your next machine can accept without choking.",
      },
      {
        type: "h2",
        value: "Counter-Knife Clearance Is the Hidden Variable",
      },
      {
        type: "paragraph",
        value:
          "The bed knife, also called the stator or counter knife, sets the fixed cutting edge. If the clearance between rotor insert and bed knife is too wide, material bends and tears before it shears. Output becomes stringy, the motor works harder, and the screen has to do more of the sizing work. If clearance is too tight, heat and impact rise, edges chip faster, and fines increase.",
      },
      {
        type: "paragraph",
        value:
          "That is why [single shaft bed knives](/products/single-shaft-bed-knives) should be ordered and checked as part of the cutting set. A fresh rotor insert working against a rounded bed knife will not behave like a fresh cutting system. It behaves like a new moving edge hitting an old fixed edge.",
      },
      {
        type: "image",
        value: "/images/products/shredder-blades/single-shredder-bed-knives-03.webp",
      },
      {
        type: "h2",
        value: "A Practical Diagnostic Sequence Before Reordering",
      },
      {
        type: "paragraph",
        value:
          "Before ordering harder blades, run the checks in this order. It is the same sequence we use when a customer sends photos of bad output but no machine history.",
      },
      {
        type: "table",
        value: "",
        tableHeaders: ["Step", "What to record", "Why it matters"],
        tableRows: [
          [
            "1. Measure actual output",
            "Largest pieces, fines percentage, and whether size drift is sudden or gradual",
            "Separates screen failure from blade wear",
          ],
          [
            "2. Inspect the screen",
            "Hole wear, cracks, missing fasteners, lifted panels, blocked holes",
            "The screen is the discharge gate",
          ],
          [
            "3. Check rotor and bed knives together",
            "Edge rounding, chipped corners, clearance, bolt security",
            "Cut quality depends on both moving and fixed edges",
          ],
          [
            "4. Match the feedstock",
            "Film, rigid plastic, wood, MSW, rubber, contamination level",
            "Different feedstocks need different bite and screen behaviour",
          ],
          [
            "5. Review the downstream process",
            "Granulator inlet size, conveyor tolerance, washing line requirement",
            "The shredder output target should come from the next machine",
          ],
        ],
      },
      {
        type: "h2",
        value: "What Sureay Needs to Quote the Correct Set",
      },
      {
        type: "paragraph",
        value:
          "For a useful quotation, send the shredder make and model, rotor photos, current screen hole size, target output size, material being shredded, and photos of the worn blades and screen. If you have an old screen panel, measure hole diameter, plate thickness, overall panel size, bolt pattern, and any curved radius. For blades, measure length, width, thickness, hole pattern, hook profile, and current steel grade if known.",
      },
      {
        type: "paragraph",
        value:
          "Sureay manufactures [twin-shaft shredder blades](/products/twin-shaft-blades-recycling), single-shaft rotor inserts, bed knives, and shredder screens, so the recommendation can be made as a cutting system rather than as one isolated replacement part. That does not always mean replacing everything. It means checking which part is actually setting the output problem before money is spent.",
      },
      {
        type: "faq",
        value: "",
        faqItems: [
          {
            question:
              "Does the shredder blade or the screen decide output size?",
            answer:
              "The screen sets the maximum size allowed to leave the cutting chamber, while the blade configuration controls how material is pulled, fractured, and recut before it reaches the screen. In practice, output size comes from both parts working with the bed knife clearance and feedstock behaviour.",
          },
          {
            question:
              "Should I use a smaller shredder screen to get finer output?",
            answer:
              "Only if the downstream process truly needs finer output. A smaller screen keeps material in the chamber longer, which can increase fines, heat, clogging, and blade wear. Check whether the next machine can accept a larger particle size before reducing screen holes.",
          },
          {
            question:
              "Why do I still get oversize pieces with new shredder blades?",
            answer:
              "Common causes include worn or cracked screens, bypass gaps around the screen frame, rounded bed knives, excessive rotor-to-bed clearance, or feedstock that is too bulky for the current blade bite. New blades cannot correct a discharge path that lets oversize pieces escape.",
          },
          {
            question:
              "What information is needed to order replacement shredder screens?",
            answer:
              "Send screen panel length, width, thickness, hole diameter or slot size, hole pitch, bolt pattern, curved radius if present, machine model, and the target output size. Photos of the installed screen and worn areas help confirm whether the failure is abrasion, impact cracking, or clogging.",
          },
        ],
      },
      {
        type: "callout",
        value:
          "If your shredder output changed, send photos of the blades, bed knives, screen, and sample output before ordering. Sureay can review whether the problem is blade wear, screen wear, clearance, or feedstock mismatch. [Contact the engineering team](/contact).",
      },
    ],
  },
  {
    id: "paper-straw-blade-adhesive-pickup",
    tag: "TECHNICAL GUIDE",
    date: "22.SEP.2026",
    title: "It's the Glue, Not the Blade: Why Paper Straw Ends Fray",
    excerpt:
      "Four blades in one shift and the ends still fray. On a paper straw line the usual cause is water-based adhesive building a ridge on the blade face, not a worn edge. How to tell the difference in one shift.",
    image: "/images/news/paper-straw-blade-adhesive-ridge.webp",
    readTime: "6 MIN",
    seoTitle: "Frayed Paper Straw Ends: Adhesive, Not Blade Wear | Sureay",
    metaDescription:
      "Paper straw ends fraying while the blade still feels sharp? It is adhesive pick-up, not wear. How to diagnose it, why coating beats hardness, and how to pick blade thickness.",
    relatedProductIds: [
      "paper-straw-slitting-blades",
      "tungsten-carbide-slitter-knives",
    ],
    content: [
      {
        type: "paragraph",
        value:
          "An operator on a straw line pulls a blade because the ends have started to fray. New blade goes in, the cut comes back square, everyone moves on. Two hours later the fray is back, so he pulls that one too.",
      },
      {
        type: "paragraph",
        value:
          "By the end of the shift he has been through four blades and the line is still making rejects. Nothing was wrong with any of them.",
      },
      {
        type: "paragraph",
        value:
          "This is the most common misdiagnosis on paper straw work, and it burns more blades than genuine wear does. We see it from the buying end: the enquiry arrives asking for a harder grade, and the description of the fault underneath it points somewhere else entirely. The blade did not go blunt. It got sticky.",
      },
      {
        type: "h2",
        value: "Why Does a Paper Straw Blade Stop Cutting Cleanly?",
      },
      {
        type: "paragraph",
        value:
          "Because water-based adhesive transfers from the tube onto the blade face and builds into a ridge along the cutting edge. Once that ridge exists the blade stops severing the tube wall and starts dragging it. A dragged tube frays. The edge underneath the deposit is often still perfectly serviceable.",
      },
      {
        type: "image",
        value: "/images/news/paper-straw-blade-adhesive-ridge-macro.webp",
      },
      {
        type: "paragraph",
        value:
          "That mechanism explains why a fresh blade appears to fix the problem for an hour or two. The new blade is clean. It then picks up glue at the same rate as the one before it, reaches the same deposit thickness, and fails in the same way. Swapping blades treats the symptom on a two-hour cycle.",
      },
      {
        type: "paragraph",
        value:
          "Sharpness is not the variable here. On a line running water-based adhesive, adhesive release does more for cut quality than another point of hardness ever will, which is why [paper straw slitting blades](/products/paper-straw-slitting-blades) are specified around a non-stick surface rather than around hardness alone. The carbide substrate holds the edge. The coating keeps the face clean so the edge can keep working.",
      },
      {
        type: "paragraph",
        value:
          "One scope note before going further. Everything below assumes a line running water-based adhesive, which is where most paper straw production currently sits. Run a different adhesive system and the build-up behaviour changes, so tell us which one rather than assuming this article describes your line.",
      },
      {
        type: "h2",
        value: "How to Tell Adhesive Pick-Up From a Worn Edge",
      },
      {
        type: "paragraph",
        value:
          "Wipe the face and look at it under a raking light before changing anything. A visible film or ridge along the cutting edge settles it, and a sharper blade will not help you.",
      },
      {
        type: "paragraph",
        value:
          "Rule the machine out first, because it is the one cause that can imitate both of the others. If the fray appeared the moment a changeover finished, or if cut length is drifting through the run alongside the end quality, you are looking at spindle runout or a setting fault rather than the blade. A blade that flexes and wanders produces a ragged end for purely mechanical reasons, and no coating or regrind will touch it.",
      },
      {
        type: "paragraph",
        value:
          "With the machine cleared, two signals separate the remaining causes without any inspection at all:",
      },
      {
        type: "table",
        value: "",
        tableHeaders: ["Signal", "Adhesive pick-up", "Genuine edge wear"],
        tableRows: [
          [
            "Onset",
            "Sudden, then repeats on a regular short interval",
            "Gradual, worsens across a run",
          ],
          ["Blade face", "Visible ridge or film along the edge", "Clean"],
          [
            "Edge under magnification",
            "Still keen",
            "Rounded, or micro-chipped",
          ],
          [
            "Response to a new blade",
            "Recovers, then fails again on the same interval",
            "Recovers and stays good",
          ],
          [
            "The fix",
            "Cleaning interval, or a non-stick coating",
            "Replace the blade",
          ],
        ],
      },
      {
        type: "paragraph",
        value:
          "The timing test is the useful one on a running line. Adhesive builds on a clock; wear accumulates over a production run. If your fray interval is suspiciously regular and much shorter than the blade life you were quoted, stop buying blades and look at the glue.",
      },
      {
        type: "h2",
        value: "Specify Against the Adhesive, Not the Machine",
      },
      {
        type: "paragraph",
        value:
          "Plenty of straw lines were built on filter rod machinery, and the blade geometry often interchanges dimensionally. Same diameter, same bore, same thickness. A blade that runs for weeks on a Hauni filter rod maker can still gum up within hours on a straw line.",
      },
      {
        type: "paragraph",
        value:
          "What transfers is the geometry. What does not transfer is the specification logic. Filter rod cutting runs at very high speed on a consistent, well-characterised material that the tobacco industry spent decades standardising. Paper straw lines are newer, run a wider spread of plies and grammages, and use adhesives that vary between producers with no equivalent standardisation behind them.",
      },
      {
        type: "paragraph",
        value:
          "So the single most useful thing you can tell us about this application is the adhesive. It predicts blade life better than the paper specification does, and it is the detail left out of almost every enquiry we receive. The machine model and straw diameter tell us what will fit. The adhesive tells us what will last.",
      },
      {
        type: "paragraph",
        value:
          "Commissioning a new line? Expect to tune blade specification against your glue rather than against your paper, and budget for a trial period to do it.",
      },
      {
        type: "h2",
        value: "What We Won't Give You: A Blade Life Figure",
      },
      {
        type: "paragraph",
        value:
          "Ask five suppliers how many hours a paper straw blade lasts and you will get five numbers. Treat all of them as marketing.",
      },
      {
        type: "paragraph",
        value:
          "We do not publish a blade life figure for this application, and the reason is the argument above. Where adhesive pick-up sets the change interval, blade life is a property of your glue, your paper and your cleaning regime at least as much as it is a property of the blade. A figure generated on somebody else's line tells you nothing you can plan around. Quoting one would make this page look more authoritative and leave you worse off.",
      },
      {
        type: "paragraph",
        value:
          "What we will do is put a number on your line. A small trial quantity across two specifications, typically a coated blade against a different thickness, run for a fortnight on your actual adhesive and paper, gives you a figure that holds for your process. That is the only blade life number worth having, and it is cheap to generate.",
      },
      {
        type: "h2",
        value:
          "Blade Thickness Is a Process Decision, Not a Leftover Dimension",
      },
      {
        type: "table",
        value: "",
        tableHeaders: ["Item", "OD (mm)", "Bore (mm)", "Thickness (mm)"],
        tableRows: [
          ["1", "Φ88", "Φ16", "0.26"],
          ["2", "Φ89", "Φ15", "0.30"],
          ["3", "Φ90", "Φ15", "0.30"],
          ["4", "Φ100", "Φ15", "0.15"],
          ["5", "Φ100", "Φ15", "0.30"],
          ["6", "Φ100", "Φ45", "0.20"],
        ],
      },
      {
        type: "paragraph",
        value:
          "At 0.15 to 0.30 mm, thickness is chosen rather than inherited, and the two ends of that range do different jobs.",
      },
      {
        type: "paragraph",
        value:
          "A thinner blade displaces less material and leaves a squarer end on a thin-walled, low-ply straw. That makes it the choice on premium work where the cut end is visible to whoever drinks through it. A thicker blade is stiffer, runs more stably at speed and tolerates spindle runout, which makes it the safer choice on older machinery or on thicker multi-ply tube.",
      },
      {
        type: "image",
        value: "/images/news/paper-straw-blade-thickness-comparison.webp",
      },
      {
        type: "paragraph",
        value:
          "The two failure modes look nothing alike, so a wrong choice is easy to spot. Too thick on a thin-walled straw crushes the end. Too thin on a machine with runout and the blade flexes and wanders, so cut length drifts through the run.",
      },
      {
        type: "paragraph",
        value:
          "Look at items 4 and 5 in the table: identical diameter, identical bore, 0.15 mm against 0.30 mm. That is not a stocking quirk. It is one blade specified for two different jobs, and choosing between them is a decision about your tube and your spindle rather than about price.",
      },
      {
        type: "h2",
        value: "Coating or Regrinding. You Get One.",
      },
      {
        type: "paragraph",
        value:
          "The anti-stick coating is a surface layer, and grinding the edge removes it exactly where it does the most work. Coated blades of this type are run to end of life and replaced, not built into a regrind cycle.",
      },
      {
        type: "paragraph",
        value:
          "If your economics favour regrinding, ask for uncoated [tungsten carbide slitter knives](/products/tungsten-carbide-slitter-knives) instead and accept more frequent face cleaning as the trade. That is a reasonable choice on a line with an established grinding relationship and the labour to wipe faces between runs. It is the wrong choice on three-shift production where every cleaning stop is lost output.",
      },
      {
        type: "paragraph",
        value:
          "What does not work is buying coated blades and regrinding them anyway. You pay for the coating, remove it on the first pass, and then diagnose the returning fray as a coating failure.",
      },
      {
        type: "paragraph",
        value:
          "We manufacture both versions, so weigh that against the recommendation and check it with your own numbers. Count the cleaning stops over a week, price the lost output, and set it against the coating premium on a year's consumption. If cleaning wins on your line, buy uncoated. We would rather quote the cheaper part than argue about the dearer one six months later.",
      },
      {
        type: "faq",
        value: "",
        faqItems: [
          {
            question:
              "Can I just clean the blades instead of buying coated ones?",
            answer:
              "Yes, and on some lines that is the cheaper answer. Cleaning works because it addresses the actual fault, and if you have the labour to wipe faces at every changeover it may be all you need. The question is how often the line has to stop. Count the cleaning stops over a week and price the lost output against the coating premium. Single-shift operations often come out ahead cleaning; three-shift lines almost never do.",
          },
          {
            question: "Will a harder carbide grade stop the fraying?",
            answer:
              "No, and this is the upgrade buyers most often pay for without benefit. Hardness governs how long an edge resists wear. Adhesive pick-up is a surface chemistry and release problem that happens on the blade face, not at the edge, and a harder substrate gums up on exactly the same schedule. If the wipe test shows a deposit, the grade is not what is failing you.",
          },
          {
            question:
              "My filter rod blades work fine. Why won't they work on my straw line?",
            answer:
              "Because the blade is not what changed. Filter rod machinery runs a consistent, long-standardised material, while straw lines run varied papers and, critically, adhesives that differ from producer to producer. The same blade geometry that performs on a Hauni filter rod maker can gum up within hours against a different glue. Geometry interchanges; specification logic does not.",
          },
          {
            question:
              "What do you need from me to quote a paper straw slitting blade?",
            answer:
              "Machine make and model, straw diameter, ply count and paper grammage, plus the blade OD, bore and thickness if you have a sample to measure. Then the adhesive, which is the detail most enquiries omit and the one that predicts blade life best. With no drawing, photographs of a worn blade with a caliper in frame are enough for us to produce a dimensioned drawing for approval, and nothing is manufactured until you have approved it. Sureay has been a direct manufacturer of industrial blades since 2008 and works to ISO 9001:2015. Stock sizes usually ship within a few working days; made-to-drawing geometries run 15 to 25 working days from drawing approval, plus a few days for the coating cycle.",
          },
        ],
      },
      {
        type: "h2",
        value: "Run the Timing Test Before You Order Anything",
      },
      {
        type: "paragraph",
        value:
          "One shift of observation costs nothing and settles the question. If the fray returns on a predictable interval, it is glue, and you need a coating or a cleaning schedule. If it creeps in gradually across the run, it is the edge, and you need a blade. If it arrived with a changeover, it is the machine, and you need neither.",
      },
      {
        type: "paragraph",
        value:
          "Those are three different answers and only two of them are a purchase order. You need nothing from us to run the test, which is the point: most straw lines that believe they have a blade quality problem have never established that the blade is what failed.",
      },
    ],
  },
  {
    id: "concrete-mixing-plant-parts-reorder-guide",
    tag: "TECHNICAL GUIDE",
    date: "20.SEP.2026",
    title:
      "Concrete Mixing Plant Parts: What to Read Off a Casting Before You Reorder",
    excerpt:
      "The long cast number identifies the part. The small boxed mark next to it does not. What the numbers, position pads and bolt-hole shapes on a concrete mixer casting tell you before the worn one goes to scrap.",
    image: "/images/news/concrete-mixing-plant-parts-range.webp",
    readTime: "6 MIN",
    seoTitle: "Concrete Mixing Plant Parts: Reorder Guide | Sureay",
    metaDescription:
      "How to read a concrete mixer casting before reordering: pattern numbers, position pads, slotted vs round bolt holes, and why liner plates go in as a set.",
    keywords:
      "concrete mixing plant parts, concrete mixer wear parts, mixer liner plate, concrete mixing arm, mixer scraper blade, cast pattern number, twin-shaft mixer parts, planetary mixer wear parts",
    content: [
      {
        type: "paragraph",
        value:
          "A purchase order arrives with one line on it: mixing arm, eight pieces. The plant is a twin-shaft, there are eight arm positions on the shafts, so eight arms. Reasonable. It is also unquotable, because those eight positions are rarely eight of the same casting — and the one mark that would have settled it was cast into the back of the part that went into the scrap skip last Friday.",
      },
      {
        type: "paragraph",
        value:
          "Concrete mixing plant parts carry more identification than most buyers use. The numbers, the pads and the shape of the bolt holes each answer a different question, and reading them before the old part leaves the plant turns a two-round quote into a one-round quote.",
      },
      {
        type: "h2",
        value: "The Long Cast Number Is the Part. The Boxed Mark Is Not.",
      },
      {
        type: "paragraph",
        value:
          "On a cast mixer wear part, the long raised number — 11336330, 11336331, 11336332 — is the pattern identifier, and it is the only mark that uniquely specifies that casting. The small boxed two-letter mark sitting next to it is a casting mark. It does not identify the part.",
      },
      {
        type: "paragraph",
        value:
          "Buyers quote the boxed mark constantly, because it is short and looks like a code. It gets you nowhere: the same mark appears on every part that came off that line, in every size. The long number is what the pattern shop, the foundry and the machining fixture are all indexed to.",
      },
      {
        type: "paragraph",
        value:
          'Consecutive numbers matter too. A block like 11336330 / 11336331 / 11336332 is almost always one tool family: different positions in the same machine, not three sizes of the same part. That is exactly why an order line reading "eight arms" cannot be filled. The eight positions may draw on three or four different pattern numbers, in quantities that are not equal.',
      },
      {
        type: "paragraph",
        value:
          "Then there is the position number — a single digit cast into its own recessed square pad, telling you which slot in the drum that casting belongs to. If the pad on your worn part is blank or unreadable, check the drum wall. Plants often paint or stamp positions during assembly.",
      },
      {
        type: "image",
        value:
          "/images/news/concrete-mixing-plant-parts-cast-pattern-number.webp",
      },
      {
        type: "h2",
        value:
          "Slotted Bolt Holes and Round Bolt Bosses Are Not the Same Fitment",
      },
      {
        type: "paragraph",
        value:
          "A slotted hole exists so the part can be moved. A round hole on a machined boss exists so it cannot. That is the whole distinction, and it decides whether a replacement drops in or fights you.",
      },
      {
        type: "paragraph",
        value:
          "Mixing blades and scrapers run at a set clearance to the liner. As the working edge wears, that gap opens and the part stops sweeping material off the wall. Slotted mounting holes let a maintenance crew pull the casting back toward the liner and recover the original clearance without replacing anything, several times over the life of the part. Round holes on raised bosses do the opposite job: they index the casting to one repeatable position so blade spacing along the shaft does not drift batch after batch.",
      },
      {
        type: "paragraph",
        value:
          "So if the worn part you pulled has slots and the replacement quoted to you has round holes, that is not a small difference in fit. It is a different position in the machine, or a different generation of the machine.",
      },
      {
        type: "paragraph",
        value:
          "There is a useful signal hiding in the slot as well. Pull the part and look at which end of the slot has gone oval. An oval slot end means the crew has been taking up wear with adjustment and has run out of travel, so the part is finished regardless of how much material is left on it. Order on that, not on the calendar.",
      },
      {
        type: "image",
        value:
          "/images/news/concrete-mixing-plant-parts-slotted-bolt-holes.webp",
      },
      {
        type: "paragraph",
        value:
          "Our [concrete scraper blades](/mixer-wear-parts/concrete-mixing-plant/concrete-scraper) and [bolt-on mixer blades](/mixer-wear-parts/concrete-mixing-plant/concrete-mixer-blade) are cast in high-chromium and Ni-Hard iron at HB 600-700 and machined to the original mounting geometry, slots included. The adjustment travel is part of the specification, not something to be ground in on site.",
      },
      {
        type: "h2",
        value: "Why Liner Plates Are a Set Problem, Not a Piece Problem",
      },
      {
        type: "paragraph",
        value:
          "Replacing a single liner plate in a worn row does not just wear that plate out faster. It creates a lip that tears the row loose.",
      },
      {
        type: "paragraph",
        value:
          "Each plate seats on a central bolt, flush against the drum wall and flush against its neighbours. Drop a full-thickness plate into a row that has already lost several millimetres and it stands proud by exactly that amount. Aggregate catches the raised edge on every revolution, the bolt takes shock loading it was never designed for, and a plate rated for 6-18 months can work loose in weeks.",
      },
      {
        type: "paragraph",
        value:
          "That is why [concrete liner plates](/mixer-wear-parts/concrete-mixing-plant/concrete-liner-plate) ship by the pallet rather than the piece. Cast in Ni-Hard or high-chromium iron at HB 600-700, they are the cheapest component in the drum and the most expensive one to get wrong, because the failure takes the drum wall with it.",
      },
      {
        type: "image",
        value:
          "/images/news/concrete-mixing-plant-parts-liner-plates-pallet.webp",
      },
      {
        type: "h2",
        value: "The Arm and the Parts Bolted to It Never Wear Out Together",
      },
      {
        type: "paragraph",
        value:
          "Arms and wear faces are cast in different materials for different failure modes, so they reach their limits at different times. Plan around that rather than against it.",
      },
      {
        type: "table",
        value: "",
        tableHeaders: ["Part", "Material", "Hardness", "Typical service life"],
        tableRows: [
          [
            "Mixing arm",
            "ZG310-570 cast steel",
            "Toughness-optimized, not surface-hardened",
            "12-18 months",
          ],
          [
            "Liner plate",
            "Ni-Hard / high-chrome iron",
            "HB 600-700",
            "6-18 months",
          ],
          [
            "Scraper blade",
            "High-chromium cast iron",
            "HB 600-700",
            "6-18 months",
          ],
          [
            "Mixer blade / paddle",
            "Ni-Hard cast iron",
            "HB 600-700",
            "6-18 months",
          ],
        ],
      },
      {
        type: "paragraph",
        value:
          "Service life depends on output, aggregate hardness and duty cycle — verify against your OEM service interval.",
      },
      {
        type: "paragraph",
        value:
          "The [mixing arm](/mixer-wear-parts/concrete-mixing-plant/concrete-mixing-arm) does not fail from abrasion. It fails from fatigue: hub cracking and bolt-boss elongation under the reversing torque of a full batch. Which gives you a rule worth applying at every blade change. Before you bolt new blades onto an old arm, check the bosses. An elongated boss will not hold the new casting in position, so a perfectly good blade runs at the wrong clearance from its first batch, and you will be back inside the drum long before the wear chart says you should be.",
      },
      {
        type: "image",
        value:
          "/images/news/concrete-mixing-plant-parts-matched-set-castings.webp",
      },
      {
        type: "h2",
        value: "What to Send With a Reorder",
      },
      {
        type: "table",
        value: "",
        tableHeaders: ["What to look for", "Where it is", "What it settles"],
        tableRows: [
          [
            "Long cast number",
            "Raised pad on the back or side face",
            "The pattern — the only mark that identifies the part",
          ],
          [
            "Single-digit position number",
            "Its own recessed square pad",
            "Which slot in the drum the casting belongs to",
          ],
          [
            "Small boxed letter mark",
            "Beside the number",
            "Casting mark only — does not identify the part",
          ],
          [
            "Slotted or round bolt holes",
            "Mounting face",
            "Whether the part is adjustable or fixed-indexed",
          ],
          [
            "Bolt centre-to-centre distance",
            "Measured across two holes",
            "Fitment when no number survives",
          ],
          [
            "Wear at one end of a slot",
            "Mounting face",
            "Adjustment travel is used up — reorder now",
          ],
        ],
      },
      {
        type: "paragraph",
        value:
          "Photograph the part before it goes to scrap, cast marks and wear face both. A clear shot of a pattern number beats a plant model number every time: the model tells us which family to look in, the number tells us which part.",
      },
      {
        type: "faq",
        value: "",
        faqItems: [
          {
            question:
              "Can I order concrete mixing plant parts with only the plant model?",
            answer:
              "For common twin-shaft and planetary plants, yes — we hold patterns for Sicoma, Liebherr, MEKA, Simem, SANY, Zoomlion, Teka, BHS and Eirich. The model tells us which family of castings to look in, but not how many of each position you need, which is where most quotes stall. A photo of the cast number on one worn part settles that in a single round.",
          },
          {
            question:
              "The cast number on my part does not match my OEM parts list. Why?",
            answer:
              "A pattern number and an OEM catalogue number are two different numbering systems. The number cast into the part belongs to the tooling it was made from; the catalogue number belongs to the spare-parts book. Both identify the same part, so send whichever you have — the cast number is usually the one still readable on a worn casting.",
          },
          {
            question: "Do I have to replace all the liner plates at once?",
            answer:
              "Replace a full row or section rather than individual plates. A new full-thickness plate among worn neighbours stands proud by whatever they have lost, and that raised edge catches aggregate on every revolution until the bolt loosens. Mixing a new plate into a nearly-new row is fine; mixing it into a half-worn one is not.",
          },
          {
            question: "How long do concrete mixer wear parts last?",
            answer:
              "Mixing arms typically run 12-18 months and liner plates, scrapers and blades 6-18 months, but output, aggregate hardness and duty cycle move both figures considerably. Verify against your OEM service interval. The more reliable signals are physical: bolt-hole elongation on an arm, and adjustment travel run out on a slotted blade or scraper.",
          },
        ],
      },
      {
        type: "callout",
        value:
          "Selection Tip: Photograph the cast number and the wear face before a worn part goes to scrap — it is the fastest route to a correct quote. [Send us the photos](/contact) and we will confirm the pattern and the set quantities.",
      },
    ],
  },
  {
    id: "groove-bottom-knives-vs-spacer-stacks",
    tag: "TECHNICAL GUIDE",
    date: "09.SEP.2026",
    title:
      "Groove Bottom Knives: When a Multi-Groove Ring Beats a Spacer Stack",
    excerpt:
      "A width change on a spacer-stacked bottom shaft means stripping it and rebuilding to a micrometer. A multi-groove ring turns the same job into moving the top knife. Here is when that trade is worth paying for, and the specification mistake that wastes it.",
    image: "/images/news/groove-bottom-knives-multi-groove-ring-cover.webp",
    readTime: "6 MIN",
    seoTitle: "Groove Bottom Knives vs Spacer Stacks | Sureay",
    metaDescription:
      "Multi-groove bottom knife rings turn a slit-width change into a top-knife move. When the ring pays back, how to specify groove pitch, and what wastes it.",
    keywords:
      "groove bottom knives, multi-groove bottom knife, multi-groove anvil, bottom cutter ring, slitter rewinder bottom shaft, groove pitch, shear slitting changeover, smooth spacer ring",
    relatedProductIds: [
      "groove-bottom-knives",
      "bottom-grooved-anvil-knives",
      "slitter-rewinder-bottom-knives",
    ],
    content: [
      {
        type: "paragraph",
        value:
          "The order changes from six slits at 320 mm to nine at 210 mm. On a bottom shaft built from single-groove discs and spacers, that is a strip-down: knives off, spacers out, a new stack assembled to a micrometer, everything torqued and dialled back true before the first metre of web runs. Two people, and the line is down for all of it. Do that twice a week and changeover stops being a maintenance task and becomes the constraint on how many orders the machine can take.",
      },
      {
        type: "paragraph",
        value:
          "A multi-groove bottom knife removes most of it. One wide ring carries many parallel ground grooves, every groove is a usable cutting position, and a width change means moving the top knife into a different groove. The shaft stays where it is. Whether that trade is worth the higher price of the ring depends on how your order book behaves — and, more than most buyers expect, on how the ring is specified at the quoting stage.",
      },
      {
        type: "h2",
        value: "What a Groove Bottom Knife Actually Is",
      },
      {
        type: "paragraph",
        value:
          "A groove bottom knife is one wide ring with many parallel precision-ground grooves in its running face, mounted on the bottom shaft of a shear-slitting rewinder, where each groove acts as the fixed lower half of a shear pair against a top knife. You will also see it sold as a multi-groove bottom slitter, a multi-groove anvil, or an MKB. The grooves are the product. Groove position sets slit width, groove width sets the working shear clearance against the mating top knife, and the condition of the groove edge decides whether the web shears cleanly or tears.",
      },
      {
        type: "paragraph",
        value:
          "All three are ground into a single body in one setup, which is the mechanical reason a ring holds width accuracy better than the same number of separate discs assembled with spacers: there is no stack to accumulate error and no operator rebuilding it every changeover. The clearance targets are no different from any other shear pair — roughly 0.02–0.05 mm on tissue, 0.05–0.10 mm on kraft. The difference is that on a ring those figures are ground in once, and on a spacer stack they are re-established by hand every time the width changes.",
      },
      {
        type: "image",
        value:
          "/images/news/multi-groove-bottom-knife-ring-and-smooth-spacer-ring.webp",
      },
      {
        type: "h2",
        value: "When Does a Multi-Groove Ring Actually Pay Back?",
      },
      {
        type: "paragraph",
        value:
          "It pays back on changeover hours rather than on blade cost, so the answer follows how often your width schedule changes, not how much web you run. A line holding one width for weeks gets nothing from the format and is better served by [bottom grooved anvil knives](/products/bottom-grooved-anvil-knives) or plain circular bottom knives, which cost less per piece and cut identically. The ring earns its price where order width changes weekly or more often, where slit counts are high enough that rebuilding a stack is a two-person job, or where setting error has become a recurring quality problem rather than an occasional one.",
      },
      {
        type: "paragraph",
        value:
          "That last case is worth separating out, because it is the one buyers underestimate. With groove positions fixed in ground metal, slit width cannot drift because somebody assembled the spacers a millimetre out. On lines running a lot of narrow slits, that entire class of error disappears, and the scrap it was quietly generating disappears with it. Some plants find that worth more than the shift hours they set out to save.",
      },
      {
        type: "table",
        value: "",
        tableHeaders: [
          "",
          "Single-groove discs + spacers",
          "Multi-groove ring",
        ],
        tableRows: [
          [
            "Changing slit width",
            "Strip the shaft, rebuild the stack, re-verify every position",
            "Move the top knife into a different groove; shaft untouched",
          ],
          [
            "Where width error comes from",
            "Spacer tolerance and assembly error, accumulating across the stack",
            "Ground groove positions — they do not move once made",
          ],
          [
            "Width flexibility",
            "Any width the spacer set allows, including one you did not plan for",
            "Only the widths that were ground into the ring",
          ],
          [
            "Unit price",
            "Lower per piece; you buy only the positions you need",
            "Higher — one large body carrying every position at once",
          ],
          [
            "Best when",
            "One width runs for weeks, or the schedule is unpredictable",
            "Width changes weekly or more, with a stable list of running widths",
          ],
        ],
      },
      {
        type: "h2",
        value: "The Specification Mistake That Wastes the Ring",
      },
      {
        type: "paragraph",
        value:
          "Ordering from a groove count and a pitch number instead of from your actual list of running widths. A ring quoted as twelve grooves at 25 mm pitch is a ring that covers the widths which happen to fall on multiples of 25 mm. If the real schedule is 210, 320, 385 and 440 mm, some of those jobs land between grooves and go back onto a spacer stack — and you have paid for a changeover-time product that only works on part of the changeovers.",
      },
      {
        type: "paragraph",
        value:
          "Cutting edge division is custom on nearly every ring and can be ground as narrow as 5 mm (0.200 in), with outside diameters up to Φ406 mm (16 in). There is no useful standard table, and that is the point: send the widths you actually run and the groove positions get laid out against that schedule instead of against a generic pitch. It costs nothing extra at the quoting stage, and it is not recoverable afterwards.",
      },
      {
        type: "callout",
        value:
          "Selection Tip: A multi-groove ring locks your width schedule into ground metal at order time. If your product mix is about to change — a new customer, a different roll format — say so before the ring is ground. Regrinding restores groove geometry; it does not move groove positions.",
      },
      {
        type: "h2",
        value: "Groove Wear or Something Else? Reading the Symptom",
      },
      {
        type: "paragraph",
        value:
          "Worn groove edges and drifting slit width are different faults with different causes, and treating one as the other is the usual reason a new ring fixes nothing. Groove wear shows up in cut quality: a feathered or ragged slit edge and rising dust at the winder, deteriorating gradually rather than suddenly. Width drift across the shaft is almost never the grooves, because ground positions do not move. Look first at the bore seating on a worn or contaminated shaft, then at whether rings from different suppliers have been mixed on one shaft — small differences in bore and face specification stack into a measurable wobble, and it is a genuinely awkward fault to find, because every individual ring measures correctly on the bench.",
      },
      {
        type: "image",
        value:
          "/images/news/multi-groove-rings-smooth-spacer-and-flat-bottom-knives.webp",
      },
      {
        type: "h2",
        value: "Mounting, Split Rings and Edge Count",
      },
      {
        type: "paragraph",
        value:
          "Bore style follows your bottom shaft and is not a preference. A plain bore clamps onto an expandable air shaft, which is the fast-change arrangement on most modern converting lines. A set-screw design fixes to a solid bottom shaft, still common on older machines and heavy board lines. The two are not interchangeable — the bore specification differs — so a ring bored for the wrong system will not seat true, and it reads at the slit as runout rather than as a mounting fault, which is how it usually gets misdiagnosed.",
      },
      {
        type: "paragraph",
        value:
          "Two options are worth pricing rather than assuming away. A two-piece split ring costs more but comes off without breaking down the shaft assembly, which on a wide machine turns a planned stop into a running change; if you currently pull the whole shaft to change rings, quote that version first. Double-edged geometry puts cutting edges on both sides of each groove, doubling the usable positions and letting the ring be reversed when one side is worn. It only helps if your widths are distributed so both sides genuinely get used — another reason the width list matters more than the groove count.",
      },
      {
        type: "h2",
        value: "Which Grade, and Why Regrindability Decides It",
      },
      {
        type: "paragraph",
        value:
          "Cr12MoV / SKD-11 at HRC 58–62 is the standard specification and the right default for general paper, board and film. On abrasive coated, filled or laminated webs, tool-steel grooves can wear out in weeks and carbide-tipped is the honest answer — at the highest price, and with the caveat that tips chip rather than wear if the shaft is running out of true. 9CrSi and 65Mn sit below the standard grade for soft uncoated stocks and lower line speeds where unit price drives the decision; HSS at HRC 62–64 suits higher speeds and mixed job schedules where the ring has to hold an edge through long runs.",
      },
      {
        type: "paragraph",
        value:
          "What tips grade selection on a ring, more than on a disc, is regrindability. A ring is a large and expensive body to scrap, so a grade that takes several regrind cycles before groove geometry can no longer be restored is usually better economics than a harder grade you end up throwing away. Where the wear difference between two candidate grades is marginal, choose the one you can regrind.",
      },
      {
        type: "paragraph",
        value:
          "The short version: count changeovers, not tonnage. If width changes are eating shift hours, price a [groove bottom knife ring](/products/groove-bottom-knives) against your own width list rather than a pitch number, and buy the single-groove cutter rings and smooth spacer rings for the same shaft from the same source and to the same bore and runout specification. If width changes are rare, the ring solves a problem you do not have, and [slitter rewinder bottom knives](/products/slitter-rewinder-bottom-knives) in the right grade will serve you better for less money.",
      },
      {
        type: "faq",
        value: "",
        faqItems: [
          {
            question:
              "How many grooves should a multi-groove bottom knife have?",
            answer:
              "Work it out from your width schedule, not from a groove count. List the slit widths you actually run over a typical quarter, and the groove positions get laid out so those widths land on grooves. A ring with twenty grooves that misses half your common widths is worse value than a ring with eight that covers all of them. Send the list with the OD, bore, ring width, shaft type and the mating top knife specification, and the layout comes back against your real jobs.",
          },
          {
            question: "Can I fit a multi-groove ring to a solid bottom shaft?",
            answer:
              "Yes, using a set-screw design rather than a plain bore. Plain-bore rings clamp onto an expandable air shaft; set-screw rings fix onto a solid shaft. The bore specification is different between the two, so they are not interchangeable, and a ring made for the wrong shaft will not seat true. If you are unsure which you have, photograph the shaft end with the existing rings in place.",
          },
          {
            question:
              "Do multi-groove rings wear faster than single-groove bottom knives?",
            answer:
              "Not per groove — the cutting action is the same. What differs is that wear is uneven across the ring, because only the grooves in regular use see the web. That matters at regrind time: restoring groove geometry works the whole face, so a ring with a few heavily used positions comes back with material removed from grooves that were barely worn. If your schedule concentrates on a handful of widths, spreading jobs across equivalent grooves where the machine allows it evens out the wear and stretches the regrind interval.",
          },
          {
            question:
              "Can worn rings be reground, including rings you did not make?",
            answer:
              "Yes to both, and regrinding is central to the economics because the body is expensive to replace. How many cycles you get depends on groove depth and how much material each regrind takes; tool-steel rings typically give several cycles before the geometry can no longer be restored. We regrind rings from other suppliers as routine work provided the body is true and the bore is undamaged, and we will say plainly when a ring is not worth the labour.",
          },
        ],
      },
    ],
  },
  {
    id: "cutter-compactor-blade-film-vs-flake-wear",
    tag: "TECHNICAL GUIDE",
    date: "04.SEP.2026",
    title:
      "Cutter Compactor Blades: Why Film Kills Edges Faster Than Rigid Plastic",
    excerpt:
      "Knives off a film line come out rounded and glazed with no chips at all. Knives off rigid flake come out chipped within days. Two different failures, two different fixes — and a harder steel only solves one of them.",
    image: "/images/news/cutter-compactor-blades-film-wear-cover.webp",
    readTime: "5 MIN",
    seoTitle: "Cutter Compactor Blades: Film vs Flake Wear | Sureay",
    metaDescription:
      "Film wears cutter compactor knives by heat and rubbing; rigid flake chips them. How to tell the two apart, and why D2 over-tempers where M2 HSS holds.",
    keywords:
      "cutter compactor blades, agglomerator knives, cutter compactor knife wear, densifier blades, plastic film recycling blades, D2 vs M2 compactor knives, PET flake compactor knives, rotor and stator knives",
    relatedProductIds: ["cutter-compactor-blades", "granulator-blades"],
    content: [
      {
        type: "paragraph",
        value:
          "Open a compactor after six weeks on LDPE film and the knives usually look fine. No chips, no cracks, no obvious damage — just a slightly rounded edge and a thin grey skin of polymer welded along the flank. Meanwhile the plant is reporting throughput down, motor current up, and crumb that has started coming out lumpy. Someone fits a new set and the problem disappears for another six weeks.",
      },
      {
        type: "paragraph",
        value:
          "That cycle is normal on film. It is not what happens on rigid flake, and the difference decides which steel you should be buying.",
      },
      {
        type: "h2",
        value: "Film Doesn't Strike the Edge — It Rubs It",
      },
      {
        type: "paragraph",
        value:
          "A cutter compactor is not a granulator. [Granulator knives](/products/granulator-blades) cut a discrete piece and let it fall away. In a compactor the rotating knives do two jobs at the same time: they cut, and they generate the frictional heat that softens loose material into a dense, free-flowing crumb. That second job is what consumes them.",
      },
      {
        type: "paragraph",
        value:
          "Film is almost no mass and enormous surface area. A charge of LDPE doesn't hit the edge — it wraps, drags and slides across the flank thousands of times a minute. The edge dies from contact time under heat, not from impact.",
      },
      {
        type: "paragraph",
        value:
          "Rigid material does the opposite. PET flake, HDPE regrind and purge chunks arrive as discrete masses and shock the edge. What you get is micro-chipping along the cutting line, and it shows up fast — days after a bad charge, not gradually over weeks.",
      },
      {
        type: "paragraph",
        value: "Same blade, same steel, two completely different wear curves.",
      },
      {
        type: "h2",
        value:
          "The Temperature on Your Controller Is Not the Temperature at the Edge",
      },
      {
        type: "paragraph",
        value: "This is the part that catches plants out.",
      },
      {
        type: "paragraph",
        value:
          "The vessel temperature on the panel is bulk material temperature. The tip of a knife in continuous rubbing contact with polymer runs hotter than that — and it is the local temperature at the edge, not the number on the display, that decides whether the steel keeps its hardness.",
      },
      {
        type: "paragraph",
        value:
          "D2 is tempered low to reach HRC 58–61. Take the edge past its tempering temperature and the hardness does not come back when it cools down. The blade hasn't chipped and hasn't visibly worn away. It has gone soft in the top fraction of a millimetre, and from that point it rounds off quickly. Operators read this as a bad batch of blades. It usually isn't.",
      },
      {
        type: "paragraph",
        value:
          "That is the real argument for M2 HSS on continuous film and PET duty — not that it is much harder at room temperature, but that it still holds its hardness at temperatures where D2 has already over-tempered. If you want the full material comparison, we covered the grades in [D2 vs SKD-11 vs tungsten carbide](/news/d2-vs-skd11-vs-tungsten-carbide); for compactor duty specifically, the choice sits between D2 and M2 on our [cutter compactor rotor and stator knives](/products/cutter-compactor-blades).",
      },
      {
        type: "h2",
        value: "What to Look At Before You Reorder",
      },
      {
        type: "paragraph",
        value:
          "Look at the flank, not the edge. Polymer welded to the flank face tells you the edge was running hot and material was sticking instead of shearing cleanly — a heat problem, not a hardness problem. A blade showing a straw or blue band behind the cutting edge has been over-tempered in service. Don't send that one out for regrinding. You will grind a fresh edge onto steel that is already soft underneath, and it will fail again in a fraction of the time.",
      },
      {
        type: "paragraph",
        value:
          "It helps to have the reference condition in front of you when you judge a returned blade. A knife that has just left the grinder carries a bevel of even width along its whole length, a crisp unbroken edge line, and no discolouration anywhere behind it.",
      },
      {
        type: "image",
        value:
          "/images/news/new-cutter-compactor-stator-knives-with-uniform-ground-bevels.webp",
      },
      {
        type: "paragraph",
        value:
          "Then look at what changed upstream. Print-heavy film, calcium-carbonate-filled film, and post-consumer bales carrying paper label fibre and grit abrade several times faster than clean production scrap. A quiet change in feedstock will shorten blade life more than anything you can adjust on the machine.",
      },
      {
        type: "h2",
        value: "The Rule Worth Remembering",
      },
      {
        type: "paragraph",
        value:
          "If the knives come out chipped, the answer is in the material and the cutting gap. If they come out rounded and glazed with no chips at all, the answer is in the steel and the heat.",
      },
      {
        type: "paragraph",
        value:
          "Getting that backwards is expensive in both directions. Buying a tougher, softer grade to solve a heat problem gives you a blade that rounds off even sooner. Buying a harder, more brittle grade to solve an impact problem gives you one that chips on the first bad charge. Plants that replace compactor knives twice as often as they should are almost always solving the wrong one of the two.",
      },
    ],
  },
  {
    id: "nonwoven-log-saw-blade-corrosion",
    tag: "TECHNICAL GUIDE",
    date: "02.SEP.2026",
    title:
      "Wet Wipes Are Not Tissue: Why Log Saw Blades Corrode Instead of Wearing Out",
    excerpt:
      "A wet wipes blade pulled at nineteen days wasn't dull — it was pitted. How to tell corrosion from wear on a returned log saw blade, why D2's 12% chromium isn't stainless, and when TiN beats hard chrome.",
    image: "/images/news/nonwoven-log-saw-blade-corrosion-cover.webp",
    readTime: "5 MIN",
    seoTitle: "Nonwoven Log Saw Blades: Corrosion vs Wear | Sureay",
    metaDescription:
      "Wet wipe log saw blades fail by corrosion, not wear. How to read pitting against uniform wear, and when to specify TiN or hard chrome coating.",
    keywords:
      "nonwoven log saw blades, wet wipes log saw blade, hygiene converting blades, log saw blade corrosion, TiN coated log saw blade, hard chrome log saw blade, spunbond fraying, D2 blade corrosion resistance",
    relatedProductIds: [
      "nonwoven-log-saw-blades",
      "tissue-log-saw-blades",
      "nonwoven-slitter-knives",
    ],
    content: [
      {
        type: "paragraph",
        value:
          'A baby wipes converter pulled a log saw blade after nineteen days. Same spec, same grind, same supplier as the blade running eight weeks on their tissue line in the next building. The maintenance log said "dull." Under a loupe it wasn\'t dull at all: the cutting edge was scalloped with dark micro-pits, worst on the face pointing into the saturated log, and a bloom of rust had come up on the bore face over a weekend shutdown.',
      },
      {
        type: "paragraph",
        value: "That blade didn't wear out. It corroded.",
      },
      {
        type: "h2",
        value: "Corrosion and Wear Leave Different Marks",
      },
      {
        type: "paragraph",
        value:
          "Wear is boring, and that's how you recognise it. A worn edge rounds evenly along the full cutting arc, tooth after tooth, and the land polishes bright. Symmetric work, symmetric result.",
      },
      {
        type: "paragraph",
        value:
          "Corrosion isn't symmetric. Pitting concentrates where the impregnation solution sits: the face toward the wet web, the last few millimetres before the gullet, anywhere the blade doesn't fling itself clean at speed. Under 10x the pits are dark and irregular, with no relationship to how many cuts the blade has made.",
      },
      {
        type: "image",
        value: "/images/news/corrosion-pitting-vs-uniform-wear.webp",
      },
      {
        type: "paragraph",
        value:
          "The most reliable tell costs nothing. A corroded blade cuts acceptably on Friday and frays on Monday. Wear doesn't take weekends off. If your fray complaints cluster after shutdowns, stop looking at the grind.",
      },
      {
        type: "h2",
        value: "D2 Has 12% Chromium and Still Isn't Stainless",
      },
      {
        type: "paragraph",
        value:
          "This is the part most buyers get wrong. D2 (1.2379) carries roughly 12% chromium, which reads like stainless on a datasheet. It isn't. Most of that chromium is locked up in M7C3 carbides, which is exactly what gives D2 its abrasion resistance, leaving the surrounding matrix with far less free chromium than any stainless grade. Excellent wear resistance. Mediocre corrosion resistance.",
      },
      {
        type: "paragraph",
        value:
          "So the usual reflex — order a harder blade — buys nothing here. HRC 60 pits at essentially the same rate as HRC 58.",
      },
      {
        type: "paragraph",
        value:
          "The chemistry is also more relentless than tissue people expect. Wet wipe lines run saturation ratios of 2.0–3.5x solution to substrate weight, so the blade is wet continuously rather than occasionally. A typical lotion is 80–95% purified water plus preservatives, humectants and surfactants. The surfactants are the problem child: they drop surface tension, which is precisely what helps liquid creep into surface micro-pores and stay there overnight. The same mechanism attacks [nonwoven slitter knives](/products/nonwoven-slitter-knives) further up the line, just noticed later because slitter edges get inspected less often.",
      },
      {
        type: "h2",
        value: "Coating Is a Barrier Choice, Not a Hardness Upgrade",
      },
      {
        type: "paragraph",
        value:
          "Three routes, and they are not interchangeable. Pick by what is actually attacking the blade — the chemistry, the humidity, or nothing at all.",
      },
      {
        type: "table",
        value: "",
        tableHeaders: ["Surface", "Specify it when", "What you get"],
        tableRows: [
          [
            "Uncoated D2, HRC 58–60",
            "Dry nonwoven only — airlaid, spunlace, thermobond",
            "No saturation chemistry means no corrosion problem, and full CBN sharpening compatibility. Don't pay for a coating you don't need.",
          ],
          [
            "TiN PVD, 2–3 µm, HV 2300+",
            "Wet wipes, femcare, adult incontinence",
            "Thin and conformal, so the ground geometry is undisturbed. Chemically inert against alcohol and surfactants, and hard enough to shrug off SAP particle micro-abrasion on absorbent core lines.",
          ],
          [
            "Hard chrome, 20–30 µm",
            "75% RH and above, aggressive washdown, blades left mounted through long stops",
            "The thicker layer seals surface micro-pores instead of merely covering them, and lowers friction against synthetic fibre.",
          ],
        ],
      },
      {
        type: "image",
        value: "/images/news/uncoated-d2-log-saw-blade-mirror-finish.webp",
      },
      {
        type: "callout",
        value:
          "Engineering Note: Regrinding removes the coating at the edge. A TiN blade is coated until its first sharpening, after which it's a D2 blade with a coated body. Budget for re-coating at regrind, or plan a shorter second interval. Buyers who skip this step conclude the coating didn't work.",
      },
      {
        type: "h2",
        value: "Fraying Is a Geometry Problem — Don't Fix It With Coating",
      },
      {
        type: "paragraph",
        value:
          "Separate failure, separate purchase order. Synthetic fibre is elastic: spunbond and SMS deflect ahead of an edge instead of separating against it, which is why a bevel ground for a [tissue log saw blade](/products/tissue-log-saw-blades) leaves stringy cut faces on nonwoven. Nonwoven wants a steeper primary bevel, roughly 25°–35° against 15°–25° for tissue, concentrating force at the contact point so the fibre parts instead of being pushed. For lotion-impregnated logs with high cohesive strength, a compound bevel with secondary relief holds a cleaner face across the run.",
      },
      {
        type: "paragraph",
        value:
          "Runout tolerance tightens for the same reason. We hold ≤0.15 mm lateral and ≤0.10 mm edge runout on [nonwoven log saw blades](/products/nonwoven-log-saw-blades), because an elastic web amplifies wobble into fraying where cellulose would have absorbed it.",
      },
      {
        type: "image",
        value: "/images/news/log-saw-blade-pair-ground-edge.webp",
      },
      {
        type: "paragraph",
        value:
          "Next time a wipes blade comes off early, pull it after a two-day stop rather than at the end of a shift, and put it under magnification before anyone writes a spec.",
      },
      {
        type: "table",
        value: "",
        tableHeaders: [
          "What you see under magnification",
          "Root cause",
          "What to change",
        ],
        tableRows: [
          [
            "Dark irregular pitting, worse on one face",
            "Chemical attack from the impregnation solution",
            "Coating spec — TiN or hard chrome, not a harder steel",
          ],
          [
            "Uniform bright rounding on every tooth",
            "Normal abrasive wear",
            "Regrind interval, or bevel geometry if cut faces fray",
          ],
          [
            "Both at once",
            "A tissue blade running a wipes line",
            "Change the blade specification, not the schedule",
          ],
        ],
      },
    ],
  },
  {
    id: "tire-shredder-blade-wear-steel-cord",
    tag: "TECHNICAL GUIDE",
    date: "01.SEP.2026",
    title: "Steel Cord Is the Real Enemy: Reading Wear on Tire Shredder Blades",
    excerpt:
      "Tire shredder blades rarely wear out — they break. How to read the four wear signatures on a returned blade set, why HRC 54–58 outlasts HRC 62 in front of bead wire, and how a tenth of a millimetre of stack error turns shearing into tearing.",
    image: "/images/news/tire-shredder-rotor-cutting-chamber.webp",
    readTime: "7 MIN",
    seoTitle: "Tire Shredder Blades: Reading Wear from Steel Cord | Sureay",
    metaDescription:
      "Why tire shredder blades chip instead of dulling, how to read four wear signatures on a returned set, and why bead wire makes HRC 54–58 outlast harder tool steel.",
    keywords:
      "tire shredder blades, tire recycling blades, TDF blades, 3 claw shredder blades, bead wire blade chipping, Cru-Wear tire shredder knives, rotary shear blades tire, tire shredder blade hardness",
    relatedProductIds: [
      "tire-shredder-blades",
      "twin-shaft-blades-recycling",
      "single-shaft-shredder-blades",
    ],
    keyFacts: {
      intro:
        "In a tire shredder the rubber is what you get paid to process, and the steel inside it is what decides how long the blade lasts. Most premature failures in this application trace back to impact from bead and belt wire, not to abrasion.",
      bullets: [
        "Tire blades fail by fracture, not by dulling — crescent chips on the shear face are the signature",
        "Working hardness band: HRC 54–58. Harder grades such as D2 at 60–62 chip on bead wire",
        "Preferred grades: Cru-Wear (PGK) for high-volume lines, Modified A8 for cost-balanced operations",
        "A thickness tolerance of ±0.05 mm keeps the machine shearing instead of tearing and stretching",
        "Blade thickness sets TDF chip size — typically 50.8 mm (2 in.) on primary passenger-tire rotors",
      ],
    },
    content: [
      {
        type: "paragraph",
        value:
          "A tire shredder blade almost never comes off the rotor worn out. It comes off broken. Pull a set after four or five months on whole passenger tires and you will not find the smooth, rounded edges a plastics rotor gives you — you will find crescent-shaped bites taken out of the shear face, clustered where the hook does its work. Rubber does not do that. Steel does.",
      },
      {
        type: "paragraph",
        value:
          "Every passenger tire carries two bead bundles of high-tensile wire, each strand around a millimetre thick, wound into hoops stiff enough to hold the tire on the rim under pressure. Above them sit the belt plies: much finer filaments twisted into cords and laid under the tread. A blade meets both on nearly every rotation. Working out which of the two is chewing up your edge is most of the diagnosis.",
      },
      {
        type: "image",
        value: "/images/news/scrap-tires-shredder-feedstock.webp",
      },
      {
        type: "h2",
        value: "Abrasion Is Slow. Impact Is Not.",
      },
      {
        type: "paragraph",
        value:
          "Abrasive wear rounds an edge predictably over thousands of hours, and it gives you warning — amp draw creeps, chip quality drifts, and you schedule a regrind. Impact damage does not creep. It removes material in an instant, one crescent at a time, and a bead bundle entering the cutting gap behaves far more like a small steel bar than like a wire.",
      },
      {
        type: "paragraph",
        value:
          "That distinction explains a result most buyers find backwards. A blade grade chosen for wear resistance can fail faster than a softer one. D2 at 60–62 HRC will outlast nearly anything in an abrasive plastics stream, which is exactly why it is the default for [twin-shaft shredder blades](/products/twin-shaft-blades-recycling) on rigid plastics. Put that same steel in front of bead wire and the carbide-rich, high-hardness structure that made it wear-resistant turns into a liability. Under a sharp impact load it has nowhere to go, so it fractures.",
      },
      {
        type: "callout",
        value:
          "Engineering Note: Specify tire blades for what breaks them, not for what wears them. Toughness sets the service life in this application. Hardness only sets the interval between regrinds once the blade survives the wire.",
      },
      {
        type: "h2",
        value: "Four Wear Signatures and What They Are Telling You",
      },
      {
        type: "paragraph",
        value:
          "Lay a returned set out on a bench and the failure mode is usually obvious within a minute. Here is what to look for, and what each pattern means back on the rotor.",
      },
      {
        type: "table",
        value: "",
        tableHeaders: ["Signature", "What you see", "Root cause", "What to do"],
        tableRows: [
          [
            "Crescent chipping",
            "Small semicircular bites with sharp fracture faces along the cutting edge",
            "Bead and belt wire impact against a grade that is too hard or too brittle",
            "Move to a tougher grade inside HRC 54–58 rather than raising hardness",
          ],
          [
            "Rounded, polished hook nose",
            "Uniform bright wear, no fractures, amp draw creeping upward",
            "Normal abrasion — the blade is telling you the regrind window is open",
            "Pull for regrind before the edge radius grows enough to start tearing",
          ],
          [
            "Wire wrap on the shaft",
            "Long unbroken wire wound around the rotor block, TDF chips with wire tails",
            "Cutting clearance has opened up and the machine is tearing instead of shearing",
            "Measure blade and spacer thickness across the whole stack, not one disc",
          ],
          [
            "Fracture at the claw root",
            "An entire claw missing, single clean fracture face",
            "Torque spike from a rim, an axle or an OTR sidewall, or a root radius ground too tight",
            "Review feed control, then confirm root geometry — not only hardness — on the replacement",
          ],
        ],
      },
      {
        type: "paragraph",
        value:
          "The two middle rows are the ones plants confuse most often. Both push power consumption up. Only one of them is fixed by changing blades.",
      },
      {
        type: "h2",
        value: "Why HRC 54–58 Outlasts HRC 62 Here",
      },
      {
        type: "paragraph",
        value:
          "Tire blades sit in a narrower hardness band than almost any other shredding application. Below roughly 54 HRC the edge deforms and rolls under the rubber load. Above 58 it starts giving up the fracture toughness it needs to survive wire strikes. The band exists because both failure modes are live at the same time, which is not the case on plastics or wood.",
      },
      {
        type: "paragraph",
        value:
          "Grade choice inside that band is mostly a volume question. Cru-Wear (PGK) is the OEM-standard material on the major tire platforms: a high vanadium and tungsten carbide volume gives it wear resistance, and its carbide structure keeps it tough enough to shear steel belt without micro-chipping. Modified A8 trades some of that wear life for a lower entry cost and holds up well where tooling spend is the constraint. Both are standard grades for our [tire shredder blades](/products/tire-shredder-blades), alongside 42CrMo for lighter secondary duty.",
      },
      {
        type: "image",
        value: "/images/news/3-claw-tire-shredder-blades-set.webp",
      },
      {
        type: "paragraph",
        value:
          "Claw count belongs in the same conversation, because it changes how hard each impact lands. Three claws is the standard on primary passenger and light-truck rotors for a practical reason: the hook openings have to be big enough to catch a whole tire. Crowd eight or ten claws onto the same diameter and the gaps get too small to bite a thick sidewall, so the tire rides on top of the rotor instead of being pulled in. Fewer, deeper hooks feed better. They also load harder, which is one more argument for toughness over hardness.",
      },
      {
        type: "h2",
        value: "The Two-Thousandths Rule",
      },
      {
        type: "paragraph",
        value:
          "Everything above assumes the machine is actually cutting. Often it is not. Tire rubber is elastic, so a cutting gap that would be harmless on rigid plastic lets the tire stretch away from the edge and tear instead of shear. Tearing pulls on the rotor shafts, spikes torque, drives up amp draw per tonne, and frees long lengths of steel wire to wrap around the rotor block. That is where most of the wasted energy on a tire line goes.",
      },
      {
        type: "paragraph",
        value:
          "This is why we grind tire knives to ±0.05 mm (0.002 in.) on thickness regardless of grade. The figure matters less as a single-blade specification than as a stack tolerance. A rotor carries dozens of blades, spacers and cleaning fingers, and thickness error accumulates along the shaft. Buy blades to tolerance, reuse worn spacers, and you have spent the budget without closing the gap. Order the wear parts as a matched set, or at minimum measure the spacers you plan to keep.",
      },
      {
        type: "paragraph",
        value:
          "Thickness also decides your product. Blade thickness sets the chip width coming off a primary rotor, so a 50.8 mm (2 in.) blade produces the TDF size most cement kilns and downstream wire-liberation lines are set up to take. Changing thickness to chase blade life quietly changes the specification of what you are selling.",
      },
      {
        type: "h2",
        value: "A Field Rule Worth Keeping",
      },
      {
        type: "paragraph",
        value:
          "If the edge is round, buy time: send the set out for regrind. If the edge is chipped, buy toughness: change the grade, not the hardness number. If the edges look fine and the amps are still climbing, stop looking at the blades and measure the stack — blade thickness, spacer thickness, cleaning-finger clearance, in that order. Three checks, and they cover most of what actually shortens blade life on a tire line.",
      },
      {
        type: "faq",
        value: "",
        faqItems: [
          {
            question:
              "Why do tire shredder blades chip instead of wearing down?",
            answer:
              "Because the damage is impact-driven rather than abrasion-driven. The steel bead bundles and belt cords inside a tire strike the cutting edge as concentrated impact loads, which remove material by fracture instead of by gradual wear. A grade optimised purely for wear resistance will usually chip faster in this application than a tougher, slightly softer one.",
          },
          {
            question: "What hardness should tire shredder blades be?",
            answer:
              "HRC 54–58 is the working band for primary tire shredding. Softer than that and the edge deforms under the rubber load; harder than that and it loses the fracture toughness needed to survive bead wire. D2 at 60–62 HRC performs well on plastics but is generally too brittle for whole-tire feedstock.",
          },
          {
            question: "How does blade thickness affect TDF chip size?",
            answer:
              "On a primary rotary shear, blade thickness sets the width of the tire-derived fuel chip. A 50.8 mm (2 in.) blade is the common standard for passenger and light-truck tires and produces a chip size suited to cement kilns and downstream wire liberation. Changing blade thickness changes the output specification, so it should be a deliberate decision rather than a side effect of a blade order.",
          },
          {
            question:
              "Do I need to replace spacers and cleaning fingers with the blades?",
            answer:
              "Not always, but they have to be measured. Cutting clearance on a tire rotor is the sum of every blade, spacer and cleaning finger along the shaft, so worn spacers keep the gap open even after new blades are fitted. Where a stack has been running for several blade cycles, replacing the complete set of wear parts to the same tolerance is usually the cheaper outcome.",
          },
        ],
      },
      {
        type: "callout",
        value:
          "Send us your shredder model and a photo of a returned blade — the wear pattern usually tells us more than a drawing does. We manufacture drop-in replacements for Barclay, CM, SSI, Untha and Granutech-Saturn platforms, with matched spacers and cleaning fingers ground to the same tolerance. [Talk to our engineering team](/contact).",
      },
    ],
  },
  {
    id: "lithium-battery-electrode-slitting-knives-guide",
    tag: "TECHNICAL GUIDE",
    date: "26.AUG.2026",
    title:
      "Lithium Battery Electrode Slitting Knives: Controlling Burrs, Edge Quality and Knife Life",
    excerpt:
      "Electrode slitting is a system, not a blade. How carbide grade, edge finish, clearance and runout together decide whether the slit edge stays stable over a full mother roll — and how to diagnose the failure mode before you change the knife.",
    image: "/images/news/lithium-battery-electrode-slitting-knives-cover.webp",
    readTime: "12 MIN",
    seoTitle: "Lithium Battery Electrode Slitting Knives | Burr Control Guide",
    metaDescription:
      "How to select carbide slitting knives for lithium battery electrodes: control burrs, set clearance, manage knife wear, and specify matched pairs for copper and aluminum foil.",
    keywords:
      "lithium battery electrode slitting knives, battery slitting knives, electrode foil slitting blades, carbide slitter knives for battery, copper foil slitting, aluminum cathode foil slitting, zero-burr slitter knives, separator slitting blades, tungsten carbide circular knives",
    relatedProductIds: [
      "lithium-battery-slitting-knives",
      "tungsten-carbide-slitter-knives",
      "metal-foil-strip-slitter-knives",
    ],
    keyFacts: {
      intro:
        "Electrode slitting quality is a system result. The knife specification matters, but so do clearance, runout, web tension and cleaning interval — and a burr problem is often none of those things being wrong with the blade itself.",
      bullets: [
        "Blade material: submicron WC-Co tungsten carbide for coated electrode foil; cermet or PCD considered for separator film",
        "Sureay battery-knife specification: Ra ≤ 0.05 μm mirror finish, zero-notch edge under 400× magnification",
        "Dimensional specification: ±0.001 mm thickness tolerance, ≤0.01 mm T.I.R. runout",
        "Diagnose the failure mode — wear, burr, dust, adhesion or width drift — before changing the knife specification",
        "Regrind matched upper and lower knives together, then re-verify the pair before returning it to production",
      ],
    },
    content: [
      {
        type: "paragraph",
        value:
          "Lithium-ion battery electrode slitting is one of the most demanding rotary cutting applications in modern converting. A coated aluminum or copper foil web has to be divided into narrow, consistent strips while controlling burrs, particles, coating damage, edge quality and dimensional stability over long production runs.",
      },
      {
        type: "paragraph",
        value:
          "The knife is only one part of that system. Blade material, cutting-edge finish, knife geometry, clearance, runout, web tension, machine condition and maintenance all affect the final slit edge. So for cell manufacturers, electrode manufacturers, foil processors and slitting contractors, the practical question is not which slitting knife is sharpest.",
      },
      {
        type: "callout",
        value:
          "Engineering Note: The question that actually matters is which knife material, edge specification, geometry and setup will keep the electrode edge stable under your production conditions — not which blade arrives sharpest.",
      },
      {
        type: "paragraph",
        value:
          "This guide covers how to evaluate [lithium battery electrode slitting knives](/products/lithium-battery-slitting-knives), what drives burrs and premature wear, how to approach setup and regrinding, and what information to send when sourcing replacement or upgraded knives.",
      },

      {
        type: "h2",
        value:
          "What Are the Best Slitting Knives for Lithium Battery Electrodes?",
      },
      {
        type: "paragraph",
        value:
          "For high-volume coated-electrode slitting, precision-ground tungsten carbide shear knives are a common high-performance choice, because they combine wear resistance with the ability to hold a fine, highly finished cutting edge.",
      },
      {
        type: "paragraph",
        value:
          "The correct specification still depends on the application. Copper anode foil, aluminum cathode foil and separator film do not impose the same requirements. Foil thickness, coating chemistry, web tension, line speed, machine design, knife geometry and the required edge quality all move the answer.",
      },
      {
        type: "paragraph",
        value:
          "A reliable electrode-slitting specification addresses four variables: the blade material, selected for the abrasive and adhesive behaviour of the web; the edge finish, controlled to reduce notches, burrs and particle generation; the knife geometry and dimensional accuracy, matched to the machine and knife arrangement; and the setup and maintenance regime, covering clearance, overlap, runout, cleanliness and regrinding. A supplier should be recommending all four, not quoting a disc from an outside diameter and a bore.",
      },

      {
        type: "h2",
        value:
          "Why Electrode Slitting Is Different from Ordinary Metal Slitting",
      },
      {
        type: "paragraph",
        value:
          "An electrode web is a composite material rather than bare metal. A typical electrode is a thin current collector — aluminum or copper foil — carrying a coated active-material layer on one or both sides. After coating, drying and calendering, the web is slit into the widths needed for cell assembly. That creates several problems that do not appear the same way when cutting thicker, uncoated metal.",
      },
      {
        type: "h3",
        value: "Thin foil can deform before the cut is complete",
      },
      {
        type: "paragraph",
        value:
          "Copper and aluminum are soft and ductile. Very thin foil can stretch, wrinkle or roll over at the edge when knife geometry or clearance is not well matched to the application.",
      },
      {
        type: "h3",
        value: "Electrode coatings accelerate wear",
      },
      {
        type: "paragraph",
        value:
          "Cathode and anode coatings can carry abrasive particles and additives. Against bare foil, these coatings shorten useful cutting life and accelerate edge deterioration.",
      },
      {
        type: "h3",
        value: "Coating and edge defects create particles",
      },
      {
        type: "paragraph",
        value:
          "A damaged edge, coating buildup or a deteriorating cutting bevel increases particle generation. In a controlled battery manufacturing environment, contamination originating at the slitting station is a process problem, not a cosmetic one.",
      },
      {
        type: "h3",
        value: "Width consistency has to hold over the whole roll",
      },
      {
        type: "paragraph",
        value:
          "Electrode strips must stay dimensionally consistent across long mother-roll lengths. Knife runout, holder movement, bearing condition, uneven tension and edge wear all contribute to width drift.",
      },
      {
        type: "h3",
        value: "Dry-room requirements raise the cost of a poor edge",
      },
      {
        type: "paragraph",
        value:
          "Battery production runs in controlled environments where particle sources have to be minimised. A clean, stable cutting edge is one part of a broader contamination-control strategy.",
      },
      {
        type: "image",
        value:
          "/images/news/battery-electrode-slitting-knives-coated-and-uncoated.webp",
      },

      {
        type: "h2",
        value: "Which Slitting Method Is Used for Battery Electrodes?",
      },
      {
        type: "paragraph",
        value:
          "Three cutting principles turn up in converting: shear slitting, razor slitting, and crush or score slitting. Which one suits depends on the web, the equipment architecture, production speed and required edge quality.",
      },
      {
        type: "h3",
        value: "Shear slitting",
      },
      {
        type: "paragraph",
        value:
          "Matched upper and lower circular knives cut with a scissor action. It is the method most associated with high-quality coated-electrode slitting, because the cutting relationship between the two knives can be controlled precisely — but that same precision is what makes clearance, overlap and runout worth measuring rather than assuming.",
      },
      {
        type: "h3",
        value: "Razor slitting",
      },
      {
        type: "paragraph",
        value:
          "A single thin blade cuts against a grooved roll or in free air. It is simple and low-cost, and it suits thinner, less abrasive webs. On coated electrode foil the blade wears quickly and edge quality falls off sooner.",
      },
      {
        type: "h3",
        value: "Crush or score slitting",
      },
      {
        type: "paragraph",
        value:
          "A hardened knife compresses the web against an anvil roll. It is robust and tolerant of setup variation, but it deforms the cut edge — which is usually the opposite of what electrode slitting is trying to achieve.",
      },

      {
        type: "h2",
        value: "How to Choose the Right Blade Material",
      },
      {
        type: "paragraph",
        value:
          "Blade material is the biggest single difference between a general-purpose converting knife and an electrode-slitting knife.",
      },
      {
        type: "h3",
        value: "Submicron tungsten carbide (WC-Co)",
      },
      {
        type: "paragraph",
        value:
          "Fine-grain and submicron tungsten carbide is the usual candidate for abrasive electrode work because it combines high wear resistance, edge stability, good dimensional retention and the ability to take a highly polished cutting edge. The right grade depends on what is being slit and on the dominant failure mode: an aluminum cathode application may weight resistance to abrasive wear most heavily, while copper anode slitting often weights low surface roughness and control of material transfer. There is no single carbide grade that is automatically optimal for every battery line.",
      },
      {
        type: "h3",
        value: "Cermet and PCD",
      },
      {
        type: "paragraph",
        value:
          "Separator film wears a blade by a different mechanism than coated metal foil. Depending on the film, line conditions and particle requirements, cermet or polycrystalline diamond may be worth considering where longer edge stability is needed. The point is to match material to application rather than carrying one specification across copper foil, aluminum foil and separator film.",
      },
      {
        type: "h3",
        value: "What about D2 or HSS?",
      },
      {
        type: "paragraph",
        value:
          "D2 and high-speed steel remain useful across many industrial knife applications. For demanding coated-electrode slitting, a fine carbide gives greater resistance to abrasive wear and supports a better edge finish — but how much that is worth depends on the material, geometry, machine condition and production requirement. Compare them on measurable criteria: burr height, knife life, edge condition, particle generation, cleaning frequency and total changeover cost.",
      },

      {
        type: "h2",
        value: "Edge Finish: The Key to Burr and Particle Control",
      },
      {
        type: "paragraph",
        value:
          "For electrode slitting, edge finish is not a cosmetic specification. A cutting bevel carrying microscopic notches, roughness or local damage becomes a source of burrs and particles. As the edge deteriorates the slit edge destabilises — often while the knife still looks sharp to the eye.",
      },
      {
        type: "paragraph",
        value:
          "Sureay's current battery-slitting specification includes Ra ≤ 0.05 μm and inspection for a zero-notch edge under 400× magnification on applicable knives. Treat those as a product specification for these knives, not as a universal requirement for every battery slitting process.",
      },
      {
        type: "h3",
        value: "Why burr height matters",
      },
      {
        type: "paragraph",
        value:
          "Burr height is worth trending as a process indicator rather than checking after a visible failure. The useful signals are burr height climbing over time, edge roughness increasing, blade-face cleaning becoming more frequent, visible edge notches, rising coating transfer, and loss of process stability after a knife adjustment. The earlier those trends are caught, the more room production has to correct the process before a quality event.",
      },

      {
        type: "h2",
        value: "Knife Dimensional Accuracy and Machine Fit",
      },
      {
        type: "paragraph",
        value:
          "Electrode slitting runs at tight tolerances, so dimensional quality decides setup repeatability. The parameters that matter are knife thickness, outside diameter, inside diameter and bore geometry, radial runout, the matched-pair diameter relationship, edge geometry and the mounting interface.",
      },
      {
        type: "paragraph",
        value:
          "For applicable Sureay battery-slitting knives the specification can include ±0.001 mm thickness tolerance and ≤0.01 mm T.I.R., depending on configuration and customer requirement. Verify those against your actual machine specification before production use.",
      },
      {
        type: "image",
        value:
          "/images/news/carbide-slitting-knives-marked-with-dimensions.webp",
      },
      {
        type: "h3",
        value: "Why matched pairs matter",
      },
      {
        type: "paragraph",
        value:
          "Where the machine design calls for it, upper and lower knives should be supplied as a matched system. A documented matched pair makes changeovers more repeatable, because the dimensional relationship between the two knives has already been verified. This matters most after regrinding: diameter changes have to be accounted for so the pair still meets the machine's required clearance and cutting relationship.",
      },

      {
        type: "h2",
        value: "Machine Compatibility: Do Not Order by Size Alone",
      },
      {
        type: "paragraph",
        value:
          "A replacement knife with the correct outside diameter can still be wrong for the machine. Electrode slitting equipment differs in knife diameter, thickness, bore, key or drive features, spacer arrangement, holder design, mounting orientation and required clearance. A reliable specification therefore references the actual machine, drawing, sample or existing knife.",
      },
      {
        type: "paragraph",
        value:
          "The goal is not to manufacture a disc that fits the shaft. It is to supply a knife that performs correctly inside the complete slitting system.",
      },

      {
        type: "h2",
        value: "When Should a Coating Be Used?",
      },
      {
        type: "paragraph",
        value:
          "Coating is an application-specific tool, not an automatic upgrade. For webs that transfer or adhere to the blade face, DLC or TiN can reduce adhesion and slow buildup. But identify the root cause first.",
      },
      {
        type: "paragraph",
        value:
          "If the main problem is adhesion or coating transfer, a surface coating is worth evaluating. If it is abrasive edge wear, blade material, carbide grade, cutting geometry and edge finish will influence the outcome more than the coating does. And if the main problem is burr formation, start with the fundamentals — clearance, knife condition, runout, overlap, web tension, material selection and edge finish. Coating should support a sound specification, not compensate for an incorrect setup.",
      },

      {
        type: "h2",
        value: "Common Electrode Slitting Problems and Their Causes",
      },
      {
        type: "table",
        value: "",
        tableHeaders: ["Symptom", "Possible causes", "Where to check"],
        tableRows: [
          [
            "Burr on cut edge",
            "Incorrect clearance, dull or damaged edge, unsuitable knife grade",
            "Clearance, edge condition, material",
          ],
          [
            "Foil edge curl or stretch",
            "Excessive clearance, unstable tension, knife deflection",
            "Clearance, tension, runout",
          ],
          [
            "Dust or particle shedding",
            "Dull edge, notch, coating buildup",
            "Edge finish, cleaning interval, knife condition",
          ],
          [
            "Coating transfer or fouling",
            "Adhesion on blade face",
            "Coating, cleaning schedule, web chemistry",
          ],
          [
            "Width drift along the roll",
            "Runout, loose mounting, bearing wear, tension variation",
            "T.I.R., holders, spacers, bearings",
          ],
          [
            "Telescoping rewind roll",
            "Clearance or tension instability",
            "Clearance and rewind tension",
          ],
          [
            "Premature edge failure",
            "Incorrect material grade or damaged, poorly finished edge",
            "Carbide grade and edge inspection",
          ],
        ],
      },
      {
        type: "callout",
        value:
          "Important: Diagnose the failure mode before changing the knife specification. Replacing a knife with another version of the same material will not solve a burr, tension, runout or clearance problem.",
      },

      {
        type: "h2",
        value: "How to Set Up and Maintain Electrode Slitting Knives",
      },
      {
        type: "paragraph",
        value:
          "Consistent edge quality is a system-level result, and most of it is decided at setup rather than at purchase.",
      },
      {
        type: "paragraph",
        value:
          "Set clearance against the actual machine and foil application, and verify it during changeovers instead of trusting a nominal setting. Control overlap and side load — too much accelerates wear and edge breakdown, too little causes unstable cutting or skipping. Measure T.I.R. after installation: a knife that met dimensional requirements before shipment can still run out of tolerance if the mounting system is contaminated, damaged or incorrectly assembled, so investigate holders, spacers, bearings and shaft condition before blaming the blade.",
      },
      {
        type: "paragraph",
        value:
          "Thin foil is unusually sensitive to tension instability, so stable web tension does as much for edge quality as the knife does. Keep the cutting system clean, with a cleaning interval set from your actual web chemistry rather than a generic schedule. And trend edge quality continuously — burr height, edge appearance, particle generation, cleaning frequency and knife life — rather than waiting for an operator to find a bad roll.",
      },
      {
        type: "image",
        value: "/images/news/matched-set-of-thin-carbide-slitting-knives.webp",
      },

      {
        type: "h2",
        value: "When Should Battery Slitting Knives Be Reground?",
      },
      {
        type: "paragraph",
        value:
          "Precision slitting knives are designed to be reground and re-qualified rather than discarded at the first loss of edge performance. The right interval depends on foil thickness, coating formulation, line speed, production hours, knife material, cutting geometry and your acceptable edge-quality limit.",
      },
      {
        type: "paragraph",
        value:
          "As an illustration of the order of magnitude: a 600 mm-wide line running around 80 m/min on submicron WC-Co knives might reach a 4–6 month operating interval. That is one application example, not a battery-industry standard, and it should not be used to plan a maintenance schedule on a different line.",
      },
      {
        type: "paragraph",
        value:
          "Better regrind triggers are the measurements themselves: burr height increasing, cut-edge roughness rising, notches visible under magnification, coating buildup increasing, cleaning becoming more frequent, and a knife set that no longer holds its process window after adjustment.",
      },
      {
        type: "h3",
        value: "Regrind matched pairs together",
      },
      {
        type: "paragraph",
        value:
          "Regrinding changes knife diameter. For a matched upper and lower pair the process therefore has to run as a sequence: controlled grinding, dimensional inspection, edge finishing, runout verification, pair matching, and re-certification before the knives go back into production. Regrinding only one side of a matched set changes the cutting relationship and reintroduces the exact burr or stability problem the maintenance was meant to remove.",
      },

      {
        type: "h2",
        value: "How to Specify Lithium Battery Electrode Slitting Knives",
      },
      {
        type: "paragraph",
        value:
          "When you request a quotation, do not send only the knife diameter. The table below is what lets a supplier recommend a complete specification instead of quoting the cheapest replacement disc.",
      },
      {
        type: "table",
        value: "",
        tableHeaders: ["What to send", "Details"],
        tableRows: [
          [
            "Web information",
            "Aluminum cathode foil, copper anode foil or separator film; foil or film thickness; coating type and chemistry; expected slit width and width tolerance; line speed",
          ],
          [
            "Machine information",
            "Manufacturer and model; existing knife drawing or sample; knife dimensions; bore and mounting details; current clearance and knife arrangement",
          ],
          [
            "Current performance",
            "Current knife material; average knife life; burr-height data if available; edge photographs or microscope images; cleaning frequency; known problems such as coating transfer, dust, width drift or foil curl",
          ],
          [
            "Quality and documentation",
            "Required dimensional tolerances; edge-finish requirements; runout requirements; dry-room or contamination requirements; material traceability; inspection documentation needed for qualification",
          ],
          [
            "Your actual objective",
            "Longer knife life, lower burr height, less particle generation, less coating buildup, fewer knife changes, better width consistency, or more repeatable changeovers",
          ],
        ],
      },

      {
        type: "h2",
        value: "Battery Slitting Knife Buyer Checklist",
      },
      {
        type: "paragraph",
        value:
          "Before placing the next order, confirm you can answer all nine of these. Is the main failure mode wear, burrs, dust, adhesion or dimensional instability? Is the knife material matched to the actual web and coating? Is the cutting edge finished and inspected to your process specification? Are upper and lower knives supplied as a verified matched pair where required? Are thickness, diameter, bore and runout requirements documented? Has clearance been validated for the actual foil and machine? Is there a defined regrinding and requalification process? Can the supplier provide material and dimensional traceability? And can the supplier support an engineering evaluation when the existing knife is not performing?",
      },

      {
        type: "h2",
        value: "Why Work With a Specialized Battery Slitting Knife Supplier?",
      },
      {
        type: "paragraph",
        value:
          "Electrode slitting knives sit at the intersection of carbide material selection, precision grinding, edge finishing, dimensional control and process engineering. A suitable supplier should be able to discuss the actual web construction, blade material and grade, cutting-edge finish, knife geometry, matched-pair requirements, machine compatibility, inspection methods and regrinding strategy — not just manufacture a circular blade.",
      },
      {
        type: "paragraph",
        value:
          "Sureay's battery slitting knife program is built around that application-specific approach. Depending on requirement, specifications can include submicron WC-Co carbide, precision edge finishing, controlled dimensional tolerances, low runout, matched knife pairs, application-specific coatings and inspection documentation. Related tooling for adjacent foil work is covered on our [tungsten carbide slitter knives](/products/tungsten-carbide-slitter-knives) and [metal foil slitter knives](/products/metal-foil-strip-slitter-knives) pages.",
      },
      {
        type: "callout",
        value:
          "Selection Tip: The useful question for comparing suppliers is not what the price per knife is. It is what measurable edge quality, knife life, dimensional consistency and documentation they can commit to for your specific slitting process.",
      },

      {
        type: "h2",
        value: "Electrode Slitting Knife FAQ",
      },
      {
        type: "faq",
        value: "",
        faqItems: [
          {
            question:
              "What are the best slitting knives for lithium battery electrodes?",
            answer:
              "For high-volume coated-electrode slitting, precision-ground submicron tungsten carbide (WC-Co) shear knives are the common high-performance choice, because they combine wear resistance with the ability to hold a highly polished cutting edge. The correct grade still depends on the application — aluminum cathode foil tends to weight abrasive wear resistance, while copper anode foil weights low surface roughness and control of material transfer. Separator film can call for cermet or PCD instead. There is no single grade that is optimal for every battery line.",
          },
          {
            question: "What causes burrs when slitting electrode foil?",
            answer:
              "Most commonly incorrect clearance, a dull or notched cutting edge, or a knife grade that does not suit the coating. Excessive clearance also produces edge curl and stretch on thin foil, and unstable web tension or high knife runout will produce the same symptom without the blade being at fault. Diagnose which of those it is before changing the knife specification — replacing a knife with another of the same material will not fix a clearance, tension or runout problem.",
          },
          {
            question:
              "What edge finish is required for battery electrode slitting knives?",
            answer:
              "Fine enough that the bevel is not itself a particle source. Sureay's current battery-slitting specification includes Ra ≤ 0.05 μm and inspection for a zero-notch edge under 400× magnification on applicable knives. Treat that as a product specification for these knives rather than a universal industry requirement — the level your process actually needs depends on your contamination limits and quality control indicators.",
          },
          {
            question: "How often should battery slitting knives be reground?",
            answer:
              "By condition, not by calendar. The interval depends on foil thickness, coating formulation, line speed, production hours, knife material and geometry. Use measured triggers instead: burr height climbing, cut-edge roughness rising, notches visible under magnification, increasing coating buildup, more frequent cleaning, or a knife set that no longer holds its process window after adjustment.",
          },
          {
            question:
              "Do upper and lower slitting knives have to be reground as a pair?",
            answer:
              "Where the machine uses a matched pair, yes. Regrinding changes knife diameter, so grinding one side alone changes the cutting relationship between the two knives and reintroduces the burr or stability problem the maintenance was meant to remove. The pair should go through controlled grinding, dimensional inspection, edge finishing, runout verification, pair matching and re-certification together.",
          },
          {
            question:
              "Can I order a replacement electrode slitting knife by outside diameter and bore?",
            answer:
              "Not reliably. Machines differ in thickness, bore geometry, key or drive features, spacer arrangement, holder design, mounting orientation and required clearance, so a knife with the right outside diameter can still be wrong for the machine. Reference the actual machine model, a drawing, or an existing knife — a worn sample is usually the most accurate starting point.",
          },
        ],
      },

      {
        type: "h2",
        value: "Conclusion",
      },
      {
        type: "paragraph",
        value:
          "Lithium battery electrode slitting is a precision process where small changes in blade condition or machine setup produce measurable differences in burrs, particles, edge quality and production stability. The most reliable approach is to treat the knife as part of the whole system: material selection, edge finish, knife geometry, clearance, runout, web tension and maintenance together.",
      },
      {
        type: "paragraph",
        value:
          "For demanding coated-electrode applications, precision tungsten carbide knives provide the wear resistance and edge stability needed for long runs. But the best specification is always application-dependent. Start with the real failure mode and the process data, then select blade material, edge finish, dimensions, matched-pair configuration and maintenance strategy around it. That is more reliable than choosing a knife by size or by price.",
      },

      {
        type: "h2",
        value: "Need a Battery Slitting Knife Specification?",
      },
      {
        type: "paragraph",
        value:
          "Slitting aluminum cathode foil, copper anode foil or separator film? Send your machine model, a knife drawing or worn sample, the web material and thickness, your current knife specification, and any burr, edge-quality or knife-life data you already collect. We will evaluate the application and come back with a carbide grade, knife configuration, edge finish, matched-pair specification and inspection requirements — see the [lithium battery slitting knives](/products/lithium-battery-slitting-knives) page for current specifications, or [send us the details](/contact) directly.",
      },
    ],
  },
  {
    id: "guillotine-shear-blade-clearance-setting",
    tag: "TECHNICAL GUIDE",
    date: "25.AUG.2026",
    title:
      "Guillotine Shear Blade Clearance: Setting the Gap and Reading the Cut Edge",
    excerpt:
      "Clearance is the one shearing variable that has to change when the job changes — and the one most often left where the last operator put it. How to set the gap by material, and how to read the sheared edge when it's wrong.",
    image: "/images/news/guillotine-shear-blade-clearance-cover.webp",
    readTime: "6 MIN",
    seoTitle:
      "Guillotine Shear Blade Clearance: Gap Settings by Material | Sureay",
    metaDescription:
      "How to set guillotine shear blade clearance as a percentage of material thickness, why the gap drifts as blades wear, and how to diagnose burr, rollover, and chipping from the sheared edge.",
    keywords:
      "guillotine shear blade clearance, shear blade gap, blade clearance percentage thickness, guillotine shear blades, shear burr troubleshooting, sheet metal shearing clearance",
    relatedProductIds: ["guillotine-shear-blades", "metal-shear-knives"],
    content: [
      {
        type: "paragraph",
        value:
          "A fabrication shop runs 3 mm mild steel all week on a 6 × 3200 hydraulic guillotine. Clean edges, negligible burr. Monday a job comes in for 6 mm 304 stainless, the operator loads it, and the first plate comes off with a rolled top edge and a burr you can catch a fingernail on. The blades are two weeks old. Nobody touched the machine.",
      },
      {
        type: "paragraph",
        value:
          "That last part is the problem. Blade clearance is the one shearing variable that has to change when the job changes, and it's the one most often left wherever the previous operator put it.",
      },
      {
        type: "h2",
        value: "What Blade Clearance Actually Controls",
      },
      {
        type: "paragraph",
        value:
          "Clearance is the horizontal gap between the upper and lower [guillotine shear blades](/products/guillotine-shear-blades), and it's specified as a percentage of material thickness rather than a fixed number. Shearing isn't really cutting. The two edges initiate cracks at the top and bottom faces of the plate, and those cracks run toward each other through the thickness. When the gap is right, they meet cleanly. Everything that goes wrong on a sheared edge traces back to them not meeting.",
      },
      {
        type: "paragraph",
        value:
          "Too tight, and the cracks pass each other instead of joining. The material gets sheared a second time, leaving a secondary burr stacked on the primary one, and the cutting force climbs sharply — that extra load goes directly into the blade edge. On D2 at HRC 58–62, which is hard and wear-resistant but not especially forgiving of impact, that's the usual route to edge chipping. The chipping gets read as a bad blade. Often it's a gap still set for thinner stock.",
      },
      {
        type: "paragraph",
        value:
          "Too wide, and the plate bends into the gap before it fractures. You get pronounced rollover on the top edge, a heavy burr underneath, and on narrow strips, visible twist. The break looks torn rather than sheared.",
      },
      {
        type: "image",
        value: "/images/news/guillotine-shear-blade-upper-lower-pair.webp",
      },
      {
        type: "h2",
        value: "Clearance Settings by Material",
      },
      {
        type: "table",
        value: "",
        tableHeaders: ["Material", "Typical Clearance (% of thickness)", "Why"],
        tableRows: [
          [
            "Mild / structural steel (S235, A36)",
            "4–6%",
            "The baseline most machine dials are calibrated around",
          ],
          [
            "Stainless 304 / 316L",
            "6–9%",
            "Higher shear strength and work hardening; running it at mild-steel clearance overloads the edge",
          ],
          [
            "Aluminium",
            "3–4%",
            "Soft and ductile — a wide gap lets it draw and roll instead of fracturing",
          ],
          [
            "HSLA and high-strength plate",
            "7–10%",
            "Fractures earlier and harder; a tight gap drives tonnage and chipping risk up fast",
          ],
          [
            "Galvanized / pre-painted sheet",
            "4–6% (lower end)",
            "A wide gap drags and flakes the coating along the cut line",
          ],
        ],
      },
      {
        type: "paragraph",
        value:
          "Treat those as starting points, not a specification. Your machine manual is the authority, and blade condition, rake angle, and hold-down pressure all shift the practical window. What matters more than the exact figure is that somebody moves it when the material changes. A 6 mm plate at 5% wants roughly 0.30 mm of gap; the same 6 mm in 304 stainless at 8% wants closer to 0.48 mm. That difference is the whole distance between a clean edge and a deburring operation.",
      },
      {
        type: "h2",
        value: "Reading the Sheared Edge",
      },
      {
        type: "paragraph",
        value:
          "The edge tells you what the gap is doing, and you don't need instruments to read it. A correctly sheared edge on mild steel shows a narrow burnished band — the bright, polished strip where the blade rubbed through — occupying roughly the top third of the thickness, with the remainder a duller fracture zone. Rollover at the top should be slight. The burr should come off with a light pass.",
      },
      {
        type: "table",
        value: "",
        tableHeaders: ["What You See", "Likely Cause", "What to Do"],
        tableRows: [
          [
            "Secondary burr, two distinct burnished bands",
            "Clearance too tight for the material",
            "Open the gap toward the upper end of the range for that grade",
          ],
          [
            "Heavy burr with pronounced rollover, torn fracture zone",
            "Clearance too wide",
            "Close the gap; confirm the setting matches the current material, not the last job",
          ],
          [
            "Burr creeping up gradually on the same job at the same setting",
            "Edge radius from wear, not the gap",
            "Rotate to a fresh cutting edge or send the set for regrinding",
          ],
          [
            "One end cuts clean, the other drags or leaves a lip",
            "Blade parallelism or holder seating — not clearance",
            "Check full-length blade height with a dial indicator before touching the gap",
          ],
          [
            "Chipping along the cutting edge on harder plate",
            "Gap too tight for the grade, or the wrong steel for the job",
            "Open the clearance first; if it persists, review the alloy against the plate being cut",
          ],
        ],
      },
      {
        type: "h2",
        value: "Why the Setting Drifts When Nobody Moves It",
      },
      {
        type: "paragraph",
        value:
          "A new blade has a sharp corner. A worn one has a radius, and that radius adds to the effective gap. This is why burr height creeps upward over a blade's service life on jobs that used to run clean at the same dial setting. Chasing it by closing the machine clearance is the wrong move — you're compensating for a dull edge by loading it harder, which accelerates exactly the wear you're reacting to.",
      },
      {
        type: "paragraph",
        value:
          "This is where multi-edge blades earn their cost. Standard rectangular sections are ground with 2 or 4 usable cutting edges; loosening the bolts and rotating to a fresh corner restores the original edge geometry — and the clearance behaviour that came with it — without a regrind or a new set. Rotate on a threshold tied to measured burr height, not on the day the cut becomes unacceptable.",
      },
      {
        type: "image",
        value: "/images/news/guillotine-shear-blade-multi-edge-sections.webp",
      },
      {
        type: "h2",
        value: "What Clearance Can't Fix",
      },
      {
        type: "paragraph",
        value:
          "Clearance is only uniform if both blades are straight. If the cut tapers end to end, no adjustment on the machine corrects it, because the gap itself varies along the length — that's a [blade parallelism problem](/news/guillotine-shear-blade-parallelism), ground into the blade at manufacture, and it has to be measured rather than dialled out.",
      },
      {
        type: "paragraph",
        value:
          "Rake angle is a separate lever with its own tradeoff. Increasing it lowers the tonnage the machine has to deliver, because less of the edge is engaged at any instant, but it also twists narrow strips more. If you're shearing long, narrow pieces and fighting bow, check the rake angle before blaming the clearance. And at the heavy end of the range — alligator shears running [alligator shear blades](/products/metal-shear-knives) rather than sheet-gauge blades — clearance is generally set wider than sheet work would suggest, because mixed feed and heavy sections make a tight gap a fast route to blade damage.",
      },
      {
        type: "h2",
        value: "Guillotine Shear Blade Clearance FAQ",
      },
      {
        type: "faq",
        value: "",
        faqItems: [
          {
            question:
              "How do I calculate guillotine shear blade clearance for a given plate?",
            answer:
              "Multiply the material thickness by the clearance percentage for that grade. A 6 mm mild steel plate at 5% needs roughly 0.30 mm of gap; the same 6 mm in 304 stainless at 8% needs closer to 0.48 mm. Confirm the range against your machine manual — the percentages are starting points, and blade condition and rake angle shift the practical window.",
          },
          {
            question:
              "Do I need to change the clearance between mild steel and stainless of the same thickness?",
            answer:
              "Yes. Stainless has higher shear strength and work-hardens as it deforms, so it needs a wider gap than mild steel at the same thickness. Running 304 or 316L at a mild-steel clearance setting concentrates load on the edge and produces rollover, a heavy burr, and eventually chipping.",
          },
          {
            question:
              "My burr keeps getting worse but nobody has changed the gap. What's wrong?",
            answer:
              "Almost always edge wear. As the cutting edge develops a radius, the effective clearance increases even though the machine setting hasn't moved. Rotate the blade to a fresh edge or send the set for regrinding — closing the machine clearance to compensate loads a dull edge harder and speeds up the wear.",
          },
          {
            question: "Can clearance that's set too tight damage the blade?",
            answer:
              "Yes, and it's a common cause of premature failure. Too little clearance forces a secondary shear, drives cutting force up, and concentrates that load on the edge. Hard, wear-resistant grades like D2 at HRC 58–62 have limited impact tolerance, so the failure usually shows as edge chipping rather than gradual dulling.",
          },
        ],
      },
      {
        type: "h2",
        value: "Getting the Blade Right in the First Place",
      },
      {
        type: "callout",
        value:
          "Clearance settings only do their job on a blade that was ground straight and matched to the material. Send us your machine model, the plate materials and thickness range you actually run, and a drawing or worn sample — we'll confirm the steel grade, edge count, and mounting dimensions before production, and grind the set to ±0.05 mm full-length parallelism so the gap you set is the gap you get. [Talk to our engineering team](/contact).",
      },
    ],
  },
  {
    id: "how-to-spec-die-face-cutting-knives",
    tag: "TECHNICAL GUIDE",
    date: "14.AUG.2026",
    title:
      "How to Spec Die Face Cutting Knives & Pelletizer Blades: Method, Material, Geometry — In That Order",
    excerpt:
      "Most pelletizer blade RFQs open with a steel grade. That's the wrong end of the problem — the pelletizing method decides which grades are even candidates. Here's the order that actually works.",
    image: "/images/news/how-to-spec-die-face-cutting-knives-cover.webp",
    readTime: "4 MIN",
    seoTitle:
      "How to Spec Die Face Cutting Knives & Pelletizer Blades | Sureay",
    metaDescription:
      "How to specify die face cutting knives and pelletizer blades in the right order: confirm the pelletizing method, then the material, then the edge geometry.",
    keywords:
      "die face cutting knives, pelletizer blades, underwater pelletizer blades, hot die face knives, pelletizer blade material, pelletizer blade geometry",
    relatedProductIds: ["die-face-cutting-knives", "strand-pelletizer-rotors"],
    content: [
      {
        type: "paragraph",
        value:
          "An RFQ lands on your desk for pelletizer blades. No OEM drawing, no part number, just \"we need blades for our line.\" Most buyers start by picking a steel grade because that's the spec they're used to thinking about first. That's backwards. Get the pelletizing method wrong and the best steel grade in the world won't save you — the blade will corrode, glaze, or dull for reasons that have nothing to do with hardness.",
      },
      {
        type: "paragraph",
        value:
          "Here's the order that actually works, and what to check at each step.",
      },
      {
        type: "h2",
        value: "Step 1: Confirm the Pelletizing Method",
      },
      {
        type: "paragraph",
        value:
          "[Die face cutting knives](/products/die-face-cutting-knives) split into three families, and the method your line uses drives everything downstream.",
      },
      {
        type: "image",
        value: "/images/news/three-pelletizing-methods-compared.webp",
      },
      {
        type: "paragraph",
        value:
          "Underwater pelletizing (UWP) cuts pellets directly at a die face submerged in a temperature-controlled water box, carrying them away as a slurry. The blade runs wet and warm continuously, which makes corrosion resistance a real factor, not a nice-to-have.",
      },
      {
        type: "paragraph",
        value:
          "Water-ring pelletizing cuts in air, with an annular water curtain cooling pellets downstream of the die. The blade itself sees more severe thermal cycling than true UWP, because it's heating and cooling in open air rather than staying wet.",
      },
      {
        type: "paragraph",
        value:
          "Hot die face pelletizing cuts dry against a heated die, pellets conveyed away by air. This is the hottest edge temperature of the three, and it's where the highest-spec materials earn their keep.",
      },
      {
        type: "paragraph",
        value:
          "One thing worth ruling out before you go further: if the line shears extruded strand in open air rather than cutting at the die itself, you're not in die-face territory at all — that's a [strand pelletizer rotor](/products/strand-pelletizer-rotors), a completely different geometry and wear profile.",
      },
      {
        type: "h2",
        value: "Step 2: Pick the Material for the Method and the Polymer",
      },
      {
        type: "paragraph",
        value:
          "Once the method is confirmed, material selection stops being a guess.",
      },
      {
        type: "image",
        value: "/images/news/die-face-cutting-knife-size-range.webp",
      },
      {
        type: "table",
        value: "",
        tableHeaders: ["Blade Material", "Where It Earns Its Place"],
        tableRows: [
          [
            "D2 tool steel",
            "The economical default for clean, non-abrasive commodity polyolefins. Fine if the feedstock is virgin resin with no filler.",
          ],
          [
            "M2 HSS",
            "Steps up hot hardness for higher-temperature runs and engineering polymers where D2 starts to soften.",
          ],
          [
            "T42 high-tungsten HSS",
            "For sustained elevated-temperature cutting, typically hot die face applications running long campaigns.",
          ],
          [
            "PM powder-metallurgy HSS",
            "The best combination of edge retention and toughness for abrasive or filled compounds; the fine, uniform carbide structure resists the micro-chipping that ordinary HSS suffers on glass- or mineral-filled resin.",
          ],
          [
            "440C stainless",
            "Underwater service, where corrosion resistance during idle time between campaigns outweighs the edge-life advantage of tool steel.",
          ],
          [
            "Tungsten carbide",
            "Maximum life on heavily glass- or mineral-filled compounds, accepting brittleness as the trade-off for wear resistance no HSS grade can match.",
          ],
        ],
      },
      {
        type: "paragraph",
        value:
          "The blade is always specified below the die plate's hardness, regardless of which grade you land on. That's intentional: wear needs to land on the consumable, not the die. A blade that's harder than the die doesn't outlast it — it scores the die face and turns a routine blade change into a die refurbishment.",
      },
      {
        type: "h2",
        value: "Step 3: Choose the Edge Geometry",
      },
      {
        type: "paragraph",
        value:
          "Geometry is decided by polymer viscosity and the pellet shape you're targeting, not by habit.",
      },
      {
        type: "image",
        value:
          "/images/products/die-face-cutting-knives/die-face-cutting-knives-04.webp",
      },
      {
        type: "table",
        value: "",
        tableHeaders: ["Edge Geometry", "When to Specify It"],
        tableRows: [
          [
            "45° bevel",
            "The general-purpose choice — a solid balance of edge strength and sharpness across commodity polyolefins.",
          ],
          [
            "90° square edge",
            "Trades sharpness for strength. Specified for stiff or highly abrasive filled compounds where a fine bevel would chip on contact.",
          ],
          [
            "Stepped bevel",
            "Keeps a sharp cutting line while leaving a robust land behind it. Used where a fine edge is needed but a straight 45° wouldn't survive.",
          ],
          [
            "Curved or hooked",
            "Draws the melt strand into the cut instead of pushing it away, which matters on low-viscosity or tacky polymers that smear against a straight edge.",
          ],
        ],
      },
      {
        type: "h2",
        value: "Ordering Without a Drawing",
      },
      {
        type: "paragraph",
        value:
          "Most pelletizer blade orders start exactly where this article did — no drawing on file. Send the machine model, or a worn blade with a photograph and rough measurements, and a manufacturer with reverse-engineering capability produces a dimensional drawing for approval before cutting steel.",
      },
      {
        type: "image",
        value:
          "/images/products/die-face-cutting-knives/die-face-cutting-knife-drawing-05.webp",
      },
      {
        type: "paragraph",
        value:
          "Ask for a hardness certificate with the shipment so you can verify the blade-to-die relationship independently, and specify that the set be CMM-verified for thickness consistency, not just inspected piece by piece — a full set shares one preload against the die, and even a correctly specified blade wears unevenly if its neighbours in the set don't match it.",
      },
      {
        type: "callout",
        value:
          "Working through a pelletizer blade RFQ without an OEM drawing? Send us the machine model and a worn sample or photograph, and our engineers will confirm the method, material and geometry in writing before production starts. [Talk to our engineering team](/contact).",
      },
    ],
  },
  {
    id: "nonwoven-slitter-knife-contamination-adhesive-static",
    tag: "TECHNICAL GUIDE",
    date: "20.AUG.2026", // CONFIRM actual publish date with Yu before deploy — placeholder
    title:
      "Nonwoven Slitter Knife Contamination: Adhesive Buildup vs. Static — What's Actually Shortening Your Change Interval",
    excerpt:
      "Most maintenance teams blame wear when a slitter knife fouls early. Pull the blade and look closely: it's usually one of two very different contamination mechanisms, and each needs a different fix.",
    image: "/images/news/nonwoven-slitter-knife-contamination-cover.webp",
    readTime: "5 MIN",
    seoTitle:
      "Nonwoven Slitter Knife Contamination: Adhesive vs. Static | Sureay",
    metaDescription:
      "Nonwoven slitter knife blade-face contamination has two causes — hot-melt adhesive on hygiene lines and electrostatic fiber transfer on meltblown/filtration media. How to tell them apart and fix each.",
    keywords:
      "nonwoven slitting blades, nonwoven slitter, nonwoven slitter knife contamination, ESD conductive coating, meltblown slitter knife, hygiene line slitter knife adhesive",
    relatedProductIds: ["nonwoven-slitter-knives"],
    content: [
      {
        type: "paragraph",
        value:
          "Most maintenance teams change nonwoven slitter knives on a fixed schedule and blame wear when quality drops before that schedule is up. But pull a knife off a hygiene-product line early and look at the edge under magnification, and it's rarely a clean wear bevel. It's usually a thin film of residue on the cutting face — and what that residue actually is changes which fix works.",
      },
      {
        type: "h2",
        value: "Two Different Contamination Mechanisms, Two Different Fixes",
      },
      {
        type: "paragraph",
        value:
          "There isn't one cause of \"dirty blade face\" on nonwoven lines. There are at least two, and they look similar from arm's length but need opposite solutions.",
      },
      {
        type: "paragraph",
        value:
          "Adhesive buildup shows up on diaper, wipes, and feminine hygiene lines where hot-melt adhesive is applied upstream of the slitting station. Overspray lands on the web, transfers to the knife edge, and sets there under the heat generated at the cutting point. That buildup doesn't just dull the edge — it changes the effective bevel angle, which increases drag, raises local heat, and accelerates the next round of buildup. It's a feedback loop, not a linear wear curve, and in our field experience it's the reason some adhesive-heavy lines see knife life drop by half compared to a dry web running the same fiber.",
      },
      {
        type: "paragraph",
        value:
          "Electrostatic fiber transfer is a different mechanism entirely, and it's the more common cause on meltblown and filtration media — particularly layers under 10 GSM. At that fiber diameter (1–5 μm for PP meltblown), electrostatic charge builds on the blade face and pulls fiber onto it, independent of edge geometry or sharpness. This isn't a wear problem or an adhesive problem — it's a grounding problem, and no amount of resharpening or degreasing fixes it if the machine frame itself isn't properly earthed.",
      },
      {
        type: "paragraph",
        value:
          "Telling the two apart before you order anything is the highest-leverage five minutes in this whole process.",
      },
      {
        type: "table",
        value: "",
        tableHeaders: ["Check", "Adhesive Buildup", "Static Fiber Transfer"],
        tableRows: [
          [
            "Feel",
            "Tacky, often visible sheen under raking light",
            "Loose fluff, no tack",
          ],
          [
            "Where it happens",
            "Hygiene lines with an upstream gluing station",
            "Meltblown/filtration media under ~10 GSM",
          ],
          [
            "Onset pattern",
            "Worsens gradually across a shift as residue accumulates",
            "Can appear within minutes of startup, especially in low humidity",
          ],
        ],
      },
      {
        type: "h2",
        value: "What Actually Helps for Each",
      },
      {
        type: "paragraph",
        value:
          "For adhesive contamination, the fix is mostly upstream: check gluing nozzle alignment and station cleanliness before assuming the blade batch is the problem. If your changeout interval has drifted shorter over the past few months with no process change on your end, that's the first place to look — not the steel.",
      },
      {
        type: "paragraph",
        value:
          "For electrostatic fiber transfer, coating is the direct fix. An ESD conductive coating on the blade face dissipates the charge instead of letting it accumulate, and pairing it with a properly earthed machine frame typically clears visible blade-face contamination within one production shift. It's worth specifying on any meltblown or sub-10 GSM filtration line even before you see contamination, since the failure mode is predictable from the fiber weight alone.",
      },
      {
        type: "paragraph",
        value:
          "One caution worth building into your order process either way: any coating applied to a single-bevel razor edge needs to be evaluated on the actual edge geometry, not assumed to transfer cleanly from a spec sheet. Ask for a sample knife before committing a full production run — it's a five-minute check that avoids a coating that doesn't hold on your specific bevel prep.",
      },
      {
        type: "image",
        value: "/images/news/nonwoven-slitter-knife-line-context.webp",
      },
      {
        type: "h2",
        value: "Edge Geometry Still Matters, Separately From Contamination",
      },
      {
        type: "paragraph",
        value:
          "Rake angle is tuned to basis weight and line speed, not to contamination type. Spunbond PP at 200 m/min in the 15–80 GSM range runs cleanest with a 15° positive rake; heavier basis weights (80–150 GSM SSS or SMMS) do better with a 20° positive rake and a slightly wider bevel, typically at a somewhat reduced line speed. Getting this wrong shows up as fraying or lateral fiber displacement — a genuine wear-and-geometry issue, distinct from either contamination mechanism above, and worth ruling out separately if cut quality is dropping without any visible residue on the blade.",
      },
      {
        type: "h2",
        value: "What to Actually Track",
      },
      {
        type: "paragraph",
        value:
          'Don\'t wait for visible fouling. Track cut width variance on the finished roll against a known-good baseline — both adhesive buildup and static transfer show up there as gradual edge-width creep before they show up as a visibly dirty blade or a ragged cut. On medical or hygiene lines where traceability matters, log which knife batch, coating, and shift ran together; it turns "the knives seem to be wearing faster lately" into a pattern you can actually act on instead of a guess.',
      },
      {
        type: "h2",
        value: "Nonwoven Slitter Knife Contamination FAQ",
      },
      {
        type: "faq",
        value: "",
        faqItems: [
          {
            question: "Is my contamination adhesive or static?",
            answer:
              "Run the wipe test: tacky residue with visible sheen is adhesive, loose fluff with no tack is static fiber transfer. Application context is usually enough on its own — a glue station upstream points to adhesive, sub-10 GSM meltblown or filtration media with no glue station points to static.",
          },
          {
            question: "Do I need ESD coating on every nonwoven line?",
            answer:
              "No. It's specifically for meltblown and filtration media under roughly 10 GSM, where static transfer is close to guaranteed by the fiber diameter alone. Dry spunbond or heavier laminate lines generally don't need it.",
          },
          {
            question: "What rake angle should I run?",
            answer:
              "15° positive rake for spunbond PP at 200 m/min, 15–80 GSM. Step up to 20° with a wider bevel for heavier 80–150 GSM SSS/SMMS laminates, typically at reduced line speed.",
          },
          {
            question:
              "Will grounding the machine frame fix static transfer on its own?",
            answer:
              "It helps, but pairing proper earthing with an ESD conductive coating on the blade face is what reliably clears the contamination — earthing alone is often not sufficient at sub-10 GSM fiber diameters.",
          },
        ],
      },
      {
        type: "callout",
        value:
          "That residue film isn't a mystery once you know which of the two mechanisms produced it — and the fix for one does almost nothing for the other. Tell us your gluing station setup, or your basis weight if it's a meltblown or filtration line — either detail changes our [nonwoven slitter knives](/products/nonwoven-slitter-knives) recommendation more than the fiber type alone ever will. We're glad to start with a sample knife rather than a full order. [Talk to our engineering team](/contact).",
      },
    ],
  },
  {
    id: "single-shaft-shredder-blade-face-profile-guide",
    tag: "TECHNICAL GUIDE",
    date: "21.AUG.2026",
    title:
      "Crown, Concave, or V-Groove: Choosing the Right Single-Shaft Shredder Insert Face",
    excerpt:
      "A single-shaft shredder RFQ almost always specifies the machine and the steel grade, and almost never specifies the insert face profile. That gap is where wrap-back and rotor stalling actually come from.",
    image: "/images/products/shredder-blades/single-shredder-blades-06.webp",
    readTime: "4 MIN",
    seoTitle:
      "Crown, Concave, or V-Groove: Shredder Insert Face Guide | Sureay",
    metaDescription:
      "How to choose single-shaft shredder rotor insert face profile — concave, crown, or V-groove — matched to feedstock and OEM platform.",
    keywords:
      "single shaft shredder blades, oem cutting blades single shaft shredder, shredder insert face profile, concave shredder blade, crown shredder blade, v-groove shredder insert",
    relatedProductIds: ["single-shaft-shredder-blades"],
    content: [
      {
        type: "paragraph",
        value:
          "A single-shaft shredder RFQ almost always specifies the machine and the material grade, and almost never specifies the insert face profile. That's a gap, not a minor detail — on a low-speed, high-torque rotor running 80–150 RPM, the face geometry decides whether the insert bites cleanly into the feedstock or skives across it on first contact. Get it wrong and you're not looking at a metallurgy problem; you're looking at wrap-back, stalling, and inserts that dull unevenly because they're not engaging the material the way the rotor was designed to.",
      },
      {
        type: "h2",
        value: "Why Face Profile Matters More Than It Looks",
      },
      {
        type: "paragraph",
        value:
          "Single-shaft rotors don't slice — they crush and shear at tight clearances of 0.2–1.5mm against a stationary [bed knife](/products/single-shaft-bed-knives), and the insert's leading face determines how the material first makes contact. A flat face works fine on feedstock that's already broken down and easy to grip. Anything smooth, dense, or rounded — intact HDPE drums, IBC totes, thick-wall pipe — tends to deflect off a flat face before the insert can dig in, which is exactly the mechanism behind wrap-back and rotor stalling.",
      },
      {
        type: "h2",
        value: "The Three Geometries and What They're For",
      },
      {
        type: "paragraph",
        value:
          "Concave is the default answer for dense, smooth plastics. The hollowed face creates a positive rake that hooks into a rounded surface instead of glancing off it, giving immediate penetration on the downstroke — this is why it's the standard profile paired with DC53 for high-throughput HDPE drum and IBC tote reduction. If your feedstock is intact containers or thick-wall pipe and you're seeing stalls, concave is very likely the fix before you touch the steel grade.",
      },
      {
        type: "paragraph",
        value:
          "Crown profiles are built for a different problem: soft or irregular material where a concave face would grab too aggressively and choke the rotor. The domed face engages progressively rather than hooking in all at once, which suits lighter, less uniform feedstock — it's the profile paired with 43×43mm inserts on Lindner Micromat and Urraco platforms, machines built around exactly that kind of mixed, lighter-duty stream.",
      },
      {
        type: "paragraph",
        value:
          "V-Groove faces are the specialist option, reserved for tire shredding and other applications where the groove needs to guide and split material along a specific line rather than just crush it. It's a narrower use case than crown or concave, which is why it's typically paired with the largest bolt sizes (M16/M18) on heavy-duty platforms built for tire processing.",
      },
      {
        type: "table",
        value: "",
        tableHeaders: ["Profile", "Best For", "Insert Size", "OEM Platforms"],
        tableRows: [
          [
            "Concave",
            "Dense, smooth plastics — HDPE drums, IBC totes, thick-wall pipe",
            "34–80mm, scales up for heavy-duty MSW",
            "Weima, Vecoplan (standard); most heavy-duty platforms",
          ],
          [
            "Crown",
            "Soft or irregular, mixed lighter-duty material",
            "43×43mm",
            "Lindner Micromat, Lindner Urraco",
          ],
          [
            "V-Groove",
            "Tire shredding — guides and splits along a line",
            "Largest bolt sizes (M16/M18)",
            "Heavy-duty tire processing platforms",
          ],
        ],
      },
      {
        type: "image",
        value:
          "/images/news/single-shaft-shredder-face-profile-comparison.webp",
      },
      {
        type: "h2",
        value: "Matching Profile to Machine and Insert Size",
      },
      {
        type: "paragraph",
        value:
          "Profile choice tracks fairly closely with insert size and OEM platform, because both are responses to the same feedstock and torque question. Smaller inserts (34–40mm) on Weima and Vecoplan standard configurations run concave or flat for general plastics work. Mid-size 43mm inserts on Lindner platforms lean crown for lighter, mixed material. Larger 50–80mm inserts built for heavy-duty MSW and extreme high-torque applications run concave almost exclusively, since at that scale the priority is guaranteed penetration on every stroke, not gentle engagement.",
      },
      {
        type: "paragraph",
        value:
          "None of this replaces [getting the material grade right](/news/shredder-metallurgy-maximizes-recycling-yields) — DC53 for impact resistance against rigid purges, D2 as the cost-effective default, Cr12MoV where metal contamination is a real risk. Face profile and material are answering different questions: one is about how the insert meets the material, the other is about how the insert survives meeting it. Skip either one and the other doesn't fully compensate.",
      },
      {
        type: "h2",
        value: "Single-Shaft Shredder Insert Face Profile FAQ",
      },
      {
        type: "faq",
        value: "",
        faqItems: [
          {
            question:
              "What's the difference between concave and crown face profiles?",
            answer:
              "Concave is a hollowed face that creates a positive rake for immediate penetration into dense, smooth material like HDPE drums and thick-wall pipe. Crown is a domed face that engages progressively instead of hooking in all at once, which suits softer or irregular, mixed lighter-duty material — the profile paired with 43×43mm inserts on Lindner Micromat and Urraco platforms.",
          },
          {
            question: "Which face profile is used for tire shredding?",
            answer:
              "V-Groove. The groove guides and splits material along a specific line rather than crushing it, which is why it's a narrower, more specialist use case than crown or concave, typically paired with the largest bolt sizes (M16/M18) on heavy-duty tire processing platforms.",
          },
          {
            question:
              "Does choosing the right face profile replace choosing the right steel grade?",
            answer:
              "No — they solve different problems. Face profile is about how the insert first engages the material; the steel grade (DC53, D2, or Cr12MoV) is about how the insert survives that engagement over time. Specifying one correctly doesn't compensate for getting the other wrong.",
          },
        ],
      },
      {
        type: "h2",
        value: "Not Sure Which Profile Your Line Needs?",
      },
      {
        type: "callout",
        value:
          "If you're not sure which face profile fits your feedstock, the fastest path isn't guessing from a spec sheet — it's telling us what you're actually shredding. Send us your machine model and a description of the material (or a photo, if you're seeing wrap-back or stalling on your current inserts), and we'll confirm the right profile alongside the [single-shaft shredder blades](/products/single-shaft-shredder-blades) material grade for your feedstock, ground to ±0.02mm face flatness either way.",
      },
    ],
  },
  {
    id: "guillotine-shear-blade-parallelism",
    tag: "TECHNICAL GUIDE",
    date: "10.AUG.2026",
    title:
      "Guillotine Shear Blade Parallelism: Why Compatible Blades Still Cause Taper Cuts",
    excerpt:
      "A blade set can fit a machine perfectly — right bolt pattern, right steel grade — and still cut a taper if the ground edge isn't straight along its full length. Here's why parallelism and clearance are different specs, and how to tell which one failed.",
    image: "/images/news/guillotine-shear-blade-parallelism-cover.png",
    readTime: "5 MIN",
    seoTitle:
      "Guillotine Shear Blade Parallelism: Why Compatible Blades Cut Tapered Plates | Sureay",
    metaDescription:
      "Learn why replacement guillotine shear blades can fit correctly yet still produce tapered cuts. How blade parallelism, material selection, and matched blade sets affect cutting accuracy.",
    keywords:
      "guillotine shear blades, shear blade parallelism, replacement guillotine blades, hydraulic shear blades, shear blade tolerance, OEM replacement blades",
    relatedProductIds: ["guillotine-shear-blades", "metal-shear-knives"],
    content: [
      {
        type: "paragraph",
        value:
          "A fabrication shop swaps in a new blade set on their 4-meter guillotine shear. The supplier confirmed it fits the machine — right bolt pattern, right angle, right steel grade. First run: one end of the plate cuts clean, the other end drags and leaves a lip. Nobody touched the clearance setting. The blade isn't dull. It's not parallel.",
      },
      {
        type: "paragraph",
        value:
          "That's a failure mode buyers rarely think to ask about when sourcing [guillotine shear blades](/products/guillotine-shear-blades), because it hides behind a spec sheet that looks correct. Bolt holes line up, the steel grade matches the OEM plate, the angle is right. None of that guarantees the cutting edge runs straight along its full length.",
      },
      {
        type: "h2",
        value: "Why a Correctly Fitted Blade Can Still Cut Unevenly",
      },
      {
        type: "paragraph",
        value:
          "Fit and straightness are two separate qualities, and a blade can pass on one while failing the other. A blade set can mount without interference, match the machine's bolt spacing exactly, and use the correct steel grade — and still produce a tapered cut if the ground edge deviates from parallel along its length. That deviation doesn't show up when someone just checks that the blade goes in.",
      },
      {
        type: "h2",
        value: "Parallelism vs Clearance: Two Different Blade Specifications",
      },
      {
        type: "paragraph",
        value:
          "Clearance — the horizontal gap between the upper and lower blade — gets most of the attention because it's adjustable on the machine and directly tied to burr formation. Parallelism is not something the operator sets; it's ground into the blade during manufacturing, and machine alignment can only work within whatever straightness the blade itself was ground to. If the blade's own parallelism is out of spec, no clearance adjustment on the machine will fully correct the cut.",
      },
      {
        type: "paragraph",
        value:
          "That said, machine-side factors can still influence the final result: blade holder condition, contamination on the mounting surface, clamping sequence, and general frame wear all affect how a correctly ground blade behaves once installed. The blade has to meet its own straightness requirement first — but a good blade installed on a poorly maintained holder can still cut unevenly.",
      },
      {
        type: "h2",
        value: "How Blade Parallelism Affects Cutting Accuracy",
      },
      {
        type: "image",
        value:
          "/images/products/guillotine-shear-blades/guillotine-shear-blades-03.webp",
      },
      {
        type: "paragraph",
        value:
          "On a blade running 3,000–4,000 mm long, a deviation of 0.1–0.15 mm across the full length is enough to produce a visible taper. That number sounds small next to the overall length, but the effect accumulates over the full cutting stroke, and it becomes more noticeable as plate thickness increases — thicker plate amplifies whatever clearance variation exists along the blade, since the shearing condition changes at each point along the cut.",
      },
      {
        type: "paragraph",
        value:
          'Sureay grinds guillotine shear blades to ±0.05 mm full-length parallelism on surface grinders with the blade fixtured along its entire span, not checked at just three points. Three-point checks are how some "compatible" blades pass inspection and still cut a taper in the field — the deviation sits between the check points.',
      },
      {
        type: "h3",
        value: "Troubleshooting: Matching the Symptom to the Cause",
      },
      {
        type: "table",
        value: "",
        tableHeaders: ["Cutting Problem", "Likely Cause", "What to Check"],
        tableRows: [
          [
            "One end cuts clean, the other drags or leaves a lip",
            "Blade parallelism error",
            "Measure full-length blade height with a dial indicator or straightedge",
          ],
          [
            "Heavy burr along the full cut",
            "Incorrect clearance setting",
            "Check and reset the blade gap on the machine",
          ],
          [
            "Edge chipping, especially on harder plate",
            "Wrong steel grade for the material",
            "Review steel grade and hardness against the plate being cut",
          ],
          [
            "Uneven wear concentrated at one end",
            "Improper mounting or holder condition",
            "Inspect blade seating and holder surface for contamination or wear",
          ],
        ],
      },
      {
        type: "h2",
        value: "Choosing the Right Steel Grade for Guillotine Shear Blades",
      },
      {
        type: "image",
        value: "/images/products/granulator-blades/metal-shear-blades-01.webp",
      },
      {
        type: "paragraph",
        value:
          "For straight guillotine work — as opposed to alligator shearing covered under our [alligator shear blades](/products/metal-shear-knives) line — the steel grade decision usually comes down to three options. D2 (Cr12MoV equivalent) holds an edge the longest on mild and cold-rolled steel but is the least tolerant of impact; a plate with mill scale or a work-hardened edge can chip it. 6CrW2Si trades some wear resistance for toughness, which matters on lines cutting mixed-gauge coil where thickness isn't perfectly consistent shear to shear. 9CrSi is commonly selected for general-purpose hydraulic guillotine applications where balanced wear resistance and toughness are required.",
      },
      {
        type: "paragraph",
        value:
          "None of these choices correct a parallelism problem. A tougher grade only delays how fast an out-of-parallel blade starts chipping instead of dragging. Sureay recommends material selection based on the plate material, thickness range, and production conditions of the specific line, not a single default grade.",
      },
      {
        type: "h2",
        value: "OEM Replacement Blades Require More Than a Part Number",
      },
      {
        type: "image",
        value:
          "/images/products/guillotine-shear-blades/guillotine-shear-blades-01.webp",
      },
      {
        type: "paragraph",
        value:
          "We reverse-engineer blade sets from the customer's drawing or a worn sample rather than a nominal catalog spec, because two machines badged the same model — TRUMPF, AMADA, LVD, Durma, Bystronic — can have small differences in mounting angle or hole spacing across production years. A drawing pulled from the actual machine, or a worn blade sent for measurement, catches that. A part number alone doesn't.",
      },
      {
        type: "paragraph",
        value:
          "For capacity up to 16 mm × 4,000 mm, we ship upper and lower blades as a matched set, measured together rather than paired after the fact from separate batches. That distinction matters more than it sounds: two blades that individually meet ±0.05 mm can still combine into a stacked deviation if they weren't ground and checked as a pair.",
      },
      {
        type: "h2",
        value: "How Sureay Manufactures Matched Guillotine Shear Blade Sets",
      },
      {
        type: "image",
        value:
          "/images/products/guillotine-shear-blades/guillotine-shear-blades-02.webp",
      },
      {
        type: "paragraph",
        value:
          "Each blade set goes through vacuum heat treatment, then finish grinding on equipment set up to hold the full-length tolerance rather than spot-checking it. After heat treatment and grinding, critical dimensions — edge angle, thickness, hole position, and full-length parallelism — are verified and recorded before the set ships, and upper and lower blades are measured together as the matched pair they'll be installed as.",
      },
      {
        type: "h2",
        value:
          "How to Check Whether a Blade Problem Is Machine Setup or Blade Quality",
      },
      {
        type: "paragraph",
        value:
          "If a replacement blade set arrives and the cut tapers, don't reach for the clearance adjustment first. Lay a straightedge or dial indicator along the blade's full length before assuming it's a machine setup problem — in most cases, it isn't.",
      },
      {
        type: "callout",
        value:
          "If your replacement guillotine shear blades fit correctly but still produce tapered cuts, send us your blade drawing or a worn sample. Our engineers can check mounting dimensions, material selection, and full-length parallelism before production, and confirm this in writing before the blade ships rather than after it's installed. [Talk to our engineering team](/contact).",
      },
    ],
  },
  {
    id: "rotary-slitter-knives-overspeed-ratio",
    tag: "TECHNICAL GUIDE",
    date: "14.OCT.2026",
    title:
      "Rotary Slitter Knife Overspeed: How to Set It—and When the Blade Is the Real Problem",
    excerpt:
      "A practical guide to checking rotary slitter knife overspeed, diagnosing poor slit quality after speed is verified, and deciding when a worn knife should be reground or replaced.",
    image: "/images/news/rotary-slitter-knives-overspeed-ratio-cover.webp",
    readTime: "11 MIN",
    seoTitle:
      "Rotary Slitter Knife Overspeed: Setup & Replacement Guide | Sureay",
    metaDescription:
      "Learn how rotary slitter knife overspeed works, why 3–5% is a common starting point, how regrinding changes actual surface speed, and when poor slit quality points to blade replacement instead of machine adjustment.",
    relatedProductIds: ["rotary-slitter-knives"],
    content: [
      {
        type: "paragraph",
        value:
          "For many rotary shear slitting systems with a **driven bottom knife and a friction-driven top knife**, running the bottom knife slightly faster than the web is a normal part of setup. A **3–5% bottom-knife overspeed** is a widely used starting range for tangential shear slitting, but it is not a universal setting for every machine, holder, substrate, or web path.",
      },
      {
        type: "paragraph",
        value:
          "The important point is that overspeed is only **one part of the cutting system**.",
      },
      {
        type: "paragraph",
        value:
          "If slit quality remains poor after the actual knife speed has been checked, continuing to increase overspeed can hide the real problem. The cause may instead be incorrect overlap, cant angle, side force, runout, a worn cutting edge, or a blade that no longer fits the operating range after repeated regrinding.",
      },
      {
        type: "paragraph",
        value:
          "This guide shows how to verify overspeed first, then decide whether the next action should be **machine adjustment, knife regrinding, or replacement**.",
      },
      {
        type: "image",
        value: "/images/news/nonwoven-slitter-knife-line-context.webp",
        alt: "Circular knives behind a clear safety guard slit a white web into parallel strips",
        caption:
          "Rotary slitting station with a guarded knife shaft and web path.",
      },
      {
        type: "h2",
        value: "What Is Rotary Slitter Knife Overspeed?",
      },
      {
        type: "paragraph",
        value:
          "In a common tangential shear-slitting arrangement, the **bottom knife (female/anvil knife)** is driven and the **top knife (male knife)** follows by friction at the cutting point.",
      },
      {
        type: "paragraph",
        value:
          "Overspeed means that the peripheral surface speed of the driven bottom knife is set slightly higher than the linear web speed.",
      },
      {
        type: "paragraph",
        value: "A useful way to express it is:",
      },
      {
        type: "paragraph",
        value: "**Overspeed Ratio = V(knife) / V(web)**",
      },
      {
        type: "paragraph",
        value: "where:",
      },
      {
        type: "list",
        value: "",
        ordered: false,
        items: [
          "V(knife) = peripheral speed of the driven bottom knife",
          "V(web) = web speed",
        ],
      },
      {
        type: "paragraph",
        value:
          "If the ratio is **1.03**, the bottom knife surface is running approximately **3% faster than the web**.",
      },
      {
        type: "paragraph",
        value:
          "Dienes' *Slitting Reference Guide* describes 3–5% bottom-knife overspeed as sufficient for most tangential-web applications in which the top knife is friction driven. It also notes an important exception: in systems where **both knife shafts are positively driven**, bottom-knife overspeed may not be required.",
      },
      {
        type: "paragraph",
        value:
          "That is why the machine or knifeholder manufacturer's setup instructions should always take priority over a generic percentage.",
      },
      {
        type: "h2",
        value: "How to Calculate Actual Bottom-Knife Surface Speed",
      },
      {
        type: "paragraph",
        value:
          "If the machine gives you bottom-shaft RPM rather than knife surface speed, calculate the peripheral speed from the knife's **actual measured outside diameter**:",
      },
      {
        type: "paragraph",
        value: "**V(knife) = π × D × N / 1000**",
      },
      {
        type: "paragraph",
        value: "where:",
      },
      {
        type: "list",
        value: "",
        ordered: false,
        items: [
          "D = actual bottom-knife outside diameter in mm",
          "N = bottom-shaft speed in rev/min",
          "V(knife) = knife peripheral speed in m/min",
        ],
      },
      {
        type: "paragraph",
        value: "Then:",
      },
      {
        type: "paragraph",
        value: "**Overspeed % = (V(knife) / V(web) − 1) × 100**",
      },
      {
        type: "h3",
        value: "Example",
      },
      {
        type: "paragraph",
        value:
          "If the web is running at **500 m/min** and the measured bottom-knife surface speed is **515 m/min**:",
      },
      {
        type: "paragraph",
        value: "**515 / 500 = 1.03**",
      },
      {
        type: "paragraph",
        value: "The actual overspeed is **3%**.",
      },
      {
        type: "paragraph",
        value:
          "For routine troubleshooting, the calculation is simple. The more common problem is that the value entered in the machine no longer matches the knife that is physically installed.",
      },
      {
        type: "h2",
        value: "The Regrind Diameter Trap",
      },
      {
        type: "paragraph",
        value:
          "Repeated regrinding reduces the outside diameter of a bottom knife. If the control system still calculates surface speed using the **original knife diameter**, the displayed speed ratio can look correct while the real peripheral speed is lower.",
      },
      {
        type: "paragraph",
        value: "For example:",
      },
      {
        type: "list",
        value: "",
        ordered: false,
        items: [
          "Original bottom-knife OD: **200.0 mm**",
          "Original target ratio: **1.03**",
          "Actual OD after several regrinds: **195.0 mm**",
        ],
      },
      {
        type: "paragraph",
        value: "If shaft RPM is left unchanged:",
      },
      {
        type: "paragraph",
        value: "**1.03 × (195 / 200) ≈ 1.004**",
      },
      {
        type: "paragraph",
        value:
          "The machine that appears to be running at 3% overspeed is now operating at only about **0.4% actual overspeed**.",
      },
      {
        type: "paragraph",
        value:
          "On a friction-driven top-knife system, that difference can matter.",
      },
      {
        type: "h3",
        value: "What to verify after regrinding",
      },
      {
        type: "paragraph",
        value:
          "Before changing air pressure, overlap, or knife material, check:",
      },
      {
        type: "list",
        value: "",
        ordered: true,
        items: [
          "The **actual OD** of the installed bottom knife.",
          "The OD value stored in the HMI or drive calculation.",
          "The real shaft RPM.",
          "The current web speed.",
          "Whether the top knife is friction driven or independently driven.",
        ],
      },
      {
        type: "paragraph",
        value:
          "This is a useful first check whenever cutting problems appear soon after a reground knife set is installed.",
      },
      {
        type: "image",
        value:
          "/images/news/carbide-slitting-knives-marked-with-dimensions.webp",
        alt: "Two circular slitter knives marked 100 × 65 × 2 and 100 × 65 × 0.7",
        caption:
          "Marked dimensions identify the original knife size. Measure the current outside diameter after regrinding.",
      },
      {
        type: "h2",
        value:
          "Correct Overspeed but Poor Slit Quality? Check These Four Areas",
      },
      {
        type: "paragraph",
        value:
          "A correct speed ratio does not guarantee a good cut. Rotary shear slitting depends on several geometrical and mechanical conditions working together.",
      },
      {
        type: "h3",
        value: "1. Inspect the Cutting Edge",
      },
      {
        type: "paragraph",
        value:
          "A knife can still look acceptable from a distance while the cutting edge is rounded, chipped, burred, or locally damaged.",
      },
      {
        type: "paragraph",
        value: "Look for:",
      },
      {
        type: "list",
        value: "",
        ordered: false,
        items: [
          "a visible reflective line along the apex",
          "small chips or edge interruptions",
          "local burrs",
          "polished wear bands",
          "contamination close to the cutting edge",
          "damage concentrated in one section of the circumference",
        ],
      },
      {
        type: "paragraph",
        value:
          'If the knife produces a poor cut only after a predictable production interval, record the substrate, line speed, cleaning frequency, and operating hours. That information is more useful for selecting a replacement material than simply specifying "a harder blade."',
      },
      {
        type: "h3",
        value: "2. Verify Cant Angle and Cut Point",
      },
      {
        type: "paragraph",
        value:
          "The cant or shear angle creates the knife contact point. Too little effective angle can produce an unstable or open cut; too much angle can increase wear and dust.",
      },
      {
        type: "paragraph",
        value:
          "Dienes notes that the angle should be kept to the **minimum required for the material**, with approximately 1/4–1/2 degree used as a general reference for many applications rather than as a universal setting.",
      },
      {
        type: "paragraph",
        value:
          "The correct value depends on the knifeholder and process. Use the holder manufacturer's setup method before changing the blade specification.",
      },
      {
        type: "h3",
        value: "3. Verify Overlap and Side Force",
      },
      {
        type: "paragraph",
        value:
          "More overlap or more side force does **not** automatically produce a cleaner slit.",
      },
      {
        type: "paragraph",
        value:
          "Excessive engagement can increase blade loading and accelerate wear. Too little engagement can make the cut unstable. Knifeholder condition and calibration also matter, particularly when pneumatic holders are used across a wide web.",
      },
      {
        type: "paragraph",
        value:
          "If operators repeatedly compensate for poor cuts by increasing pressure, inspect the blade edge and holder setup before continuing to add load.",
      },
      {
        type: "h3",
        value: "4. Check Axial and Radial Runout",
      },
      {
        type: "paragraph",
        value:
          "Runout changes the knife contact condition during every revolution.",
      },
      {
        type: "paragraph",
        value: "At higher operating speeds, poor runout can contribute to:",
      },
      {
        type: "list",
        value: "",
        ordered: false,
        items: [
          "cyclic loading",
          "changing overlap",
          "intermittent knife contact",
          "vibration",
          "uneven blade wear",
          "inconsistent slit quality across the machine",
        ],
      },
      {
        type: "paragraph",
        value:
          "Check the **assembled knife on the actual shaft or holder**, not only the loose blade. Shaft condition, mounting clearance, dirt on mating surfaces, and knife geometry can all contribute to the measured result.",
      },
      {
        type: "paragraph",
        value:
          "For Sureay film and tape slitter knives, our current published standard specification lists **±0.002 mm thickness tolerance and ≤0.02 mm T.I.R. runout**. If your application needs a tighter condition, send the machine and knife requirements for engineering review rather than assuming one tolerance is appropriate for every slitting system.",
      },
      {
        type: "paragraph",
        value:
          "[View Sureay Film & Tape Slitter Knives](/products/rotary-slitter-knives)",
      },
      {
        type: "image",
        value:
          "/images/news/rotary-slitter-knives-overspeed-ratio-edge-comparison.webp",
        alt: "Magnified slit edges side by side, with a smooth edge on the left and a frayed edge on the right",
        caption:
          "Smooth and frayed slit edges: inspect tooling condition and machine setup before assigning a cause.",
      },
      {
        type: "h2",
        value: "Quick Diagnostic Table: Machine Setup or Blade Problem?",
      },
      {
        type: "table",
        value: "Quick diagnostic table: machine setup or blade problem?",
        tableHeaders: [
          "What you observe",
          "Check first",
          "What it may tell you about the knife",
        ],
        tableRows: [
          [
            "Web pulls or tears at the cut",
            "Actual bottom-knife surface speed, web tension, cut point",
            "The knife may be sharp enough; verify setup before replacing it",
          ],
          [
            "Cut becomes fuzzy after a stable production period",
            "Edge condition, overlap, cant angle",
            "A rounded edge may be ready for regrinding",
          ],
          [
            "One section of the blade wears faster",
            "Axial/radial runout, holder condition, mounting face",
            "Uneven wear may return after regrinding unless the mechanical cause is corrected",
          ],
          [
            "Adhesive or polymer builds up near the edge",
            "Cleaning interval, surface finish, blade profile",
            "A different finish, geometry, or coating may be worth evaluating",
          ],
          [
            "Operators keep increasing side pressure",
            "Edge wear, holder calibration, overlap",
            "The blade may be dull or the setup may be compensating for another fault",
          ],
          [
            "Reground knife no longer runs correctly at the previous settings",
            "Actual knife OD and machine diameter parameter",
            "The reduced OD may have changed the real speed ratio or adjustment range",
          ],
          [
            "Edge is chipped, cracked, distorted, or repeatedly fails after regrinding",
            "Blade condition and application specification",
            "Replacement is usually more appropriate than another routine regrind",
          ],
        ],
      },
      {
        type: "paragraph",
        value:
          "The purpose of this table is not to diagnose every machine remotely. It is to prevent a common maintenance mistake: **replacing a blade to solve a setup problem, or repeatedly adjusting the machine to compensate for a blade that is already at the end of its useful service life.**",
      },
      {
        type: "h2",
        value: "Regrind or Replace the Rotary Slitter Knife?",
      },
      {
        type: "paragraph",
        value:
          "Regrinding is often economical when wear is normal and enough blade geometry remains. Replacement becomes more appropriate when regrinding can no longer restore the required working condition.",
      },
      {
        type: "h3",
        value: "Regrinding is usually worth considering when:",
      },
      {
        type: "list",
        value: "",
        ordered: false,
        items: [
          "the edge is uniformly dull rather than severely damaged",
          "there is enough remaining OD for the holder and machine setup",
          "the blade body and mounting surfaces are undamaged",
          "runout remains acceptable after correct mounting",
          "the original material and geometry are suitable for the application",
          "previous regrinds have produced consistent service life",
        ],
      },
      {
        type: "h3",
        value: "Replacement should be considered when:",
      },
      {
        type: "list",
        value: "",
        ordered: false,
        items: [
          "edge chipping is too deep to remove economically",
          "cracks, distortion, or severe impact damage are present",
          "the remaining OD is outside the machine's useful adjustment range",
          "repeated regrinding has significantly changed the blade geometry",
          "the blade continues to wear prematurely after machine setup is verified",
          "the existing material or edge profile is a poor match for the substrate",
          "downtime and repeated grinding cost more than a new matched set",
        ],
      },
      {
        type: "paragraph",
        value:
          "The decision should be based on the **usable geometry and process result**, not only on how many times the blade has already been reground.",
      },
      {
        type: "image",
        value: "/images/news/sureay-cylindrical-grinder.png",
        alt: "Green cylindrical grinding machine with a grinding wheel and workholding centers in Sureay's workshop",
        caption:
          "Cylindrical grinding equipment in Sureay's workshop. Regrinding requires enough remaining blade geometry.",
      },
      {
        type: "h2",
        value: "When Blade Specification Becomes the Real Issue",
      },
      {
        type: "paragraph",
        value:
          "If overspeed, overlap, cant angle, side force, holder condition, and runout are all under control but knife life is still unacceptable, the replacement specification deserves a closer look.",
      },
      {
        type: "paragraph",
        value: "Relevant variables include:",
      },
      {
        type: "h3",
        value: "Blade material",
      },
      {
        type: "paragraph",
        value:
          "Different steels and carbide grades trade off toughness, wear resistance, edge stability, and cost. The best choice depends on what is being slit and how the blade fails.",
      },
      {
        type: "paragraph",
        value: "Sureay supplies rotary slitter knives in materials including:",
      },
      {
        type: "list",
        value: "",
        ordered: false,
        items: [
          "52100 bearing steel",
          "D2 tool steel",
          "M2 high-speed steel",
          "ASP23 powder-metallurgy steel",
          "solid tungsten carbide",
        ],
      },
      {
        type: "paragraph",
        value:
          "A higher-cost material is not automatically the best choice. A blade that chips from impact, for example, may need a different toughness/geometry balance rather than simply higher hardness.",
      },
      {
        type: "h3",
        value: "Edge and blade geometry",
      },
      {
        type: "paragraph",
        value:
          "The substrate, knifeholder, speed, and side-force requirements influence whether the application needs a flat, dished, single-bevel, double-bevel, relieved, or other profile.",
      },
      {
        type: "paragraph",
        value:
          "If an existing knife has performed well, reproducing the proven geometry is normally safer than changing several variables at once.",
      },
      {
        type: "h3",
        value: "Surface condition and coating",
      },
      {
        type: "paragraph",
        value:
          "For film, tape, and adhesive converting, buildup on the blade can become a production problem even when the metal edge is still usable.",
      },
      {
        type: "paragraph",
        value:
          "In these cases, surface finish, cleaning practice, blade geometry, and—where appropriate—an anti-stick coating can be evaluated as part of the replacement specification.",
      },
      {
        type: "paragraph",
        value:
          "The correct approach is to solve the **observed failure mode**, not to add a coating simply because the line is running faster.",
      },
      {
        type: "h2",
        value: "What to Send When Ordering Replacement Rotary Slitter Knives",
      },
      {
        type: "paragraph",
        value:
          "You do not need to know every metallurgical detail before requesting a replacement knife.",
      },
      {
        type: "paragraph",
        value:
          "For an engineering review or quotation, send as much of the following as you have:",
      },
      {
        type: "list",
        value: "",
        ordered: false,
        items: [
          "**OD × ID × thickness**",
          "top knife, bottom knife, or matched pair",
          "drawing or clear photos of both blade faces",
          "bevel/profile dimensions if available",
          "machine or knifeholder model",
          "substrate being slit",
          "normal line speed",
          "current blade material, if known",
          "typical time between regrinds",
          "remaining OD after regrinding",
          "description or close-up photo of the failure mode",
          "quantity required",
        ],
      },
      {
        type: "paragraph",
        value:
          "A **worn physical sample** is especially useful when no drawing exists. It allows the replacement manufacturer to inspect the bore, mounting faces, thickness, edge profile, and remaining geometry rather than guessing from a machine name alone.",
      },
      {
        type: "paragraph",
        value:
          "Sureay manufactures made-to-order rotary slitter knives for film, tape, paper, nonwoven, foil, and other converting applications. Replacement knives can be reviewed from a drawing, dimensional specification, or worn sample.",
      },
      {
        type: "paragraph",
        value: "[Request an Engineering Quote](/contact)",
      },
      {
        type: "h2",
        value: "A Practical Troubleshooting Order",
      },
      {
        type: "paragraph",
        value:
          "When a rotary shear slitter starts producing poor edges, use this sequence before changing multiple settings at once:",
      },
      {
        type: "list",
        value: "",
        ordered: true,
        items: [
          "**Confirm the machine configuration** — friction-driven top knife or positively driven shafts?",
          "**Measure the current bottom-knife OD.**",
          "**Verify actual knife peripheral speed against web speed.**",
          "**Check web tension and cut point.**",
          "**Verify cant angle, overlap, and side force using the holder manufacturer's procedure.**",
          "**Measure mounted runout and inspect the holder/mating surfaces.**",
          "**Inspect the cutting edge under magnification.**",
          "**Decide whether the knife is suitable for regrinding.**",
          "**If failures repeat after setup is correct, review the blade material and geometry before ordering the next set.**",
        ],
      },
      {
        type: "paragraph",
        value:
          "This order keeps machine adjustment and tooling decisions separate. It also gives your knife supplier enough information to recommend a replacement based on the actual application rather than on blade dimensions alone.",
      },
      {
        type: "h2",
        value: "Frequently Asked Questions",
      },
      {
        type: "faq",
        value: "Frequently Asked Questions",
        faqItems: [
          {
            question:
              "Is 3–5% overspeed always correct for rotary slitter knives?",
            answer:
              "No. It is a common reference range for many tangential shear-slitting systems with a driven bottom knife and friction-driven top knife. Positively driven dual-shaft systems may use a different strategy and may not require bottom-knife overspeed. Follow the machine and knifeholder manufacturer's specification first.",
          },
          {
            question: "Does higher overspeed improve slit quality?",
            answer:
              "Not necessarily. If the real problem is a worn edge, incorrect overlap, unstable web tension, runout, or holder condition, increasing speed ratio does not correct the root cause. Verify the setup systematically instead of treating overspeed as the only adjustment.",
          },
          {
            question: "Should the knife diameter be updated after regrinding?",
            answer:
              "If the control system calculates surface speed from knife diameter and shaft RPM, yes. Use the actual measured OD after regrinding. Otherwise, the displayed ratio may differ from the real peripheral-speed ratio.",
          },
          {
            question: "Can a worn slitter knife always be reground?",
            answer:
              "No. Regrinding is appropriate only when enough usable geometry remains and the blade body is still serviceable. Severe chips, cracks, distortion, insufficient remaining OD, or repeated failure after correct setup can make replacement the better option.",
          },
          {
            question:
              "What information does Sureay need to quote a replacement knife?",
            answer:
              "At minimum, send the knife dimensions and photos. For a more useful engineering review, also include the substrate, line speed, machine or holder model, current blade material if known, and a photo of the worn cutting edge.",
          },
        ],
      },
    ],
    imageAlt:
      "Two polished circular slitter knives with keyed bores resting on a metal workbench",
  },

  {
    id: "custom-length-guillotine-paper-cutter-blades",
    tag: "TECHNICAL GUIDE",
    date: "23.JUL.2026",
    title:
      "Your Guillotine Cutter Isn't a Polar 115 — So Why Are You Still Ordering Catalog-Length Blades?",
    excerpt:
      "Stock guillotine blades run 450–2,050 mm in fixed increments. When your cutter's bed doesn't match, here's what actually gets copied from a sample — bevel angle, hole pattern, and thickness tolerance across a batch.",
    image: "/images/news/custom-length-guillotine-blades-cover.webp",
    readTime: "3 MIN",
    seoTitle:
      "Custom-Length Guillotine Paper Cutter Blades: Matching Non-Standard Cutters",
    metaDescription:
      "Guillotine cutter doesn't match a catalog blade length? Learn how custom-length paper cutter blades are matched from a sample — bevel angle, hole pattern, and thickness tolerance.",
    keywords:
      "custom guillotine paper cutter blades, non-standard length paper cutter blade, custom length guillotine knife, OEM guillotine blade matching, paper cutter blade bevel angle, guillotine blade hole pattern, Polar replacement blade, Wohlenberg guillotine blade custom",
    relatedProductIds: ["paper-cutting-blades"],
    content: [
      {
        type: "paragraph",
        value:
          "A finishing house in Vietnam emailed us last month about a 1,340 mm bed guillotine — a regional brand, rebuilt twice, long out of the original manufacturer's parts catalog. Every stock blade they'd found online came in 1,300 mm or 1,400 mm. Neither fits a 1,340 mm bed without shimming the clamp bar or grinding the blade down and throwing off the bevel geometry in the process. That's not a rare problem. Most guillotine cutters running past their second decade have been re-bedded, retrofitted with a different clamp system, or built by a regional manufacturer whose spec sheet never made it past a local dealer network.",
      },
      {
        type: "paragraph",
        value:
          "Stock replacement [guillotine paper cutter blades](/products/paper-cutting-blades) cover the common range — 450 mm to 2,050 mm, in the increments Polar, Wohlenberg, and Perfecta use. Outside that range, or on a hole pattern that doesn't match a listed catalog part, the blade has to be built to your machine, not picked off a shelf.",
      },
      {
        type: "h2",
        value: "What Actually Gets Matched",
      },
      {
        type: "paragraph",
        value:
          "Length and width are the easy part. The variables that actually decide whether a custom blade performs are the ones a distributor can't quote from a part number.",
      },
      {
        type: "image",
        value: "/images/news/custom-length-guillotine-blades-shapes.webp",
      },
      {
        type: "paragraph",
        value:
          "Bevel angle and face come first. Standard guillotine geometry is a 21° single bevel, but older, rebuilt, or regionally-built cutters sometimes run a different angle, or a double bevel left over from a prior modification. Copy the wrong one and the blade rides the clamp bar wrong, producing a tapered edge instead of a square cut.",
      },
      {
        type: "paragraph",
        value:
          "Hole pattern and back-edge profile come next. Mounting hole pitch, diameter, and countersink depth vary machine to machine, and even between two units of the same model built five years apart. We wire-EDM the holes off a sample blade or a dimensioned drawing rather than guessing from a nominal spec.",
      },
      {
        type: "paragraph",
        value:
          "Thickness tolerance across a set matters most when you're ordering more than one blade — spares for three sister machines, say. Edge thickness has to hold within roughly 0.05–0.1 mm across the whole batch. A blade a hair thicker than the rest sits proud against the clamp bar and takes the full load on that one edge. That's how you get premature chipping on the newest blade in a set while the older ones are still fine.",
      },
      {
        type: "paragraph",
        value:
          'That third point is the one buyers underestimate. Matching one sample blade is straightforward. Grinding six or eight custom lengths on the same setup and checking them against each other is a different quality bar than six individually-approximated blades that each "look about right."',
      },
      {
        type: "h2",
        value: "What to Send Us",
      },
      {
        type: "paragraph",
        value:
          "The fastest path to an accurate custom blade is a worn sample, not a drawing from memory. If the original blade still exists — even badly worn — we pull length, width, bevel angle, hole pitch, and back-profile directly off it. No sample, no problem: send bed length, clamp bar thickness, and photos of the hole pattern with a scale reference next to it, and we confirm dimensions back before any steel gets cut. Custom lengths, hole patterns, and back-edge profiles built to drawing typically ship within 7 working days.",
      },
      {
        type: "image",
        value: "/images/news/custom-length-guillotine-blades-production.webp",
      },
      {
        type: "paragraph",
        value:
          "Material selection doesn't change for custom work. The same T10, M2/SKH-51 HSS, and tungsten-carbide-tipped options apply, picked by substrate and cut volume, not by how standard the length is. What changes is that nobody in the supply chain gets to approximate.",
      },
      {
        type: "callout",
        value:
          "Send us your machine's bed length, clamp bar thickness, and a photo of the hole pattern — or a worn sample if you still have one — and we'll confirm the blade spec before cutting any steel. [Talk to our engineering team](/contact).",
      },
    ],
  },
  {
    id: "mixer-wear-parts-oem-matching",
    tag: "TECHNICAL GUIDE",
    date: "22.JUL.2026",
    title:
      "How We Match a Replacement Concrete Mixer Wear Part When There's No Drawing on File",
    excerpt:
      "No OEM drawing for your Zoomlion, Sicoma or Liebherr mixer? Here's what a worn liner plate, arm or scraper actually tells us — material, bolt pattern and wear cause — before we cast a replacement.",
    image: "/images/news/mixer-wear-parts-oem-matching-cover.webp",
    readTime: "4 MIN",
    seoTitle:
      "Concrete Mixer Wear Parts: Matching a Replacement Without a Drawing | Sureay",
    metaDescription:
      "No OEM drawing for your concrete mixer liner, arm or scraper? Learn how a worn sample's material, wear pattern and bolt geometry let us cast a drop-in replacement.",
    keywords:
      "concrete mixer wear parts, mixer liner plate replacement, concrete mixing arm, OEM mixer parts matching, Zoomlion mixer parts, Sicoma mixer wear parts, ZG310-570 cast steel, Ni-Hard liner plate",
    content: [
      {
        type: "paragraph",
        value:
          "A maintenance manager sends us a photo of a liner segment pulled out of a Zoomlion mixing plant. Half the wear face is gone, the bolt holes have gone slightly oval, and the only identifying mark left is a faint cast number and the Zoomlion logo pressed into the back. No drawing exists anywhere in the plant's paperwork — the machine is eight years old and the original supplier documentation was lost in a filing cabinet somewhere along the way. That's not the exception. That's how most concrete mixer wear-part orders actually start.",
      },
      {
        type: "h2",
        value: "Reading a Worn Part Before Casting Anything",
      },
      {
        type: "paragraph",
        value:
          "Every liner plate and scraper we've cast leaves the mold with a pattern number and, usually, a position number stamped somewhere on the back face — a \"5\" cast into the corner of a plate, for instance, marking which slot in the drum it belongs to. Those marks matter more than the part's outer shape, because two liners that look nearly identical from the front can carry different bolt spacing, different curvature radii, or different thicknesses depending on where in the mixer they sit.",
      },
      {
        type: "image",
        value: "/images/news/mixer-wear-parts-oem-matching-cast-marks.webp",
      },
      {
        type: "paragraph",
        value:
          "Before we quote anything, we're really reading three things off the worn sample: the material family (Ni-Hard versus high-chromium iron look almost the same once they're painted gray and coated in cement dust), the wear pattern — is the plate thinning evenly or is it gouged in one spot, which usually points to a misaligned arm rather than a bad liner — and the bolt geometry. Get the bolt spacing wrong by a few millimeters and the new plate won't seat flush, which defeats the entire point of a bolt-in replacement.",
      },
      {
        type: "image",
        value: "/images/news/mixer-wear-parts-oem-matching-pattern-number.webp",
      },
      {
        type: "h2",
        value: "Why the Arm and the Liner Are Never the Same Steel",
      },
      {
        type: "paragraph",
        value:
          "This trips people up: a [concrete mixing arm](/mixer-wear-parts/concrete-mixing-plant/concrete-mixing-arm) and a liner plate wear against the same aggregate in the same drum, but they're cast in completely different materials. Liners and scrapers go to Ni-Hard or high-chromium iron at HB 600-700 — hard enough that sand and gravel can't grind through it quickly. An arm cast that hard would crack at the hub within a few batches, because the arm isn't fighting abrasion, it's absorbing the full reversing torque of the load every time the mixer changes direction. That's why arms are cast in ZG310-570, a medium-strength carbon steel picked for toughness, not hardness. It flexes slightly under shock instead of snapping. Put a liner-grade casting on an arm and you'll get a field failure inside a month; put arm-grade steel on a liner and it'll wear out in weeks instead of the 6-18 months you'd expect from a proper wear plate.",
      },
      {
        type: "image",
        value: "/images/news/mixer-wear-parts-oem-matching-arms.webp",
      },
      {
        type: "h2",
        value: "Matching the Bolt Pattern, Not Just the Silhouette",
      },
      {
        type: "paragraph",
        value:
          "We cast liners and scrapers on lost-foam and DISA green-sand lines specifically because they hold bolt-hole position accurately across a full production run — a plate that's a millimeter off on hole spacing either won't go in at all or sits proud of its neighbors, leaving a lip for material to catch on and tear loose early. The [liner plates](/mixer-wear-parts/concrete-mixing-plant/concrete-liner-plate) and [scraper blades](/mixer-wear-parts/concrete-mixing-plant/concrete-scraper) we ship are machined to the original bolt pattern for Sicoma, Liebherr, MEKA, Simem, SANY, Zoomlion, Teka, BHS and Eirich plants, which covers most of what's running in the field. For anything outside that list — an older machine, a rebranded plant, a regional OEM — the worn sample itself becomes the reference. We don't need the plant model if we have the part in hand.",
      },
      {
        type: "h2",
        value: "What to Send If You Want a Fast Quote",
      },
      {
        type: "paragraph",
        value:
          "A clear photo of the cast marks and the wear face tells us more than a plant model number does. If you can measure center-to-center distance on two bolt holes, include that too — it's the single number that most often turns a two-round quote into a one-round quote. And if a liner or scraper is starting to thin, order the arm at the same time even if it still looks fine: arms run 12-18 months against a liner's 6-18, so the two rarely wear out together, but a plant that's already down for a liner swap is the cheapest time to also replace an arm that's within a few months of its own limit.",
      },
      {
        type: "callout",
        value:
          "Send us a clear photo of the worn part — cast marks and wear face both — and we'll identify the material and match the bolt pattern before we quote. [Talk to our engineering team](/contact).",
      },
    ],
  },
  // ── Featured ──────────────────────────────────────────────────────────────
  {
    id: "wood-chipper-blade-wear-patterns",
    tag: "TECHNICAL GUIDE",
    date: "25.JUN.2026",
    title: "Wood Chipper Blade Wear Patterns: How to Diagnose and Fix Failures",
    excerpt:
      "Wood chipper blades dulling, chipping, or burning? Learn to read the three wear patterns, fix the root cause, and pick the right knife steel (A8 vs D2) for your machine.",
    image: "/images/products/wood-chipper-blades/wood-chipper-blades-18.webp",
    readTime: "5 MIN",
    seoTitle:
      "Wood Chipper Blade Wear Patterns: Diagnose & Fix Blade Failures | Sureay",
    metaDescription:
      "Wood chipper blades dulling, chipping or burning? Learn the three wear patterns, root causes & how to pick the right knife steel (A8 vs D2).",
    keywords:
      "wood chipper blade wear, chipper blade failure, chipper knife abrasion, chipper blade chipping, chipper blade heat marks, A8 chipper knife, D2 chipper blade",
    relatedProductIds: ["wood-chipper-blades", "wood-chipper-anvils"],
    content: [
      {
        type: "paragraph",
        value:
          "The evidence you need is sitting in your scrap bin. Pull a worn knife off the rotor before you throw it out, and the edge will tell you why it failed and what it's costing you. A dull or wrongly ground blade doesn't just wear out. It burns fuel, throws off-spec chips, and forces unplanned stops. For anyone selling into biomass or pulp, off-spec is real money: ISO 17225-4 grades wood chips by particle size, and a tired edge pushes your output toward fines (the **≤3.15 mm** fraction) and oversize pieces, dropping you below the graded main fraction your buyer pays for.",
      },
      {
        type: "paragraph",
        value:
          "So read the blade before you reorder. Three wear patterns, three different causes.",
      },
      {
        type: "h2",
        value: "Sign 1: Rounded, polished edge (abrasive wear)",
      },
      {
        type: "paragraph",
        value:
          "A rounded, bright edge instead of a crisp one is plain abrasion: bark grit, sand, and dirt grinding the steel down over thousands of cuts. It's normal. The question is the rate. Clean, debarked stems are gentle on an edge; whole-tree feed dragged through dirt is not, which is why the same blade lasts a week on one job and two days on another.",
      },
      {
        type: "paragraph",
        value:
          "**At the machine:** tilt the edge to the light. A line of reflection along it means it's rounded over and no longer cutting.",
      },
      {
        type: "paragraph",
        value:
          "If you're rounding fast, the feed is more abrasive than the steel can handle. Clean incoming material where you can. For abrasive but **low-impact** feed (softwood, bamboo, clean high-volume runs), a high-wear cold-work grade like D2 / Cr12MoV gives the longest edge life — just don't carry it into impact-heavy work.",
      },
      {
        type: "h2",
        value: "Sign 2: Chipped corners (impact damage)",
      },
      {
        type: "image",
        value: "/images/news/wood-chipper-blade-wear-types.webp",
      },
      {
        type: "paragraph",
        value:
          "Chips and broken corners are not wear, they're impact: a stone, a nail, or a frozen knot striking an edge that's too hard, too thin, or ground too sharp to absorb the blow. Winter makes it worse, because frozen wood is far less forgiving.",
      },
      {
        type: "paragraph",
        value: "Two things to check before you blame the steel:",
      },
      {
        type: "paragraph",
        value:
          '**Bevel angle too sharp.** Most chipper knives run a single bevel around **30–40°** (**30–37°** on dense hardwood). Grind it sharper than spec and the edge loses the support behind it and chips. Match the OEM bevel; don\'t freehand it shallower chasing a "sharper" cut.',
      },
      {
        type: "paragraph",
        value:
          "**Wrong steel for the duty.** Wear resistance and toughness pull against each other, and the big carbides in D2 that resist wear are exactly what crack under impact. Whole-tree, knotty, or frozen feed calls for a tougher grade. Modified A8, sold in the trade as *chipper knife steel*, is the usual answer: tougher than D2, with enough wear resistance to hold an edge.",
      },
      {
        type: "paragraph",
        value:
          "This is where grade selection earns its keep. We supply [wood chipper blades](/products/wood-chipper-blades) in A8 / modified A8 for impact-heavy feed and D2-class for low-impact high-wear runs, with hardness and bevel matched to your machine, because the right steel for clean debarked logs is the wrong one for dirty whole-tree material.",
      },
      {
        type: "h2",
        value: "Sign 3: Blue or straw heat marks (friction and clearance)",
      },
      {
        type: "paragraph",
        value:
          "Burn coloring near the edge means the blade ran too hot. Heat draws the temper, the edge softens, and dulls fast. Usual causes: a dull edge, too steep a bevel, or too much gap against the anvil.",
      },
      {
        type: "paragraph",
        value: "Check these in order, all doable at the machine:",
      },
      {
        type: "paragraph",
        value:
          "**Anvil clearance.** Set the knife-to-anvil gap to the OEM figure (commonly near **1/8 in** for fresh blades, run as tight as **~0.040 in** on some machines). Too wide and the blade tears rather than shears; you'll see oversize chips and a smoking disc.",
      },
      {
        type: "paragraph",
        value:
          "**Edge condition.** A dull edge generates its own heat. If it's rounded, sharpen or flip it before chasing anything else.",
      },
      {
        type: "paragraph",
        value:
          "**Bevel angle.** Too steep and you're pushing wood, not cutting it.",
      },
      {
        type: "paragraph",
        value:
          "A worn [anvil or counter-knife](/products/wood-chipper-anvils) quietly wrecks both chip quality and blade life, so inspect it every time you change knives.",
      },
      {
        type: "h2",
        value: "Match the blade to your machine, not just the price",
      },
      {
        type: "image",
        value:
          "/images/products/wood-chipper-blades/wood-chipper-blades-00.webp",
      },
      {
        type: "paragraph",
        value:
          "The wear pattern also tells you what to buy next. Disc chippers cut across the grain for uniform chip length, which is why pulp operations that grade chip size favor them. Drum chippers (Bandit, Vermeer, Morbark) prioritize throughput; some, like Vermeer, run reversible dual-edge knives you flip for a second life. Whatever the machine, replace knives in matched sets so the rotor stays balanced, and match length, thickness, bolt pattern, and bevel exactly.",
      },
      {
        type: "paragraph",
        value:
          "The cheapest blade per piece is rarely the cheapest per ton once downtime and downgraded chips are in the math.",
      },
      {
        type: "h2",
        value: "Not sure what your wear pattern is telling you?",
      },
      {
        type: "callout",
        value:
          "Send us a clear photo of your worn chipper blade. Our engineers will identify the wear mode (abrasion, impact, or heat) and recommend the steel grade, hardness, and bevel angle matched to your machine and wood species. [Talk to our engineering team](/contact).",
      },
    ],
  },
  {
    id: "circular-knife-types",
    tag: "TECHNICAL GUIDE",
    date: "24.JUN.2026",
    title:
      "Circular Knife Types: Slitting, Perforating, and Counter-Knife Geometries Explained",
    excerpt:
      "A technical guide to industrial circular knife types — toothed and perforating knives, plain slitting discs, and counter/under-knives — covering shear vs crush cutting, bevel geometry, and tool steel vs tungsten carbide.",
    image: "/images/news/circular-knife-types-cover.webp",
    readTime: "6 MIN",
    seoTitle:
      "Circular Knife Types: Slitting, Perforating & Counter-Knife Guide | Sureay",
    metaDescription:
      "A technical guide to circular knife types — toothed, perforating & slitting discs. Shear vs crush cutting, bevel geometry, tool steel vs carbide.",
    keywords:
      "circular knife types, industrial circular knives, slitter knives, perforating knife, counter knife, under knife, tungsten carbide circular knife",
    relatedProductIds: [
      "rotary-slitter-knives",
      "rotary-slitter-knives-paper",
      "tissue-log-saw-blades",
    ],
    content: [
      {
        type: "paragraph",
        value:
          "A circular knife looks simple — a hardened steel disc with a ground edge. What separates a knife that cuts clean for a million meters from one that burrs the edge after a shift is geometry, material, and how the blade is matched to the material it cuts. This guide breaks down the main families of circular knives used in slitting, converting, recycling, and metal processing, and explains why each form exists.",
      },
      {
        type: "paragraph",
        value:
          "Across every type, three things decide performance: the **edge geometry** (how the cutting face is ground), the **substrate** (tool steel, HSS, or tungsten carbide), and the **running accuracy** (concentricity, flatness, and balance). Get those right for the application and the knife does its job quietly. Get them wrong and you see burrs, dust, edge chipping, or premature dulling — usually blamed on the machine when the real cause is the blade.",
      },
      {
        type: "h2",
        value: "Toothed and perforating circular knives",
      },
      {
        type: "image",
        value: "/images/news/circular-knife-types-toothed.webp",
      },
      {
        type: "paragraph",
        value:
          "Toothed knives trade a continuous edge for a series of cutting points. There are two reasons to do that.",
      },
      {
        type: "paragraph",
        value:
          "The first is **grip and scoring**. A finely toothed edge bites into the material instead of skating across it, which matters on coated stock, laminates, or anything that wants to slide under a smooth blade. Gear-tooth knives are also frequently driven — the teeth mesh with a drive gear or a mating roller so the knife rotates at a controlled surface speed rather than being dragged by the web.",
      },
      {
        type: "paragraph",
        value:
          'The second is **perforating**: cutting a line of holes or slits instead of a full cut. A perforating knife alternates cut segments with uncut "ties," and the ratio between them — the cut-to-tie ratio, set by tooth pitch and land width — controls how easily the line tears. Tissue and toweling, packaging tear strips, ticket and stamp stock, and stitch-style perforations on print work all rely on this. Wider teeth with bigger gaps give a weaker, easier tear; fine teeth with short ties hold the sheet together until you want it to separate.',
      },
      {
        type: "paragraph",
        value:
          "The trade-off with any toothed form is that the points concentrate wear and shock. Tooth pitch, depth, and the relief behind each tooth have to be matched to the material and speed, or the tips round off or chip.",
      },
      {
        type: "h2",
        value: "Plain circular slitter knives",
      },
      {
        type: "image",
        value: "/images/news/circular-knife-types-plain-slitter.webp",
      },
      {
        type: "paragraph",
        value:
          "The plain disc is the workhorse of web converting, and most of these run in one of two cutting modes. Browse our full [slitter knives range](/categories/slitter-knives) to see the geometries available.",
      },
      {
        type: "paragraph",
        value:
          "In **shear slitting**, a top knife overlaps a bottom (counter) knife the way the two blades of a pair of scissors overlap. The material is sheared between two passing edges, which gives the cleanest cut and the least dust — the standard for films, foils, paper, nonwovens, and laminates. Shear top knives are usually **single-bevel**: one flat face runs against the bottom knife, and the bevel is on the outside. The bevel angle is a balance — a shallow bevel is sharper and cuts cleaner but wears faster; a steeper bevel lasts longer but needs more force and can leave a heavier edge. For paper-specific applications, see our [paper slitter knives](/products/rotary-slitter-knives-paper).",
      },
      {
        type: "paragraph",
        value:
          "In **crush or score cutting**, a single knife is pressed against a hardened anvil roll and the material is severed by pressure rather than shear. These knives are usually **double-bevel** (a symmetrical V edge) and are simpler to set up because there's no bottom knife to align. The cut is rougher and the edge can be slightly compressed, so crush cutting suits nonwovens, some tapes, foam, and lighter materials where edge quality is less critical than setup speed and tool cost.",
      },
      {
        type: "paragraph",
        value:
          "Thickness matters too. A thin, large-diameter slitting ring deflects more easily and needs good support and low runout to track straight; a thicker disc is stiffer and holds its line under heavier loads. Diameter, bore, and side clearance all get specified to the slitter, not chosen off a shelf.",
      },
      {
        type: "h2",
        value: "Counter-knives and under-knives",
      },
      {
        type: "image",
        value: "/images/news/circular-knife-types-counter-knives.webp",
      },
      {
        type: "paragraph",
        value:
          "In a shear slitting setup the bottom knife does half the work, and it's easy to overlook. The counter-knife (or under-knife) is the fixed or driven lower blade that the top knife shears against. Its edge condition is just as important as the top knife's — a worn or nicked bottom edge ruins the cut no matter how sharp the top knife is.",
      },
      {
        type: "paragraph",
        value:
          "Two design details show up repeatedly in this group. The first is **the bore and mounting**. Keyed bores, multi-lobe cutouts, and bolt-circle patterns aren't decoration — they fix the knife's angular position so it can be indexed, driven, or clamped without slipping, and so a reground knife goes back in true. The second is **tungsten carbide edges**. On abrasive material — recycled plastics loaded with filler, glass-filled compounds, mineral-coated paper — high-speed steel dulls fast. A carbide edge holds sharpness far longer, at the cost of more brittleness, so it has to be supported well and protected from impact. For high-wear converting and recycling lines, carbide counter-knives often pay for themselves in reduced changeovers alone.",
      },
      {
        type: "h2",
        value: "Materials and edge life",
      },
      {
        type: "paragraph",
        value:
          "Most general-purpose circular knives are made from high-carbon, high-chromium tool steels (the D2 / SKD11 family) or HSS, hardened to roughly 58–62 HRC for a balance of edge retention and toughness. Where abrasion dominates, tungsten carbide takes over — much harder, much longer-running, but less forgiving of shock and misalignment. Surface treatments and coatings can extend life further on specific materials, but they don't fix a knife that's wrong for the job in the first place.",
      },
      {
        type: "paragraph",
        value:
          "Whatever the substrate, the unglamorous specs decide field performance: tight concentricity so the edge doesn't wobble, flat and parallel faces so shear knives mesh evenly, and balance so the blade runs smooth at speed. A knife that's perfectly sharp but runs out a few hundredths will still cut poorly and chip early.",
      },
      {
        type: "h2",
        value: "Choosing the right circular knife",
      },
      {
        type: "paragraph",
        value:
          "There's no universal best blade — there's the right blade for the material, the cut mode, and the line speed. A clean shear cut on thin film, a controlled tear on tissue, and a long-life cut on abrasive recyclate are three different problems that need three different knives. The practical path is to start from the application: what material, what edge quality, what volume, and what existing machine geometry the knife has to fit.",
      },
      {
        type: "callout",
        value:
          "At Sureay we manufacture the full range — toothed and perforating knives, plain [slitting discs](/products/rotary-slitter-knives), and counter/under-knives — in tool steel, HSS, and tungsten carbide, built to drawing or matched to a sample. Explore the complete [slitter knives category](/categories/slitter-knives) or [send us the part or the drawing](/contact) and we'll quote it directly.",
      },
    ],
  },
  {
    id: "export-shipment-poland-usa-vietnam",
    tag: "COMPANY NEWS",
    date: "18.JUN.2026",
    title: "Shipping Update – Three Export Orders Dispatched to Shanghai Port",
    excerpt:
      "Three export-standard wooden cases carrying shredder blades, scraper blades, and log saw blades have left the SUREAY facility bound for Poland, the United States, and Vietnam — delivering precision cutting solutions across three continents.",
    image: "/images/news/export-shipment-poland-usa-vietnam.webp",
    readTime: "2 MIN",
    seoTitle:
      "SUREAY Shipping Update: Three Export Orders Dispatched to Shanghai Port | Sureay",
    metaDescription:
      "Three export-standard cases with shredder, scraper & log saw blades departed Sureay's facility bound for Poland, the USA & Vietnam via Shanghai Port.",
    keywords:
      "Sureay export, industrial blade shipment, shredder blades export, scraper blades, log saw blades, international shipping",
    content: [
      {
        type: "image",
        value: "/images/news/export-shipment-poland-usa-vietnam.webp",
      },
      {
        type: "paragraph",
        value:
          "Three export-standard wooden cases have been loaded onto a truck from SUREAY and are now en route to Shanghai Port for international shipment. Each case is securely packed in compliance with strict export regulations to ensure product integrity.",
      },
      {
        type: "paragraph",
        value:
          "One case carries shredder blades bound for Poland, one contains scraper blades for the United States, and the third holds log saw blades destined for Vietnam. All items passed rigorous quality inspections before packing.",
      },
      {
        type: "image",
        value: "/images/news/export-shipment-truck-loading.webp",
      },
      {
        type: "callout",
        value:
          "SUREAY is proud to deliver precision cutting solutions across three continents. We always adhere to the principles of quality first and service foremost, and are dedicated to providing our clients with one-on-one solutions.",
      },
    ],
  },
  {
    id: "choose-paper-slitter-knife-kraft-tissue-board",
    tag: "TECHNICAL GUIDE",
    date: "28.MAY.2026",
    title:
      "How to Choose the Right Paper Slitter Knife for Kraft, Tissue, and Board",
    excerpt:
      "Paper slitter knife selection depends on paper grade, basis weight, line speed, cutting method, and edge quality targets. This guide explains how to match knife material, geometry, and maintenance practice for stable converting performance.",
    image: "/images/news/paper-slitter-knife-selection-hero.webp",
    readTime: "7 MIN",
    seoTitle:
      "How to Choose the Right Paper Slitter Knife for Kraft, Tissue, and Board | Sureay",
    metaDescription:
      "Paper slitter knife selection guide for tissue, kraft, board, coated paper & release liner lines. Compare HSS, D2 & carbide with setup tips.",
    keywords:
      "paper slitter knife, paper slitter knives, paper converting blades, HSS paper slitter knives, carbide paper slitter blades, kraft paper slitting, tissue converting blades",
    relatedProductIds: [
      "rotary-slitter-knives-paper",
      "paper-cutting-blades",
      "tissue-log-saw-blades",
    ],
    content: [
      {
        type: "paragraph",
        value:
          "In paper converting, the right [paper slitter knife](/products/rotary-slitter-knives-paper) is not simply the sharpest knife in the drawer. A blade that performs well on light tissue may wear too quickly on kraft board, while a highly wear-focused grade can increase dust on softer paper when setup is not optimized.",
      },
      {
        type: "paragraph",
        value:
          "This guide explains how to choose paper slitter knives for tissue, kraft paper, board, coated paper, and release liner applications. It also covers common defects, material options, setup checks, and maintenance practices that help improve cut quality and blade life.",
      },
      {
        type: "h2",
        value: "Why Paper Grade Changes Knife Requirements",
      },
      {
        type: "paragraph",
        value:
          "Each paper grade behaves differently during slitting. Tissue is soft and easy to tear if edge stability drops. Kraft paper is stronger and often more abrasive, especially with higher recycled content. Board and corrugated grades require greater cutting force and can increase impact load on the edge.",
      },
      {
        type: "paragraph",
        value:
          "Because of these differences, knife selection should be based on real production conditions rather than a generic blade specification. The correct choice for a high-speed tissue rewinder may not be the best option for a kraft paper line running heavier rolls.",
      },
      {
        type: "h2",
        value: "Key Selection Factors",
      },
      {
        type: "table",
        value: "",
        tableHeaders: ["Selection Factor", "Why It Matters", "What to Check"],
        tableRows: [
          [
            "Paper grade",
            "Different grades create different cutting loads",
            "Tissue, kraft, board, release liner, coated paper",
          ],
          [
            "Basis weight",
            "Heavier paper increases edge stress",
            "GSM range and roll-to-roll variation",
          ],
          [
            "Cutting method",
            "Shear, score, and razor need different geometry",
            "Machine type and knife arrangement",
          ],
          [
            "Line speed",
            "Higher speed amplifies runout and heat issues",
            "Normal and peak speed",
          ],
          [
            "Edge quality target",
            "Some applications tolerate dust less than others",
            "Dust, fiber pull, burr, coating lift",
          ],
          [
            "OEM compatibility",
            "Drop-in fit lowers setup risk",
            "Diameter, bore, thickness, bevel, spacer setup",
          ],
        ],
      },
      {
        type: "image",
        value: "/images/news/paper-slitter-knife-material-comparison.webp",
      },
      {
        type: "h2",
        value: "HSS vs D2 vs Carbide",
      },
      {
        type: "table",
        value: "",
        tableHeaders: [
          "Knife Material",
          "Best Fit",
          "Strengths",
          "Watch Points",
        ],
        tableRows: [
          [
            "HSS",
            "Tissue and general paper converting",
            "Good toughness, clean edge, easier regrind",
            "May wear faster on abrasive recycled paper",
          ],
          [
            "D2 tool steel",
            "Kraft paper, board, mixed grades",
            "Higher wear resistance than standard steels",
            "Needs proper heat treatment to avoid chipping",
          ],
          [
            "Tungsten carbide",
            "High-speed and abrasive applications",
            "Excellent wear resistance and edge retention",
            "Higher initial cost and stricter handling",
          ],
        ],
      },
      {
        type: "paragraph",
        value:
          "For soft tissue and hygiene grades, HSS often provides a practical balance of edge quality and toughness. For kraft, coated board, and higher-abrasion recycled paper, D2 or carbide configurations can better stabilize long campaign performance.",
      },
      {
        type: "h2",
        value: "Common Defects from Mismatched Knife Selection",
      },
      {
        type: "image",
        value: "/images/news/paper-slitting-edge-quality-defects.webp",
      },
      {
        type: "h3",
        value: "Edge Dust",
      },
      {
        type: "paragraph",
        value:
          "Edge dust usually rises when the knife dulls early, the material grade lacks wear resistance, or cutting pressure is excessive. Recycled fibers and fillers can accelerate wear if blade grade is under-specified.",
      },
      {
        type: "h3",
        value: "Fiber Pull",
      },
      {
        type: "paragraph",
        value:
          "Fiber pull appears when the blade tears the sheet instead of producing a clean cut. This is common on tissue when edge sharpness, angle, or setup stability is insufficient.",
      },
      {
        type: "h3",
        value: "Uneven Slit Width",
      },
      {
        type: "paragraph",
        value:
          "Width variation can come from guiding or arbor issues, but blade manufacturing accuracy also matters. Tighter side runout and precision grinding help maintain stable slit width across the roll.",
      },
      {
        type: "h2",
        value: "Practical Maintenance to Extend Blade Life",
      },
      {
        type: "paragraph",
        value:
          "A good blade still requires good handling. Clean mounting surfaces, verify arbor condition, and keep knife sets organized. Small installation errors can create large quality losses at high line speed.",
      },
      {
        type: "callout",
        value:
          "Checklist: Clean knife faces and spacers before installation, check runout and bearing condition, inspect edge condition before each campaign, and regrind before severe edge collapse.",
      },
      {
        type: "paragraph",
        value:
          "If your line is facing repeated dust or edge inconsistency, compare options in the [slitter knives category](/categories/slitter-knives), review related [paper cutting blades](/products/paper-cutting-blades), and align blade specification with your [paper industry](/paper-industry) process conditions.",
      },
      {
        type: "callout",
        value:
          "Need a recommendation for your current line? Send paper grade, basis weight, cutting method, speed, and current blade dimensions. Sureay engineers can suggest a practical material and geometry match.",
      },
    ],
  },
  {
    id: "log-saw-blade-chipping-causes-prevention",
    tag: "MAINTENANCE GUIDE",
    date: "20.MAY.2026",
    title:
      "Five Common Causes and Preventive Measures for Log Saw Blade Chipping",
    excerpt:
      "Blade chipping on tissue log saw lines leads to rough cuts, dimensional drift, and unplanned stops. This guide explains five root causes and practical prevention steps to stabilize cut quality and extend blade life.",
    image: "/images/news/log-saw-blade-chipping-hero.webp",
    readTime: "6 MIN",
    seoTitle:
      "Log Saw Blade Chipping: 5 Root Causes and Prevention Guide | Sureay",
    metaDescription:
      "Five common causes of log saw blade chipping and how to prevent them — clearance setup, runout control, speed matching & material selection.",
    keywords:
      "log saw blade chipping, tissue log saw blade maintenance, blade clearance setting, cutter shaft runout, tissue converting blade troubleshooting",
    relatedProductIds: ["tissue-log-saw-blades", "rotary-slitter-knives-paper"],
    content: [
      {
        type: "paragraph",
        value:
          "In tissue converting lines, blade condition directly determines cut-face quality, dust level, and line uptime. When a [tissue log saw blade](/products/tissue-log-saw-blades) starts chipping, the result is usually immediate: rough edges, unstable dimensions, and frequent blade changes that reduce OEE.",
      },
      {
        type: "paragraph",
        value:
          "This guide summarizes five common causes of chipping and the field-proven actions maintenance teams can take to prevent recurrence.",
      },
      {
        type: "image",
        value: "/images/news/log-saw-blade-chipping-hero.webp",
      },
      {
        type: "h2",
        value: "1. Improper Clearance Between Blade and Bottom Cutter",
      },
      {
        type: "paragraph",
        value:
          "If clearance is too large, the blade enters with impact. If it is too small, friction heat rises and micro-cracks can propagate at the edge.",
      },
      {
        type: "callout",
        value:
          "Prevention: Verify clearance during setup with a feeler gauge and keep it within 0.03-0.08 mm. Recheck before each shift start.",
      },
      {
        type: "h2",
        value: "2. Cutter Shaft Runout Out of Tolerance",
      },
      {
        type: "paragraph",
        value:
          "Worn bearings or loose lock nuts can increase radial runout, concentrating stress on one side of the edge and accelerating local chipping.",
      },
      {
        type: "callout",
        value:
          "Prevention: Measure shaft runout monthly with a dial indicator and keep it at or below 0.02 mm. Correct bearing and locking issues immediately.",
      },
      {
        type: "h2",
        value: "3. Feed Speed and Blade Linear Speed Mismatch",
      },
      {
        type: "image",
        value: "/images/news/log-saw-blade-chipping-causes.webp",
      },
      {
        type: "paragraph",
        value:
          "When feed speed is too high for current blade speed, tooth load rises sharply. Repeated overload impacts can exceed edge strength and trigger chipping.",
      },
      {
        type: "callout",
        value:
          "Prevention: Use OEM baseline parameters and recalibrate after paper grade changes, especially when basis weight or humidity changes.",
      },
      {
        type: "h2",
        value: "4. Incorrect Blade Material Selection",
      },
      {
        type: "paragraph",
        value:
          "Using a lower wear-grade blade in high-ash or high-moisture paper applications can turn micro-wear into rapid edge collapse.",
      },
      {
        type: "paragraph",
        value:
          "For many high-speed paper and tissue operations, pairing the right log saw blade with upstream [paper slitter knives](/products/rotary-slitter-knives-paper) helps maintain consistent edge quality across the converting process.",
      },
      {
        type: "callout",
        value:
          "Prevention: Align blade grade with production profile: alloy/carbide-oriented options for continuous high-load lines, HSS for lighter and shorter campaigns.",
      },
      {
        type: "h2",
        value: "5. Installation Impact or Uneven Bolt Torque",
      },
      {
        type: "image",
        value: "/images/news/log-saw-blade-processing.webp",
      },
      {
        type: "paragraph",
        value:
          "Small impacts during handling can introduce hidden cracks. Uneven tightening can cause wobble, which then amplifies crack growth during rotation.",
      },
      {
        type: "callout",
        value:
          "Prevention: Use soft-contact handling tools, tighten in diagonal sequence, and apply controlled torque in staged passes.",
      },
      {
        type: "h2",
        value: "Quick Self-Checklist",
      },
      {
        type: "table",
        value: "",
        tableHeaders: ["Observed Symptom", "Likely Cause", "How to Verify"],
        tableRows: [
          [
            "Continuous small notches",
            "Improper clearance or high runout",
            "Feeler gauge + dial indicator",
          ],
          [
            "Localized large edge collapse",
            "Feed overload or foreign hard object",
            "Check process parameters + incoming material",
          ],
          [
            "Blunt edge with light chipping",
            "Insufficient wear resistance",
            "Review blade material against paper condition",
          ],
          [
            "Chipping on first run after mounting",
            "Installation impact or uneven torque",
            "Audit mounting method and tightening sequence",
          ],
        ],
      },
      {
        type: "paragraph",
        value:
          "If your team is diagnosing recurrent issues, start from the full [log saw blade category](/categories/log-saw-blades) to compare blade options, then validate your line setup against paper-specific process conditions in our [paper industry](/paper-industry) resources.",
      },
      {
        type: "callout",
        value:
          "Need help diagnosing a failed blade? Send photos of the chipped edge plus your paper type, basis weight, and line speed. Sureay engineers can provide a practical root-cause recommendation for your converting line.",
      },
    ],
  },
  {
    id: "nonwoven-slitter-knives-guide",
    tag: "TECHNICAL GUIDE",
    date: "14.MAY.2026",
    title:
      "The Complete Guide to Nonwoven Slitter Knives: Types, Materials, and Applications",
    excerpt:
      "In nonwoven fabric manufacturing, precision cutting determines product quality and production efficiency. This guide covers blade types, material choices, and key applications to help manufacturers select the right slitter knife for their operation.",
    image: "/images/news/types-of-nonwoven-slitter-knives.webp",
    readTime: "7 MIN",
    seoTitle:
      "Complete Guide to Nonwoven Slitter Knives: Types, Materials & Applications | Sureay",
    metaDescription:
      "Everything you need to know about nonwoven slitter knives — circular, straight, razor & score-cut types, blade materials & industry applications.",
    keywords:
      "nonwoven slitter knives, slitter knife types, circular slitter knife, nonwoven cutting blade, HSS slitter knife, tungsten carbide slitter blade, nonwoven fabric slitting",
    relatedProductIds: ["nonwoven-slitter-knives"],
    content: [
      {
        type: "paragraph",
        value:
          "In nonwoven fabric manufacturing, precision cutting is everything. A clean, consistent slit determines product quality, minimizes waste, and keeps production lines running at full speed. At the heart of this process sits a critical but often overlooked component — the [nonwoven slitter knife](/products/nonwoven-slitter-knives). Whether you're producing surgical gowns, baby diapers, or automotive insulation, the right slitter knife can make or break your operation.",
      },
      {
        type: "paragraph",
        value:
          "This guide covers the essentials every manufacturer, engineer, and procurement professional should know about nonwoven slitter knives.",
      },
      {
        type: "h2",
        value: "What Are Nonwoven Slitter Knives?",
      },
      {
        type: "paragraph",
        value:
          "[Nonwoven slitter knives](/products/nonwoven-slitter-knives) are industrial cutting blades designed specifically for slitting wide rolls of nonwoven fabric into narrower strips or sheets. Unlike woven textiles, nonwoven materials are bonded through chemical, mechanical, or thermal processes, giving them unique fiber structures that demand specialized cutting tools.",
      },
      {
        type: "paragraph",
        value:
          "These knives must deliver clean edges without fraying, tearing, or distorting the material — challenges that standard cutting blades simply cannot handle across the full range of nonwoven fabrics.",
      },
      {
        type: "h2",
        value: "Types of Nonwoven Slitter Knives",
      },
      {
        type: "paragraph",
        value:
          "Choosing the right blade type depends on your slitting method, machine configuration, and material characteristics.",
      },
      {
        type: "image",
        value: "/images/news/types-of-nonwoven-slitter-knives.webp",
      },
      {
        type: "h3",
        value: "Circular (Rotary) Knives",
      },
      {
        type: "paragraph",
        value:
          "Circular rotary knives are the most widely used in nonwoven slitting. These disc-shaped blades rotate at high speed and work in pairs — an upper and lower blade — to create a scissor-like shearing action. They excel at high-speed continuous slitting and produce exceptionally clean edges on spunbond and meltblown fabrics.",
      },
      {
        type: "image",
        value: "/images/news/circular-slitter-knives-0514.webp",
      },
      {
        type: "h3",
        value: "Straight Knives",
      },
      {
        type: "paragraph",
        value:
          "Straight knives feature a fixed linear blade edge and are typically used in crush-cutting applications where the blade presses the material against a hardened anvil roll. They are simpler to set up and work well for heavier-weight nonwovens such as needle-punched felts.",
      },
      {
        type: "h3",
        value: "Razor Blades",
      },
      {
        type: "paragraph",
        value:
          "Razor blades are thin, ultra-sharp blades used for lightweight and delicate nonwovens. They require minimal force and produce very little dust or fiber contamination. However, they wear quickly and are best suited for short-run or low-tension applications.",
      },
      {
        type: "h3",
        value: "Score-Cut Knives",
      },
      {
        type: "paragraph",
        value:
          "Score-cut knives combine features of both rotary and razor styles. The blade scores through the material against a hardened roll, making them ideal for laminates and multi-layer nonwoven composites.",
      },
      {
        type: "h2",
        value: "Blade Materials and Coatings",
      },
      {
        type: "paragraph",
        value:
          "The material composition of a slitter knife directly impacts its edge retention, durability, and suitability for specific nonwoven types.",
      },
      {
        type: "image",
        value: "/images/news/blade-materials-and-coatings.webp",
      },
      {
        type: "table",
        value: "",
        tableHeaders: ["Material", "Key Properties", "Best Suited For"],
        tableRows: [
          [
            "High-Speed Steel (HSS)",
            "Tough, sharp, easy to resharpen",
            "General-purpose nonwoven slitting",
          ],
          [
            "Tungsten Carbide",
            "Superior hardness, long wear life",
            "Abrasive materials, fiberglass-reinforced nonwovens",
          ],
          [
            "Ceramic",
            "Chemically inert, corrosion-resistant",
            "Cleanroom, medical & hygiene manufacturing",
          ],
          [
            "TiN / Chromium Coated",
            "Reduced friction, anti-adhesion",
            "Sticky or adhesive-backed nonwovens",
          ],
        ],
      },
      {
        type: "paragraph",
        value:
          "High-Speed Steel (HSS) offers a strong balance of toughness and sharpness. It is cost-effective and easy to resharpen, making it a popular choice for general-purpose nonwoven slitting. Tungsten Carbide provides superior hardness and wear resistance — carbide blades last significantly longer than HSS, particularly when cutting abrasive materials like fiberglass-reinforced nonwovens. Ceramic blades resist corrosion and thermal degradation, making them well suited for cleanroom environments. Coated blades featuring titanium nitride (TiN) or chromium coatings reduce friction, prevent material adhesion, and extend blade life — a valuable option for sticky or adhesive-backed nonwovens.",
      },
      {
        type: "h2",
        value: "Key Applications Across Industries",
      },
      {
        type: "image",
        value: "/images/news/nonwoven-knives-applications.webp",
      },
      {
        type: "paragraph",
        value:
          "Nonwoven slitter knives serve a wide range of sectors. In the hygiene industry, they slit materials for diapers, feminine care products, and adult incontinence pads. Medical applications include cutting surgical drapes, wound dressings, and face mask fabrics. Filtration manufacturers rely on precision slitting for air and liquid filter media. The automotive sector uses slitter knives for headliners, insulation, and trunk liners. Geotextile producers depend on them for erosion control and drainage fabrics.",
      },
      {
        type: "h2",
        value: "Choosing the Right Knife",
      },
      {
        type: "paragraph",
        value:
          "Selecting the optimal [nonwoven slitter knife](/products/nonwoven-slitter-knives) requires evaluating several factors: the fabric's weight, fiber composition, bonding method, line speed, desired edge quality, and production volume. Working closely with a blade supplier who understands nonwoven materials is the most reliable way to match the right knife to your specific operation.",
      },
      {
        type: "callout",
        value:
          "Investing in the correct slitter knife isn't just a purchasing decision — it's a commitment to product quality, operational efficiency, and long-term cost savings. [Contact us](/contact) to find the right nonwoven slitter knife for your line.",
      },
    ],
  },
  {
    id: "wood-chipper-knife-sharpening-guide",
    tag: "TECHNICAL GUIDE",
    date: "13.MAY.2026",
    title:
      "Wood Chipper Knife Sharpening Guide: Bevel Angles, Tolerances & Regrind Limits",
    excerpt:
      "Operating with dull wood chipper knives degrades chip uniformity, spikes fuel consumption, and accelerates bearing wear. This technical guide covers OEM bevel angles, grinding thermal limits, and through-hardened vs. case-hardened lifespan — so every regrind cycle delivers full edge performance.",
    image: "/images/news/wood-chipper-blades-working.webp",
    readTime: "8 MIN",
    isFeatured: true,
    seoTitle:
      "Wood Chipper Knife Sharpening Guide: Bevel Angles, Tolerances & Regrind Limits | Sureay",
    metaDescription:
      "Technical guide on wood chipper knife maintenance. Learn optimal bevel angles, grinding tolerances, and metallurgical limits for D2, 9CrSi, and HSS blades.",
    keywords:
      "wood chipper knife sharpening, chipper blade bevel angle, chipper knife regrind, D2 chipper blade maintenance, 9CrSi chipper knife, HSS chipper blade, chipper knife grinding guide",
    relatedProductIds: ["wood-chipper-blades", "wood-chipper-anvils"],
    content: [
      {
        type: "paragraph",
        value:
          "Operating with dull wood chipper knives degrades chip uniformity, spikes fuel consumption by 15–25%, accelerates bearing wear, and introduces destructive friction into the drum assembly. This guide details the precise sharpening protocols — including OEM bevel angles, thermal limits during grinding, and strict balance tolerances — required to maintain edge geometry without compromising the blade's metallurgical integrity.",
      },
      {
        type: "image",
        value: "/images/news/wood-chipper-blades-working.webp",
      },
      {
        type: "h2",
        value: "1. Diagnostics: When to Pull Blades for Sharpening",
      },
      {
        type: "paragraph",
        value:
          "Premature sharpening wastes usable steel; delayed sharpening damages machinery. Monitor these four operational metrics to determine exact sharpening intervals:",
      },
      {
        type: "callout",
        value:
          "DEGRADED CHIP GEOMETRY: Cleanly sheared chips replaced by fibrous, torn splinters — indicates edge rounding. LOSS OF SELF-FEEDING: Operators must force material into the drum — blade geometry has failed. LOAD SPIKES (15–25%): Monitor hydraulic RPM drops or electric amp draw — dull blades crush rather than shear. VISUAL WEAR BAND: A bright reflective band exceeding 0.5 mm on the cutting edge dictates immediate sharpening.",
      },
      {
        type: "h2",
        value: "2. Required Tooling & Tolerances",
      },
      {
        type: "paragraph",
        value:
          "Professional regrinding requires strict thermal and geometric control. Use a wet surface grinder or bench grinder with a fixed tool rest fitted with Aluminum Oxide (46–60 grit) wheels — never use green Silicon Carbide wheels on tool steel. A continuous water bath is mandatory; dry grinding requires manual quenching every 3–5 seconds to prevent drawing the temper. Essential measurement tools: digital protractor for bevel angle verification, micrometer for minimum thickness compliance, and a precision digital scale (±1 g resolution) for drum balancing.",
      },
      {
        type: "h2",
        value: "3. Bevel Angle Specifications",
      },
      {
        type: "paragraph",
        value:
          "The bevel angle dictates the blade's structural durability and cutting efficiency. Deviating from OEM specifications causes premature edge fracture (if too acute) or loss of feed (if too obtuse).",
      },
      {
        type: "table",
        value: "",
        tableHeaders: [
          "Feedstock / Application",
          "Target Bevel Angle",
          "Technical Rationale",
        ],
        tableRows: [
          [
            "Green Softwood (Pine, Poplar)",
            "25° – 28°",
            "Low-density shearing; acute edge for clean fibre slicing.",
          ],
          [
            "Mixed Species (Birch, Ash)",
            "28° – 32°",
            "Optimal balance of impact resistance and shearing efficiency.",
          ],
          [
            "Dry Hardwood (Oak, Hickory)",
            "32° – 37°",
            "Dense, high-impact material; greater cross-section prevents edge rollover.",
          ],
          [
            "Contaminated / Urban Waste",
            "35° – 42°",
            "Maximum toughness against tramp metal; survivability over sharpness.",
          ],
        ],
      },
      {
        type: "paragraph",
        value:
          "Standard OEM baselines: Bandit (30°–35°), Vermeer (30°), Morbark (33°–37°). Always verify against your machine's manual before grinding.",
      },
      {
        type: "image",
        value: "/images/news/wood-chipper-blades-install.webp",
      },
      {
        type: "h2",
        value: "4. Standard Sharpening Protocol",
      },
      {
        type: "h3",
        value: "Step 1 — Pre-Grind Inspection",
      },
      {
        type: "paragraph",
        value:
          "Lay the removed blade on a precision flat surface. Reject and replace any blade showing thermal warping or micro-cracks near the bolt holes. Grinding a cracked blade risks catastrophic centrifugal fragmentation inside the drum.",
      },
      {
        type: "h3",
        value: "Step 2 — Bevel Marking & Jig Setup",
      },
      {
        type: "paragraph",
        value:
          "Coat the existing bevel face with a black marker. Make a light test pass against the wheel. If the marker is removed evenly across the full bevel width, the jig angle is calibrated correctly. If only the heel or tip is exposed, adjust the tool rest before proceeding.",
      },
      {
        type: "h3",
        value: "Step 3 — Controlled Material Removal",
      },
      {
        type: "paragraph",
        value:
          "Remove 0.02–0.05 mm per pass. This is the critical thermal control step: chipper knives are heat-treated to HRC 55–62. Exceeding 200°C — indicated by straw-yellow or blue oxidation on the steel surface — irreversibly draws the temper, leaving localised soft spots. If the steel blues at any point, the heat treatment is ruined and the blade must be replaced.",
      },
      {
        type: "h3",
        value: "Step 4 — Wire Edge (Burr) Removal",
      },
      {
        type: "paragraph",
        value:
          "Grinding pushes a micro-burr onto the rake face. Lay the blade flat (rake face down) and use a fine stone with 3–5 flat strokes to remove this burr completely. Failing to deburr results in immediate edge collapse on first contact with timber.",
      },
      {
        type: "h3",
        value: "Step 5 — Drum Balancing (±2 Gram Tolerance)",
      },
      {
        type: "paragraph",
        value:
          "At 2,000+ RPM, uneven blade weights destroy drum bearings within hours. Weigh all sharpened blades on a digital scale. If variances exist, pair blades of identical weight on opposite sides of the drum to ensure dynamic balance across all positions.",
      },
      {
        type: "h2",
        value: "5. Regrind Limits & Metallurgical Lifespan",
      },
      {
        type: "paragraph",
        value:
          "Stop sharpening and replace the blade when: (1) the blade drops below 60–70% of its original thickness, exceeding the maximum adjustment range of the anvil; (2) removing enough steel to clear deep chips (>2 mm) drops the blade below safe operating dimensions; or (3) previous dry-grinding has blued the steel, permanently compromising the HRC rating.",
      },
      {
        type: "callout",
        value:
          "CRITICAL: Budget aftermarket blades are often only case-hardened. The first regrind strips the hardened exterior, exposing a soft core that dulls rapidly. Premium industrial knives must be through-hardened — uniform HRC from surface to core — so every regrind cycle delivers identical edge performance.",
      },
      {
        type: "table",
        value: "",
        tableHeaders: [
          "Material Grade",
          "Expected Regrind Cycles",
          "Performance Notes",
        ],
        tableRows: [
          [
            "T10 High-Carbon",
            "3 – 5 total",
            "Base level. Rapid wear on hardwoods; frequent regrinding required.",
          ],
          [
            "9CrSi / Cr12MoV",
            "6 – 10 total",
            "Excellent mid-tier alloy. Higher chrome content resists abrasive wear.",
          ],
          [
            "D2 (SKD11)",
            "8 – 12 total",
            "Premium tool steel. Exceptional edge retention and impact resistance.",
          ],
          [
            "M2 HSS",
            "6 – 10 total",
            "Maximum hardness, but highly sensitive to thermal shock during grinding.",
          ],
        ],
      },
      {
        type: "image",
        value: "/images/news/wood-chipper-blades-18.webp",
      },
      {
        type: "h2",
        value: "Upgrade Your Chipper Uptime with Sureay",
      },
      {
        type: "paragraph",
        value:
          "Sureay manufactures precision wood chipper knives in through-hardened 9CrSi, Cr12MoV, D2, and M2 HSS — maintaining identical HRC ratings from surface to core, so every regrind cycle delivers OEM-level edge performance. Exact fitment for single and reversible double-edge configurations across Bandit, Vermeer, Morbark, and Doppstadt platforms.",
      },
      {
        type: "callout",
        value:
          "[Request a technical quote for OEM replacement knives →](/contact)",
      },
    ],
  },
  {
    id: "blade-material-selection-guide-by-industry",
    tag: "TECHNICAL GUIDE",
    date: "07.MAY.2026",
    title:
      "One-size-fits-all? A quick reference chart of blade materials for different industries",
    excerpt:
      "Which blade material is best for your industry? No single material fits every application. This quick reference chart helps procurement teams and engineers pinpoint the right blade material — carbide, HSS, tool steel, or stainless — for their specific processing environment.",
    image: "/images/common/material-selection.webp",
    readTime: "5 MIN",
    seoTitle: "Blade Material Selection: Carbide vs HSS vs Tool Steel",
    metaDescription:
      "Quick reference: which blade material suits your industry? Compare carbide, HSS, tool steel & stainless steel across paper, plastic, food & metal.",
    keywords:
      "blade material selection, carbide blade, HSS blade, tool steel, industrial cutting blade, blade material guide",
    relatedProductIds: [
      "rotary-slitter-knives",
      "granulator-blades",
      "twin-shaft-blades-recycling",
      "metal-shear-knives",
      "paper-cutting-blades",
    ],
    content: [
      {
        type: "paragraph",
        value:
          '"Which blade material is best suited for my industry?" This is the question we get asked most often. The answer is straightforward: no single material is suitable for all situations. The quick reference chart below will help you pinpoint the right choice for your specific application.',
      },
      {
        type: "image",
        value: "/images/common/material-selection.webp",
      },
      {
        type: "h2",
        value: "Industry vs. Recommended Blade Material — Quick Reference",
      },
      {
        type: "table",
        value: "",
        tableHeaders: [
          "Industry / Application",
          "Recommended Material",
          "Why?",
        ],
        tableRows: [
          [
            "Household paper processing (tissue log saw blade, paper cutting blade)",
            "Alloy (carbide)",
            "Extremely high wear resistance, fewer tool changes required for continuous production, and lower overall cost.",
          ],
          [
            "Printing and packaging paper cutting (paper cutting blade, three-knife trimmer blade)",
            "High-speed steel (HSS) or powder metallurgy (PM)",
            "Good toughness — withstands frequent starts, stops, and minor impacts.",
          ],
          [
            "Plastic recycling and shredding (shredder blade)",
            "Tool steel — Cr12MoV / D2",
            "High impact resistance, prevents cracking, and can be re-ground multiple times.",
          ],
          [
            "Plastic pelletizing (pelletizer cutting blade)",
            "Alloy (carbide) or high-speed steel (HSS)",
            "Carbide delivers long service life for high-filler materials; HSS is economical and practical.",
          ],
          [
            "Melt filter scraper blade",
            "Alloy (carbide)",
            "Prolonged contact with the mesh plate demands high wear resistance while maintaining cutting edge integrity.",
          ],
          [
            "Food processing (food blade)",
            "Stainless steel or alloy",
            "Must be rust-proof, corrosion-resistant, and meet food-grade requirements.",
          ],
          [
            "Metal slitting shear (rotary slitting blade)",
            "Carbide or powder metallurgy (PM)",
            "High hardness, high wear resistance, smooth cut surface without burrs.",
          ],
          [
            "Press brake mold / shearing machine blade",
            "Tool steel — Cr12MoV / 42CrMo",
            "High strength and deformation resistance, suitable for heavy-duty stamping.",
          ],
          [
            "Construction machinery accessories (wear-resistant parts)",
            "Low-alloy high-strength steel or hardfacing weld",
            "Impact resistant, wear resistant, and adaptable to harsh working conditions.",
          ],
        ],
      },
      {
        type: "h2",
        value: "Quick decision guide",
      },
      {
        type: "callout",
        value:
          "FOR LONG LIFESPAN & FEWER TOOL CHANGES → Choose carbide. FOR TOUGHNESS & COST-EFFECTIVENESS → Choose high-speed steel (HSS). FOR RUST PREVENTION & FOOD CONTACT → Choose stainless steel. FOR IMPACT RESISTANCE & HEAVY-DUTY OPERATION → Choose tool steel.",
      },
      {
        type: "h2",
        value: "Still unsure?",
      },
      {
        type: "paragraph",
        value:
          "Tell us your equipment model, processing materials, and daily output, and Sureay engineers will customize a material selection plan for you — free of charge. [Contact us for a free consultation](/contact).",
      },
    ],
  },
  {
    id: "d2-vs-skd11-vs-tungsten-carbide",
    tag: "TECHNICAL GUIDE",
    date: "16.MAR.2026",
    title:
      "D2 vs SKD-11 vs tungsten carbide: a complete guide to choosing industrial blade materials",
    excerpt:
      "Compare D2, SKD-11, and tungsten carbide industrial blade materials. Learn about hardness, wear resistance, toughness, cost, and best applications for industrial cutting knives.",
    metaDescription:
      "Compare D2, SKD-11 & tungsten carbide blade materials — hardness, wear resistance, toughness, cost & best applications for cutting knives.",
    image: "/images/news/choosing-industrial-blades-materials.webp",
    readTime: "8 MIN",
    isFeatured: true,
    relatedProductIds: [
      "granulator-blades",
      "rotary-slitter-knives",
      "twin-shaft-blades-recycling",
      "guillotine-shear-blades",
    ],
    content: [
      { type: "h2", value: "Introduction" },
      {
        type: "paragraph",
        value:
          "Choosing the correct material for industrial blades is critical for production efficiency, blade lifespan, and maintenance costs. Three of the most commonly used materials in industrial cutting knives are D2 tool steel, SKD-11 tool steel, and tungsten carbide. Each material has unique advantages in terms of hardness, wear resistance, toughness, and machining cost.",
      },
      {
        type: "paragraph",
        value:
          "This guide helps engineers and procurement teams select the most suitable material for [slitter knives](/categories/slitter-knives), [shredder blades](/products/twin-shaft-blades-recycling), [granulator knives](/products/granulator-blades), and recycling cutting tools.",
      },
      {
        type: "image",
        value:
          "/images/news/a-complete-guide-to-choosing-industrial-blad-materials.webp",
      },

      { type: "h2", value: "D2 Tool Steel" },
      {
        type: "paragraph",
        value:
          "D2 is a high-carbon, high-chromium cold-work tool steel widely used in industrial blades. It offers a hardness range of 55–62 HRC with excellent wear resistance, good dimensional stability, and easy regrindability — making it cost-effective for most applications.",
      },
      {
        type: "callout",
        value:
          "D2 TYPICAL APPLICATIONS: [Slitter knives](/categories/slitter-knives), [paper cutting blades](/products/paper-cutting-blades), plastic cutting knives, [guillotine shear blades](/products/guillotine-shear-blades).",
      },

      { type: "h2", value: "SKD-11 Tool Steel" },
      {
        type: "paragraph",
        value:
          "SKD-11 is the Japanese JIS standard equivalent to D2. Properties are very similar but SKD-11 often shows slightly improved hardenability, toughness, and wear resistance consistency. It reaches 56–61 HRC and is favored in precision cutting knives, die cutting tools, and industrial machine blades where tighter tolerances are required.",
      },
      {
        type: "callout",
        value:
          "SKD-11 VS D2: While chemically near-identical, SKD-11 benefits from stricter JIS refining standards, resulting in finer carbide distribution and marginally better impact toughness under cyclic loading.",
      },

      { type: "h2", value: "Tungsten Carbide" },
      {
        type: "paragraph",
        value:
          "Tungsten carbide is a sintered composite material made of tungsten carbide particles bonded with cobalt. It is significantly harder than tool steel, reaching 1500–2500 HV. It provides extremely high wear resistance and excellent edge retention, but has low impact resistance and higher manufacturing cost.",
      },
      {
        type: "callout",
        value:
          "TUNGSTEN CARBIDE APPLICATIONS: [Tungsten carbide slitter knives](/products/tungsten-carbide-slitter-knives), [recycling shredder knives](/products/twin-shaft-blades-recycling), abrasive material cutting, glass fiber or composite cutting, high-wear environments where blade longevity outweighs regrinding flexibility.",
      },

      { type: "h2", value: "Material Property Comparison" },
      {
        type: "paragraph",
        value:
          "Hardness — D2: 55–62 HRC | SKD-11: 56–61 HRC | Tungsten Carbide: 1500–2500 HV. Wear Resistance — D2: High | SKD-11: High | Carbide: Extremely High. Toughness — D2: Medium | SKD-11: Medium-High | Carbide: Low. Regrinding — D2: Easy | SKD-11: Easy | Carbide: Difficult. Cost — D2: Medium | SKD-11: Medium-High | Carbide: High. Impact Resistance — D2: Moderate | SKD-11: Moderate | Carbide: Low.",
      },

      { type: "h2", value: "Material Selection Guide" },
      { type: "h3", value: "High Wear Applications" },
      {
        type: "paragraph",
        value:
          "Best choice: Tungsten Carbide. Ideal for [plastic recycling shredders](/products/twin-shaft-blades-recycling), fiberglass cutting, and abrasive materials. Advantages include extremely long blade life, reduced downtime, and consistent cutting performance. The primary limitation is higher cost and fragility under impact loads.",
      },

      { type: "h3", value: "General Industrial Cutting" },
      {
        type: "paragraph",
        value:
          "Best choice: D2 or SKD-11. Suitable for paper converting lines, plastic sheet cutting, and packaging materials. These steels offer good wear resistance, easy regrinding, and cost-effective total ownership. Most industrial cutting operations fall into this category.",
      },

      { type: "h3", value: "Applications with Impact Loads" },
      {
        type: "paragraph",
        value:
          "Best choice: SKD-11 or modified tool steels. When processing mixed recycling waste or materials with metal contamination risk, tool steels provide significantly better toughness and shock resistance than carbide. Choosing carbide in high-impact scenarios can lead to unexpected blade breakage.",
      },

      { type: "h2", value: "Blade Lifespan Comparison" },
      {
        type: "callout",
        value:
          "RELATIVE BLADE LIFESPAN — D2 Steel: 6/10 | SKD-11 Steel: 7/10 | Tungsten Carbide: 10/10. Measured under standardized abrasive cutting conditions. Actual lifespan varies by application, feed rate, and material being processed.",
      },

      { type: "h2", value: "Maintenance Strategy" },
      {
        type: "paragraph",
        value:
          "Proper maintenance significantly improves blade life regardless of material choice. Key practices include scheduled regrinding (tool steel blades can typically be re-sharpened multiple times, reducing replacement cost and maintaining cutting precision), material contamination control (install magnetic separators and metal detectors to prevent metal fragments from damaging blades), and effective cooling and lubrication (reduces thermal stress, prevents edge deformation, and improves cutting stability).",
      },

      { type: "h2", value: "Common Misconceptions" },
      {
        type: "paragraph",
        value:
          '"Harder is always better" — Not necessarily. Higher hardness often means lower toughness, increasing fracture risk. The optimal material balances hardness against the specific impact and fatigue demands of your application.',
      },
      {
        type: "paragraph",
        value:
          '"Carbide works for every application" — Carbide performs poorly in high-impact environments. Selecting carbide for the wrong scenario leads to unexpected blade breakage and higher total cost than a well-chosen tool steel.',
      },

      { type: "h2", value: "Quick Selection Checklist" },
      {
        type: "paragraph",
        value:
          "Before ordering industrial blades, consider: What material is being cut? Is the environment abrasive? Is there risk of metal contamination? How important is blade regrinding? What is the acceptable downtime cost? Answering these questions helps determine the optimal blade material for your operation.",
      },

      { type: "h2", value: "Conclusion" },
      {
        type: "paragraph",
        value:
          "Selecting the right blade material balances durability, cost, maintenance, and cutting precision. Use tungsten carbide for high-wear environments where longevity justifies the investment. Use D2 or SKD-11 for most industrial cutting applications where regrindability and cost matter. Always consider impact loads before selecting carbide — a well-chosen material can significantly reduce production downtime and operational cost.",
      },
    ],
  },

  // ── Archive Grid ──────────────────────────────────────────────────────────
  {
    id: "custom-metal-shear-blades-batch-production",
    tag: "COMPANY NEWS",
    date: "28.APR.2026",
    title:
      "Precision manufacturing delivered: high-performance metal shear blades ready for global export",
    excerpt:
      "Sureay recently completed a large batch of custom metal shear blades (900x75x25mm), combining precision grinding, strict quality control, and export-grade VCI packaging for global scrap metal processing facilities.",
    image: "/images/products/granulator-blades/metal-shear-blades-09.webp",
    readTime: "5 MIN",
    seoTitle:
      "Precision Manufacturing Delivered: Custom Metal Shear Blades Batch Ready for Export | Sureay",
    metaDescription:
      "Sureay completed a large batch of custom metal shear blades (900x75x25mm) — precision grinding, strict QC & export-grade VCI packaging.",
    keywords:
      "metal shear blades, guillotine shear knives, scrap metal blades, D2 tool steel blades, Sureay industrial knives",
    relatedProductIds: ["metal-shear-knives"],
    content: [
      {
        type: "paragraph",
        value:
          "At Sureay, we understand that for scrap metal recycling and heavy fabrication facilities, blade failure is not an option. Unscheduled downtime caused by chipped or rapidly wearing shear knives directly impacts your bottom line.",
      },
      {
        type: "paragraph",
        value:
          "This week, our manufacturing facility successfully completed the production, inspection, and packaging of a major batch of custom heavy-duty metal shear blades, engineered specifically for high-volume scrap processing applications.",
      },
      {
        type: "image",
        value: "/images/products/granulator-blades/metal-shear-blades-09.webp",
      },
      { type: "h2", value: "Uncompromising Dimensional Accuracy" },
      {
        type: "paragraph",
        value:
          "Achieving clean, efficient cuts in thick metal requires strict tolerances. As showcased in our recent production run, every blade undergoes rigorous CNC surface grinding to ensure absolute flatness and parallelism along the entire cutting edge.",
      },
      {
        type: "paragraph",
        value:
          "This specific batch features custom dimensions of 900mm x 75mm x 25mm, manufactured exactly to the client's OEM specifications. The precision-machined countersunk holes guarantee a seamless, secure fitment into the guillotine shear equipment, eliminating micro-vibrations during the shearing impact that often lead to premature blade fracture.",
      },
      {
        type: "image",
        value: "/images/products/granulator-blades/metal-shear-blades-06.webp",
      },
      { type: "h2", value: "Premium Tool Steel & Heat Treatment" },
      {
        type: "paragraph",
        value:
          "While dimensional accuracy is critical, metallurgical integrity determines the lifespan of the knife. These metal shear blades are forged from premium, high-alloy tool steel (options include D2, H13, or specialized 9CrSi depending on the cutting application).",
      },
      {
        type: "paragraph",
        value:
          "Through advanced vacuum heat treatment processes, we achieve the optimal balance between high surface hardness (for edge retention) and core toughness (to withstand severe mechanical shock from tramp metal).",
      },
      {
        type: "image",
        value: "/images/products/granulator-blades/metal-shear-blades-07.webp",
      },
      { type: "h2", value: "Export-Grade Packaging for Global Reliability" },
      {
        type: "paragraph",
        value:
          "A high-quality industrial blade is useless if it arrives damaged or corroded. At Sureay, our commitment to quality extends to our dispatch logistics.",
      },
      {
        type: "paragraph",
        value:
          "Every single shear blade in this batch was coated with an industrial rust-inhibitor, tightly wrapped in VCI (Volatile Corrosion Inhibitor) paper, and securely bundled. This multi-layer export packaging ensures that whether these blades are shipped to North America, Europe, or Southeast Asia, they arrive in pristine, ready-to-install condition.",
      },
      {
        type: "image",
        value: "/images/products/granulator-blades/metal-shear-blades-08.webp",
      },
      { type: "h2", value: "Upgrade Your Shearing Operations with Sureay" },
      {
        type: "paragraph",
        value:
          "Are your current metal shear blades wearing out too quickly? We manufacture replacement knives for all major brands of scrap shears, alligator shears, and guillotine shears. We provide exact OEM replacements or upgraded metallurgical formulations tailored to your specific cutting challenges.",
      },
      {
        type: "callout",
        value:
          "[Contact Sureay Engineering Today](/contact) — Send us your drawings or OEM part numbers for a fast, technical evaluation and quote.",
      },
    ],
  },

  {
    id: "shredder-metallurgy-maximizes-recycling-yields",
    tag: "TECHNICAL GUIDE",
    date: "30.MAR.2026",
    title:
      "The recycling boom: how advanced shredder metallurgy maximizes mechanical recycling yields",
    excerpt:
      "Discover how upgrading your shredder blades from standard D2 to DC53 or H13 tool steel can prevent catastrophic blade failure, survive tramp metal impacts, and maximize your recycling plant's uptime.",
    metaDescription:
      "Upgrading shredder blades from D2 to DC53 or H13 tool steel prevents catastrophic failure, survives tramp metal impacts & maximizes plant uptime.",
    image: "/images/news/shredder-machine-working.webp",
    readTime: "7 MIN",
    relatedProductIds: [
      "twin-shaft-blades-recycling",
      "single-shaft-shredder-blades",
      "single-shaft-bed-knives",
      "tire-shredder-blades",
    ],
    content: [
      {
        type: "paragraph",
        value:
          "In the mechanical recycling industry, profitability isn't just about the volume of material you process; it is strictly measured by continuous machine uptime. As global mandates push for higher percentages of recycled plastics and metals, recycling facilities are processing unprecedented volumes of Municipal Solid Waste (MSW), industrial scrap, and end-of-life tires.",
      },
      {
        type: "paragraph",
        value:
          "But there is a brutal reality on the tipping floor: waste is never clean.",
      },
      {
        type: "paragraph",
        value:
          'When processing mixed bales of plastics or wood, shredder rotors inevitably encounter "tramp metal" — stray steel bolts, engine blocks, or hidden rebar. When a high-speed shredder blade hits a solid steel inclusion, the kinetic energy is massive. If your blades are made from the wrong metallurgical grade, they won\'t just dull; they will catastrophically shatter, destroying the rotor shaft and halting your entire line for days.',
      },
      {
        type: "paragraph",
        value:
          "To maximize yields and survive the chaos of modern recycling, plant managers must look beyond basic blade geometry and understand the science of shredder metallurgy.",
      },

      {
        type: "h2",
        value: "The Brittle Trap: Why Standard D2 Fails in Mixed Waste",
      },
      {
        type: "paragraph",
        value:
          "For decades, D2 (1.2379) cold-work tool steel has been the default choice for industrial cutting. Packed with 1.5% Carbon and 12% Chromium, D2 hardens beautifully to HRC 60–2, offering fantastic wear resistance when cutting clean, predictable materials like paper or pure plastic films.",
      },
      {
        type: "paragraph",
        value:
          "However, D2 achieves this hardness through the formation of massive, brittle chromium carbides in its microstructure. In a heavy-duty twin-shaft shredder application, high hardness equals low impact toughness. When a D2 hook blade bites into a hidden steel bolt, the brittle chromium carbides act as stress-concentration points. The blade snaps, sending broken shards of hardened steel through the cutting chamber, often destroying adjacent knives and the bed anvil in a domino effect.",
      },
      {
        type: "callout",
        value:
          "For clean, post-industrial plastic regrind (using [granulators](/products/granulator-blades)), D2 remains a cost-effective choice. But for primary breakdown shredders facing unpredictable MSW, D2 is a ticking time bomb.",
      },

      { type: "h2", value: "Upgrading the Arsenal: DC53 and H13 Tool Steels" },
      {
        type: "paragraph",
        value:
          'To conquer extreme impact environments, elite blade manufacturers shift the metallurgical focus from pure "hardness" to "transverse rupture strength" (toughness).',
      },
      { type: "h3", value: "DC53: The Superior Cold-Work Alternative" },
      {
        type: "paragraph",
        value:
          "DC53 is an advanced modification of standard D2. Through a refined alloy composition and tighter control over the steel-making process, DC53 eliminates the massive carbide structures found in D2. Heat-treated to HRC 60, DC53 maintains the excellent wear resistance of D2 but delivers double the impact toughness. It is the ultimate choice for heavy-duty [single-shaft shredder inserts](/products/single-shaft-shredder-blades) processing tough, thick-walled plastics, copper cables, and tires where moderate shock loads are expected.",
      },
      { type: "h3", value: "H13 (1.2344): The Shock-Absorbing King" },
      {
        type: "paragraph",
        value:
          "Originally developed for hot-forging dies, H13 hot-work tool steel is the undisputed champion of the scrap yard. It contains lower carbon (0.40%) and utilizes a chromium-molybdenum-vanadium matrix. Hardened to a slightly lower HRC 52–6, H13 possesses massive core toughness. When an H13 [twin-shaft shredder blade](/products/twin-shaft-blades-recycling) hits a solid steel engine block, the blade might dent or deform elastically, but it will not shatter. This shock-absorbing characteristic saves the shredder's gearbox, hexagonal shaft, and bearings from catastrophic failure.",
      },

      {
        type: "h2",
        value: "The Ultimate Hybrid: Hardfacing and Surface Armor",
      },
      {
        type: "paragraph",
        value:
          "What if you need the extreme shock absorption of H13, but the wear resistance of a carbide blade to process highly abrasive materials like glass-fiber-reinforced plastics or sand-covered agricultural films?",
      },
      {
        type: "paragraph",
        value:
          "The answer is Hardfacing (Surface Welding). Leading tooling manufacturers take a tough, shatter-proof core (like H13 or customized alloy steel) and use PTA (Plasma Transferred Arc) welding to overlay a super-hard armor matrix — such as Stellite or Tungsten Carbide grit — directly onto the cutting hooks and wear faces.",
      },
      {
        type: "callout",
        value:
          "BIMETALLIC CONSTRUCTION: A blade that absorbs explosive impacts internally, while resisting severe abrasive wear externally — the holy grail of shredding.",
      },

      { type: "h2", value: "Maximizing Your Shredder's Uptime" },
      {
        type: "paragraph",
        value:
          'Every recycling line has a unique "diet." Using a one-size-fits-all blade material guarantees you are either overpaying for unnecessary tooling or bleeding money through excessive maintenance downtime.',
      },
      {
        type: "paragraph",
        value:
          "At Sureay, we engineer our [Single Shaft Shredder Blades](/products/single-shaft-shredder-blades) and [Twin Shaft Shredder Knives](/products/twin-shaft-blades-recycling) to perfectly match your specific waste stream. From DC53 concave inserts for high-throughput plastic reduction to massive H13 hook blades for heavy metal and [tire processing](/products/tire-shredder-blades), our vacuum heat-treatment protocols ensure your tooling survives the most violent impacts your facility can throw at it.",
      },
      {
        type: "paragraph",
        value:
          "Don't let tramp metal dictate your production schedule. Contact our metallurgical engineering team today for a free wear-analysis of your current shredder blades, and discover how upgrading your alloy can transform your MTBR (Mean Time Between Replacements) from weeks into months.",
      },
    ],
  },
  {
    id: "facility-expansion-phase-iii",
    tag: "COMPANY NEWS",
    date: "24.OCT.2024",
    title: "Global facility expansion phase III",
    excerpt:
      "Commissioning of our new 5,000 m² high-precision CNC grid expands heavy-duty shredder blade production capacity by 40%, establishing Sureay's largest single-facility output in its 16-year operational history.",
    metaDescription:
      "Sureay's new 5,000 m² high-precision CNC facility expands shredder blade production capacity by 40% — the largest single-facility output in 16 years.",
    image: "/images/about/factory-00.webp",
    readTime: "5 MIN",
    relatedProductIds: [
      "granulator-blades",
      "metal-shear-knives",
      "rotary-slitter-knives",
    ],
    content: [
      { type: "h2", value: "Background & Rationale" },
      {
        type: "paragraph",
        value:
          "Since the original Ma'anshan facility commissioning in 2008, Sureay Machinery has operated under a constrained floor footprint of 10,000 m². The structural limitation reached critical threshold in Q3 2023, when incoming OEM order volume exceeded single-shift throughput capacity by 23%. A systematic capacity audit — conducted jointly by our operations and metallurgical engineering teams — identified three bottleneck nodes: raw stock pre-treatment staging, 5-axis CNC queue depth, and post-heat-treatment CMM throughput.",
      },
      {
        type: "paragraph",
        value:
          "Phase III expansion was ratified by executive management in November 2023, with groundbreaking commencing January 2024. The investment targets a net increase of 5,000 m² of temperature-controlled precision manufacturing space, directly adjacent to the existing CNC grid.",
      },
      {
        type: "callout",
        value:
          "CAPACITY PROJECTION: Phase III commissioning is forecast to increase annual blade output by 40%, from 18,000 units/year to 25,200 units/year at full operational load.",
      },
      { type: "h2", value: "Phase III Infrastructure" },
      {
        type: "paragraph",
        value:
          "The new wing incorporates six Mazak VARIAXIS i-800 5-axis machining centers, each rated for ±0.002 mm positional repeatability under continuous-duty thermal load. Coolant management has been upgraded to a closed-loop chiller system maintaining ±0.5°C spindle temperature stability — a critical variable for maintaining dimensional consistency across long-run blade batches.",
      },
      {
        type: "paragraph",
        value:
          "Two additional Ipsen TITAN N vacuum heat treatment furnaces have been installed, expanding heat cycle capacity by 60%. Each furnace chamber accommodates batch loads up to 800 kg, enabling simultaneous processing of full production runs for high-volume OEM orders without queue interruption.",
      },
      { type: "h3", value: "Metrology Expansion" },
      {
        type: "paragraph",
        value:
          "A Hexagon Global Silver CMM with 3.0 m × 2.5 m measurement volume has been added to the quality bay, supplementing the existing Renishaw system. Both units are now networked to a centralized metrology database, providing real-time dimensional trend analysis and automated non-conformance flagging for every production batch.",
      },
      { type: "h2", value: "Production Capacity Metrics" },
      {
        type: "callout",
        value:
          "OPERATIONAL DATA — CNC spindle utilization: Previous 71% — Phase III target 85%. Heat treatment throughput: Previous 1,200 kg/week — Phase III 1,920 kg/week. CMM inspection throughput: Previous 340 parts/day — Phase III 520 parts/day.",
      },
      {
        type: "paragraph",
        value:
          "The expanded CNC grid enables parallel scheduling across product families — [shredder blade](/products/twin-shaft-blades-recycling) runs can now proceed concurrently with [log saw blade](/products/tissue-log-saw-blades) batches without resource contention. This architectural separation of machine types by product vertical minimizes setup changeover time and preserves dedicated tooling inventories per product line.",
      },
      { type: "h2", value: "Quality Protocol Integration" },
      {
        type: "paragraph",
        value:
          "Phase III operations are governed under the existing ISO 9001:2015 QMS framework, with scope extension formally filed with our SGS certification body in August 2024. All Phase III equipment has been incorporated into the calibration and preventive maintenance schedule, with baseline capability studies (Cpk ≥1.67) completed on all new machining centers prior to production release.",
      },
      {
        type: "paragraph",
        value:
          "Material traceability has been extended to full heat lot-level tracking across the new furnace units, ensuring end-to-end documentation from incoming steel certification to outbound dimensional report — maintaining unchanged protocol integrity from the legacy facility.",
      },
      { type: "h2", value: "Deployment Timeline" },
      {
        type: "paragraph",
        value:
          "Civil construction completed on schedule in June 2024. Equipment installation and utility commissioning ran July–September 2024. Production qualification runs commenced October 2024, with full commercial capacity release scheduled for Q1 2025. All current OEM delivery commitments are maintained through the legacy facility during the transition window.",
      },
    ],
  },

  // ── Archive Grid ──────────────────────────────────────────────────────────
  {
    id: "high-hardness-metal-shear-guide",
    tag: "TECHNICAL GUIDE",
    date: "11.MAR.2026",
    title: "Why choose high-hardness metal shear knives?",
    excerpt:
      "Enhance precision and longevity in heavy-duty fabrication. High-hardness shear blades deliver exceptional durability, accuracy, and operational efficiency in industrial metal cutting applications.",
    metaDescription:
      "High-hardness shear blades deliver exceptional durability, accuracy & operational efficiency for heavy-duty industrial metal cutting.",
    image: "/images/products/granulator-blades/metal-shear-blades-02.webp",
    readTime: "7 MIN",
    relatedProductIds: [
      "guillotine-shear-blades",
      "metal-coil-slitting-knives",
    ],
    content: [
      {
        type: "h2",
        value: "Introduction: The Stakes in Industrial Metal Cutting",
      },
      {
        type: "paragraph",
        value:
          "In industries that require precision metal cutting, durability and efficiency are non-negotiable. High-hardness shear blades stand out for their ability to handle tough materials like stainless steel and hot-rolled billets while maintaining extreme sharpness and longevity. By choosing the right blade, steel service centers and fabrication plants can significantly reduce downtime, lower cost-per-cut, and optimize their entire business operation.",
      },

      { type: "h2", value: "What Are High-Hardness Metal Shear Knives?" },
      {
        type: "paragraph",
        value:
          "High-hardness shear blades are a class of heavy-duty industrial knives designed to maintain a sharp, durable edge under continuous, high-stress use. Unlike standard off-the-shelf blades, Sureay's [Guillotine Shear Blades](/products/guillotine-shear-blades) are forged from premium tool steels and advanced alloys—such as 9CrSi, Cr12MoV (D2 equivalent), and H13.",
      },
      {
        type: "paragraph",
        value:
          "Through strict in-house vacuum heat treatment, we achieve an optimal Rockwell hardness rating, typically ranging from 58 to 62 HRC depending on the specific application. This sophisticated hardening process involves both precise heating and quenching to achieve the perfect balance between absolute hardness and impact toughness. The result? A blade that is highly resistant to wear, deformation, and edge chipping, minimizing maintenance and ensuring uninterrupted production.",
      },

      {
        type: "h2",
        value: "Core Applications: Matching the Blade to the Extreme",
      },
      {
        type: "paragraph",
        value:
          "High-hardness cutting blades are indispensable in numerous heavy industries due to their resilience and precision. At Sureay, we categorize our metal shear knives based on the exact thermal and mechanical stress of your operation:",
      },
      {
        type: "h3",
        value: "Cold-Rolled & Mild Steel Shearing (Standard Duty)",
      },
      {
        type: "paragraph",
        value:
          "Utilizing high-carbon steels like T10 and 65Mn (57-59 HRC), these blades are incredibly cost-effective for shearing standard A3 plates and general metal recycling.",
      },
      { type: "h3", value: "Stainless & Medium Plate Shearing (Heavy Duty)" },
      {
        type: "paragraph",
        value:
          "Cutting stainless steel requires extraordinary wear resistance. Our Cr12MoV and 6CrW2Si blades (58-62 HRC) excel in [metal coil slitting](/products/metal-coil-slitting-knives) and shearing applications by maintaining a sharp edge over prolonged use.",
      },
      { type: "h3", value: "Hot-Rolled Billet Shearing (Extreme Temp)" },
      {
        type: "paragraph",
        value:
          "Engineered for heavy steel mills, our H13 and LD alloy blades feature extreme 'Red Hardness.' They retain their structural integrity and resist annealing even when shearing hot slabs at extreme temperatures.",
      },

      {
        type: "h2",
        value: "Key Benefits of Upgrading to High-Hardness Blades",
      },
      {
        type: "paragraph",
        value:
          "Investing in Sureay's high-hardness shear knives offers transformative benefits to industrial operations:",
      },
      {
        type: "callout",
        value:
          "ENHANCED DURABILITY: High-hardness shear blades are far more wear-resistant, meaning fewer blade changes and longer production runs without interruptions.",
      },
      {
        type: "paragraph",
        value:
          "Superior Cutting Precision: With their ability to hold a sharp edge, these blades provide clean, burr-free cuts across thick alloy plates. This precision reduces material waste and guarantees edge straightness.",
      },
      {
        type: "paragraph",
        value:
          "Reduced Maintenance Costs: The longevity and resilience of high-hardness blades directly lower your maintenance overhead. In heavy-use environments, studies estimate that high-hardness blades can reduce annual maintenance costs by up to 40%.",
      },

      { type: "h2", value: "How to Choose the Right Shear Blade" },
      {
        type: "paragraph",
        value:
          "Selecting the exact match for your mechanical or hydraulic guillotine shear involves careful consideration of several factors:",
      },
      {
        type: "paragraph",
        value:
          "Material Compatibility: Matching the blade material to the specific metal being cut is essential. Do not use a standard T10 carbon blade to cut thick stainless steel; instead, opt for Cr12MoV.",
      },
      {
        type: "paragraph",
        value:
          "Hardness vs. Toughness: While high hardness increases wear resistance, excessive hardness can make a blade brittle. Sureay engineers expertly balance this by recommending 58-62 HRC for heavy-duty applications, ensuring impact resistance without chipping.",
      },
      {
        type: "paragraph",
        value:
          "Edge Geometry: Depending on your machine setup, blades can be manufactured with 1, 2, or 4 indexable cutting edges, effectively multiplying the blade's service lifespan.",
      },

      { type: "h2", value: "Maintenance Tips for Extending Blade Life" },
      {
        type: "paragraph",
        value:
          "To maximize your ROI on high-hardness shear blades, proper maintenance is crucial:",
      },
      {
        type: "callout",
        value:
          "DYNAMIC CLEARANCE CONTROL: Always adjust the horizontal gap between the upper and lower blades based on the thickness of the metal plate. Incorrect clearance is the #1 cause of edge chipping.",
      },
      {
        type: "paragraph",
        value:
          "Use Appropriate Materials Only: Cutting materials beyond the blade's design parameters (e.g., cutting titanium with a mild steel blade) can accelerate wear and lead to catastrophic damage.",
      },
      {
        type: "paragraph",
        value:
          "Timely Sharpening: Regular inspections and scheduled sharpening at the right intervals ensure that blades remain efficient and reduce the tonnage force required from your machine motor.",
      },

      { type: "h2", value: "Conclusion: Partner with Sureay" },
      {
        type: "paragraph",
        value:
          "High-hardness shear blades offer unparalleled durability, precision, and cost savings for heavy metal fabrication. Whether you operate in shipbuilding, aviation, structural steel, or a dedicated steel service center, upgrading your guillotine shears with [replacement guillotine shear blades](/products/guillotine-shear-blades) will guarantee continuous, peak performance.",
      },
      {
        type: "paragraph",
        value:
          "Ready to equip your facility with the ultimate cutting edge? Contact the Sureay engineering team today for a technical audit and custom blade quotation.",
      },
    ],
  },
  {
    id: "cryogenic-treatment-alloy-blades",
    tag: "TECHNICAL GUIDE",
    date: "12.SEP.2024",
    title: "Advanced cryogenic treatment for alloy blades",
    excerpt:
      "Technical whitepaper on how deep cryogenic processing (-196°C) enhances wear resistance in plastic recycling applications.",
    image: "/images/process/heat-treatment.webp",
    readTime: "4 MIN",
    relatedProductIds: [
      "granulator-blades",
      "twin-shaft-blades-recycling",
      "metal-shear-knives",
    ],
    content: [
      {
        type: "paragraph",
        value:
          "Conventional quench-and-temper heat treatment leaves 10–0% retained austenite in high-alloy tool steels such as D2, M2, and the CPM series. This metastable phase reduces hardness ceiling and accelerates micro-spalling at the cutting edge under cyclic impact loading — a primary failure mode in plastic film and pipe recycling applications.",
      },
      {
        type: "paragraph",
        value:
          "Deep cryogenic processing (DCP) at -196°C transforms residual austenite to martensite, increasing carbide density at the matrix level. Independent laboratory analysis of DCP-treated D2 specimens shows a 12–8% improvement in wear resistance (ASTM G65 dry-sand rubber-wheel test) versus conventionally treated controls.",
      },
      {
        type: "callout",
        value:
          "TEST DATA: D2 blade, conventional treatment — wear scar depth 0.42 mm after 6,000 revolution test cycle. D2 blade, DCP post-treatment — wear scar depth 0.36 mm. Improvement: 14.3% reduction in material loss at equivalent load and abrasion conditions.",
      },
      { type: "h2", value: "Process Protocol" },
      {
        type: "paragraph",
        value:
          "Post-quench, blades are placed in a programmable cryogenic chamber and cooled at a controlled rate of 3°C/min to -196°C. Soak duration is minimum 24 hours. Parts are returned to ambient temperature at 2°C/min to prevent thermal shock cracking. A final low-temperature temper cycle (175°C, 2 hours) follows to relieve transformation stresses.",
      },
      { type: "h2", value: "Application Scope" },
      {
        type: "paragraph",
        value:
          "DCP is recommended for blades operating in abrasive-dominant environments: HDPE/PP pipe [granulation](/products/granulator-blades), wet-process [tissue log sawing](/products/tissue-log-saw-blades), and [multi-shaft recycling](/products/twin-shaft-blades-recycling) of glass-fibre-reinforced polymers. For impact-dominant applications (steel scrap shredding), conventional treatment with toughness-optimized tempering remains the preferred specification.",
      },
    ],
  },
  {
    id: "k-show-2024-recycling-knives",
    tag: "COMPANY NEWS",
    date: "05.AUG.2024",
    title: "K-Show 2024: next-gen recycling knives deployed",
    excerpt:
      "Live demonstrations of our aggressively angled hook-tooth profiles engineered for high-throughput single shaft shredders.",
    image: "/images/process/cnc-precision-grinding.webp",
    readTime: "3 MIN",
    relatedProductIds: [
      "twin-shaft-blades-recycling",
      "granulator-blades",
      "tire-shredder-blades",
      "scrap-chopper-blades",
    ],
    content: [
      { type: "h2", value: "Exhibition Overview" },
      {
        type: "paragraph",
        value:
          "K 2024 (Düsseldorf, October 16–3) marked Sureay Machinery's third consecutive appearance at the world's leading plastics and rubber trade fair. Booth 12C34 in Hall 12 hosted demonstration units for our new hook-tooth [single-shaft shredder blade](/products/single-shaft-shredder-blades) series, purpose-built for throughput rates exceeding 8 t/h on post-consumer LDPE film bales.",
      },
      {
        type: "callout",
        value:
          "VISITOR DATA: 340 qualified engineering contacts registered at the Sureay booth across 8 exhibition days. 28 active RFQ processes initiated within 30 days of exhibition close.",
      },
      { type: "h2", value: "Hook-Tooth Profile Engineering" },
      {
        type: "paragraph",
        value:
          "The new geometry features a 15° positive rake angle with a sharpened secondary land profile, reducing initial bite force while maintaining edge stability over extended run cycles. Compared to the outgoing flat-top profile, lab trials on 6 mm HDPE sheet show a 22% reduction in motor current draw at equivalent feed rate — directly translating to energy cost savings for the end operator.",
      },
    ],
  },
  {
    id: "tin-vs-chrome-coating",
    tag: "TECHNICAL GUIDE",
    date: "28.JUL.2024",
    title: "Surface metallurgy: TiN vs. chrome coating",
    excerpt:
      "A comparative metrology report on blade surface friction coefficients in high-humidity tissue paper converting environments.",
    image: "/images/common/Quality-Inspection.webp",
    readTime: "6 MIN",
    relatedProductIds: [
      "tissue-log-saw-blades",
      "rotary-slitter-knives",
      "paper-cutting-blades",
    ],
    content: [
      { type: "h2", value: "Test Objective" },
      {
        type: "paragraph",
        value:
          "[Tissue log saw blades](/products/tissue-log-saw-blades) operating in wet environments (drum moisture content 8–2%) are subject to adhesive wear from cellulose fibre accumulation at the cutting edge, and corrosive attack from free chlorine in process water. This study benchmarks PVD-deposited TiN and hard chrome coatings against uncoated D2 baseline across friction, adhesion, and service-life metrics.",
      },
      {
        type: "callout",
        value:
          "TEST PARAMETERS: Substrate D2 tool steel, 62 HRC. Log diameter 280 mm. Speed 2,800 RPM. Coolant: 0.5% synthetic emulsion. Test duration: 500 operating hours per sample group (n=3 per coating type).",
      },
      { type: "h2", value: "Results: TiN Coating" },
      {
        type: "paragraph",
        value:
          "TiN-coated blades demonstrated a 31% reduction in friction coefficient (μ = 0.22 vs. 0.32 baseline) at test initiation. Coating adhesion remained intact for the full 500-hour test cycle with no delamination detected by SEM cross-section analysis at 250h and 500h intervals. Edge recession rate: 0.008 mm/100h vs. 0.019 mm/100h uncoated.",
      },
      { type: "h2", value: "Results: Hard Chrome Coating" },
      {
        type: "paragraph",
        value:
          "Hard chrome showed comparable friction reduction (μ = 0.24) at test start, but exhibited micro-cracking at the coating-substrate interface from 180 hours onward due to hydrogen embrittlement under cyclic loading. Edge recession rate climbed to 0.015 mm/100h post-200h, approaching the uncoated baseline.",
      },
      {
        type: "callout",
        value:
          "RECOMMENDATION: TiN PVD coating is the preferred specification for [tissue log saw blades](/products/tissue-log-saw-blades) in high-humidity, chlorinated-water environments. Hard chrome is not recommended for cyclic-impact cutting applications regardless of substrate hardness.",
      },
      { type: "h2", value: "Application Guidelines" },
      {
        type: "paragraph",
        value:
          "TiN coating adds approximately 3–5 μm to nominal blade dimensions. Specifying engineers should account for this in mounting clearance calculations. Re-coating after sharpening is available as a service and restores full friction and corrosion performance with no dimensional penalty beyond standard re-grind stock removal.",
      },
    ],
  },
  {
    id: "iso-9001-recertification-2024",
    tag: "COMPANY NEWS",
    date: "14.JUN.2024",
    title: "ISO 9001:2015 re-certification completed",
    excerpt:
      "Zero non-conformances reported during the latest external audit of our Ma'anshan manufacturing facility.",
    image: "/images/about/factory-image-01.webp",
    readTime: "2 MIN",
    relatedProductIds: [
      "granulator-blades",
      "metal-shear-knives",
      "twin-shaft-blades-recycling",
    ],
    content: [
      {
        type: "paragraph",
        value:
          "The triennial ISO 9001:2015 surveillance audit was conducted by SGS Group auditors on 10–1 June 2024, covering the full scope of the Ma'anshan Quality Management System: design and development, production of [industrial blades and cutting knives](/products), inspection and testing, internal audit, management review, and corrective action processes.",
      },
      {
        type: "callout",
        value:
          "AUDIT RESULT: Zero major non-conformances. Zero minor non-conformances. Three opportunities for improvement noted (non-binding). Certificate validity extended to June 2027.",
      },
      {
        type: "paragraph",
        value:
          "Three opportunities for improvement identified in the audit report relate to digital traceability record retention, inter-departmental APQP communication cadence, and calibration interval review scheduling. All three are under evaluation by the Quality Management team for implementation priority.",
      },
    ],
  },
  {
    id: "log-saw-blade-bevel-angles",
    tag: "TECHNICAL GUIDE",
    date: "02.MAY.2024",
    title: "Optimizing bevel angles for log saw blades",
    excerpt:
      "Engineering guidelines for balancing edge sharpness and core toughness to prevent blade deflection during high-speed cutting.",
    image: "/images/products/blades/tissue-log-saw-blades-02.webp",
    readTime: "4 MIN",
    relatedProductIds: [
      "tissue-log-saw-blades",
      "paper-cutting-blades",
      "three-knife-trimmer-blades",
    ],
    content: [
      { type: "h2", value: "The Geometry-Performance Trade-off" },
      {
        type: "paragraph",
        value:
          "[Log saw blade](/products/tissue-log-saw-blades) geometry is governed by three competing demands: edge sharpness (low included angle), deflection resistance (blade section thickness and crown profile), and tooth durability (sufficient included angle to resist chipping under cyclic impact from log cores and wrappers). Industry standard bevel angles range from 28° to 42° depending on log diameter, rotation speed, and cellulose density.",
      },
      {
        type: "callout",
        value:
          "GUIDELINE: For tissue logs ≥80 mm diameter at speeds above 2,500 RPM, a 32° included angle with 0.15 mm secondary bevel is the recommended starting specification. Increase to 36° for logs containing recycled fibre content >30%.",
      },
      { type: "h2", value: "Crown Profile and Deflection" },
      {
        type: "paragraph",
        value:
          "Blade deflection mid-cut introduces skew error in slice dimension tolerance and generates lateral loading that accelerates bearing wear in the saw spindle. The crown profile (radial relief from centre to tooth) must be within ±0.03 mm of nominal across the full blade diameter. Crown verification is performed on our Vollmer VGrind optical measurement station post-grind.",
      },
    ],
  },
  {
    id: "melt-filter-scraper-blade-daily-maintenance-checklist",
    tag: "TECHNICAL GUIDE",
    date: "21.APR.2026",
    title:
      "Daily maintenance checklist: scraper blades & filter plates for continuous melt filters",
    excerpt:
      "A step-by-step daily, weekly, and monthly maintenance guide for continuous melt filter scraper blades and filter plates — with a printable inspection checklist to extend service life and eliminate unplanned downtime on PCR recycling lines.",
    metaDescription:
      "Daily, weekly & monthly maintenance guide for melt filter scraper blades & filter plates — printable checklist to extend life & cut downtime.",
    image: "/images/products/blades/scraper-blades-01.webp",
    readTime: "6 MIN",
    relatedProductIds: ["continuous-melt-filter-scraper-blades"],
    content: [
      {
        type: "paragraph",
        value:
          "Continuous melt filters achieve automatic slag removal by combining a high-precision microporous filter plate with a rotating scraper blade that continuously cleans its surface — eliminating the frequent manual screen changes required by conventional screen changers. However, the [scraper blade and filter plate](/products/continuous-melt-filter-scraper-blades) are wear consumables. Non-standard operation and deferred maintenance accelerate failure, increase replacement costs, and force the unplanned line stops that continuous filtration was designed to prevent.",
      },
      {
        type: "paragraph",
        value:
          "The maintenance programme below is organised into three frequencies — daily, weekly, and monthly — plus a dedicated filter plate deep-cleaning procedure. A printable inspection checklist is attached at the end of the article.",
      },

      {
        type: "h2",
        value: "Daily Inspection (Before and After Each Startup)",
      },
      { type: "h3", value: "1. Listen" },
      {
        type: "paragraph",
        value:
          "During startup and throughout operation, listen for any abnormal friction, squealing, impact, or periodic irregular noise from the filter head. Any sound that was not present in the previous shift is a diagnostic signal and should be investigated before the fault progresses.",
      },
      { type: "h3", value: "2. Observe" },
      {
        type: "paragraph",
        value:
          "Confirm slag discharge is flowing smoothly and continuously — intermittent or absent discharge indicates a blocked discharge port or degraded scraper contact. Check for melt leakage around the filter head seals. Verify that pneumatic or hydraulic supply pressure is stable and within the OEM-specified range; pressure fluctuations directly affect scraper contact force and filtration consistency.",
      },
      { type: "h3", value: "3. Clean" },
      {
        type: "paragraph",
        value:
          "While the machine is at a safe temperature, use a soft cloth to remove residual melt material from around the scraper blade, blade holder, and slag discharge port. Material that is allowed to dry and harden in these areas creates abrasive deposits that accelerate blade edge wear on subsequent startups.",
      },
      { type: "h3", value: "4. Record" },
      {
        type: "paragraph",
        value:
          "Log any observed abnormality — noise, pressure deviation, leakage, incomplete slag discharge — immediately in the maintenance ledger. If a fault cannot be attributed to a known cause, shut down and troubleshoot rather than continuing production. Undiagnosed progressive faults on scraper-type filters typically escalate to filter plate damage, which is significantly more costly to repair than the blade itself.",
      },

      { type: "h2", value: "Weekly Maintenance" },
      { type: "h3", value: "1. Inspect the Blade Edge" },
      {
        type: "paragraph",
        value:
          "Remove the scraper blade from its holder and inspect the cutting edge under adequate lighting. Look for notches, chipped sections, rolled edge, or uneven wear across the blade width. Any notch — even a small one — must be treated as a mandatory replacement trigger. A notched blade does not clean the filter plate evenly: the gap left by the notch allows contaminant cake to bypass the scraping action, progressively building up into a solid deposit that scores the filter plate surface on subsequent rotations.",
      },
      {
        type: "callout",
        value:
          "BLADE EDGE FAILURE: A single notch from a tramp metal impact is the most common cause of premature filter plate scoring on PCR lines. If notching is recurring, upgrade from D2 to H13 for higher impact toughness, or specify toughness-grade carbide for heavily contaminated streams. See the [Scraper Blades product page](/products/continuous-melt-filter-scraper-blades) for the full metallurgical upgrade path and failure analysis diagnostic matrix.",
      },
      { type: "h3", value: "2. Retighten Fasteners" },
      {
        type: "paragraph",
        value:
          "Retighten all screws on the blade holder, actuating cylinder, and base mounting. Vibration from the continuous rotation mechanism causes gradual fastener loosening that is not perceptible during casual inspection. A loose blade holder allows micro-movement of the blade relative to the filter plate surface, creating inconsistent contact pressure that both degrades scraping effectiveness and accelerates non-uniform blade wear.",
      },
      { type: "h3", value: "3. Check the Air and Oil Circuit" },
      {
        type: "paragraph",
        value:
          "Inspect all pneumatic lines for leaks and loose fittings. Drain accumulated water from the air filter bowl — water in the pneumatic circuit causes corrosion of actuator seals and unpredictable variation in scraper contact force. Check the oil mist lubricator reservoir and refill if below the minimum level. Dry-running pneumatic actuators wear seal surfaces rapidly, leading to pressure loss and inconsistent blade contact.",
      },

      { type: "h2", value: "Monthly Maintenance" },
      { type: "h3", value: "1. Disassemble and Thoroughly Clean" },
      {
        type: "paragraph",
        value:
          "Remove the complete scraper assembly from the filter head. Disassemble the blade holder and sealing components. Thoroughly clean all surfaces to remove dry material from dead corners, crevices around the blade seating surface, and the slag discharge channel. Hardened melt residue in these areas prevents correct blade seating during reassembly and creates stress concentration points that initiate blade cracking.",
      },
      { type: "h3", value: "2. Measure Blade Wear" },
      {
        type: "paragraph",
        value:
          "Measure the remaining blade edge height or thickness against the OEM minimum dimension specification. Replace immediately if at or below the wear limit. An undersized blade applies reduced contact force against the filter plate, dramatically degrading scraping efficiency and allowing contaminant cake to accumulate.",
      },
      {
        type: "h3",
        value: "3. Calibrate Cylinder Pressure and Spring Preload",
      },
      {
        type: "paragraph",
        value:
          "Using a calibrated pressure gauge, verify the cylinder actuation pressure and spring preload against the OEM specification. These values directly control the scraper contact force. Insufficient force leaves residual contamination on the plate after each rotation; excessive force accelerates blade wear and risks scoring the plasma-nitrided filter plate surface. After calibration, manually rotate the scraper through a full revolution to confirm uniform full-width contact with no local suspension.",
      },
      { type: "h3", value: "4. Inspect Sealing Components" },
      {
        type: "paragraph",
        value:
          "Inspect all sealing rings and dust rings for aging (hardening, cracking, loss of elasticity), oil leakage, or air leakage. Replace any seal showing visible degradation — operating with a compromised seal allows melt infiltration into the actuator mechanism, leading to rapid bearing and seal failure requiring complete assembly replacement.",
      },

      {
        type: "h2",
        value: "Filter Plate Deep Cleaning: The Five-Step Method",
      },
      {
        type: "paragraph",
        value:
          "When differential pressure rises progressively despite a new blade and correct scraper contact force, the microporous filter plate requires deep cleaning to remove embedded contaminants that scraping cannot reach. The five-step procedure below is suitable for field cleaning without specialist equipment.",
      },
      { type: "h3", value: "Step 1 — Plastic Burn-Off" },
      {
        type: "paragraph",
        value:
          "Remove the filter plate. Apply a thin coat of waste engine oil to the downstream (back) face as a release agent, oil-face down. Place on a grate over a heat source and burn off residual polymer. Work in a well-ventilated area. Do not overheat — sustained temperatures above 600°C can relieve the plasma-nitrided surface hardness.",
      },
      { type: "h3", value: "Step 2 — Flatten and Reshape" },
      {
        type: "paragraph",
        value:
          "While still warm and pliable after burn-off, clamp the plate firmly between two flat surfaces (ceramic tiles or steel plates) to correct any warpage from thermal gradient. Hold under clamping pressure until cooled to ambient temperature.",
      },
      { type: "h3", value: "Step 3 — High-Pressure Water Rinse" },
      {
        type: "paragraph",
        value:
          "Flush both faces with a high-pressure water gun, directing the jet perpendicular to the perforation array to drive out embedded particles — metal wire, sand, calcium carbonate, glass fibre — from the conical bore channels. Inspect against a backlight source after rinsing: blocked holes appear as dark spots.",
      },
      { type: "h3", value: "Step 4 — Compressed Air Blow-Dry" },
      {
        type: "paragraph",
        value:
          "Blow the plate dry from both faces with clean, dry compressed air, paying particular attention to moisture retention within the micro-perforations. Residual water accelerates corrosion within the bore channels during storage.",
      },
      { type: "h3", value: "Step 5 — Rust Prevention and Storage" },
      {
        type: "paragraph",
        value:
          "Apply a thin coat of light white oil or hydraulic oil to all surfaces. Wrap in oil paper or seal in a plastic bag and store flat in a clean, dry location. A properly cleaned and preserved plate can be stored indefinitely and returned to service as a verified clean spare.",
      },

      {
        type: "h2",
        value: "Maintenance Checklist (Printable / Screenshot)",
      },
      {
        type: "callout",
        value:
          "CONTINUOUS MELT FILTER — SCRAPER BLADE & FILTER PLATE INSPECTION CHECKLIST\n\n— Blade Edge — No notch, burr, chipped section, or uneven wear across full width\n— Blade Holder Fixing — All screws tight, no deformation or looseness\n— Air / Oil Circuit — No leaks, supply pressure stable, oil mist lubricator filled\n— Scraper Fit — Full-width contact with filter plate, no local suspension\n— Operation — No abnormal noise, vibration, or resistance during rotation\n— Slag Discharge — Continuous, unobstructed flow from discharge port\n— Cleanliness — No hardened or dry material in blade holder or discharge port\n— Seal Components — No aging, cracking, oil leakage, or air leakage\n\nRecord inspection date, operator name, and any corrective actions. Retain for a minimum of 12 months.",
      },
      {
        type: "paragraph",
        value:
          "It is recommended to complete and sign off the checklist after each maintenance event, building a traceable ledger that allows early detection of developing trends — increasing wear rate, recurring leaks, progressive pressure rise — before they escalate to unplanned downtime.",
      },
      {
        type: "paragraph",
        value:
          "Have technical difficulties with your continuous melt filter? Sureay supplies precision aftermarket [scraper blades and conical laser-drilled filter plates](/products/continuous-melt-filter-scraper-blades) in D2, H13, and solid carbide grades, with a hardness certificate and CMM dimensional report in every shipment. Contact the Sureay engineering team at lynn@sureay.com or +86 180 0555 0657.",
      },
    ],
  },
  {
    id: "alloy-vs-hss-paper-cutter-blades",
    tag: "TECHNICAL GUIDE",
    date: "23.APR.2026",
    title:
      "Alloy blade vs high-speed steel: lifespan & cost guide for high-speed paper cutters",
    excerpt:
      "Tungsten carbide alloy blades last 5–0× longer than high-speed steel on paper cutters — but is the higher upfront cost justified? A practical comparison of hardness, service life, and total cost of ownership to help you choose the right blade for your operation.",
    metaDescription:
      "Tungsten carbide blades outlast HSS on paper cutters — but is the cost justified? Compare hardness, service life & total cost of ownership.",
    image: "/images/products/paper-cutting-blades/paper-cutting-blades-04.webp",
    readTime: "5 MIN",
    relatedProductIds: ["paper-cutting-blades"],
    content: [
      {
        type: "paragraph",
        value:
          "For high-speed paper cutters, blade material directly affects production efficiency and operating costs. How to choose between an alloy blade (tungsten carbide) and a high-speed steel (HSS) blade is a decision that every procurement manager and equipment engineer needs to face. As a manufacturer with decades of experience producing precision mechanical blades, Sureay provides this comprehensive analysis.",
      },
      {
        type: "image",
        value: "/images/news/paper-cutting-blades-01.webp",
      },

      { type: "h2", value: "1. Material Characteristics" },
      {
        type: "paragraph",
        value:
          "Alloy blades are made from tungsten carbide as the base material, achieving a hardness of HRC 89–3 with extremely high wear resistance. The trade-off is brittleness — tungsten carbide is sensitive to impact loads. High-speed steel blades reach HRC 62–5; wear resistance is lower, but toughness is significantly better and they can absorb impact loads that would chip a carbide edge.",
      },
      {
        type: "callout",
        value:
          "HARDNESS COMPARISON — Alloy (Tungsten Carbide): HRC 89–3, extremely high wear resistance, brittle under impact. HSS: HRC 62–5, good wear resistance, high impact toughness, suitable for shock loads.",
      },

      { type: "h2", value: "2. Service Life Comparison" },
      {
        type: "paragraph",
        value:
          "In high-speed paper cutting applications, the lifespan of alloy blades is 5–0 times that of high-speed steel blades.",
      },
      {
        type: "paragraph",
        value:
          "High-speed steel blade: Under normal operating conditions, cutting mileage is approximately 10,000–0,000 metres. In the packaging industry, published service life benchmarks reach approximately 200,000 metres. HSS remains the most widely used solution in most packaging factories due to its lower initial cost and ease of regrinding.",
      },
      {
        type: "paragraph",
        value:
          "Alloy (carbide) blade: Cutting mileage can reach 50,000–00,000 metres. The service life of premium-grade alloy blades reaches 4+ million metres in optimised conditions. Strong wear resistance and sustained edge retention significantly reduce blade-change stoppages and improve overall equipment effectiveness.",
      },
      {
        type: "image",
        value: "/images/news/paper-cutting-blades-02.webp",
      },

      { type: "h2", value: "3. Cost Comparison" },
      {
        type: "paragraph",
        value:
          "The unit price of alloy blades is approximately 10 times that of high-speed steel blades — the primary reason many buyers hesitate. However, total cost of ownership tells a different story.",
      },
      {
        type: "callout",
        value:
          "TOTAL COST BREAKDOWN — Single purchase cost: Alloy blade HIGH (~10× HSS) | HSS blade LOW. Replacement & regrind frequency: Alloy LOW | HSS HIGH. Downtime loss: Alloy LOW | HSS HIGH. Long-term comprehensive cost: Alloy LOWER | HSS HIGHER.",
      },
      {
        type: "paragraph",
        value:
          "For high-speed paper cutters running continuous production with full order books, the value generated by the downtime saved by alloy blades can easily cover the initial price difference. In the long run, alloy blades are often the more economical choice.",
      },
      {
        type: "image",
        value: "/images/news/paper-cutting-blades-03.webp",
      },

      { type: "h2", value: "4. How to Choose the Right Blade" },
      {
        type: "paragraph",
        value:
          "24-hour continuous production — Alloy blade. Long service life, minimal blade changes, low downtime losses, and the lowest overall cost per metre cut.",
      },
      {
        type: "paragraph",
        value:
          "Small batch sizes or multiple substrate varieties — High-speed steel blade. Low initial investment, simpler regrinding workflow, and high operational flexibility.",
      },
      {
        type: "paragraph",
        value:
          "Cutting high-ash-content paper, art paper, or corrugated board — Alloy blade. Abrasive substrates accelerate HSS edge passivation quickly; carbide wear resistance is essential to maintain cut quality.",
      },
      {
        type: "paragraph",
        value:
          "Older equipment with insufficient precision — High-speed steel blade. Carbide is brittle; edge chipping is likely if machine alignment or clamping precision is below standard. HSS toughness provides greater tolerance for equipment variability.",
      },
      {
        type: "callout",
        value:
          "SELECTION PRINCIPLE: If your paper cutter is high-precision and running at full capacity, alloy blades are the wiser long-term investment. For older equipment or variable operating conditions, high-speed steel offers greater safety margin and lower risk.",
      },

      { type: "h2", value: "5. Summary" },
      {
        type: "paragraph",
        value:
          "Alloy blade: High hardness, extreme wear resistance, long service life — suited to continuous production and demanding substrates. Initial investment is high, but long-term comprehensive cost is lower.",
      },
      {
        type: "paragraph",
        value:
          "High-speed steel blade: Affordable, good toughness, can be repeatedly reground — suited to small batches or equipment with average precision. Replacement frequency is higher, and long-term comprehensive cost exceeds that of carbide over the same cutting volume.",
      },
      {
        type: "paragraph",
        value:
          "The right selection depends on your equipment condition, production scale, and substrate. For professional material selection advice or a custom blade solution for your paper cutter, contact the [Sureay engineering team](/contact) — we supply both [paper cutting blades](/products/paper-cutting-blades) in HSS and carbide grades, with CMM dimensional reports in every shipment.",
      },
      {
        type: "paragraph",
        value:
          "Everything above applies to straight guillotine cutting. If your line slits rather than guillotines — converting rolls of tissue, kraft, or coated paper — the same D2-versus-carbide tradeoff shows up in a different blade format; see our [paper slitter knives](/products/rotary-slitter-knives-paper) page for matched shear-pair clearance data.",
      },
    ],
  },
  {
    id: "blade-manufacturing-process",
    tag: "TECHNICAL GUIDE",
    date: "29.APR.2026",
    title:
      "From steel to finished products: understanding the entire manufacturing process of mechanical blades",
    excerpt:
      "A high-quality mechanical blade requires multiple precision processes from raw steel to finished product. Sureay breaks down the entire standard manufacturing process step by step — helping you understand exactly how our quality is built, and how to evaluate the true capability of any blade supplier.",
    image: "/images/news/laser-cutting.webp",
    readTime: "6 MIN",
    seoTitle: "Industrial Blade Manufacturing Process Guide",
    metaDescription:
      "The complete manufacturing process of industrial blades — raw material inspection, heat treatment, precision grinding & QC — by Sureay engineers.",
    keywords:
      "blade manufacturing process, industrial blade production, heat treatment blades, precision grinding, HSS blade, Cr12MoV, blade quality control",
    relatedProductIds: [
      "rotary-slitter-knives",
      "paper-cutting-blades",
      "granulator-blades",
      "metal-shear-knives",
    ],
    content: [
      {
        type: "paragraph",
        value:
          "Behind every precision blade is a tightly controlled manufacturing chain. From the moment raw steel arrives at our facility to the moment a finished blade ships in VCI packaging, each step is governed by documented tolerances and inspection protocols. This article walks through the full process so you can see exactly where quality is built — and what to look for when evaluating suppliers.",
      },
      { type: "h2", value: "1. Raw material inspection" },
      {
        type: "paragraph",
        value:
          "Every production run begins with incoming material verification. Steel is checked for chemical composition, hardness, and surface condition before it enters the production line. Common materials include high-speed steel (HSS grades M2, M42), alloy tool steels (Cr12MoV, D2, DC53), and tungsten carbide composites. Skipping this step is the most common cause of inconsistent blade performance across a batch.",
      },
      { type: "h2", value: "2. Cutting and rough machining" },
      {
        type: "paragraph",
        value:
          "Steel coils or plates are cut to blank shape by stamping, laser cutting, or cold sawing depending on profile complexity and material thickness. Tight dimensional control at this stage is critical — micro-cracks or edge burrs introduced here can propagate through heat treatment and compromise the finished blade. For complex profiles, preliminary shaping is completed before the blank enters the heat treatment furnace.",
      },
      { type: "image", value: "/images/news/slitting-knives-set.webp" },
      { type: "h2", value: "3. Heat treatment (core process)" },
      {
        type: "paragraph",
        value:
          "Heat treatment defines the functional hardness and toughness of the blade. The process involves controlled austenitizing, quenching, and one or more tempering cycles to achieve the target hardness range — typically HRC 58–5 for HSS and tool steels, and HRC 89+ for tungsten carbide grades. Temperature uniformity across the load must be held to ±5 °C; deviation causes hardness gradients and warpage that cannot be corrected downstream.",
      },
      {
        type: "callout",
        value:
          "Quenching achieves maximum hardness through rapid cooling. Tempering follows immediately to relieve internal stress and restore toughness — preventing brittle fracture in service. Both steps are equally critical; quench without temper produces a hard but fragile blade.",
      },
      { type: "h2", value: "4. Precision grinding" },
      {
        type: "paragraph",
        value:
          "After heat treatment, the blade is ground to final geometry on surface grinders, cylindrical grinders, or CNC profile grinding centres. Flatness, parallelism, and thickness are controlled at the micron level. The quality of the ground surface directly determines cutting edge sharpness and service life — a blade with grinding chatter marks or heat checks will fail well before its theoretical wear limit.",
      },
      { type: "h2", value: "5. Precision machining and sharpening" },
      {
        type: "paragraph",
        value:
          "The cutting edge is ground to the specified bevel geometry — single-bevel, double-bevel, hollow-ground, or radius profile — depending on the application. Edge angle and symmetry control cutting resistance and edge retention. As a reference, guillotine blades for paper cutting typically use a bevel angle of 19°—3°. Final deburring and chamfering are carried out at this stage before inspection.",
      },
      { type: "image", value: "/images/news/slitting-blades-series.webp" },
      { type: "h2", value: "6. Testing and quality control" },
      {
        type: "paragraph",
        value:
          "Every blade is inspected for hardness, dimensional accuracy, and edge integrity. High-speed rotary blades — such as large circular slitter knives and log saw blades — additionally undergo dynamic balance testing to prevent vibration at operating speed. Non-conforming parts are quarantined and scrapped. Critical production batches ship with a full inspection report covering material certificate, hardness readings, and CMM dimensional data.",
      },
      { type: "h2", value: "7. Surface treatment and rust prevention" },
      {
        type: "paragraph",
        value:
          "Finished blades are cleaned, degreased, and treated against corrosion. Treatment options include rust-preventive oil, phosphating, PVD coating (TiN, TiAlN), or chrome plating depending on the application environment. For export shipments, we use vapour-phase corrosion inhibitor (VCI) packaging as standard — particularly important for ocean freight where humidity and salt air present a real corrosion risk.",
      },
      { type: "h2", value: "8. Packaging and shipping" },
      {
        type: "paragraph",
        value:
          "Blades are individually wrapped or set-packed, labelled with material grade, dimensions, hardness, and batch number for full traceability. Export cartons are reinforced to prevent collision damage in transit, and storage requirements are marked on the outer packaging. Each shipment includes a packing list and, where required, a material test certificate and inspection report.",
      },
      { type: "h2", value: "Conclusion: why the process matters" },
      {
        type: "paragraph",
        value:
          "A rigorous manufacturing process delivers three things: consistency across mass production batches, extended service life through optimised heat treatment and grinding (wear resistance improvements of 30–00% over uncontrolled processes are common), and full traceability from steel coil to finished product so any issue can be isolated and resolved quickly.",
      },
      {
        type: "callout",
        value:
          "Process flow: Steel — Cutting — Heat treatment — Rough grinding — Finish grinding — Edge sharpening — Inspection — Rust prevention — Packaging — Shipment",
      },
      { type: "h2", value: "Why choose Sureay?" },
      {
        type: "paragraph",
        value:
          "Sureay controls the full manufacturing chain in-house — from heat treatment furnaces to CNC profile grinding — without outsourcing critical processes. Our testing equipment includes hardness testers, optical projectors, and coordinate measuring machines, with material traceability maintained for every batch. With over 20 years focused exclusively on industrial blades, we serve the paper, recycling, metal processing, and food industries worldwide. If you have specific blade requirements or technical questions, contact us for full drawing-to-delivery technical cooperation.",
      },
    ],
  },

  {
    id: "coil-slitting-line-maintenance-guide",
    tag: "TECHNICAL GUIDE",
    date: "07.MAY.2026",
    title: "The complete guide to coil slitting line maintenance",
    excerpt:
      "Most coil slitting line breakdowns are preventable. This guide covers daily operator checks, slitter knife and shear blade care, alignment, lubrication, and building a preventive maintenance schedule to maximize uptime.",
    image: "/images/news/coil-slitting-line.webp",
    readTime: "7 MIN",
    seoTitle: "Complete Guide to Coil Slitting Line Maintenance",
    metaDescription:
      "Prevent coil slitting line downtime with daily operator checks, slitter knife maintenance, shear blade care & a preventive maintenance schedule.",
    keywords:
      "coil slitting line maintenance, slitter knife maintenance, guillotine shear blade care, circular slitter knives, preventive maintenance, industrial blade maintenance",
    relatedProductIds: ["metal-coil-slitting-knives", "guillotine-shear-blades"],
    content: [
      {
        type: "paragraph",
        value:
          "Unplanned downtime on a coil slitting line doesn't just halt production — it bleeds money. The good news? Most breakdowns are preventable with consistent maintenance.",
      },

      { type: "h2", value: "Know Your Line" },
      {
        type: "paragraph",
        value:
          "A typical slitting line includes the uncoiler, slitter head, tensioning system, recoiler, and guiding equipment. Weakness in any one component stresses the others, so maintenance must cover the full system.",
      },
      {
        type: "image",
        value: "/images/news/coil-slitting-line.webp",
      },

      { type: "h2", value: "Daily Operator Checks" },
      {
        type: "paragraph",
        value:
          "A five-minute walkthrough each shift catches small problems early. Inspect blade edges for chips or buildup, verify lubrication levels, clear metal debris from the slitter head area, and confirm the coil is tracking straight. Listen for unusual sounds — grinding or vibration often signals bearing wear or misalignment before visible damage appears.",
      },

      { type: "h2", value: "Slitter Knife Maintenance" },
      {
        type: "paragraph",
        value:
          "Your [steel coil slitting knives](/products/metal-coil-slitting-knives) are the most critical factor in cut quality. Resharpen when you see uniform edge wear, but replace blades with localized chipping or deep nicks. Watch for edge rounding (increasing burr on strips), material buildup on blade faces, and uneven wear patterns. Store blades vertically in slotted racks with rust-preventive oil — never stack them without separators.",
      },
      {
        type: "image",
        value:
          "/images/products/rotary-slitter-knives/metal-slitter-knives-02.webp",
      },

      { type: "h2", value: "Shear Blade Care" },
      {
        type: "paragraph",
        value:
          "[Guillotine shear blades](/products/guillotine-shear-blades) are often overlooked but equally important. Keep clearance properly set (typically 4–10% of material thickness, depending on the alloy) and adjust when switching gauges. Most blades have four usable edges — rotate to the next edge before sending for resharpening to maximize blade life.",
      },
      {
        type: "image",
        value: "/images/news/guillotine-shear-blades.webp",
      },

      { type: "h2", value: "Tension, Alignment, and Lubrication" },
      {
        type: "paragraph",
        value:
          "Misalignment causes uneven cuts, width tolerance failures, and accelerated blade wear. Check entry and exit guides, inspect rubber spacers on the arbor, and verify tension roller surfaces monthly. For lubrication, follow manufacturer intervals — grease bearings weekly on high-production lines and monitor coolant concentration regularly. Avoid over-lubricating, which can cause overheating or contaminate strip surfaces.",
      },

      { type: "h2", value: "Build a Preventive Schedule" },
      {
        type: "paragraph",
        value:
          "Don't run equipment until it breaks. Log every blade set's install date, tonnage processed, and resharpening cycles. This data helps you predict replacements before failure. Schedule weekly greasing, monthly alignment checks, and quarterly blade assessments.",
      },

      { type: "h2", value: "Better Tooling, Less Maintenance" },
      {
        type: "paragraph",
        value:
          "Precision-engineered tooling holds its edge longer and reduces stress across your entire line. At Sureay Machinery, our [steel coil slitting knives](/products/metal-coil-slitting-knives) and [guillotine shear blades](/products/guillotine-shear-blades) are built for zero-burr performance and extended service life — so you spend less time maintaining and more time producing.",
      },
      {
        type: "callout",
        value:
          "[Contact us](/contact) to find the right tooling for your line.",
      },
    ],
  },

  {
    id: "metal-slitting-lines-installation-guide",
    tag: "TECHNICAL GUIDE",
    date: "18.MAY.2026",
    title:
      "Metal Slitting Lines: How To Install Them To Make Rotary Shear Blades 30% Longer",
    excerpt:
      "Blade wear on metal slitting lines is rarely a material problem — it is an installation problem. Sureay shares three precise installation tips that can extend rotary shear blade life by 30% or more.",
    image: "/images/news/metal-slitting-lines-01.webp",
    readTime: "5 MIN",
    seoTitle:
      "Metal Slitting Lines: 3 Installation Tips for 30% Longer Rotary Shear Blade Life | Sureay",
    metaDescription:
      "Set axial clearance, verify cutter shaft parallelism & apply correct bolt torque on metal slitting lines — 3 steps that extend blade life 30%.",
    keywords:
      "metal slitting lines, rotary shear blades, slitting blade installation, axial clearance slitting, cutter shaft parallelism, blade life extension, coil slitting installation",
    relatedProductIds: ["metal-coil-slitting-knives", "guillotine-shear-blades"],
    content: [
      {
        type: "paragraph",
        value:
          "On metal slitting lines, blade life comes down to two things: the material the blade is made from, and how precisely it is installed. Most customers who report rapid wear or frequent breakage are dealing with an installation problem — not a blade quality problem.",
      },
      {
        type: "paragraph",
        value:
          "SUREAY is sharing three installation tips that apply to any metal slitting line. Follow all three and you can realistically extend the service life of your [rotary shear blades](/products/metal-coil-slitting-knives) by 30% or more.",
      },
      { type: "image", value: "/images/news/metal-slitting-lines-01.webp" },
      { type: "h2", value: "Tip 1: Set the Correct Axial Clearance" },
      {
        type: "paragraph",
        value:
          "Axial clearance — the gap between the two mating rotary shear blades — is the single most influential installation parameter. Set it wrong and the blades will fail regardless of steel grade or surface treatment.",
      },
      {
        type: "paragraph",
        value:
          "The most common mistakes are adjusting clearance by feel or using a single fixed value across all material thicknesses. The correct approach is to calculate clearance as a percentage of sheet thickness — typically 8–12% — and verify it with a feeler gauge or dial indicator at multiple points along the cutter shaft.",
      },
      {
        type: "table",
        value: "",
        tableHeaders: ["Material Thickness", "Recommended Clearance"],
        tableRows: [
          ["≤ 1.5 mm (thin plate)", "0.03 – 0.08 mm"],
          ["1.5 – 4 mm (medium plate)", "0.08 – 0.15 mm"],
          ["> 4 mm (thick plate)", "0.15 – 0.25 mm"],
        ],
      },
      {
        type: "paragraph",
        value:
          "If clearance is too small, frictional heat builds at the blade face and the cutting edge chips. If clearance is too large, the slit edge becomes rough, burr height increases, and the blade dulls rapidly under the bending load.",
      },
      { type: "image", value: "/images/news/metal-slitting-lines-02.webp" },
      { type: "h2", value: "Tip 2: Verify Cutter Shaft Parallelism" },
      {
        type: "paragraph",
        value:
          "If the upper and lower cutter shafts are not parallel, the effective clearance varies across the cut width. One side of the blade set is underloaded while the other is overloaded — causing uneven wear, accelerated edge damage, and inconsistent slit width.",
      },
      {
        type: "paragraph",
        value:
          "Before installing the blades, measure the cutter shafts directly. Check runout at both ends of each shaft — error must be within 0.02 mm. Then verify shaft-to-shaft parallelism across the full working length using a dial indicator and straight edge — error must be within 0.05 mm total.",
      },
      {
        type: "paragraph",
        value:
          "Bearing wear and frame deformation accumulate over time and shift shaft geometry. Repeat this check every six months as part of a scheduled preventive maintenance cycle.",
      },
      { type: "image", value: "/images/news/metal-slitting-lines-03.webp" },
      { type: "h2", value: "Tip 3: Apply the Correct Bolt Torque" },
      {
        type: "paragraph",
        value:
          "Under-tightened blades micro-shift during rotation. Even a few microns of movement per cycle generates fretting wear at the mounting face and introduces runout that transfers to the cutting edge. Many failures attributed to blade brittleness are in fact caused by mounting instability.",
      },
      {
        type: "paragraph",
        value:
          "Use a calibrated torque wrench and apply the specified torque in two or three progressive steps. Ensure blade and shaft mating surfaces are clean — free of oil, burrs, and debris — before assembly. Use non-woven fabric and alcohol for the final wipe.",
      },
      {
        type: "table",
        value: "",
        tableHeaders: ["Bolt Size", "Required Torque"],
        tableRows: [
          ["M12", "70 – 90 N·m"],
          ["M16", "150 – 180 N·m"],
          ["M20", "250 – 300 N·m"],
        ],
      },
      { type: "h2", value: "Installation Checklist" },
      {
        type: "table",
        value: "",
        tableHeaders: ["Check Item", "Specification", "Method"],
        tableRows: [
          [
            "Axial clearance",
            "8–12% of material thickness",
            "Feeler gauge or dial indicator",
          ],
          ["Cutter shaft runout", "< 0.02 mm", "Dial indicator"],
          [
            "Cutter shaft parallelism",
            "< 0.05 mm (full length)",
            "Dial indicator + straight edge",
          ],
          [
            "Bolt torque (M12 / M16 / M20)",
            "70–90 / 150–180 / 250–300 N·m",
            "Torque wrench",
          ],
          [
            "Blade & shaft surface",
            "No oil stains, no burrs",
            "Non-woven fabric + alcohol",
          ],
        ],
      },
      {
        type: "callout",
        value:
          "Correct installation outperforms expensive blades every time. If your blades are wearing out quickly, start here — not with the blade specification sheet.",
      },
      { type: "h2", value: "Need Help With Your Slitting Line?" },
      {
        type: "paragraph",
        value:
          "If you are having problems with your metal slitting line, send us your drawings or photos and our engineers will give you a free technical assessment. SUREAY specialises in precision [rotary shear blades and metal coil slitting knives](/products/metal-coil-slitting-knives) for all major slitting line brands.",
      },
      {
        type: "paragraph",
        value:
          "Visit [www.sureay.com](https://www.sureay.com) · Email [lynn@sureay.com](mailto:lynn@sureay.com) · Call +86 180 0555 0657 · Connect on [LinkedIn](https://www.linkedin.com/in/lynn-shang-sureay) or [Facebook](https://www.facebook.com/share/1AF2JJxmzQ/)",
      },
    ],
  },

  {
    id: "shredder-blade-arrangement-energy-consumption",
    tag: "TECHNICAL GUIDE",
    date: "29.MAY.2026",
    title: "How Shredder Blade Arrangement Affects Energy Consumption",
    excerpt:
      "Shredder blade arrangement affects torque stability, material bite, blockage risk, and power consumption per ton. This guide explains how blade spacing, staggered layouts, and helical arrangements influence energy use and blade life in recycling lines.",
    image: "/images/news/shredder-blade-arrangement-hero.webp",
    readTime: "7 MIN",
    seoTitle:
      "How Shredder Blade Arrangement Affects Energy Consumption | Sureay",
    metaDescription:
      "Learn how shredder blade arrangement, spacing, and helical tooth layout affect energy consumption, torque stability, blockage risk, and blade life.",
    keywords:
      "shredder blade arrangement, shredder energy consumption, shredder blade spacing, shredder blade configuration, twin shaft shredder blades, recycling shredder blades",
    relatedProductIds: [
      "twin-shaft-blades-recycling",
      "twin-shaft-blades-battery",
      "granulator-blades",
    ],
    content: [
      {
        type: "paragraph",
        value:
          "In recycling and waste processing, shredders are often among the highest electricity consumers on the line. Operators usually look first at motor power, hydraulic pressure, or screen size, but the [twin shaft shredder blade](/products/twin-shaft-blades-recycling) arrangement has a direct influence on how smoothly the machine bites, shears, and discharges material.",
      },
      {
        type: "paragraph",
        value:
          "Blade spacing, hook timing, spacer width, and shaft overlap determine whether cutting load is distributed in a stable sequence or concentrated into repeated impact peaks. A well-arranged stack helps lower kWh per ton, reduce reverse cycles, and improve wear balance across the full cutter set.",
      },
      {
        type: "image",
        value: "/images/news/shredder-blade-arrangement-hero.webp",
      },
      {
        type: "h2",
        value: "Why Blade Arrangement Changes Power Consumption",
      },
      {
        type: "paragraph",
        value:
          "A shredder does not consume energy only when it cuts. It also consumes energy when the rotor pulls material into the chamber, compresses oversized feed, clears partially cut pieces, and overcomes friction between blades, spacers, shafts, and the material itself. Arrangement influences all of these energy paths.",
      },
      {
        type: "table",
        value: "",
        tableHeaders: [
          "Arrangement Factor",
          "What It Changes",
          "Energy Effect",
        ],
        tableRows: [
          [
            "Blade spacing",
            "Material bite and discharge path",
            "Too wide causes impact peaks; too tight increases friction",
          ],
          [
            "Tooth timing",
            "Whether teeth hit together or in sequence",
            "Sequenced engagement smooths torque demand",
          ],
          [
            "Spacer width",
            "Compression and material release",
            "Incorrect width raises blockage risk and wasted load",
          ],
          [
            "Overlap / clearance",
            "Shearing efficiency and side contact",
            "Poor settings convert motor load into heat instead of cutting",
          ],
        ],
      },
      {
        type: "paragraph",
        value:
          "When these factors are controlled, the motor runs in a steadier load band. When they are not, the machine shows current spikes, unstable throughput, frequent reversals, and localized blade damage.",
      },
      {
        type: "paragraph",
        value:
          "For operators evaluating [shredder blades and cutter inserts](/categories/shredder-blades), arrangement should be reviewed as a system question rather than a single-disc question. Blade thickness, hook profile, spacer stack, shaft timing, and heat treatment all work together.",
      },
      {
        type: "image",
        value: "/images/news/shredder-blades-550x180x50.webp",
      },
      {
        type: "h2",
        value: "Common Arrangement Types and Their Energy Behavior",
      },
      {
        type: "table",
        value: "",
        tableHeaders: [
          "Arrangement Type",
          "Cutting Behavior",
          "Energy Impact",
          "Best Fit",
        ],
        tableRows: [
          [
            "Wide spacing / large clearance",
            "Strong bite but intermittent cutting",
            "Higher torque peaks and repeated impact risk",
            "Bulky material that needs aggressive grabbing",
          ],
          [
            "Dense straight stack",
            "More continuous contact",
            "Stable when feed is smooth, but friction rises if too tight",
            "Thin plastic, film bundles, light waste",
          ],
          [
            "Staggered arrangement",
            "Adjacent teeth cut in sequence",
            "Lower load fluctuation and smoother motor demand",
            "General plastic recycling and mixed waste",
          ],
          [
            "Helical arrangement",
            "Teeth engage in a spiral progression",
            "Smoothest transition and lower vibration in suitable lines",
            "Continuous recycling lines targeting steady throughput",
          ],
        ],
      },
      {
        type: "paragraph",
        value:
          "The correct layout depends on material shape, toughness, bulk density, feed method, and target output size. The densest stack is not automatically the best choice if it creates unnecessary side friction or wrapping.",
      },
      {
        type: "image",
        value: "/images/news/shredder-blade-arrangement-patterns.webp",
      },
      {
        type: "h2",
        value: "How Blade Gap Influences Torque, Blockage, and Friction",
      },
      {
        type: "h3",
        value: "Excessive Gap",
      },
      {
        type: "paragraph",
        value:
          "When blade gap is too large, the stack may fail to grab material cleanly. Instead of controlled shearing, the machine repeatedly bends, impacts, and drags the feedstock. The result is unstable torque demand, poor bite, and more overload or reverse events.",
      },
      {
        type: "paragraph",
        value:
          "This condition is common when an open blade stack is used for film, hollow containers, low-density waste, or other feed that needs guided engagement rather than blunt impact.",
      },
      {
        type: "h3",
        value: "Insufficient Gap",
      },
      {
        type: "paragraph",
        value:
          "When the gap is too small, the material becomes over-compressed between adjacent discs. In that case, a larger share of the motor load is spent on rubbing and heat generation rather than useful cutting work. Operators often see higher chamber temperature, sticky residue, side wear, and elevated current even at partial load.",
      },
      {
        type: "callout",
        value:
          "Engineering Note: Both excessive and insufficient gap can increase energy consumption. The difference is where the energy is lost: impact and repeated reversal on one side, or friction and heat on the other.",
      },
      {
        type: "h2",
        value: "Staggered vs Helical Arrangement",
      },
      {
        type: "paragraph",
        value:
          "In a staggered arrangement, adjacent teeth are offset so multiple hooks do not strike the material at the same instant. This usually reduces sudden torque peaks and helps the motor stay closer to an efficient operating band.",
      },
      {
        type: "paragraph",
        value:
          "In a helical arrangement, tooth positions progress along the shaft in a spiral sequence. For suitable feedstocks, this produces smoother chamber loading, lower vibration, and more consistent discharge. However, helical layouts still need sufficient bite force, shaft strength, and blade toughness for thick or contaminated material streams.",
      },
      {
        type: "table",
        value: "",
        tableHeaders: [
          "Blade Arrangement",
          "Relative Energy Use",
          "Torque Stability",
          "Wear Pattern",
        ],
        tableRows: [
          [
            "Wide spacing / large clearance",
            "High",
            "Unstable",
            "Local impact wear",
          ],
          ["Dense straight stack", "Medium", "Moderate", "Possible side wear"],
          ["Staggered arrangement", "Lower", "Stable", "More even wear"],
          [
            "Helical arrangement",
            "Lower in suitable conditions",
            "Very stable",
            "Predictable wear distribution",
          ],
        ],
      },
      {
        type: "paragraph",
        value:
          "Field comparisons often show lower kWh per ton when tooth engagement is sequenced more smoothly, but the exact gain depends on feedstock, shaft speed, feed consistency, blade geometry, and how the measurement is taken. The practical lesson is straightforward: smoother engagement usually means less wasted energy.",
      },
      {
        type: "h2",
        value: "How to Diagnose an Existing Blade Stack",
      },
      {
        type: "paragraph",
        value:
          "Before replacing the whole machine, inspect the blade shaft as a system. Many energy problems can be diagnosed from spacer arrangement, tooth timing, and the location of wear or chipping. This is especially important on recycling lines processing variable feedstocks such as rigid plastics, film, light metal scrap, or battery modules.",
      },
      {
        type: "table",
        value: "",
        tableHeaders: ["Check Item", "What It Reveals"],
        tableRows: [
          [
            "Blade spacing",
            "Whether the material is being bitten cleanly or over-compressed",
          ],
          [
            "Tooth timing",
            "Whether the cutting load arrives as impact peaks or smooth sequence",
          ],
          [
            "Edge wear pattern",
            "Whether the load is distributed evenly across the stack",
          ],
          ["Side wear", "Whether friction is consuming unnecessary energy"],
          [
            "Current curve and reverse cycles",
            "Whether blockage or torque spikes are being triggered by the shaft layout",
          ],
          [
            "Output size variation",
            "Whether cutting remains consistent across the chamber width",
          ],
        ],
      },
      {
        type: "paragraph",
        value:
          "Useful input data includes material type, feed size, target output size, motor power, shaft speed, blade diameter, blade thickness, spacer width, and photos of worn edges. With that information, a blade manufacturer can judge whether the root cause is spacing, tooth profile, blade material, heat treatment, or general machine condition.",
      },
      {
        type: "image",
        value: "/images/news/shredder-energy-consumption-diagnosis.webp",
      },
      {
        type: "h2",
        value: "Recommended Priorities by Material Type",
      },
      {
        type: "table",
        value: "",
        tableHeaders: ["Material", "Main Challenge", "Arrangement Priority"],
        tableRows: [
          [
            "Plastic film",
            "Low density, wrapping, poor bite",
            "Controlled tooth engagement and anti-wrapping layout",
          ],
          [
            "PET bottles",
            "Hollow shape and bouncing feed",
            "Staggered or helical engagement for stable pulling",
          ],
          [
            "Rigid plastic",
            "Higher cutting force",
            "Balanced spacing with strong hook geometry",
          ],
          [
            "Light metal scrap",
            "Impact load and edge chipping",
            "Controlled clearance with tougher blade material",
          ],
          [
            "Battery recycling",
            "Mixed hard layers and safety-sensitive processing",
            "Application-specific shaft layout and high-toughness tooling",
          ],
        ],
      },
      {
        type: "paragraph",
        value:
          "If your line handles multiple streams, select the arrangement around the most difficult material rather than the easiest one. For example, a stack suitable for thin film may not remain efficient when the same line starts processing housings, runners, or battery pack scrap. In those cases, compare the cutter layout against your [plastic recycling blades](/plastic-industry), [battery recycling blades](/products/twin-shaft-blades-battery), and downstream granulation requirements such as [granulator blades](/products/granulator-blades).",
      },
      {
        type: "h2",
        value: "When a Redesign Is Worth Considering",
      },
      {
        type: "paragraph",
        value:
          "A blade stack redesign is worth reviewing when energy consumption per ton keeps rising, reverse cycles become frequent, output size remains inconsistent, operators have to reduce feed rate to avoid overload, or teeth chip in the same position repeatedly. Replacing blades with the same arrangement may only repeat the same failure mode.",
      },
      {
        type: "paragraph",
        value:
          "Sureay manufactures matched shredder blade and spacer sets for recycling applications, including [twin shaft recycling blades](/products/twin-shaft-blades-recycling) and application-specific tooling for plastic, metal, tire, and battery waste. Reviewing arrangement together with material grade and heat treatment usually produces a better result than changing only one variable.",
      },
      {
        type: "callout",
        value:
          "Need help diagnosing a shredder blade shaft? Send blade dimensions, spacer width, motor power, material type, output target, and photos of the worn stack. Sureay engineers can review whether the current arrangement is increasing energy consumption or shortening blade life.",
      },
    ],
  },
  {
    id: "paper-guillotine-knives-selection-maintenance-guide",
    tag: "TECHNICAL GUIDE",
    date: "03.JUN.2026",
    title:
      "How to Choose Paper Guillotine Knives for Clean, Square Cuts and Longer Blade Life",
    excerpt:
      "Blade metallurgy, bevel geometry, defect root causes, and maintenance scheduling for paper guillotine knives — a procurement guide for print finishing and converting operations.",
    image: "/images/news/paper-guillotine-knives-hero.webp",
    readTime: "9 MIN",
    seoTitle:
      "Paper Guillotine Knives: Selection, Bevel Angle and Maintenance Guide",
    metaDescription:
      "Technical guide to paper guillotine knife selection for print finishing & paper converting. Compare metallurgy, bevel angles & cut defects.",
    keywords:
      "paper guillotine knives, paper cutter blades, guillotine paper cutting knife, HSS paper cutting blade, carbide tipped paper knife, paper cutting blade maintenance, Polar replacement knife, Wohlenberg cutter blade, Perfecta guillotine blade",
    relatedProductIds: [
      "paper-cutting-blades",
      "rotary-slitter-knives-paper",
      "tissue-log-saw-blades",
    ],
    content: [
      {
        type: "paragraph",
        value:
          "Paper guillotine knives dictate the dimensional tolerance and edge quality of print finishing, bookbinding, and paper converting operations. The process requires a long, straight blade to penetrate a clamped substrate stack, demanding absolute squareness, clean separation, and cross-width repeatability.",
      },
      {
        type: "paragraph",
        value:
          "For procurement and production managers, cutting performance extends beyond simple sharpness. It is a multi-variable system governed by blade metallurgy, bevel geometry, heat treatment, grinding precision, machine guide tolerances, clamp pressure, and cutting stick degradation. A premium knife configured with an incorrect bevel or installed on worn equipment will fail. Precise technical specification and scheduled maintenance directly reduce material waste and mitigate cutter drive wear.",
      },
      {
        type: "h2",
        value: "Industrial Applications & Equipment Compatibility",
      },
      {
        type: "paragraph",
        value:
          "Industrial paper guillotine knives are deployed in commercial print finishing and label stock conversion, packaging production and heavy paperboard sectioning, bookbinding, stationery manufacturing, and coated or laminated specialty paper operations.",
      },
      {
        type: "h3",
        value: "Machine Compatibility",
      },
      {
        type: "paragraph",
        value:
          "Replacement blades must strictly match the dimensional and mounting tolerances of specific programmable cutter brands, including Polar, Wohlenberg, Perfecta, Schneider Senator, Challenge, Itoh, and Colter & Peterson. Dimensional deviations introduce alignment errors, safety risks, and accelerated machine guide wear. Required matching parameters include total length, width, and thickness profile; bolt hole or slot geometry and pitch; bevel orientation and counter-sink depth.",
      },
      {
        type: "paragraph",
        value:
          "Sureay engineers [replacement paper cutting blades](/products/paper-cutting-blades) to match these critical OEM configurations, ensuring reduced paper draw and consistent edge geometry across multiple regrind cycles.",
      },
      {
        type: "image",
        value: "/images/news/paper-guillotine-knife-cutting-stack.webp",
      },
      {
        type: "h2",
        value: "Physical Dynamics: Stack Stabilization Under Shear",
      },
      {
        type: "paragraph",
        value:
          "While the cutting stroke appears as a continuous downward slice, the micro-mechanics involve high compression and shear forces. Paper fibers compress under load, mineral coatings reduce friction coefficients between sheets, and laminated layers resist initial penetration.",
      },
      {
        type: "paragraph",
        value:
          "To maintain stack integrity, the knife requires optimal sharpness to lower penetration force, high yield strength to prevent micro-chipping, and precise flatness to cut evenly from the top sheet to the backing stick. Insufficient sharpness causes the blade to plow before cutting, inducing paper draw or stack skewing. Running a dull knife forces operators to over-compensate via excessive clamp pressure, accelerating wear on hydraulic systems, cutting sticks, and blade holders.",
      },
      {
        type: "h2",
        value: "Metallurgy Options & Selection Metrics",
      },
      {
        type: "h3",
        value: "Standard Tool Steel",
      },
      {
        type: "paragraph",
        value:
          "Economical composition optimized for low-volume runs or non-abrasive, low-density paper stocks. These blades allow rapid resharpening but exhibit low wear resistance when processing coated, high-caliper, or mineral-filled stocks.",
      },
      {
        type: "h3",
        value: "High-Speed Steel (HSS) Inlay Knives",
      },
      {
        type: "paragraph",
        value:
          "The standard choice for commercial print environments and high-output converting plants. The blade features a tough structural steel backing inlayed with a high-speed steel cutting edge (typically 18% Tungsten / M2 grade) to maximize wear resistance. HSS inserts retain edge geometry significantly longer than carbon steel under continuous high-speed cycling.",
      },
      {
        type: "h3",
        value: "TCT / Carbide Tipped Knives",
      },
      {
        type: "paragraph",
        value:
          "Tungsten Carbide Tipped (TCT) knives offer maximum run times between grinds when cutting highly abrasive materials such as mineral-coated paper, recycled boards, and heavy kraft. However, carbide's high hardness correlates with high brittleness — it exhibits low tolerance for mechanical shock, frame deflection, or improper installation. TCT requires rigid, stable machinery and specialized diamond-wheel sharpening setups.",
      },
      {
        type: "table",
        value: "",
        tableHeaders: [
          "Metric",
          "Standard Tool Steel",
          "HSS Inlay",
          "Carbide Tipped (TCT)",
        ],
        tableRows: [
          ["Abrasive Wear Resistance", "Low", "Moderate–High", "Maximum"],
          [
            "Shock / Impact Toughness",
            "High",
            "Moderate–High",
            "Low (Brittle)",
          ],
          [
            "Sharpening Complexity",
            "Low (Standard Wheels)",
            "Moderate",
            "High (Diamond Wheels Only)",
          ],
          [
            "Primary Cost Driver",
            "Low Initial Purchase",
            "Balanced Lifecycle Cost",
            "High Initial Investment",
          ],
        ],
      },
      {
        type: "callout",
        value:
          "Engineering Note: Evaluate knives on cost-per-clean-cut rather than initial purchase price. This equation factors in blade longevity, sharpening frequencies, machine downtime, substrate spoilage, and mechanical wear.",
      },
      {
        type: "image",
        value:
          "/images/news/paper-guillotine-knives-hss-carbide-inspection.webp",
      },
      {
        type: "h2",
        value: "Bevel Geometry Optimization",
      },
      {
        type: "paragraph",
        value:
          "The bevel angle defines the balance between penetration efficiency and edge durability. Acute bevels (19°–21°) reduce cutting resistance and are optimized for soft, lightweight, or low-density stocks. Obtuse bevels (22°–24°) provide a robust backing structure for the cutting edge, preventing micro-chipping when splitting dense, hard, or recycled substrates loaded with abrasive fillers.",
      },
      {
        type: "paragraph",
        value:
          "Bevel consistency across the entire linear length of the blade is critical. Linear angular variance alters cutting dynamics across the bed, causing one side of the stack to shear cleanly while the opposite side experiences tearing, sheet draw, or uncut bottom pages.",
      },
      {
        type: "h2",
        value: "Root Cause Analysis of Common Cutting Defects",
      },
      {
        type: "table",
        value: "",
        tableHeaders: ["Defect", "Root Cause"],
        tableRows: [
          [
            "Ragged or fuzzy edges",
            "Edge blunting, micro-fractures, or inappropriate metallurgy for abrasive coatings",
          ],
          [
            "Uncut bottom sheets",
            "Insufficient down-stroke depth, cutting stick valley, or blade body curvature — recalibrate height after every regrind",
          ],
          [
            "Paper draw / stack displacement",
            "High penetration resistance (dull edge), incorrect bevel for stack density, or failed hydraulic clamp pressure",
          ],
          [
            "Out-of-square / angled cuts",
            "Mechanical guide wear, backgauge misalignment, asymmetric clamp force, or lateral blade deflection",
          ],
          [
            "Edge chipping",
            "Impact with foreign inclusions (staples, wire), aggressive handling, or acute bevel on rigid high-density stocks",
          ],
        ],
      },
      {
        type: "h2",
        value: "Predictive Maintenance Protocols",
      },
      {
        type: "paragraph",
        value:
          "Waiting for visible product defects before replacing a knife induces hidden operational waste. Production environments should implement predictive change-out intervals tracked by cut count, operational shifts, or linear throughput tonnage.",
      },
      {
        type: "image",
        value: "/images/news/paper-guillotine-knives-set.webp",
      },
      {
        type: "callout",
        value:
          "Knife Removal Indicators: (1) Hydraulic drive pressure or motor amperage spikes during the stroke. (2) Edge quality deteriorates or micro-tears emerge on bottom sheets. (3) Increase in paper dust and trim debris accumulation around the bed. (4) Frequent operator adjustment is needed to maintain nominal tolerances.",
      },
      {
        type: "paragraph",
        value:
          "Cutting sticks must be rotated and replaced on a parallel schedule. A grooved or distorted stick deprives the bottom sheet of the rigid counter-pressure necessary for clean separation, mimicking the symptoms of a dull knife. The knife, stick, and clamp function as an integrated trim system.",
      },
      {
        type: "h2",
        value: "Sharpening & Industrial Handling Best Practices",
      },
      {
        type: "paragraph",
        value:
          "Due to high mass and extreme sharpness, industrial knives require rigid safety protocols. Storage must utilize dedicated wooden protective cases, transport must deploy mechanical lifting fixtures, and installation must be restricted to certified maintenance technicians. The cutting edge must never contact metallic surfaces or alternative tooling.",
      },
      {
        type: "paragraph",
        value:
          "Regrinding must be outsourced to qualified industrial knife grinding specialists. The process must maintain OEM bevel profiles, execute precise linear tolerances, and deploy high-volume coolant delivery to prevent localized thermal spikes. Overheating during the grind alters the heat-treatment temper, creating localized soft spots or micro-cracks that permanently degrade blade life. Following each regrind, record the remaining overall blade height — knives must be retired before their height drops below the safe mechanical limits dictated by the machine manufacturer.",
      },
      {
        type: "h2",
        value: "Technical Specifications Required for Procurement",
      },
      {
        type: "paragraph",
        value:
          "To ensure exact fitment, provide the following parameters when ordering replacement knives: machine manufacturer brand, exact model number, and year; blade dimensions (length, width, thickness, total weight); mounting interface (number of holes/slots, center-to-center pitch, thread and countersink specifications); application data including primary substrates, maximum stack height, current defect modes, and target grind cycles; and geometry requirements — desired bevel angle, secondary bevel specs, and metallurgy grade (Standard, HSS, or TCT).",
      },
      {
        type: "h2",
        value: "Consultation & Replacement Knife Engineering",
      },
      {
        type: "paragraph",
        value:
          "Industrial cutting efficiency depends on the alignment of blade metallurgy, geometric profile, and maintenance execution. Implementing the correct technical specifications minimizes make-ready adjustments, prevents substrate waste, maximizes uptime, and isolates expensive cutter components from high mechanical shock loads.",
      },
      {
        type: "callout",
        value:
          "If your production line is experiencing persistent ragged edges, sheet draw, or accelerated blade degradation, Sureay can audit your application. Provide your machine model, blade blueprints, and substrate parameters, and our engineering team will calculate an optimized [replacement knife specification](/products/paper-cutting-blades).",
      },
    ],
  },
  {
    id: "corrugated-slitter-scorer-blades",
    tag: "TECHNICAL GUIDE",
    date: "09.JUN.2026",
    title:
      "How Corrugated Slitter Scorer Blades Improve Board Edge Quality and Box Plant Efficiency",
    excerpt:
      "In corrugated box production, slitter scorer blades set the tone for every downstream step. Learn how to select the right blade material and geometry, maintain tooling, and cut dust, cracked scores, and downtime in your box plant.",
    image: "/images/news/corrugated-slitter-knives.webp",
    readTime: "8 MIN",
    seoTitle: "Corrugated Slitter Scorer Blades for Clean Board Edges | Sureay",
    metaDescription:
      "Learn how to select and maintain corrugated slitter scorer blades to cut dust, cracked scores, ragged edges, downtime, and waste in box plants.",
    keywords:
      "corrugated slitter scorer blades, corrugated slitter knives, slitter scorer blades, corrugated board cutting, box plant blades, corrugated scoring tools, tungsten carbide slitter blades, corrugated dust reduction",
    relatedProductIds: ["rotary-slitter-knives-paper", "paper-cutting-blades"],
    content: [
      {
        type: "paragraph",
        value:
          "In corrugated box production, the slitter scorer section sets the tone for everything downstream — printing, folding, gluing, die cutting, and final box quality. When slitter blades and scoring tools are correctly selected and well maintained, board leaves the line with clean edges, accurate widths, stable scores, and minimal dust. When those same tools are worn, misaligned, or poorly matched to the board grade, every step that follows becomes harder to control.",
      },
      {
        type: "paragraph",
        value:
          "Corrugated slitter scorer blades may look like simple circular knives, but their performance depends on blade material, edge geometry, hardness, machine alignment, scoring pressure, board composition, and line speed working together. For any box plant trying to cut waste and improve uptime, blade selection is not a minor maintenance task. It is a production quality decision.",
      },
      {
        type: "image",
        value: "/images/news/corrugated-slitter-knives.webp",
      },
      {
        type: "h2",
        value: "Why Slitter Scorer Blade Quality Matters",
      },
      {
        type: "paragraph",
        value:
          "Corrugated board is a layered material. It can be single-wall, double-wall, or triple-wall, with different flute profiles, recycled or kraft liner, coated surfaces, and varying moisture levels. Each of these factors changes how the board responds to slitting and scoring.",
      },
      {
        type: "paragraph",
        value:
          "A sharp, stable slitter blade separates the board cleanly without crushing the edge. That delivers square blanks, stable stacking, tighter print registration, and more accurate folding.",
      },
      {
        type: "paragraph",
        value:
          "A worn or unsuitable blade does the opposite. It produces edge fuzz, heavy dust, delamination, crushed liners, uneven slit width, and a poor finished appearance. These defects may not stop the corrugator on the spot, but they surface later — in flexo folder gluers, die cutters, laminators, and packing lines.",
      },
      {
        type: "paragraph",
        value:
          "Scoring deserves the same attention. Too much scoring pressure and the board cracks during folding; too little and the fold becomes inconsistent. If the slitter and scorer tools are not properly matched, a blank can pass inspection at the corrugator yet fail at box forming.",
      },
      {
        type: "h2",
        value: "Common Problems Caused by Poor Blade Condition",
      },
      {
        type: "paragraph",
        value:
          "The most visible defect is a **ragged board edge**, usually traced to a dull blade, incorrect overlap, insufficient side clearance, machine vibration, or contamination on the cutting edge.",
      },
      {
        type: "paragraph",
        value:
          "**Excessive dust** is the next most common issue. Dust degrades print quality, increases cleaning frequency, contaminates equipment, and dulls the appearance of finished boxes. It typically rises when the blade crushes fibers instead of cutting them.",
      },
      {
        type: "paragraph",
        value:
          "**Cracked scores** appear when the scoring profile, pressure, or board moisture is out of control. Recycled liners and dry board are especially prone to cracking under excessive scoring pressure.",
      },
      {
        type: "paragraph",
        value:
          "**Edge delamination** happens when the blade pulls or tears the board layers instead of shearing them cleanly. The root cause may be blade sharpness, weak board bonding, knife geometry, or line speed.",
      },
      {
        type: "paragraph",
        value:
          "**Frequent blade replacement** is itself a warning sign — often that the blade material does not suit the board grade, that the machine has runout or vibration, or that sharpening quality is inconsistent.",
      },
      {
        type: "h2",
        value: "Blade Material Options for Corrugated Slitting",
      },
      {
        type: "paragraph",
        value:
          "Material selection should reflect board grade, line speed, expected blade life, and sharpening strategy.",
      },
      {
        type: "table",
        value: "",
        tableHeaders: ["Material", "Best Fit", "Strengths", "Watch Points"],
        tableRows: [
          [
            "Tool steel",
            "Standard corrugated applications",
            "Cost-efficient, easy to resharpen",
            "Wears faster on abrasive recycled board",
          ],
          [
            "High-speed steel (HSS)",
            "Higher line speeds, frequent blade changes",
            "Better wear and heat resistance than standard steels",
            "Higher cost than basic tool steel",
          ],
          [
            "Tungsten carbide",
            "Demanding production, long runs",
            "Holds sharp edge through long campaigns, low variation",
            "Less tolerant of impact and misalignment; requires careful handling",
          ],
        ],
      },
      {
        type: "paragraph",
        value:
          "For most box plants, the right answer is not the most expensive blade. It is the blade that delivers the lowest total cost per square meter of board produced — accounting for blade life, downtime, waste, sharpening cost, and product quality together.",
      },
      {
        type: "h2",
        value: "Edge Geometry and Tolerances",
      },
      {
        type: "paragraph",
        value:
          "Blade geometry governs cutting force, dust generation, edge smoothness, and durability. A sharper edge lowers cutting pressure and improves edge cleanliness, but it can wear faster and is more vulnerable to damage in abrasive recycled board. A stronger bevel improves durability for heavy grades and double-wall corrugated, but it requires more cutting force.",
      },
      {
        type: "paragraph",
        value:
          "Dimensional accuracy is critical. Outer diameter, inner diameter, thickness, parallelism, flatness, and concentricity all affect performance. At high corrugator speeds, even small errors create vibration, heat, uneven wear, and inconsistent edges.",
      },
      {
        type: "paragraph",
        value:
          "For slitter scorer systems, machine compatibility is essential. Before ordering, confirm the machine model, blade dimensions, mounting style, rotation direction, and whether the blade must meet an OEM specification.",
      },
      {
        type: "image",
        value: "/images/news/corrugated-slitter-knives-set.webp",
      },
      {
        type: "h2",
        value: "Scoring Tool Compatibility",
      },
      {
        type: "paragraph",
        value:
          "Slitting and scoring should be treated as one process, not two separate maintenance items. A clean slit edge is only valuable if the score line also folds correctly.",
      },
      {
        type: "paragraph",
        value:
          "Scoring wheels must match board thickness, flute type, folding requirement, and final box design. The wrong scoring profile can crush the board, crack the liner, or leave weak folds. Operators should check score depth, alignment, pressure, and consistency across the full web — unevenly worn scoring tools cause blanks to fold differently from one side to the other.",
      },
      {
        type: "paragraph",
        value:
          "When a plant changes board grade, liner type, or flute profile, the scoring setup usually needs to change with it. Running the same scorer pressure for every board grade is one of the most common causes of cracking and inconsistent folding.",
      },
      {
        type: "h2",
        value: "Maintenance Practices That Extend Blade Life",
      },
      {
        type: "paragraph",
        value:
          "Inspect regularly — watch for chipped edges, uneven wear, residue buildup, discoloration, vibration marks, and any change in cut quality. Keep tooling clean: paper dust, adhesive residue, coating particles, and starch build up around slitting sections, raising friction and hiding early signs of blade damage.",
      },
      {
        type: "callout",
        value:
          "Checklist: Control the sharpening process — poor sharpening overheats the edge, alters the bevel, reduces diameter unevenly, or leaves micro-chipping. Always check a resharpened blade for balance, runout, and edge finish before returning it to production. Handle carbide and precision-ground blades in protective packaging, kept apart from other tools.",
      },
      {
        type: "paragraph",
        value:
          "Replace on schedule, not on failure. Track blade life by board grade, production meters, shift, machine, and defect history — the data sharpens both purchasing and maintenance decisions.",
      },
      {
        type: "image",
        value: "/images/news/corrugator-line.webp",
      },
      {
        type: "h2",
        value: "What Buyers Should Tell a Blade Supplier",
      },
      {
        type: "paragraph",
        value:
          "To specify corrugated slitter scorer blades correctly, give the supplier more than basic dimensions. Useful details include machine brand and model (plus any blade drawing), outer diameter, inner diameter, thickness and bevel type, the material currently in use, line speed, board grades and flute types, the defects you are seeing, your expected blade life, and your sharpening process.",
      },
      {
        type: "paragraph",
        value:
          "Be specific about the failure mode — dust, edge crush, cracking, short blade life, or vibration. Once a supplier understands the real problem, it can often recommend a change in material, edge geometry, tolerance, or surface finish. For OEM replacement blades, samples or drawings are especially valuable; for performance improvement projects, photos of defects and worn blades help pinpoint the root cause.",
      },
      {
        type: "h2",
        value: "How Sureay Supports Corrugated Cutting Applications",
      },
      {
        type: "paragraph",
        value:
          "Sureay supplies industrial slitting knives and custom cutting tools for demanding converting applications, including corrugated board production. For slitter scorer systems, Sureay manufactures precision circular slitter blades to customer drawings, samples, or machine requirements.",
      },
      {
        type: "paragraph",
        value:
          "Depending on the application, Sureay supports tool steel, high-speed steel, carbide, and fully custom blade specifications engineered for clean cutting, stable dimensions, and long service life. For plants struggling with dust, ragged edges, cracked scores, or frequent blade changes, Sureay can review the current blade design and recommend a practical, better-performing replacement.",
      },
      {
        type: "callout",
        value:
          "If your corrugator is producing dust, rough edges, cracked scores, or inconsistent blanks, Sureay can evaluate your blade drawings, machine model, board grade, and specific cutting problem to recommend the right [corrugated slitter scorer blades](/contact). Contact Sureay for custom corrugated slitter knives, scorer tooling support, and OEM-fit industrial blade solutions.",
      },
    ],
  },
  {
    id: "sureay-manufacturing-facility-capabilities",
    tag: "COMPANY NEWS",
    date: "15.JUN.2026",
    title:
      "Inside Sureay's Factory: A Look at the Machinery Behind Every Precision Blade",
    excerpt:
      "From CNC lathes and NIDEK machining centers to ULMAKE cylindrical grinders, DK7745 wire EDM machines, and in-house heat treatment — a photo tour of the equipment Sureay uses to produce industrial blades for 50+ countries.",
    image: "/images/about/factory-cnc-workshop.png",
    readTime: "4 MIN",
    seoTitle:
      "Inside Sureay's Blade Factory: CNC Machining, Grinding & EDM Equipment | Sureay",
    metaDescription:
      "Photo tour of Sureay's blade manufacturing equipment — NIDEK VMC machining centers, ULMAKE CNC grinders, wire EDM machines & heat treatment furnaces.",
    keywords:
      "industrial blade manufacturer, CNC blade machining, ULMAKE cylindrical grinder, wire EDM blade cutting, NIDEK VMC machining center, blade heat treatment, OEM industrial blades, Sureay factory equipment",
    relatedProductIds: [
      "twin-shaft-blades-recycling",
      "granulator-blades",
      "rotary-slitter-knives",
    ],
    content: [
      {
        type: "paragraph",
        value:
          "When buyers ask what sets Sureay blades apart, the answer is equipment depth and process control. Every stage of production — turning, milling, grinding, EDM cutting, heat treatment — is performed in-house at our 15,000 m² Ma'anshan facility. No subcontracting, no blind spots. This article walks through the actual machines on our factory floor.",
      },
      {
        type: "h2",
        value: "CNC Turning: The Starting Point for Circular Blades",
      },
      {
        type: "image",
        value: "/images/news/sureay-cnc-lathes.jpg",
      },
      {
        type: "paragraph",
        value:
          "Our CNC lathe workshop handles the rough turning of circular and disc blades — slitter knives, log saw blades, granulator rotors — from raw bar stock or forgings. Multiple CNC lathes run simultaneously, maintaining consistent outer diameter and bore concentricity before the part moves to grinding. Geometry is programmed and locked at this stage, eliminating operator variation across repeat orders.",
      },
      {
        type: "h2",
        value: "CNC Vertical Machining Centers: Complex Profiles and Features",
      },
      {
        type: "image",
        value: "/images/news/sureay-nidek-vmc.jpg",
      },
      {
        type: "paragraph",
        value:
          "Our NIDEK VMC-L vertical machining centers handle milling, drilling, tapping, and contouring on blade bodies that require complex 3D features. Shredder blade tooth profiles, bolt hole patterns, and custom mounting geometries are all produced here. The machines are equipped with automatic tool changers and run unattended on longer production batches.",
      },
      {
        type: "image",
        value: "/images/news/sureay-cnc-machining-center.jpg",
      },
      {
        type: "paragraph",
        value:
          "A second CNC machining center handles medium-format blade work, including face milling of shear blade contact surfaces and profile milling for custom OEM configurations. Both machining centers feed the grinding department after roughing is complete.",
      },
      {
        type: "h2",
        value: "CNC Grinding: Where Tolerances Are Finalized",
      },
      {
        type: "image",
        value: "/images/news/sureay-ulmake-cnc-grinder.jpg",
      },
      {
        type: "paragraph",
        value:
          "The ULMAKE 3MK2020 CNC cylindrical grinder is one of our primary finishing machines for circular blades. It grinds outer diameters, bores, and bevels to dimensional tolerances of ±0.001 mm with submicron positional feedback. [Slitter knives](/products/rotary-slitter-knives) and log saw blades that require tight runout and concentricity specifications pass through this machine before final inspection.",
      },
      {
        type: "image",
        value: "/images/news/sureay-cylindrical-grinder.png",
      },
      {
        type: "paragraph",
        value:
          "Additional cylindrical grinders handle high-volume grinding of standard disc blades and shredder rotor shafts. Surface grinders in the same department finish flat faces on shear blades and guillotine knives, achieving surface finishes to Ra ≤ 0.02 µm where the application demands it.",
      },
      {
        type: "h2",
        value: "Wire EDM: Precision Profiles That Grinding Cannot Reach",
      },
      {
        type: "image",
        value: "/images/news/sureay-wire-edm-workshop.jpg",
      },
      {
        type: "paragraph",
        value:
          "Our DK7745 wire EDM workshop runs multiple machines in parallel. Wire EDM cuts complex internal profiles, keyways, claw geometries, and tooth forms on fully hardened steel — features that cannot be produced by conventional milling or grinding after heat treatment. Typical cutting accuracy is ±0.003 mm, which is essential for shredder blade tooth geometry and the tight bore fits required on rotor-mounted knives.",
      },
      {
        type: "paragraph",
        value:
          "Running several EDM machines simultaneously means that custom and non-standard blade profiles do not create bottlenecks. Each machine can hold a different program, so [granulator blades](/products/granulator-blades), [shear blades](/products/guillotine-shear-blades), and specialty profiles run concurrently.",
      },
      {
        type: "h2",
        value: "Raw Material Cutting: MESUN MS-400 Band Saw",
      },
      {
        type: "image",
        value: "/images/news/sureay-mesun-bandsaw.jpg",
      },
      {
        type: "paragraph",
        value:
          "The MESUN MS-400 automatic band saw handles the first operation in the blade lifecycle: cutting raw bar stock, plate, and forging billets to length. Precise cut length and squareness at this stage reduces material waste and ensures consistent blanks enter the machining workflow. The machine runs with coolant flood to maintain cut quality on high-alloy tool steels including D2, M2, and SKD-11.",
      },
      {
        type: "h2",
        value: "Heat Treatment: Hardness Is Built In, Not Added On",
      },
      {
        type: "image",
        value: "/images/news/sureay-heat-treatment-furnace.jpg",
      },
      {
        type: "paragraph",
        value:
          "In-house heat treatment gives Sureay direct control over the most critical variable in blade performance: hardness. Our facility runs both box resistance furnaces for standard alloy steels and vacuum heat treatment furnaces for grades that require a clean, oxide-free atmosphere — such as M2 HSS, M35, and powder-metallurgy steels. Furnace temperature is calibrated and logged for each batch. This is followed by double-temper cycles to relieve internal stress before the part enters finish grinding.",
      },
      {
        type: "paragraph",
        value:
          "Cryogenic treatment at −196 °C is applied to grades where maximum wear resistance is specified — transforming retained austenite and achieving a more uniform carbide distribution through the blade cross-section. The result is consistent hardness across the full cutting edge, not just the surface. Every finished blade is 100% Rockwell-tested before dispatch.",
      },
      {
        type: "h2",
        value: "What In-House Equipment Means for Your Order",
      },
      {
        type: "table",
        value: "",
        tableHeaders: ["Capability", "Equipment", "What It Delivers"],
        tableRows: [
          [
            "CNC turning",
            "CNC lathes",
            "Consistent OD/bore geometry on circular blades",
          ],
          [
            "CNC milling",
            "NIDEK VMC-L + CNC machining center",
            "Complex profiles, tooth forms, bolt patterns",
          ],
          [
            "CNC grinding",
            "ULMAKE 3MK2020 + cylindrical grinders",
            "±0.001 mm tolerance, Ra ≤ 0.02 µm finish",
          ],
          [
            "Wire EDM",
            "DK7745 (multiple machines)",
            "±0.003 mm on hardened steel, keyways, claws",
          ],
          [
            "Material cutting",
            "MESUN MS-400 band saw",
            "Accurate blanks from bar stock and plate",
          ],
          [
            "Heat treatment",
            "Box resistance + vacuum furnaces + cryogenic",
            "Calibrated hardness, stress-relieved, 100% HRC tested",
          ],
        ],
      },
      {
        type: "paragraph",
        value:
          "Because every operation is under one roof, there are no third-party delays between roughing, heat treatment, and finish grinding. Lead times for production orders are typically 15–25 business days. Sample orders ship in 7–10 business days.",
      },
      {
        type: "callout",
        value:
          "We welcome factory audits from qualified buyers — the equipment is here to inspect. [Contact us](/contact) to arrange a visit, request a product quotation, or discuss a custom blade specification.",
      },
    ],
  },
  {
    id: "granulator-rotor-bed-knife-configuration",
    tag: "TECHNICAL GUIDE",
    date: "09.JUL.2026",
    title:
      "Rotor Knives vs. Bed Knives: How Granulator Knife Configuration Determines Cutting Performance",
    excerpt:
      "Same steel, same bevel angle, different regrind. Rotor knife count, bed knife arrangement, and clearance decide particle size and fines as much as alloy selection does.",
    image: "/images/news/granulator-rotor-bed-knife-pair-hero.webp",
    readTime: "4 MIN",
    seoTitle: "Rotor vs Bed Knives: Granulator Configuration Guide | Sureay",
    metaDescription:
      "Rotor knife count, bed knife number, and knife gap set particle size and fines as much as steel grade. A configuration guide with a shear-events table.",
    keywords:
      "granulator rotor knives, granulator bed knives, fly knife stator knife, granulator knife configuration, open rotor closed rotor granulator, plastic granulator blade arrangement, bed knife clearance",
    relatedProductIds: ["granulator-blades"],
    keyFacts: {
      intro:
        "Rotor knives are the moving blades bolted to the spinning shaft. Bed knives are fixed to the chamber wall. Every cut happens between the two, and how many of each you run — plus the gap between them — sets how many times material gets sheared per revolution.",
      bullets: [
        "Rotor speed: 250–600 RPM depending on rotor diameter and duty",
        "Rotor knife count: 2, 3, or 4 on most industrial machines",
        "Bed knives: 1 or 2 — a second one doubles shear events without adding a rotor knife",
        "Sureay grinding tolerance: ±0.02mm bolt-hole position, ≤0.05mm face flatness",
      ],
    },
    content: [
      {
        type: "paragraph",
        value:
          "Two granulators running identical D2 rotor knives at the same 40° bevel angle can still turn out noticeably different regrind — one clean and uniform, the other full of oversize flake and fines. The difference usually isn't the steel. It's the knife configuration: how many rotor knives are mounted, how many bed knives they shear against, and how the two are arranged relative to each other.",
      },
      {
        type: "paragraph",
        value:
          "Alloy and bevel angle — the variables covered on our [granulator blades](/products/granulator-blades) product page — set how cleanly a single cut shears. Configuration sets how many times material gets sheared per revolution, and that number shapes particle size distribution just as much as edge geometry does. It's the half of the selection decision that rarely makes it onto a spec sheet.",
      },
      {
        type: "h2",
        value:
          "What do rotor knives do, and how many should a granulator have?",
      },
      {
        type: "paragraph",
        value:
          "The rotor carries the moving knives, often called fly knives, bolted around a shaft that spins at roughly 250–600 RPM depending on rotor diameter and duty. Most industrial rotors run two, three, or four knives. Two-knife rotors keep peak torque low and are common on smaller beside-the-press units processing clean runners and sprues. Three- and four-knife rotors cut more frequently per revolution, producing finer, more uniform regrind — at the cost of higher peak load and more edges to inspect at every knife change.",
      },
      {
        type: "paragraph",
        value:
          "Arrangement matters as much as count. Knives mounted straight and parallel to the shaft strike the bed knife along their full length at once — a sudden, high-impact hit that spikes noise and torque. Knives mounted on a helix contact the bed knife progressively along their length, turning that single hard strike into a rolling shear. The result is a quieter cut, lower peak torque, and less shock loading on bearings and drive, which is why higher-knife-count rotors on continuous-duty lines are almost always helical rather than straight.",
      },
      {
        type: "paragraph",
        value:
          "Straight versus helical is the simple version. In practice, rotor knife arrangement breaks down into five configurations, and Sureay grinds all five to OEM drawing:",
      },
      {
        type: "table",
        value: "",
        tableHeaders: ["Arrangement", "How It Cuts", "Typical Application"],
        tableRows: [
          [
            "Straight (inline)",
            "Full-length edge strikes the bed knife all at once",
            "Simple profiles, low-speed or intermittent duty",
          ],
          [
            "Angled rotor, straight bed knife",
            "Angled rotor edge meets a straight bed knife progressively along its length",
            "General-purpose granulation — the most common industrial setup",
          ],
          [
            "Double-angle (V / herringbone)",
            "Paired opposing angles cut progressively while balancing axial thrust",
            "Higher-speed rotors where a single angle would push the rotor sideways",
          ],
          [
            "Crossed-shear",
            "Rotor and bed knife edges cross at an angle, shearing scissor-style at the crossing point",
            "Tough, fibrous, or stringy scrap that resists a straight chop",
          ],
          [
            "Segmented helical",
            "Short helical segments staggered around the rotor approximate a continuous helix on a simpler rotor body",
            "Continuous-duty recycling lines wanting helical-quality quiet cutting without a full-length twisted blade",
          ],
        ],
      },
      {
        type: "image",
        value: "/images/news/granulator-rotor-fly-knives.webp",
      },
      {
        type: "paragraph",
        value:
          "Rotor body design matters alongside knife count. Open rotors leave the space between knife mounts hollow, so air moves through the chamber and carries heat out — the usual choice for thin-wall film, sheet and thermoformed scrap that softens and sticks when it warms up. Closed rotors fill that space with a solid body, adding mass and flywheel effect for thick-wall parts and purgings that need momentum to get through the cut. The knife count conversation is the same either way; the rotor body decides whether your process is fighting heat or fighting impact load.",
      },
      {
        type: "h2",
        value: "How many bed knives does a granulator need?",
      },
      {
        type: "image",
        value: "/images/news/granulator-bed-knives.webp",
      },
      {
        type: "paragraph",
        value:
          "Bed knives, also called stator or counter knives, don't move, but their number and placement still change the outcome. A single bed knife gives the rotor one shear point per pass. Mounting a bed knife on each side of the cutting chamber doubles the shear events per revolution without adding a single rotor knife: a cheaper way to raise cutting frequency than adding more rotor blades, which is why many recycling-duty granulators run dual bed knives even behind a simple two- or three-knife rotor.",
      },
      {
        type: "paragraph",
        value:
          "Bed knife mounts are also where clearance gets set. Most designs use adjustable mounting so the rotor-to-bed gap can be tuned as knives wear or get reground, instead of replacing the whole set. That adjustability only pays off if the knives hold tight geometric tolerance to begin with — Sureay grinds bolt-hole position to ±0.02mm and face flatness to ≤0.05mm specifically so a reground bed knife drops back in at the same clearance, not a wider one.",
      },
      {
        type: "paragraph",
        value:
          "Typical rotor-to-bed-knife clearance runs 0.10–0.30mm: the tight end of that range for soft, thin-wall film and fine-flake work, the wide end for thicker, more rigid scrap where a little extra clearance protects the edge from shock loading. That number isn't fixed once it's dialed in, either — a granulator's rotor typically runs warmer than its chamber wall once the machine reaches steady operation, so a clearance set cold can close by roughly 0.02–0.05mm at running temperature. The spec on a drawing is a cold-set target, not the running value.",
      },
      {
        type: "h2",
        value: "How does knife configuration affect particle size and fines?",
      },
      {
        type: "table",
        value: "",
        tableHeaders: [
          "Configuration",
          "Shear Events / Revolution",
          "Typical Duty",
        ],
        tableRows: [
          [
            "2 rotor knives, 1 bed knife",
            "2",
            "Small beside-the-press units, clean runners and sprues",
          ],
          [
            "3 rotor knives, 1 bed knife",
            "3",
            "General-purpose central granulation",
          ],
          [
            "3 rotor knives, 2 bed knives",
            "6",
            "High-throughput recycling lines targeting finer regrind",
          ],
          [
            "4 rotor knives, 2 bed knives",
            "8",
            "Continuous-duty PET/PP lines needing a tight particle-size band",
          ],
        ],
      },
      {
        type: "callout",
        value:
          "Not sure which row your machine sits in? The rotor knife count is stamped or visible through the inspection hatch on most machines — count the mounts, then count the bed knives. Send us both numbers with your granulator model and we'll tell you whether the configuration matches the particle size you're targeting.",
      },
      {
        type: "paragraph",
        value:
          "One thing configuration does not do on its own: set the maximum particle size. That's the screen. Material stays in the cutting chamber until it is small enough to pass through the perforated screen, so screen hole diameter puts a hard ceiling on how large a piece can leave the machine.",
      },
      {
        type: "paragraph",
        value:
          "What configuration controls is everything below that ceiling — the distribution. A coarse two-knife rotor behind a 6mm screen will still pass 6mm particles, but it gets there with fewer, harder cuts, so the output skews toward flake at the top of the range with a long tail of fines from repeated impact. A four-knife rotor with dual bed knives behind the same 6mm screen shears the material more times before it fits through, which tightens the band and cuts the fines fraction. Same screen, same nominal particle size, different regrind.",
      },
      {
        type: "paragraph",
        value:
          "So the two get specified together: pick the screen for the size ceiling your downstream process needs, then pick the knife configuration for how tightly you need the distribution held under it.",
      },
      {
        type: "paragraph",
        value:
          "More shear events per revolution isn't automatically better. A configuration sized for fine PET flake will choke on thick-wall HDPE drums it was never built for, and a coarse two-knife setup will never hit a tight particle-size spec no matter how sharp the edge. The right count follows feed geometry and target output, not throughput alone.",
      },
      {
        type: "h2",
        value:
          "Should you reorder the same knife, or change the configuration?",
      },
      {
        type: "paragraph",
        value:
          "When a rotor or bed knife wears out, it's tempting to reorder the same part number. That's fine if the process hasn't changed. But if particle size has been drifting, fines have crept up, or the feedstock has changed, it's worth checking whether knife count or arrangement should move too, not just the steel grade. We reverse-engineer rotor and bed knife configurations directly from Cumberland, Herbold, Rapid, and Conair OEM drawings across our full [granulator blades range](/products/granulator-blades), so a configuration change doesn't mean settling for an off-the-shelf compromise.",
      },
      {
        type: "h2",
        value: "Granulator knife configuration FAQ",
      },
      {
        type: "faq",
        value: "",
        faqItems: [
          {
            question:
              "What is the difference between a rotor knife and a bed knife?",
            answer:
              "Rotor knives (also called fly knives) bolt to the spinning rotor and move; bed knives (also called stator or counter knives) are fixed to the cutting chamber wall. Material is sheared in the gap between the two, so a granulator needs both.",
          },
          {
            question: "How many rotor knives should a granulator have?",
            answer:
              "Most industrial rotors run two, three, or four. Two-knife rotors keep peak torque low and suit small beside-the-press units on clean runners and sprues; three- and four-knife rotors cut more often per revolution for finer, more uniform regrind, at the cost of higher peak load and more edges to inspect.",
          },
          {
            question:
              "Do two bed knives make a granulator cut better than one?",
            answer:
              "Two bed knives double the shear events per revolution without adding a single rotor knife, which is usually a cheaper way to raise cutting frequency than adding rotor blades. It suits recycling duty targeting finer regrind; it does not help if the feed is already passing the screen easily.",
          },
          {
            question:
              "Does knife configuration or screen size control particle size?",
            answer:
              "The screen sets the maximum — material cannot leave the chamber until it passes the perforated screen. Knife configuration controls the distribution under that ceiling: more shear events per revolution tightens the particle-size band and reduces the fines fraction at the same screen size.",
          },
          {
            question:
              "Can knives from a different configuration fit my existing granulator?",
            answer:
              "Changing knife count or arrangement usually means changing the rotor seats or bed knife mounts, not just the blades. Send your granulator make and model with a photo of the current rotor and bed knife layout and we'll confirm what your machine will accept.",
          },
          {
            question:
              "What is the typical clearance between rotor and bed knives?",
            answer:
              "Rotor-to-bed-knife clearance typically runs 0.10–0.30mm — tighter for soft, thin-wall film and fine-flake work, wider for rigid scrap where extra clearance protects the edge from shock loading. Because the rotor runs warmer than the chamber wall in operation, a clearance set cold can close by roughly 0.02–0.05mm at steady temperature, so the drawing spec is always a cold-set target, not the running value.",
          },
        ],
      },
      {
        type: "callout",
        value:
          "Send us your granulator model and a photo of the current rotor and bed knife layout. We'll confirm whether your knife count and clearance are matched to your target particle size, or recommend a configuration change alongside the right steel grade. [Talk to our engineering team](/contact).",
      },
    ],
  },
  {
    id: "twin-shaft-shredder-blades-brazil-shipment",
    tag: "COMPANY NEWS",
    date: "30.JUL.2026",
    title:
      "Twin-Shaft Shredder Blades Shipped to a Plastics Recycling Plant in Brazil",
    excerpt:
      "A twin-shaft shredder rotor set — D2 hook blades, cryogenic-treated and wire-EDM bored — has been crated for a plastics recycling plant outside São Paulo, along with the welded rotor housing it ships inside.",
    image: "/images/news/twin-shaft-shredder-rotor-brazil-01.webp",
    readTime: "3 MIN",
    seoTitle:
      "Twin-Shaft Shredder Blades Shipped to a Brazil Plastics Recycler | Sureay",
    metaDescription:
      "Sureay twin-shaft shredder rotor blades and housing shipped to a plastics recycling plant in Brazil — D2 hook geometry, cryogenic treatment, wire-EDM bores.",
    keywords:
      "twin shaft shredder blades, shredder blades Brazil, plastic recycling shredder blades export, shredder rotor housing, D2 shredder blades",
    relatedProductIds: [
      "twin-shaft-blades-recycling",
      "single-shaft-shredder-blades",
    ],
    content: [
      {
        type: "image",
        value: "/images/news/twin-shaft-shredder-rotor-brazil-01.webp",
      },
      {
        type: "paragraph",
        value:
          "Two rotor shafts sat on the workshop floor last week, teeth interlocked like gears that never quite touch — because they're not supposed to. That's the whole point of a twin-shaft shredder: the two rows of hook blades pass within a fraction of a millimeter of each other, shearing whatever's caught between them instead of crushing it. This particular set, bound for a plastics recycling plant outside São Paulo, will spend the next several years reducing baled HDPE drums and mixed rigid plastic scrap into a feed size their downstream granulator can handle.",
      },
      {
        type: "paragraph",
        value:
          "Brazil's post-consumer plastics recycling sector has been buying more of this kind of equipment lately, and shredder blades are usually the first component to wear out — long before the gearbox or the drive motor. A plant running two shifts a day on abrasive, sand-contaminated bales can go through a blade set in under a year if the steel isn't matched to the feedstock.",
      },
      {
        type: "h2",
        value: "Why the Hook Geometry Matters as Much as the Steel Grade",
      },
      {
        type: "image",
        value: "/images/news/twin-shaft-shredder-rotor-brazil-02.webp",
      },
      {
        type: "paragraph",
        value:
          "These blades were cut from D2 tool steel, vacuum-hardened to HRC 55–62 and taken through a deep cryogenic soak at −196°C to convert retained austenite into stable martensite. That gets you wear resistance. But the failure mode plants actually complain about — hook fracture at the root radius — is a geometry problem, not a hardness problem. Every hook on a [twin shaft shredder blade](/products/twin-shaft-blades-recycling) has to survive a torque spike every time it grabs an oversized chunk, and if the root radius is too tight, the stress concentrates exactly where you don't want it. FEA-modeled root profiles spread that load across a wider arc instead of letting it pile up at one point.",
      },
      {
        type: "paragraph",
        value:
          "The stacked-disc layout in the photos — a dozen or more claw discs keyed onto each shaft — is deliberate too. Narrower discs mean the shredder can process a wider range of particle sizes without swapping the whole rotor, and if one disc chips, the operator replaces that disc instead of pulling the entire shaft.",
      },
      {
        type: "h2",
        value: "Packing Steel for a Six-Week Sea Voyage",
      },
      {
        type: "image",
        value: "/images/news/shredder-housing-assembly-brazil.webp",
      },
      {
        type: "paragraph",
        value:
          "Before crating, every blade got a coat of anti-corrosion oil — the amber-bronze tint on the teeth isn't a coating defect, it's protection. Santos-bound cargo typically spends four to six weeks at sea, much of it in a container swinging between condensing humidity and salt air, and bare tool steel will show surface rust in that window if it isn't dressed first. The rotor shafts ship separately from the welded housing box shown above because crating them as loose components rather than a bolted-up unit cuts both freight volume and the risk of transit damage to the precision bores.",
      },
      {
        type: "paragraph",
        value:
          "Bore fit is the other thing that doesn't survive a rough shipment well. These rotors use wire-EDM-cut hexagonal bores for a zero-backlash fit on the drive shaft; a fit that's even slightly loose will hammer itself into an oval within weeks under shredder loading. It's a small tolerance to get right on a part that's about to cross an ocean, but it's the difference between a rotor that runs its full service life and one that's back on a boat in six months.",
      },
      {
        type: "callout",
        value:
          "For smaller lines or single-rotor machines, the [Single Shaft Rotor Inserts](/products/single-shaft-shredder-blades) do the same job with a lighter footprint. [Talk to our engineering team](/contact) about matching blade material and rotor configuration to your feedstock before your next order ships.",
      },
    ],
  },
];

export const SORTED_DISPATCHES = sortDispatchesByDate(ALL_DISPATCHES);

const DISPATCH_AUTHOR_BY_ID: Record<string, DispatchAuthor> = {
  [industrialBladeCatalogArticle.id]: "lynn",
  [wearPartsLaunchArticle.id]: "Amelia",
  [industrialBladeManufacturersArticle.id]: "Eric",
  [sicomaPolandShipmentArticle.id]: "lynn",
  "concrete-mixer-liner-material-ni-hard-vs-high-chrome":
    "Sureay Machinery Technology",
  "concrete-mixer-wear-parts": "Eric",
  "concrete-mixing-plant-parts-complete-guide": "Xu Zhengnan",
  "shredder-screen-hole-size-vs-blade-configuration": "Eric",
  "rotary-slitter-knives-overspeed-ratio": "Eric",
  "paper-straw-blade-adhesive-pickup": "Eric",
  "concrete-mixing-plant-parts-reorder-guide": "Eric",
  "groove-bottom-knives-vs-spacer-stacks": "lynn",
  "cutter-compactor-blade-film-vs-flake-wear": "Eric",
  "nonwoven-log-saw-blade-corrosion": "Eric",
  "tire-shredder-blade-wear-steel-cord": "Eric",
  "circular-knife-types": "Eric",
  "sureay-manufacturing-facility-capabilities": "lynn",
  "nonwoven-slitter-knives-guide": "Eric",
  "blade-manufacturing-process": "lynn",
  "custom-metal-shear-blades-batch-production": "lynn",
  "facility-expansion-phase-iii": "lynn",
  "k-show-2024-recycling-knives": "lynn",
  "iso-9001-recertification-2024": "lynn",
  "d2-vs-skd11-vs-tungsten-carbide": "Eric",
  "shredder-metallurgy-maximizes-recycling-yields": "Eric",
  "high-hardness-metal-shear-guide": "Eric",
  "cryogenic-treatment-alloy-blades": "Eric",
  "tin-vs-chrome-coating": "Eric",
  "log-saw-blade-bevel-angles": "Eric",
  "melt-filter-scraper-blade-daily-maintenance-checklist": "Eric",
  "alloy-vs-hss-paper-cutter-blades": "Eric",
  "coil-slitting-line-maintenance-guide": "Eric",
  "metal-slitting-lines-installation-guide": "lynn",
  "paper-guillotine-knives-selection-maintenance-guide": "Eric",
  "corrugated-slitter-scorer-blades": "Eric",
};

// ── Helper Functions ──────────────────────────────────────────────────────────

export function getDispatchAuthor(id: string): DispatchAuthor {
  return DISPATCH_AUTHOR_BY_ID[id] ?? "Eric";
}

export function getDispatchAuthorInfo(id: string): DispatchAuthorInfo {
  return DISPATCH_AUTHOR_INFO[getDispatchAuthor(id)];
}

/** All non-featured dispatches, for the archive grid. */
export function getAllDispatches(): DispatchArticle[] {
  return SORTED_DISPATCHES.filter(d => !d.isFeatured);
}

/** The single featured dispatch (first one flagged, or first in list). */
export function getFeaturedDispatch(): DispatchArticle {
  return ALL_DISPATCHES.find(d => d.isFeatured) ?? ALL_DISPATCHES[0];
}

/** Look up any dispatch by ID (including featured). */
export function getDispatchById(id: string): DispatchArticle | undefined {
  return ALL_DISPATCHES.find(d => d.id === id);
}

/** Returns the previous and next dispatches relative to `currentId`.
 *  Traverses the full list (featured + archive), wrapping at boundaries. */
export function getAdjacentDispatches(currentId: string): {
  prev: DispatchArticle | null;
  next: DispatchArticle | null;
} {
  const idx = SORTED_DISPATCHES.findIndex(d => d.id === currentId);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? SORTED_DISPATCHES[idx - 1] : null,
    next:
      idx < SORTED_DISPATCHES.length - 1 ? SORTED_DISPATCHES[idx + 1] : null,
  };
}
