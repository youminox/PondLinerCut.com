export const SITE_NAME = "PondLinerCut";
export const SITE_DOMAIN = "PondLinerCut.com";
export const SITE_URL = "https://pondlinercut.com";
export const SITE_TAGLINE =
  "Garden Pond Liner Size, Commercial Roll Waste & Cost Calculator";
export const ADSENSE_CLIENT = "ca-pub-1070738569472471";
export const INFO_PER_HUB_PAGE = 35;
export const MAX_PROJECT_IMAGES = 20;

export const LEGAL_OWNER = {
  name: "CARLOS EDEN LINGAN BORJA",
  location: "Lima, Peru",
  email: "info@charlielingan.com",
};

export interface ClusterDef {
  id: string;
  name: string;
  shortName: string;
  eyebrow: string;
  description: string;
  transactionalTarget: number;
  informationalTarget: number;
  imageTarget: number;
}

export const CLUSTERS: ClusterDef[] = [
  {
    id: "epdm-rubber-pond-liners",
    name: "45-Mil & 60-Mil EPDM Fish-Safe Rubber Pond Liners",
    shortName: "EPDM Rubber Liners",
    eyebrow: "UV-Stable Flexible Rubber",
    description:
      "Compare 45-mil and 60-mil fish-safe EPDM pond liners from Firestone PondGard, Anjon, and Aquascape by commercial roll size, foldability, weight, and 20+ year UV longevity.",
    transactionalTarget: 120,
    informationalTarget: 170,
    imageTarget: 2,
  },
  {
    id: "hdpe-rpe-lldpe-pond-liners",
    name: "Reinforced Polyethylene (RPE), HDPE & LLDPE Pond Liners",
    shortName: "RPE & LLDPE Liners",
    eyebrow: "High Puncture Resistance & Light Weight",
    description:
      "Scrim-reinforced 24-mil RPE, 20-mil LLDPE, and 30-mil HDPE liners built for rocky soils, aggressive roots, steep slopes, and easy two-person handling across large basins.",
    transactionalTarget: 105,
    informationalTarget: 155,
    imageTarget: 2,
  },
  {
    id: "pvc-flexible-preformed-pond-liners",
    name: "Flexible PVC Sheets, Box-Welded Liners & Preformed Shells",
    shortName: "PVC & Preformed",
    eyebrow: "Budget Sheets & Crisp Architectural Corners",
    description:
      "Evaluate 20-mil and 30-mil flexible PVC liners, custom box-welded rectangular membranes, and rigid preformed pond shells for compact gardens, courtyards, and starter builds.",
    transactionalTarget: 95,
    informationalTarget: 145,
    imageTarget: 2,
  },
  {
    id: "pond-underlayment-geotextile-rock-pads",
    name: "Non-Woven Geotextile Underlayment, Rock Pads & Root Barriers",
    shortName: "Underlayment & Pads",
    eyebrow: "6 oz & 8 oz Puncture Shielding",
    description:
      "Needle-punched non-woven geotextile felt, heavy 8 oz boulder pads, and root barrier membranes that protect EPDM and RPE liners from sharp gravel, frost heave, and burrowing pests.",
    transactionalTarget: 105,
    informationalTarget: 155,
    imageTarget: 2,
  },
  {
    id: "pond-liner-seam-tape-patch-repair-kits",
    name: "EPDM/PVC Seam Tapes, Primer, Lap Sealants & Underwater Patch Kits",
    shortName: "Seam & Patch Kits",
    eyebrow: "Watertight Splicing & Leak Repair",
    description:
      "3-inch and 6-inch double-sided EPDM splice tape, QuickPrime scrubbers, lap sealants, cover strips, and underwater butyl repair kits for joining panels or fixing punctures cleanly.",
    transactionalTarget: 105,
    informationalTarget: 150,
    imageTarget: 2,
  },
  {
    id: "koi-fish-wildlife-pond-liner-sizing",
    name: "Koi Ponds, Goldfish Gardens & Stepped-Shelf Wildlife Liners",
    shortName: "Koi & Wildlife Ponds",
    eyebrow: "Deep 3–6 ft Basins & Marginal Shelves",
    description:
      "Exact liner dimensions, minimum waste roll cuts, and fish-safe certifications for deep 36 to 60 inch koi ponds, overwintering zones, and multi-shelf aquatic wildlife habitats.",
    transactionalTarget: 105,
    informationalTarget: 155,
    imageTarget: 2,
  },
  {
    id: "waterfall-stream-bog-filter-liners",
    name: "Waterfall Spillways, Stream Runs & Wetland Bog Filter Liners",
    shortName: "Waterfalls & Streams",
    eyebrow: "Slope Overlaps & Upflow Bog Basins",
    description:
      "Calculate extra overlap margins for cascading spillways, winding garden streams, pondless waterfall basins, and gravel-filled upflow bog filters without edge wicking leaks.",
    transactionalTarget: 95,
    informationalTarget: 145,
    imageTarget: 2,
  },
  {
    id: "rectangular-raised-patio-container-liners",
    name: "Formal Rectangular, Raised Timber/Block & Patio Container Liners",
    shortName: "Rectangular & Raised",
    eyebrow: "90° Walls, Box Folds & Timber Sleepers",
    description:
      "Zero-shortfall liner cuts, corner-pleat geometry, and top-cap anchoring for formal rectangular reflecting pools, raised railroad-tie ponds, cinder-block walls, and cedar patio tubs.",
    transactionalTarget: 90,
    informationalTarget: 135,
    imageTarget: 2,
  },
  {
    id: "large-farm-retention-swim-pond-liners",
    name: "Natural Swim Ponds, Acreage/Farm Retention & Large Roll Liners",
    shortName: "Large & Swim Ponds",
    eyebrow: "25×30 ft, 30×50 ft & Multi-Panel Seams",
    description:
      "Full-roll commercial liner comparisons, shipping weight calculations, and panel-seaming economics for natural swimming ponds, rainwater retention basins, and rural farm ponds.",
    transactionalTarget: 90,
    informationalTarget: 135,
    imageTarget: 2,
  },
  {
    id: "pond-excavation-measuring-edging-tools",
    name: "Excavation Measuring Tools, Skimmer Bulkheads & Edge Anchoring",
    shortName: "Measuring & Edging",
    eyebrow: "Finished-Excavation Checks & Watertight Seals",
    description:
      "How to measure rectangular and irregular excavations with flexible fiberglass tapes, verify finished shelf contours before cutting, seal skimmer faceplates, and anchor coping stone.",
    transactionalTarget: 90,
    informationalTarget: 155,
    imageTarget: 2,
  },
];

export function getClusterById(id: string): ClusterDef | undefined {
  return CLUSTERS.find((c) => c.id === id);
}
