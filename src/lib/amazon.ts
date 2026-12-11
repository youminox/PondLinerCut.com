export const AMAZON_TAG_US = "charlielingan-20";
export const AMAZON_TAG_ES = "charlielingan-21";

export type AmazonStoreRegion = "US" | "ES";

export interface AmazonProductRecommendation {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  materialSpec: string;
  warrantyOrRating: string;
  features: string[];
  queryUS: string;
  queryES: string;
  asinUS?: string;
  asinES?: string;
  ctaLabel: string;
  priceRange: string;
}

/**
 * Generates an official Amazon Affiliate link with automatic geolocation store support:
 * - Spain / Europe (ES): amazon.es with tag=charlielingan-21
 * - USA / Americas / Rest of World (US): amazon.com with tag=charlielingan-20
 */
export function buildAmazonUrl(
  input: { asinUS?: string; asinES?: string; queryUS: string; queryES: string },
  region: AmazonStoreRegion
): string {
  if (region === "ES") {
    if (input.asinES) {
      return `https://www.amazon.es/dp/${input.asinES}?tag=${AMAZON_TAG_ES}`;
    }
    return `https://www.amazon.es/s?k=${encodeURIComponent(input.queryES)}&tag=${AMAZON_TAG_ES}`;
  }

  if (input.asinUS) {
    return `https://www.amazon.com/dp/${input.asinUS}?tag=${AMAZON_TAG_US}`;
  }
  return `https://www.amazon.com/s?k=${encodeURIComponent(input.queryUS)}&tag=${AMAZON_TAG_US}`;
}

/**
 * Detects whether the user should route to Amazon.es (Spain/Europe) or Amazon.com (USA/Global).
 */
export function detectUserAmazonRegion(): AmazonStoreRegion {
  if (typeof window === "undefined") return "US";
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    const lang = (navigator.language || "").toLowerCase();
    if (
      tz === "Europe/Madrid" ||
      tz === "Atlantic/Canary" ||
      tz === "Europe/Ceuta" ||
      lang === "es-es" ||
      tz.startsWith("Europe/")
    ) {
      return "ES";
    }
    return "US";
  } catch {
    return "US";
  }
}

export const POND_LINER_CATALOG: Record<string, AmazonProductRecommendation> = {
  FIRESTONE_PONDGARD_45MIL: {
    id: "firestone-pondgard-45mil",
    badge: "Best Overall 45-Mil EPDM",
    title: "Firestone PondGard 45-Mil Fish-Safe EPDM Rubber Pond Liner",
    subtitle: "Industry-benchmark 1.14 mm flexible EPDM membrane engineered for koi ponds, waterfalls, and freeze-thaw durability.",
    materialSpec: "45-Mil (1.14 mm) EPDM · 0.29 lbs/sq ft",
    warrantyOrRating: "20-Year UV / Fish-Safe Certified",
    features: [
      "Remains supple down to -40°F (-40°C) for crisp shelf folds without cracking",
      "Contains zero plasticizers that leach into koi, goldfish, or aquatic plant roots",
      "Available in low-waste commercial pre-cuts from 10×15 ft up to 25×30 ft rolls",
    ],
    queryUS: "Firestone PondGard 45 mil EPDM pond liner",
    queryES: "Firestone PondGard lamina EPDM estanque 1mm",
    ctaLabel: "Check Price on Amazon",
    priceRange: "$165 – $480",
  },
  ANJON_EPDM_KIT: {
    id: "anjon-epdm-kit",
    badge: "Best Liner + Underlayment Bundle",
    title: "Anjon Manufacturing 45-Mil EPDM Liner & Lifeguard Underlayment Kit",
    subtitle: "Matched commercial EPDM cut paired with non-woven geotextile felt so excavation prep stays simple.",
    materialSpec: "45-Mil EPDM + 6 oz Geotextile Felt",
    warrantyOrRating: "25-Year Limited / Fish & Plant Safe",
    features: [
      "Eliminates guesswork by bundling matched square footage of liner and protective fabric",
      "High elongation conforms cleanly over irregular kidney curves and plant ledges",
      "Strong tear resistance around skimmer faceplates and bottom-drain flanges",
    ],
    queryUS: "Anjon 45 mil EPDM pond liner with underlayment",
    queryES: "lamina estanque EPDM con malla geotextil protectora",
    ctaLabel: "Check Kit Sizes on Amazon",
    priceRange: "$195 – $540",
  },
  AQUASCAPE_EPDM_45MIL: {
    id: "aquascape-epdm-45mil",
    badge: "Best Waterfall & Ecosystem EPDM",
    title: "Aquascape 45-Mil EPDM Fish-Safe Pond & Stream Liner",
    subtitle: "Pro-grade contractor rubber membrane tailored for gravel-bottom ecosystem ponds and cascading stream runs.",
    materialSpec: "45-Mil (1.14 mm) EPDM · High UV Resistance",
    warrantyOrRating: "20-Year Guarantee / Contractor Grade",
    features: [
      "Consistent 45-mil calendered thickness resists rock-edge compression under boulders",
      "Bonds seamlessly with 3-inch double-sided QuickSeam tape for multi-stage streams",
      "Pliable fold memory simplifies tight tuck-ins behind coping stones and spillways",
    ],
    queryUS: "Aquascape 45 mil EPDM pond liner",
    queryES: "Aquascape lamina estanque EPDM caucho",
    ctaLabel: "Check Price on Amazon",
    priceRange: "$175 – $510",
  },
  BTL_ARMORPRO_RPE: {
    id: "btl-armorpro-rpe",
    badge: "Best Puncture-Resistant RPE",
    title: "BTL Liners ArmorPro 24-Mil Scrim-Reinforced RPE Pond Liner",
    subtitle: "Woven high-density core with waterproof polyethylene coating—half the weight of EPDM with extreme tear strength.",
    materialSpec: "24-Mil Reinforced RPE · 0.11 lbs/sq ft",
    warrantyOrRating: "20-Year UV / NSF-61 Safe Grade",
    features: [
      "Nearly 60% lighter than 45-mil EPDM so two people can position 20×30 ft sheets easily",
      "Internal woven scrim stops small punctures from propagating across steep rocky slopes",
      "Ideal for large wildlife ponds, farm retention basins, and root-heavy backyard digs",
    ],
    queryUS: "24 mil reinforced polyethylene RPE pond liner fish safe",
    queryES: "lamina estanque HDPE polietileno reforzado anti raices",
    ctaLabel: "Check RPE Sizes on Amazon",
    priceRange: "$115 – $340",
  },
  TOTALPOND_PVC_LINER: {
    id: "totalpond-pvc-liner",
    badge: "Best Budget Garden Pond Liner",
    title: "TotalPond & TetraPond 20-Mil / 30-Mil Flexible PVC Pond Liner",
    subtitle: "Lightweight, easy-to-cut PVC sheet designed for small ornamental ponds, patio tubs, and seasonal water features.",
    materialSpec: "20-Mil to 30-Mil Flexible PVC · Textured Finish",
    warrantyOrRating: "10–15 Year / Textured Surface",
    features: [
      "Textured finish encourages beneficial biofilm colonization along pond walls",
      "Cuts cleanly with standard utility shears for tight raised beds and container builds",
      "Low upfront cost per square foot when fully shaded under stone or water cover",
    ],
    queryUS: "TotalPond 20 mil 30 mil flexible PVC pond liner",
    queryES: "lamina PVC estanque jardin 0.5mm 1mm flexible",
    ctaLabel: "Check Price on Amazon",
    priceRange: "$45 – $145",
  },
  GEOTEXTILE_UNDERLAYMENT_6OZ: {
    id: "geotextile-underlayment-6oz",
    badge: "Essential Liner Protection",
    title: "Non-Woven Needle-Punched 6 oz / 8 oz Geotextile Pond Underlayment",
    subtitle: "Breathable polypropylene fabric that cushions liners against gravel, tree roots, and hydrostatic gas buildup.",
    materialSpec: "6 oz & 8 oz Non-Woven Polypropylene Felt",
    warrantyOrRating: "400%+ Puncture Protection Boost",
    features: [
      "Vents trapped soil gases so your liner never floats like a bubble after heavy rain",
      "Doubles as a top-side rock pad beneath heavy waterfall boulders and coping slabs",
      "Rot-proof, mildew-resistant fibers outlast old carpet scraps or sand layers",
    ],
    queryUS: "non woven geotextile pond liner underlayment 6 oz 8 oz",
    queryES: "manta protectora geotextil estanque 300g 400g",
    ctaLabel: "Check Underlayment on Amazon",
    priceRange: "$39 – $169",
  },
  SEAM_TAPE_REPAIR_KIT: {
    id: "seam-tape-repair-kit",
    badge: "Best Seam & Leak Repair Kit",
    title: "Firestone QuickSeam 3\" EPDM Splice Tape, Primer & Roller Repair Kit",
    subtitle: "Self-vulcanizing butyl splice tape and scrubbing primer pad for permanent panel joins and pinhole patches.",
    materialSpec: "3\" Double-Sided EPDM Splice Tape + QuickPrime",
    warrantyOrRating: "Permanent Watertight Bond",
    features: [
      "Joins stream liners to main pond basins without messy liquid contact cements",
      "Includes scrub pad and primer to strip factory talc and oxidation for 100% seal",
      "Works with a 2-inch silicone seam roller to eliminate air pockets along overlaps",
    ],
    queryUS: "EPDM pond liner seam tape kit primer roller",
    queryES: "kit reparacion cinta union lamina EPDM estanque",
    ctaLabel: "Check Repair Kits on Amazon",
    priceRange: "$28 – $89",
  },
  EXCAVATION_TAPE_BULKHEAD: {
    id: "excavation-tape-bulkhead",
    badge: "Best Measuring & Penetration Kit",
    title: "100-Ft Flexible Fiberglass Excavation Tape & EPDM Bulkhead Seal Kit",
    subtitle: "Verify real draped contour dimensions over finished pond shelves and seal skimmer/drain penetrations watertight.",
    materialSpec: "100-Ft Fiberglass Reel + 2\" EPDM Gasket Flange",
    warrantyOrRating: "Field-Grade Contractor Accuracy",
    features: [
      "Flexible fiberglass ribbon follows stepped shelves and 90° walls without kinking",
      "Dual-sided waterproof markings in feet/inches and metric centimeters",
      "Heavy bulkhead flange with EPDM gaskets prevents leaks at bottom drains and skimmers",
    ],
    queryUS: "100 ft fiberglass open reel tape measure pond liner bulkhead",
    queryES: "cinta metrica fibra vidrio 30m pasamuros estanque",
    ctaLabel: "Check Tools on Amazon",
    priceRange: "$19 – $64",
  },
};

const CLUSTER_PRODUCT_MAP: Record<string, keyof typeof POND_LINER_CATALOG> = {
  "epdm-rubber-pond-liners": "FIRESTONE_PONDGARD_45MIL",
  "hdpe-rpe-lldpe-pond-liners": "BTL_ARMORPRO_RPE",
  "pvc-flexible-preformed-pond-liners": "TOTALPOND_PVC_LINER",
  "pond-underlayment-geotextile-rock-pads": "GEOTEXTILE_UNDERLAYMENT_6OZ",
  "pond-liner-seam-tape-patch-repair-kits": "SEAM_TAPE_REPAIR_KIT",
  "koi-fish-wildlife-pond-liner-sizing": "ANJON_EPDM_KIT",
  "waterfall-stream-bog-filter-liners": "AQUASCAPE_EPDM_45MIL",
  "rectangular-raised-patio-container-liners": "FIRESTONE_PONDGARD_45MIL",
  "large-farm-retention-swim-pond-liners": "BTL_ARMORPRO_RPE",
  "pond-excavation-measuring-edging-tools": "EXCAVATION_TAPE_BULKHEAD",
};

export function getClusterAmazonProduct(clusterId: string): AmazonProductRecommendation {
  const key = CLUSTER_PRODUCT_MAP[clusterId] || "FIRESTONE_PONDGARD_45MIL";
  return POND_LINER_CATALOG[key];
}
