import type { DispatchArticle, NewsContent } from "./news";

const slug = "industrial-blades-product-catalog-overview";
const directory = `/images/news/${slug}`;

function catalogImage(name: string) {
  const path = `${directory}/${name}`;
  return {
    imageSrcSet: [480, 768, 1152, 1752]
      .map(width => `${path}-${width}w.webp ${width}w`)
      .join(", "),
    imageWidth: 1752,
    imageHeight: 2336,
    image: `${path}-1752w.webp`,
  };
}

function catalogPage(
  name: string,
  imageAlt: string,
  imageCaption: string
): NewsContent {
  const { image, ...dimensions } = catalogImage(name);
  return { type: "image", value: image, ...dimensions, imageAlt, imageCaption };
}

export const industrialBladeCatalogArticle: DispatchArticle = {
  id: slug,
  tag: "TECHNICAL GUIDE",
  date: "15.DEC.2026",
  title:
    "Sureay Machinery Industrial Blades & Knives: Product Catalog Overview",
  seoTitle:
    "Industrial Blades & Knives Product Catalog Overview | Sureay Machinery",
  exactSeoTitle: true,
  metaDescription:
    "Explore Sureay Machinery's industrial blades catalog covering slitter knives, shredder blades, metal shears, granulator knives, and custom OEM profiles. ISO 9001:2015.",
  excerpt:
    "Need longer blade life? Here’s how I use your cutting conditions and wear photos to recommend a replacement.",
  ...catalogImage("cover"),
  imageLayout: "catalog",
  imageAlt:
    "Sureay Machinery Industrial Blades and Knives catalog cover showing a shredder cutter, slitting rings and straight blades",
  readTime: "6 MIN",
  relatedProductIds: [
    "twin-shaft-blades-recycling",
    "tungsten-carbide-slitter-knives",
    "granulator-blades",
    "tissue-log-saw-blades",
    "three-knife-trimmer-blades",
    "paper-cutting-blades",
    "groove-bottom-knives",
    "rotary-slitter-knives",
    "rotary-slitter-knives-paper",
    "metal-shear-knives",
    "single-shaft-shredder-blades",
    "nonwoven-slitter-knives",
    "bottom-grooved-anvil-knives",
    "scrap-chopper-blades",
    "special-shaped-blades",
  ],
  content: [
    {
      type: "paragraph",
      value:
        "“Can you make a blade that lasts longer?” When a customer asks me that, I start with the conditions on their line. What material are you cutting, on which machine and at what speed? How long does the blade give you a clean cut before you have to change it?",
    },
    {
      type: "paragraph",
      value:
        "I also ask for two photos. A picture of the whole blade shows me where the wear occurs. A magnified photo of the worn area helps me see whether the edge has rounded off evenly or chipped in one spot. That distinction can change which material or bevel I recommend.",
    },
    {
      type: "paragraph",
      value:
        "I’m Lynn, International Sales Manager at [Sureay Machinery](/about). Our factory has about 20 years of experience manufacturing industrial blades. We can produce [standard-size blades](/products) quickly. For [custom blades](/custom), we work from your drawing or sample to match the dimensions and shape you need.",
    },
    {
      type: "paragraph",
      value:
        "Use the three catalog pages below to find the blade closest to yours. If you’re unsure which one to order, I’ll review your operating conditions and wear photos with our engineers so we can recommend a material and edge profile for your application.",
    },
    {
      type: "h2",
      value: "1. Shredding, Trimming & Slitting — What I Check for Fit",
    },
    catalogPage(
      "shredding-trimming-slitting",
      "A twin-shaft shredder blade with a hexagonal bore, trimmer and guillotine blades, grooved bottom knives and circular slitters",
      "The bore, mounting holes and groove spacing I check first."
    ),
    {
      type: "paragraph",
      value:
        "For a repeat order, I like a drawing with the mounting face clearly marked. Two knives can have the same overall dimensions and still put the cutting edge in different places. Here’s where I’d look on each drawing.",
    },
    {
      type: "list",
      value: "",
      items: [
        "**[Twin-Shaft Shredder Blades](/products/twin-shaft-blades-recycling) (Ø150–450 mm).** For plastics and mixed waste, I check the hook count and the dimension across the flats of the hexagonal bore. If you’re replacing a full set, send the layout for both shafts so I can check the cutter and spacer sequence.",
        "**[Three-Knife Trimmer Blades](/products/three-knife-trimmer-blades) (392–585 mm) and [Paper Guillotine Knives](/products/paper-cutting-blades) (450–2050 mm).** On a book trimmer, I want the front and side positions marked separately. On a paper cutter, I check the hole pitch and which face carries the countersinks before we confirm the bevel.",
        "**[Multi-Groove Bottom Knives](/products/groove-bottom-knives).** I pay particular attention to the distance from the locating face to the first groove. Even with the right pitch, every cutting position can be off if that first dimension is wrong.",
        "**[Circular Slitter Knives](/categories/slitter-knives).** For [film and tape slitting](/products/rotary-slitter-knives), I ask whether you see a stretched edge or adhesive buildup. For [paper slitting](/products/rotary-slitter-knives-paper), I want to know where dust first appears. A photo of the cut edge helps me judge whether to review the bevel or the way the top and bottom knives meet.",
      ],
    },
    {
      type: "h2",
      value: "2. What Do You Need Your Next Blade to Do Better?",
    },
    catalogPage(
      "carbide-shearing-tissue",
      "A tungsten carbide slitter disc, a pair of alligator shear blades, a tissue log saw blade and four indexable single-shaft shredder inserts",
      "Your production target guides the choice of blade material."
    ),
    {
      type: "paragraph",
      value:
        "Suppose the slit edge starts to look rough halfway through a roll of abrasive film. You need a clean cut all the way to the end without stopping to change the knife. If the edge is wearing down gradually, I’d suggest testing carbide against your current knife. Compare how many meters of usable film you get per edge and what you spend on blades per meter.",
    },
    {
      type: "paragraph",
      value:
        "If your scrap shear chips a blade when you cut thicker sections, your priority may be to finish a shift without an unplanned stop. I’d review the scrap grade, section thickness and magnified photos of the damage with you before recommending a tougher steel or a change to the bevel.",
    },
    {
      type: "list",
      value: "",
      items: [
        "**[Tungsten Carbide Slitter Knives](/products/tungsten-carbide-slitter-knives) (thin profiles, OD 20–300 mm).** For filled films, laminates and coated foils, I compare your current carbide grade with YG6, YG6X, YG8 and YG10X options at 89.5–92.5 HRA. If thickness controls the spacing of your knife stack, I can quote diamond grinding to ±0.002 mm.",
        "**[Alligator Shear Blades](/products/metal-shear-knives) (320–508 mm).** Tell me the heaviest scrap section you cut on a normal shift. That carries more weight in my choice of S1, 6CrW2Si or H13 than the knife length. Mark the moving upper position, the fixed lower position or the pair on your request.",
        "**[Tissue Log Saw Blades](/products/tissue-log-saw-blades) (Ø610–1000 mm).** If you send a reground disc, please mark the original diameter separately. I check the bore and drive-pin pattern before we discuss D2, Cr12MoV or M2 HSS. For tissue and kitchen towels, I’d review the mirror finish (Ra ≤ 0.2 µm) before adding hard chrome, PTFE or TiN to the quote.",
        "**[Single-Shaft Shredder Rotor Knives](/products/single-shaft-shredder-blades) (34–80 mm).** If your current set grips the material well and gives you consistent throughput, I’d keep the same flat, concave, V-groove or crown face. Send photos of both sides so I can check the bolt seat too. Our four-way indexable inserts come in DC53, D2, Cr12MoV or 42CrMo, with a target hardness of 58–62 HRC.",
      ],
    },
    {
      type: "h2",
      value: "3. What I Need When the Drawing Is Incomplete",
    },
    catalogPage(
      "nonwoven-granulation-custom",
      "Nonwoven slitter knives with anvil rings, a plastic granulator knife, scrap chopper blades and custom serrated and notched profiles",
      "A worn sample can help me identify the mounting features."
    ),
    {
      type: "paragraph",
      value:
        "A worn sample is useful, especially if the original supplier’s drawing is missing. I’m comfortable working from the mounting holes and seating faces when they’re intact. I’m much more cautious about copying an edge that’s been ground back several times.",
    },
    {
      type: "list",
      value: "",
      items: [
        "**[Nonwoven Slitter Knives](/products/nonwoven-slitter-knives) (OD 60–300 mm).** For spunbond PP, meltblown or SMS webs, I’d like a side view so I can tell whether the disc is dished or flat. If you use a [grooved anvil ring](/products/bottom-grooved-anvil-knives), include the groove profile and confirm whether the bore is H7. I’ll review M2 HSS, D2, 52100 and carbide options with you.",
        "**[Plastic Granulator Knives](/products/granulator-blades) (90–1178 mm).** Please label the rotor and bed positions on your photos. I check the hole pitch on each before quoting a matched set in D2, SKD-11, DC53 or Cr12MoV (58–62 HRC). It also helps to know whether you’re processing PET, PVC, PP or HDPE.",
        "**[Scrap Chopper Blades](/products/scrap-chopper-blades) (100–400 mm).** On a coil line, I ask for the width of the edge trim as well as the strip thickness. With the steel, aluminum or copper grade in hand, we can compare S7 or H13 steel knives (54–58 HRC) with carbide-inlaid S7.",
        "**[Custom Profile Blades](/products/special-shaped-blades) (MOQ 1 pc).** For a serrated, notched or stepped edge, the dimension I’d mark first is the distance from the mounting face to the cutting edge. Send a DXF, DWG, STEP or PDF drawing, or a sample for CMM inspection. I recommend starting with one piece if we need to reconstruct a worn profile. First articles typically ship 5–15 working days after drawing approval.",
      ],
    },
    {
      type: "h2",
      value: "Quick-Reference Specification Matrix",
    },
    {
      type: "table",
      value: "",
      tableHeaders: [
        "Blade Category",
        "Standard Size Range",
        "Typical Materials",
        "Primary Applications",
      ],
      tableRows: [
        [
          "[Tungsten Carbide Slitter Knives](/products/tungsten-carbide-slitter-knives)",
          "OD 20–300 mm (thin profiles)",
          "YG6 / YG6X / YG8 / YG10X",
          "Abrasive film, laminates, coated foil",
        ],
        [
          "[Nonwoven Slitter Knives](/products/nonwoven-slitter-knives)",
          "OD 60–300 mm",
          "M2 HSS, D2, Carbide, 52100",
          "Spunbond PP, meltblown, SMS/SMMS",
        ],
        [
          "[Tissue Log Saw Blades](/products/tissue-log-saw-blades)",
          "Ø610–1000 mm",
          "D2, Cr12MoV, M2 HSS",
          "Toilet tissue, kitchen towel rolls",
        ],
        [
          "[Twin-Shaft Shredder Blades](/products/twin-shaft-blades-recycling)",
          "Ø150–450 mm",
          "Alloy Tool Steel",
          "General recycling, plastics, waste",
        ],
        [
          "[Single-Shaft Rotor Knives](/products/single-shaft-shredder-blades)",
          "34–80 mm",
          "DC53, D2, Cr12MoV, 42CrMo",
          "Pipes, purgings, pallets, MSW",
        ],
        [
          "[Plastic Granulator Knives](/products/granulator-blades)",
          "90–1178 mm",
          "D2, SKD-11, DC53, Cr12MoV",
          "PET, PVC, PP, HDPE regrind",
        ],
        [
          "[Alligator Shear Blades](/products/metal-shear-knives)",
          "320–508 mm",
          "S1, 6CrW2Si, H13",
          "Scrap metal shearing",
        ],
        [
          "[Scrap Chopper Blades](/products/scrap-chopper-blades)",
          "100–400 mm",
          "S7, H13, Carbide-inlaid S7",
          "Metal coil edge-trim chopping",
        ],
        [
          "[Custom Profile Blades](/products/special-shaped-blades)",
          "Made to drawing",
          "D2, H13, PM-HSS, Carbide",
          "OEM non-standard & special shapes",
        ],
      ],
    },
    {
      type: "h2",
      value: "What I Want to See on Your Inspection Report",
    },
    {
      type: "paragraph",
      value:
        "If you’ve had trouble keeping slit widths consistent, I’d like you to mark the thickness and parallelism tolerances on your drawing before we quote. Those are the measurements I’d compare across the set when it arrives. A hardness reading alone won’t tell you how the knives will stack on the shaft.",
    },
    {
      type: "paragraph",
      value:
        "At our ISO 9001:2015 certified facility, we use vacuum hardening and deep cryogenic treatment (−196°C) where the steel grade and specification call for them. Our inspection team checks critical dimensions, including thickness, parallelism and bore concentricity, on coordinate measuring machines (CMMs). We include the hardness and dimensional reports with your shipment. I’d keep those reports with the drawing revision so we have a reference for your next order.",
    },
    {
      type: "h3",
      value: "Send Me Your Drawing for a Quote",
    },
    {
      type: "paragraph",
      value:
        "[Browse all blade configurations](/products) or [send me your drawing](/contact) with the machine model and quantity. If you need longer blade life, tell me what you cut and how long your current set lasts. Include a photo of the whole blade and a magnified view of the wear so I can recommend a replacement for your line.",
    },
    {
      type: "list",
      value: "",
      items: [
        "**Website** [sureay.com](/) · **[Custom Blades](/custom)**",
        "**Email** [lynn@sureay.com](mailto:lynn@sureay.com) *(Engineer response within 2 hours)*",
        "**Phone / [WhatsApp](https://wa.me/8618005550657)** [+86 180 0555 0657](tel:+8618005550657)",
      ],
    },
  ],
};
