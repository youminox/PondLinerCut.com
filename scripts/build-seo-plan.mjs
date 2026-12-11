#!/usr/bin/env node
/**
 * Deterministic 2,500-URL Semantic SEO Plan Builder for PondLinerCut.com
 * - Exact counts: 1,000 transactional + 1,500 informational = 2,500 URLs
 * - Strict image cap: EXACTLY 20 flagship transactional articles (2 per cluster) have requiresImage: true
 * - Remaining 980 transactional + 1,500 informational have requiresImage: false & uniqueVisualBrief: null
 * - Zero duplicate slugs/keywords/titles/metaDescriptions, zero SERP token-bag overlap, 0 orphan pages
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const DATA_DIR = path.join(ROOT, "data");
const PLAN_PATH = path.join(DATA_DIR, "seo-plan.json");
fs.mkdirSync(DATA_DIR, { recursive: true });

// 20 Flagship Transactional Articles (2 per cluster) — ONLY items with requiresImage: true
const FLAGSHIP_IMAGE_ITEMS = [
  // Cluster 1: epdm-rubber-pond-liners
  {
    cluster: "epdm-rubber-pond-liners",
    slug: "best-45-mil-epdm-pond-liners",
    primaryKeyword: "best 45 mil epdm pond liners",
    title: "Best 45-Mil EPDM Pond Liners for Backyard Gardens",
    metaDescription: "Compare top 45-mil fish-safe EPDM rubber pond liners by commercial roll waste, UV warranty, foldability, and cost per square foot.",
    amazonProductFocus: "Firestone PondGard, Anjon & Aquascape 45-Mil EPDM Liners",
    uniqueVisualBrief: "Heavy 45-mil matte black EPDM rubber pond liner rolled open beside a freshly excavated stepped garden pond bordered with natural river stones",
    secondaryKeywords: ["firestone pondgard 45 mil epdm", "fish safe rubber pond liner rolls", "45 mil epdm cost per sq ft", "cold weather epdm pond membrane"],
  },
  {
    cluster: "epdm-rubber-pond-liners",
    slug: "firestone-pondgard-vs-anjon-epdm-liner",
    primaryKeyword: "firestone pondgard vs anjon epdm pond liner",
    title: "Firestone PondGard vs Anjon 45-Mil EPDM Liner Review",
    metaDescription: "Side-by-side comparison of Firestone PondGard and Anjon 45-mil EPDM liners covering tensile elongation, roll sizing, underlayment bundles, and price.",
    amazonProductFocus: "Firestone PondGard 45-Mil vs Anjon Manufacturing EPDM",
    uniqueVisualBrief: "Two thick matte black 45-mil EPDM rubber liner corner swatches displayed side by side on a clean cedar landscape workbench showing flexibility and smooth calendered finish",
    secondaryKeywords: ["firestone pondgard warranty vs anjon", "anjon 45 mil epdm thickness test", "epdm pond liner brand comparison", "best contractor epdm sheet"],
  },
  // Cluster 2: hdpe-rpe-lldpe-pond-liners
  {
    cluster: "hdpe-rpe-lldpe-pond-liners",
    slug: "best-reinforced-rpe-pond-liners",
    primaryKeyword: "best reinforced rpe pond liners",
    title: "Best Reinforced RPE Pond Liners for Lightweight Installs",
    metaDescription: "Review scrim-reinforced 24-mil and 30-mil RPE pond liners offering extreme puncture resistance at less than half the weight of 45-mil EPDM.",
    amazonProductFocus: "BTL ArmorPro 24-Mil & Reinforced Polyethylene RPE Pond Liners",
    uniqueVisualBrief: "Scrim-reinforced matte black RPE pond liner laid neatly down a sunlit rocky backyard excavation slope showing crisp tear-resistant texture",
    secondaryKeywords: ["24 mil rpe vs 45 mil epdm", "btl armorpro rpe liner review", "lightweight fish safe pond liner", "puncture resistant woven pond membrane"],
  },
  {
    cluster: "hdpe-rpe-lldpe-pond-liners",
    slug: "best-20-mil-lldpe-pond-liners-rocky-soil",
    primaryKeyword: "best 20 mil lldpe pond liners for rocky soil",
    title: "Best 20-Mil LLDPE Pond Liners for Rocky Soil Builds",
    metaDescription: "Top flexible 20-mil LLDPE pond liners engineered to drape over angular gravel and stony backyard soils without stretching thin or tearing.",
    amazonProductFocus: "20-Mil Flexible LLDPE & Multi-Layer Poly Pond Liners",
    uniqueVisualBrief: "Matte charcoal 20-mil LLDPE pond sheet unrolled cleanly across a perimeter anchor trench beside smooth washed river gravel in morning garden light",
    secondaryKeywords: ["20 mil lldpe puncture strength", "lldpe vs hdpe pond flexibility", "rocky clay pond liner options", "affordable large pond liner roll"],
  },
  // Cluster 3: pvc-flexible-preformed-pond-liners
  {
    cluster: "pvc-flexible-preformed-pond-liners",
    slug: "best-30-mil-pvc-pond-liners-small-garden-ponds",
    primaryKeyword: "best 30 mil pvc pond liners for small garden ponds",
    title: "Best 30-Mil PVC Pond Liners for Small Garden Ponds",
    metaDescription: "Compare 20-mil and 30-mil flexible PVC pond liners for compact backyard ponds under 10x12 ft, focusing on fold ease, UV shading, and budget cost.",
    amazonProductFocus: "TotalPond, TetraPond & 30-Mil Textured Flexible PVC Liners",
    uniqueVisualBrief: "Pliable dark textured 30-mil PVC pond liner fitted snugly into a compact shaded garden pond framed by lush green ferns and hostas",
    secondaryKeywords: ["totalpond pvc liner thickness", "30 mil pvc vs epdm lifespan", "small backyard budget pond liner", "textured pvc liner biofilm"],
  },
  {
    cluster: "pvc-flexible-preformed-pond-liners",
    slug: "best-box-welded-rectangular-pond-liners",
    primaryKeyword: "best box welded rectangular pond liners",
    title: "Best Box-Welded Rectangular Pond Liners (Zero Pleats)",
    metaDescription: "Compare custom box-welded liners and crisp corner-fold alternatives for formal rectangular ponds that eliminate bulky corner pleats along 90-degree walls.",
    amazonProductFocus: "Custom Box-Welded Rectangular Pond Liners & EPDM Formal Cuts",
    uniqueVisualBrief: "Crisp formal rectangular courtyard reflecting pond lined with a sleek pleat-free black box-welded membrane and pale limestone coping slabs",
    secondaryKeywords: ["tailored box welded pond liner", "formal rectangular pond zero folds", "90 degree wall pond liner fit", "architectural reflecting pool liner"],
  },
  // Cluster 4: pond-underlayment-geotextile-rock-pads
  {
    cluster: "pond-underlayment-geotextile-rock-pads",
    slug: "best-non-woven-geotextile-pond-underlayment",
    primaryKeyword: "best non woven geotextile pond underlayment",
    title: "Best Non-Woven Geotextile Pond Underlayment (6 oz & 8 oz)",
    metaDescription: "Compare 6 oz and 8 oz needle-punched non-woven polypropylene underlayment fabrics that stop sharp gravel, tree roots, and hydrostatic gas bubbles.",
    amazonProductFocus: "Anjon Lifeguard 6 oz & Heavy 8 oz Non-Woven Geotextile Felt",
    uniqueVisualBrief: "Thick charcoal needle-punched non-woven geotextile pond underlayment felt draped cleanly across dug earthen plant shelves prior to liner placement",
    secondaryKeywords: ["6 oz vs 8 oz pond underlayment", "non woven geotextile puncture rating", "breathable pond fabric vs carpet", "underlayment square footage calculator"],
  },
  {
    cluster: "pond-underlayment-geotextile-rock-pads",
    slug: "best-heavy-duty-8-oz-rock-pad-pond-underlayment",
    primaryKeyword: "best heavy duty 8 oz rock pad pond underlayment",
    title: "Best Heavy-Duty 8 oz Rock Pad Underlayment for Boulders",
    metaDescription: "Top thick 8 oz and 10 oz top-side geotextile rock pads designed to cushion 45-mil EPDM liners beneath heavy waterfall boulders and coping slabs.",
    amazonProductFocus: "8 oz Heavy-Duty Geotextile Rock Pads & Boulder Cushions",
    uniqueVisualBrief: "Thick dark protective 8 oz geotextile cushion pad placed over matte EPDM rubber directly beneath rounded granite coping boulders along a pond shelf",
    secondaryKeywords: ["top side rock pad over epdm", "protect pond liner from heavy boulders", "8 oz needle punched pond fabric", "waterfall stone cushion pad"],
  },
  // Cluster 5: pond-liner-seam-tape-patch-repair-kits
  {
    cluster: "pond-liner-seam-tape-patch-repair-kits",
    slug: "best-epdm-pond-liner-seam-tape-splice-kits",
    primaryKeyword: "best epdm pond liner seam tape and splice kits",
    title: "Best EPDM Pond Liner Seam Tape & Splice Kits",
    metaDescription: "Compare 3-inch and 6-inch double-sided EPDM splice tapes, primer scrubbers, and silicone seam rollers for permanent watertight multi-panel pond joins.",
    amazonProductFocus: "Firestone QuickSeam 3\" Splice Tape, QuickPrime & Silicone Roller",
    uniqueVisualBrief: "Hands-free overhead shot of a clean silicone pressure roller resting beside a neatly overlapped matte black EPDM rubber seam strip on a flat timber board",
    secondaryKeywords: ["quickseam 3 inch splice tape", "how to join two epdm pond liners", "epdm seam primer scrub pad", "watertight pond liner overlap width"],
  },
  {
    cluster: "pond-liner-seam-tape-patch-repair-kits",
    slug: "best-underwater-pond-liner-patch-repair-kits",
    primaryKeyword: "best underwater pond liner patch and repair kits",
    title: "Best Underwater Pond Liner Patch & Leak Repair Kits",
    metaDescription: "Top fish-safe underwater butyl tapes, self-adhesive EPDM patches, and wet-surface sealants that seal punctures without draining your koi pond.",
    amazonProductFocus: "Fish-Safe EPDM Self-Adhesive Patch & Underwater Sealant Kits",
    uniqueVisualBrief: "Clean circular matte black EPDM rubber repair patch smoothed flush over a damp black waterproof liner beside a clean scrubber pad on a garden stone",
    secondaryKeywords: ["patch epdm pond liner underwater", "fish safe pond leak sealant", "self adhesive epdm repair patch", "pvc vs epdm liner repair kit"],
  },
  // Cluster 6: koi-fish-wildlife-pond-liner-sizing
  {
    cluster: "koi-fish-wildlife-pond-liner-sizing",
    slug: "best-fish-safe-koi-pond-liners",
    primaryKeyword: "best fish safe koi pond liners",
    title: "Best Fish-Safe Koi Pond Liners for Deep 3–5 Ft Basins",
    metaDescription: "Compare certified fish-safe 45-mil EPDM and 24-mil RPE koi pond liners built for deep overwintering basins, bottom drains, and zero chemical leaching.",
    amazonProductFocus: "Firestone PondGard & Aquascape Fish-Safe 45-Mil Koi Liners",
    uniqueVisualBrief: "Crystal-clear deep backyard koi pond lined with smooth matte black EPDM rubber, framed by natural stacked flagstones and thriving marginal water lilies",
    secondaryKeywords: ["deep 4 foot koi pond liner", "fish safe epdm certification", "koi pond bottom drain liner seal", "overwintering koi pond liner size"],
  },
  {
    cluster: "koi-fish-wildlife-pond-liner-sizing",
    slug: "best-15x20-pond-liner-kits-with-underlayment",
    primaryKeyword: "best 15x20 pond liner kits with underlayment",
    title: "Best 15×20 Pond Liner Kits With Underlayment Included",
    metaDescription: "Compare top 15×20 ft pond liner and geotextile bundles—the lowest-waste commercial cut for classic 8×12×2.5 ft and 9×14×2 ft backyard ponds.",
    amazonProductFocus: "Anjon & Firestone 15×20 Ft 45-Mil EPDM + Underlayment Bundles",
    uniqueVisualBrief: "Neatly rolled 15x20 ft black EPDM pond liner bundle sitting beside a folded roll of gray geotextile underlayment on a sunlit green backyard lawn",
    secondaryKeywords: ["15x20 epdm liner pond dimensions", "15x20 pond liner weight lbs", "15x20 liner kit cost comparison", "matched underlayment for 15x20 liner"],
  },
  // Cluster 7: waterfall-stream-bog-filter-liners
  {
    cluster: "waterfall-stream-bog-filter-liners",
    slug: "best-waterfall-and-stream-pond-liners",
    primaryKeyword: "best waterfall and stream pond liners",
    title: "Best Waterfall & Stream Pond Liners (High-Slope Cuts)",
    metaDescription: "Compare durable 45-mil EPDM and reinforced RPE liners for tiered waterfalls, winding backyard streams, and pondless reservoirs with zero edge wicking.",
    amazonProductFocus: "Aquascape & Firestone 10×15 / 10×25 Waterfall Stream Liners",
    uniqueVisualBrief: "Tiered natural fieldstone garden waterfall and winding stream bed lined with dark EPDM membrane tucked invisibly beneath mossy boulders with clear cascading water",
    secondaryKeywords: ["stream liner width overlap formula", "waterfall spillway liner sealing", "pondless waterfall basin liner size", "epdm strip for garden creek"],
  },
  {
    cluster: "waterfall-stream-bog-filter-liners",
    slug: "best-wetland-bog-filter-pond-liners",
    primaryKeyword: "best wetland bog filter pond liners",
    title: "Best Wetland Bog Filter Pond Liners for Gravel Beds",
    metaDescription: "Choose puncture-resistant 45-mil EPDM and heavy underlayment liners for gravel-filled upflow bog filters that resist angular river stone and vigorous iris roots.",
    amazonProductFocus: "45-Mil EPDM + 8 oz Underlayment for Upflow Bog Filters",
    uniqueVisualBrief: "Gravel-filled backyard wetland bog filter zone lined with matte black EPDM and planted with lush green aquatic water iris bordering a clear garden pond",
    secondaryKeywords: ["bog filter liner puncture protection", "upflow wetland filter gravel liner", "root resistant bog pond membrane", "connecting bog liner to main pond"],
  },
  // Cluster 8: rectangular-raised-patio-container-liners
  {
    cluster: "rectangular-raised-patio-container-liners",
    slug: "best-raised-timber-sleeper-pond-liners",
    primaryKeyword: "best raised timber sleeper pond liners",
    title: "Best Raised Timber & Railroad-Tie Pond Liners",
    metaDescription: "Top flexible EPDM and tailored PVC liners built for raised wood sleeper ponds with clean corner folds, cap-rail clamping, and wood-preservative barriers.",
    amazonProductFocus: "45-Mil EPDM & 30-Mil PVC Liners for Raised Timber Ponds",
    uniqueVisualBrief: "Contemporary raised backyard garden pond built from thick honey-toned oak timber sleepers lined cleanly inside with sleek folded matte black EPDM rubber",
    secondaryKeywords: ["raised wood pond liner fold guide", "sleeper pond top rail liner clamp", "protect pond liner from treated wood", "raised koi pond liner sizing"],
  },
  {
    cluster: "rectangular-raised-patio-container-liners",
    slug: "best-above-ground-patio-container-pond-liners",
    primaryKeyword: "best above ground patio container pond liners",
    title: "Best Above-Ground Patio & Container Pond Liners",
    metaDescription: "Compare compact 8×10 ft and 10×12 ft flexible liners for cedar deck water gardens, whiskey-barrel planters, and masonry courtyard tubs.",
    amazonProductFocus: "8×10 & 10×12 Flexible EPDM and PVC Patio Pond Liners",
    uniqueVisualBrief: "Compact raised cedar wood patio water garden tub lined with neat black waterproof membrane holding floating dwarf water lilies on a sunlit deck",
    secondaryKeywords: ["8x10 pond liner patio planter", "deck container pond waterproofing", "small box pond liner cuts", "balcony water garden liner"],
  },
  // Cluster 9: large-farm-retention-swim-pond-liners
  {
    cluster: "large-farm-retention-swim-pond-liners",
    slug: "best-large-roll-pond-liners-for-natural-swim-ponds",
    primaryKeyword: "best large roll pond liners for natural swim ponds",
    title: "Best Large-Roll Pond Liners for Natural Swim Ponds",
    metaDescription: "Compare 25×30 ft, 30×50 ft, and custom-seamed 45-mil EPDM and 30-mil RPE liners built for chemical-free natural swimming ponds and regeneration zones.",
    amazonProductFocus: "25×30 & 30×50 Commercial EPDM & RPE Swim Pond Rolls",
    uniqueVisualBrief: "Expansive natural swimming pond in a terraced landscape garden featuring a dark lined swim basin separated from a planted gravel regeneration zone",
    secondaryKeywords: ["natural swimming pond liner thickness", "30x50 pond liner shipping weight", "epdm vs rpe for swim pond", "large pond multi roll seaming"],
  },
  {
    cluster: "large-farm-retention-swim-pond-liners",
    slug: "best-puncture-resistant-farm-retention-pond-liners",
    primaryKeyword: "best puncture resistant farm and retention pond liners",
    title: "Best Puncture-Resistant Farm & Retention Pond Liners",
    metaDescription: "Evaluate heavy-duty 24-mil to 40-mil reinforced RPE and HDPE geomembranes engineered for irrigation reservoirs, retention basins, and large rural ponds.",
    amazonProductFocus: "BTL ArmorPro Heavy RPE & 30-Mil HDPE Farm Geomembranes",
    uniqueVisualBrief: "Wide rural rainwater retention basin slope covered with smooth black reinforced geomembrane anchored neatly in a perimeter earthen trench under clear afternoon sky",
    secondaryKeywords: ["farm irrigation pond liner cost", "rpe geomembrane vs clay pond", "retention basin liner roll width", "uv exposed large pond liner"],
  },
  // Cluster 10: pond-excavation-measuring-edging-tools
  {
    cluster: "pond-excavation-measuring-edging-tools",
    slug: "best-fiberglass-measuring-tapes-for-pond-excavation",
    primaryKeyword: "best fiberglass measuring tapes for pond excavation",
    title: "Best Fiberglass Measuring Tapes for Pond Excavation Checks",
    metaDescription: "Compare 100-ft waterproof open-reel fiberglass tapes and laser contour tools for verifying finished pond depth, stepped shelves, and perimeter overlap.",
    amazonProductFocus: "100-Ft Open-Reel Waterproof Fiberglass Measuring Tapes",
    uniqueVisualBrief: "Flexible bright yellow fiberglass measuring ribbon draped cleanly down earthen excavation shelves across a newly dug backyard pond basin",
    secondaryKeywords: ["measure irregular pond excavation", "100 ft fiberglass reel tape waterproof", "verify pond liner size after digging", "string contour pond measurement"],
  },
  {
    cluster: "pond-excavation-measuring-edging-tools",
    slug: "best-pond-skimmer-bulkhead-liner-seal-kits",
    primaryKeyword: "best pond skimmer and bulkhead liner seal kits",
    title: "Best Pond Skimmer & Bulkhead Liner Seal Kits",
    metaDescription: "Compare watertight EPDM gasket bulkhead fittings, bottom-drain compression rings, and fish-safe silicone sealants for leak-free liner penetrations.",
    amazonProductFocus: "2\" & 3\" EPDM Bulkhead Fittings & Skimmer Silicone Seal Kits",
    uniqueVisualBrief: "Heavy black compression bulkhead flange with dual rubber gaskets and stainless steel bolts mounted cleanly onto a matte black pond liner sample on a stone slab",
    secondaryKeywords: ["seal epdm liner to pond skimmer", "bottom drain liner flange kit", "fish safe silicone pond sealant", "leak proof pond pipe boot"],
  },
];

// =========================================================================
// CLUSTER GENERATION SPECIFICATIONS (Exact Targets: 1,000 Trans + 1,500 Info)
// =========================================================================
const CLUSTER_SPECS = [
  {
    id: "epdm-rubber-pond-liners",
    transTarget: 120,
    infoTarget: 170,
    subjects: [
      "45-Mil EPDM Liner",
      "60-Mil Commercial EPDM Liner",
      "Firestone PondGard EPDM",
      "Anjon 45-Mil EPDM Rubber",
      "Aquascape 45-Mil EPDM Sheet",
      "PondMAX Fish-Safe EPDM",
      "10x15 Ft EPDM Pond Liner",
      "15x20 Ft EPDM Pond Liner",
      "20x25 Ft EPDM Pond Liner",
      "20x30 Ft EPDM Pond Liner",
      "25x30 Ft EPDM Pond Liner",
      "12x15 Ft EPDM Pond Liner",
    ],
    transAngles: [
      { key: "best-overall", kw: "best {S} for backyard garden ponds", title: "Best {S} Options for Backyard Garden Ponds", desc: "Compare top {S} cuts by mil thickness, fish-safe certification, commercial roll waste, and US/ES pricing." },
      { key: "cold-climate", kw: "best {S} for freeze thaw winter climates", title: "Best {S} for Freeze-Thaw Winter Climates", desc: "Top cold-flexible {S} picks rated down to -40°F so ice expansion never cracks pond folds." },
      { key: "rocky-soil", kw: "best {S} with underlayment for rocky soil", title: "Best {S} + Underlayment Bundles for Rocky Soil", desc: "Matched {S} and 6–8 oz non-woven geotextile kits engineered for stony or clay backyard excavations." },
      { key: "under-budget", kw: "best value {S} lowest cost per sq ft", title: "Best Value {S}: Lowest Cost Per Sq Ft", desc: "Find the most economical {S} commercial roll sizes with minimum trim waste and full UV protection." },
      { key: "heavy-boulders", kw: "best {S} for rock lined boulder ponds", title: "Best {S} for Rock-Lined & Boulder-Edged Ponds", desc: "High-elongation {S} options that withstand heavy river boulders and stone coping shelves." },
      { key: "uv-exposed", kw: "best uv resistant {S} for full sun yards", title: "Best UV-Resistant {S} for Full-Sun Yards", desc: "Evaluate 20+ year UV-stabilized {S} sheets built for exposed edges and bright southern exposures." },
      { key: "koi-deep", kw: "best {S} for deep 4 foot koi basins", title: "Best {S} for Deep 4-Foot Koi Basins", desc: "Certified fish-safe {S} cuts sized for deep overwintering koi ponds with bottom-drain seals." },
      { key: "irregular-kidney", kw: "best {S} for irregular kidney shaped ponds", title: "Best {S} for Irregular & Kidney Ponds", desc: "Supple {S} sheets that tuck smoothly around tight kidney curves and curved marginal shelves." },
      { key: "vs-rpe", kw: "{S} vs 24 mil rpe liner comparison", title: "{S} vs 24-Mil RPE Liner: Full Buying Comparison", desc: "Compare {S} against lightweight 24-mil RPE on puncture strength, roll weight, foldability, and 20-year cost." },
      { key: "vs-pvc", kw: "{S} vs 30 mil pvc pond liner review", title: "{S} vs 30-Mil PVC Pond Liner: Worth the Upgrade?", desc: "See how {S} beats 30-mil PVC on UV lifespan, fish safety, and winter flexibility across backyard builds." },
    ],
    infoTopics: [
      { key: "weight-calc", kw: "how much does a {S} weigh per square foot", title: "How Much Does a {S} Weigh? Lifting & Crew Guide", desc: "Calculate exact dry roll weight in pounds and kilograms for {S} so you plan safe two-person or crew handling." },
      { key: "fold-corners", kw: "how to fold corners on a {S} cleanly", title: "How to Fold Corners on a {S} Without Bulky Pleats", desc: "Step-by-step hospital-fold and lap-seam techniques to keep {S} smooth along vertical walls and shelves." },
      { key: "sun-warm", kw: "warming a {S} in the sun before installation", title: "Warming a {S} Before Installing: Relaxation Protocol", desc: "Why unrolling {S} in sunlight for 30 minutes relaxes factory creases and prevents shortfall errors on dig day." },
      { key: "trim-overlap", kw: "when to trim excess overlap on a {S}", title: "When to Trim Excess Overlap on a {S} After Filling", desc: "Never cut {S} margins dry—learn why waiting until the pond fills 100% prevents edge pull-in leaks." },
      { key: "fish-safe-check", kw: "how to verify {S} is fish safe vs roofing rubber", title: "How to Verify {S} Is Fish-Safe vs Roofing EPDM", desc: "Spot toxic fire-retardant roofing membranes and verify genuine aquatic-grade {S} for koi and frogs." },
      { key: "underlayment-match", kw: "what underlayment weight pairs with {S}", title: "What Underlayment Weight Pairs With {S}?", desc: "Match 6 oz vs 8 oz non-woven geotextile felt to {S} based on soil gravel, roots, and boulder loads." },
      { key: "lifespan-factors", kw: "how long does a {S} last in direct sun", title: "How Long Does a {S} Last in Direct Sunlight?", desc: "Real-world 20 to 40 year longevity benchmarks for {S}, including waterline UV shielding tips." },
      { key: "shrink-settle", kw: "does a {S} stretch or settle under water weight", title: "Does a {S} Stretch or Settle Under Water Weight?", desc: "Account for 300% EPDM elongation and hydrostatic wall pull when sizing {S} anchor trenches." },
      { key: "waste-math", kw: "minimizing commercial roll waste with {S}", title: "Minimizing Commercial Roll Waste With {S}", desc: "Tweak excavation width or shelf depth by 4 inches to drop down one commercial {S} size and save over $150." },
      { key: "anchor-trench", kw: "how deep to dig an anchor trench for {S}", title: "How Deep to Dig an Anchor Trench for {S}", desc: "Exact perimeter trench depth, stone lip elevation, and capillary break rules for {S} edges." },
      { key: "talc-cleaning", kw: "cleaning factory talc off {S} before seaming", title: "Cleaning Factory Talc Off {S} Before Seaming", desc: "Why wiping and priming factory release powder off {S} is essential for permanent watertight seams." },
      { key: "winter-ice", kw: "protecting {S} from thick winter pond ice", title: "Protecting {S} From Thick Winter Pond Ice", desc: "How 45-mil and 60-mil {S} handle freezing expansion and why sharp ice-chipping tools ruin membranes." },
      { key: "store-leftover", kw: "storing leftover {S} offcuts for future patches", title: "Storing Leftover {S} Offcuts for Future Patching", desc: "Keep trimmed {S} scraps clean, flat, and UV-free so you always have exact-match patch stock ready." },
      { key: "metric-chart", kw: "metric and imperial cut chart for {S}", title: "Metric & Imperial Cut Chart for {S} Ponds", desc: "Convert feet and meters cleanly when comparing US and European commercial {S} roll widths." },
      { key: "finished-check", kw: "finished excavation tape check before ordering {S}", title: "Finished-Excavation Tape Check Before Ordering {S}", desc: "Confirm real draped basin contours with a flexible fiberglass tape before purchasing your {S} roll." },
    ],
  },
  {
    id: "hdpe-rpe-lldpe-pond-liners",
    transTarget: 105,
    infoTarget: 155,
    subjects: [
      "24-Mil Reinforced RPE Liner",
      "30-Mil Heavy RPE Geomembrane",
      "20-Mil Flexible LLDPE Liner",
      "30-Mil HDPE Pond Sheet",
      "BTL ArmorPro RPE Liner",
      "40-Mil Commercial RPE Liner",
      "15x20 Ft RPE Pond Liner",
      "20x25 Ft RPE Pond Liner",
      "20x30 Ft RPE Pond Liner",
      "25x30 Ft RPE Pond Liner",
      "30x50 Ft RPE Pond Roll",
    ],
    transAngles: [
      { key: "best-rocky", kw: "best {S} for sharp rocky excavations", title: "Best {S} for Sharp Rocky Excavations", desc: "Top puncture-resistant {S} picks built to resist angular gravel, shale, and stony slopes." },
      { key: "best-root", kw: "best {S} for tree root resistant ponds", title: "Best {S} for Tree-Root Heavy Yards", desc: "Evaluate high-density {S} membranes that block invasive willow, bamboo, and maple root penetration." },
      { key: "best-lightweight", kw: "best lightweight {S} for diy solo installs", title: "Best Lightweight {S} for Easy DIY Installs", desc: "Compare ultra-light {S} sheets you can unroll and position without heavy machinery or a 4-person crew." },
      { key: "best-wildlife", kw: "best fish safe {S} for wildlife ponds", title: "Best Fish-Safe {S} for Natural Wildlife Ponds", desc: "NSF-61 certified {S} liners safe for amphibians, koi, native marsh plants, and rainwater harvesting." },
      { key: "best-large", kw: "best large format {S} lowest shipping cost", title: "Best Large-Format {S}: Lowest Freight & Waste", desc: "Compare commercial {S} roll widths that cut total project cost by 35% versus heavy EPDM freight." },
      { key: "best-steep", kw: "best textured {S} for steep pond slopes", title: "Best Textured {S} for Steep Pond Slopes", desc: "High-friction {S} sheets that hold gravel and rock ledges better on sloped natural basin walls." },
      { key: "vs-epdm", kw: "{S} vs 45 mil epdm rubber cost and life", title: "{S} vs 45-Mil EPDM: Cost, Weight & Lifespan", desc: "Detailed buyer breakdown comparing {S} puncture strength and price against 45-mil EPDM rubber." },
      { key: "best-budget", kw: "best affordable {S} kits with seam tape", title: "Best Affordable {S} Kits With Seam Tape", desc: "Complete {S} liner and poly-seam tape packages ranked by cost per square foot and waste." },
      { key: "best-uv", kw: "best uv stabilized {S} for exposed shorelines", title: "Best UV-Stabilized {S} for Exposed Shorelines", desc: "Compare carbon-black UV-stabilized {S} liners rated for 20+ years above the waterline." },
      { key: "best-retention", kw: "best {S} for backyard retention basins", title: "Best {S} for Backyard Rainwater & Retention Basins", desc: "Heavy scrim-core {S} sheets tailored for fluctuating water levels and seasonal runoff basins." },
    ],
    infoTopics: [
      { key: "scrim-explained", kw: "how woven scrim reinforcement works in {S}", title: "How Woven Scrim Reinforcement Works in {S}", desc: "Understand why the internal polyethylene weave inside {S} stops small nicks from turning into tears." },
      { key: "folding-stiff", kw: "how to manage creases and folds in {S}", title: "How to Manage Creases & Folds in {S}", desc: "Practical corner-tucking techniques for positioning stiffer {S} sheets in curved and rectangular digs." },
      { key: "weight-savings", kw: "comparing roll weight of {S} vs epdm", title: "Comparing Roll Weight of {S} vs 45-Mil EPDM", desc: "Exact pound-for-pound shipping and lifting weight comparison between {S} and EPDM across 10 sizes." },
      { key: "seam-methods", kw: "how to seam two panels of {S} watertight", title: "How to Seam Two Panels of {S} Watertight", desc: "Compare heat welding vs specialty poly butyl tape when joining {S} panels on wide ponds." },
      { key: "underlayment-need", kw: "does {S} still require geotextile underlayment", title: "Does {S} Still Require Geotextile Underlayment?", desc: "When 6 oz non-woven underlayment is mandatory beneath {S} and how it protects scrim coatings." },
      { key: "nsf61-meaning", kw: "what nsf 61 fish safe rating means for {S}", title: "What NSF-61 Fish-Safe Rating Means for {S}", desc: "Verify potable and aquaculture-safe polyethylene grades when selecting {S} for fish or irrigation." },
      { key: "cold-install", kw: "installing {S} in cold weather temperatures", title: "Installing {S} in Cold Weather Temperatures", desc: "Minimum ambient temperature guidelines and handling tips so {S} lays flat during spring or fall builds." },
      { key: "rock-load", kw: "stacking pond rocks directly on {S}", title: "Stacking Pond Rocks Directly on {S}: Safety Rules", desc: "Prevent pinpoint shear under heavy waterfall rocks by adding top-side geotextile rock pads over {S}." },
      { key: "pipe-boots", kw: "sealing bottom drains and skimmers on {S}", title: "Sealing Bottom Drains & Skimmers on {S}", desc: "Choose compatible compression flanges and poly-safe sealants that adhere reliably to {S} surfaces." },
      { key: "waste-sizing", kw: "calculating zero waste roll cuts for {S}", title: "Calculating Zero-Waste Roll Cuts for {S}", desc: "Use commercial factory width increments to keep trim waste under 12% when ordering {S}." },
      { key: "patch-guide", kw: "how to patch a puncture in {S} permanently", title: "How to Patch a Puncture in {S} Permanently", desc: "Why standard EPDM rubber cement fails on polyethylene and which tapes bond cleanly to {S}." },
      { key: "uv-lifespan", kw: "expected lifespan of {S} under water vs sun", title: "Expected Lifespan of {S} Submerged vs Exposed", desc: "Compare buried/submerged 30-year life against sun-exposed shoreline aging on {S} sheets." },
      { key: "thermal-expand", kw: "thermal expansion slack rules for {S}", title: "Thermal Expansion Slack Rules for {S} Ponds", desc: "Avoid drum-tight installation by leaving controlled slack across {S} walls before filling." },
      { key: "contour-verify", kw: "verifying stepped excavation size for {S}", title: "Verifying Stepped Excavation Size for {S}", desc: "Step-by-step draped fiberglass tape measurement protocol tailored for low-stretch {S} membranes." },
      { key: "shipping-folded", kw: "unfolding accordion packed {S} liners cleanly", title: "Unfolding Accordion-Packed {S} Liners Cleanly", desc: "Orient factory accordion folds along the long basin axis to deploy {S} in half the time." },
    ],
  },
  {
    id: "pvc-flexible-preformed-pond-liners",
    transTarget: 95,
    infoTarget: 145,
    subjects: [
      "20-Mil Flexible PVC Liner",
      "30-Mil Heavy PVC Pond Liner",
      "TotalPond PVC Pond Sheet",
      "TetraPond Flexible PVC Liner",
      "Textured Pebble PVC Liner",
      "Box-Welded PVC Pond Liner",
      "Rigid HDPE Preformed Pond Shell",
      "Fiberglass Preformed Koi Basin",
      "8x10 Ft PVC Pond Liner",
      "10x15 Ft PVC Pond Liner",
    ],
    transAngles: [
      { key: "best-small", kw: "best {S} for small backyard water gardens", title: "Best {S} for Small Backyard Water Gardens", desc: "Compare top {S} models for compact 50 to 500 gallon garden ponds with low upfront cost." },
      { key: "best-budget", kw: "best budget {S} under 100 dollars", title: "Best Budget {S} Options Under $100", desc: "Affordable {S} sheets and shells ranked by thickness, UV protection, and real-world durability." },
      { key: "best-shaded", kw: "best {S} for shaded courtyard gardens", title: "Best {S} for Shaded Courtyard Gardens", desc: "Maximize {S} lifespan in shaded yards where reduced UV exposure extends membrane flexibility." },
      { key: "best-starter", kw: "best starter {S} kits with pump and pad", title: "Best Starter {S} Kits for First-Time Builders", desc: "All-in-one {S} bundles combining liner, protective pad, and easy edge-trimming guides." },
      { key: "best-goldfish", kw: "best {S} for goldfish and water lily ponds", title: "Best {S} for Goldfish & Water Lily Ponds", desc: "Evaluate fish-safe {S} options sized for 18 to 30 inch goldfish and hardy water-lily depths." },
      { key: "best-formal", kw: "best {S} for crisp formal courtyard ponds", title: "Best {S} for Crisp Formal Courtyard Ponds", desc: "Compare sharp-corner {S} options that install cleanly inside masonry and brick courtyard frames." },
      { key: "vs-epdm", kw: "{S} vs 45 mil epdm rubber long term cost", title: "{S} vs 45-Mil EPDM: 10-Year Total Cost", desc: "Calculate whether saving upfront with {S} beats investing once in 45-mil EPDM rubber." },
      { key: "best-stone-edge", kw: "best {S} for gravel and rock covered ponds", title: "Best {S} for Gravel & Stone-Covered Ponds", desc: "How shielding {S} under flat slate and river cobble doubles usable life in sunny gardens." },
      { key: "best-easy-cut", kw: "best easy to cut {S} for irregular shapes", title: "Best Easy-to-Cut {S} for Irregular Shapes", desc: "Supple {S} sheets that conform easily around tight curves and small garden nooks." },
      { key: "best-replacement", kw: "best {S} to reline a cracked concrete pond", title: "Best {S} to Reline a Cracked Concrete Pond", desc: "Budget-friendly {S} retrofits with protective underlayment to seal aging mortar basins fast." },
    ],
    infoTopics: [
      { key: "plasticizer-uv", kw: "why sun uv makes {S} brittle over time", title: "Why Direct UV Makes {S} Brittle Over Time", desc: "Understand plasticizer migration in {S} and how covering exposed edges adds 5+ extra years." },
      { key: "leveling-shell", kw: "how to level the excavation bed for {S}", title: "How to Level the Excavation Bed for {S}", desc: "Avoid tilted waterlines and cracked rims using a 2x4 spirit level and damp sand bedding." },
      { key: "box-weld-measure", kw: "exact tolerance rules for measuring {S}", title: "Exact Tolerance Rules for Measuring {S}", desc: "Measure internal walls at six points so custom or rigid {S} units drop in without air gaps." },
      { key: "vinyl-glue", kw: "how to glue and seam {S} with vinyl cement", title: "How to Glue & Seam {S} With Vinyl Cement", desc: "Step-by-step solvent welding guide for repairing or joining {S} sheets watertight." },
      { key: "winter-crack", kw: "preventing frost heave damage on {S}", title: "Preventing Frost-Heave Damage on {S} Basins", desc: "Keep rigid rims and thin {S} walls safe during sub-freezing winters with de-icers and backfill." },
      { key: "sand-backfill", kw: "backfilling around {S} while filling water", title: "Backfilling Around {S} While Filling Water", desc: "Balance internal water pressure against damp sand backfill to stop wall bowing on {S}." },
      { key: "reline-rigid", kw: "relining a leaking {S} with flexible epdm", title: "Relining a Leaking {S} With Flexible EPDM", desc: "Save excavation labor by dropping a 45-mil EPDM liner directly inside a cracked {S}." },
      { key: "thickness-compare", kw: "20 mil vs 30 mil thickness comparison for {S}", title: "20-Mil vs 30-Mil Thickness Guide for {S}", desc: "When 20-mil suffices for seasonal tubs and why 30-mil is the floor for rock-lined ponds." },
      { key: "fish-safety", kw: "checking fish safe certification on {S}", title: "Checking Fish-Safe Certification on {S}", desc: "Avoid swimming-pool vinyl containing algicides and verify aquatic-safe {S} ratings." },
      { key: "biofilm-texture", kw: "does textured {S} improve pond water clarity", title: "Does Textured {S} Improve Pond Water Clarity?", desc: "How pebbled {S} surfaces hold nitrifying bacteria while staying easy to vacuum." },
      { key: "overlap-minimum", kw: "minimum edge overlap required for {S}", title: "Minimum Edge Overlap Required for {S}", desc: "Prevent edge slip under coping stone by planning proper perimeter overlap margins on {S}." },
      { key: "underlay-pvc", kw: "best underlayment cushion under {S}", title: "Choosing the Right Underlayment Under {S}", desc: "Pair 6 oz non-woven felt under {S} to prevent sharp pebbles from poking through thin walls." },
      { key: "replace-timeline", kw: "signs it is time to replace aging {S}", title: "Signs It Is Time to Replace Aging {S}", desc: "Inspect waterline stiffness, hairline corner crazing, and chronic daily drop rates on {S}." },
      { key: "waste-optimize", kw: "cutting {S} commercial sheets with minimal scrap", title: "Cutting {S} Commercial Sheets With Minimal Scrap", desc: "Map your pond footprint onto standard 8x10, 10x12, and 10x15 ft {S} cuts cleanly." },
      { key: "excavation-check", kw: "checking finished dig dimensions before buying {S}", title: "Checking Finished Dig Dimensions Before Buying {S}", desc: "Confirm final wall angles and maximum depth before committing to a fixed {S} size." },
    ],
  },
  {
    id: "pond-underlayment-geotextile-rock-pads",
    transTarget: 105,
    infoTarget: 155,
    subjects: [
      "6 oz Non-Woven Geotextile Underlayment",
      "8 oz Heavy Geotextile Pond Felt",
      "10 oz Commercial Boulder Rock Pad",
      "Anjon Lifeguard Pond Underlayment",
      "Aquascape Geotextile Underlayment Roll",
      "Firestone PondGard Underlayment",
      "Root Barrier Geotextile Membrane",
      "10x15 Ft Pond Underlayment Sheet",
      "15x20 Ft Pond Underlayment Roll",
      "20x25 Ft Pond Underlayment Roll",
      "Top-Side Waterfall Boulder Pad",
    ],
    transAngles: [
      { key: "best-epdm", kw: "best {S} for 45 mil epdm liners", title: "Best {S} for 45-Mil EPDM Pond Liners", desc: "Compare breathable {S} rolls engineered to increase EPDM puncture resistance by 400%+." },
      { key: "best-rocky", kw: "best {S} for sharp gravel and shale soil", title: "Best {S} for Sharp Gravel & Shale Soil", desc: "Heavy needle-punched {S} cushions built for unforgiving rocky and clay backyard digs." },
      { key: "best-roots", kw: "best {S} for invasive tree roots", title: "Best {S} for Blocking Invasive Tree Roots", desc: "Dense multi-layer {S} barriers that deflect maple, oak, and bamboo roots beneath pond floors." },
      { key: "best-boulders", kw: "best {S} for heavy waterfall rock stacks", title: "Best {S} Under Heavy Waterfall Rock Stacks", desc: "Top-side protective {S} layers that stop 100+ lb boulders from pinching rubber membranes." },
      { key: "best-budget", kw: "best affordable {S} rolls per sq ft", title: "Best Affordable {S} Rolls: Lowest Cost/Sq Ft", desc: "Compare commercial widths of {S} to cover your dig with zero gaps and minimal overlap waste." },
      { key: "best-burrowing", kw: "best {S} for moles voles and nutgrass", title: "Best {S} Against Moles, Voles & Nutgrass", desc: "High-density {S} shielding strategies to stop burrowing rodents and sharp rhizomes." },
      { key: "best-large", kw: "best wide roll {S} for large koi ponds", title: "Best Wide-Roll {S} for Large Koi Ponds", desc: "Compare 12-ft and 15-ft wide {S} commercial rolls that speed up large-basin prep." },
      { key: "best-concrete", kw: "best {S} for relining rough concrete ponds", title: "Best {S} for Relining Rough Concrete Ponds", desc: "Thick cushioning {S} pads that isolate new liners from jagged mortar cracks and rebar." },
      { key: "vs-carpet", kw: "{S} vs old carpet and sand comparison", title: "{S} vs Old Carpet & Sand: Puncture Test", desc: "See why rot-proof {S} outperforms decaying carpet scraps and wash-out sand beds." },
      { key: "best-kit", kw: "best {S} bundled with liner and staples", title: "Best {S} Bundles With Landscape Staples", desc: "Complete {S} packs with anchor pins so fabric stays flat on steep excavation walls." },
    ],
    infoTopics: [
      { key: "6oz-vs-8oz", kw: "when to choose 6 oz vs 8 oz for {S}", title: "6 oz vs 8 oz Guide: Choosing {S} Weight", desc: "Match soil sharpness, stone weight, and pond depth to the right {S} gram-weight rating." },
      { key: "hydrostatic-gas", kw: "how {S} vents trapped soil gas bubbles", title: "How {S} Vents Trapped Soil Gas Bubbles", desc: "Why breathable needle-punched {S} stops the dreaded whale-back floating liner problem." },
      { key: "overlap-seams", kw: "how much to overlap strips of {S}", title: "How Much to Overlap Strips of {S} in the Dig", desc: "Exact 6 to 12 inch overlap and tape-tacking rules so seams never pull apart under liner weight." },
      { key: "calc-sqft", kw: "calculating exact square footage of {S}", title: "Calculating Exact Square Footage of {S}", desc: "Add 5% to 10% for strip overlaps when converting your pond liner size into {S} roll orders." },
      { key: "top-and-bottom", kw: "sandwiching a liner with {S} top and bottom", title: "Sandwiching a Liner With {S} Top & Bottom", desc: "When double-layering {S} above and below EPDM saves rock-lined ecosystem ponds from punctures." },
      { key: "staple-safety", kw: "securing {S} on slopes without metal punctures", title: "Securing {S} on Slopes Without Puncturing Liners", desc: "Why metal sod staples must stay outside the pond rim and how to weight {S} safely inside." },
      { key: "woven-vs-nonwoven", kw: "why woven weed cloth fails compared to {S}", title: "Why Woven Weed Fabric Fails Compared to {S}", desc: "Compare thin woven landscape cloth against thick lofted needle-punched {S} puncture physics." },
      { key: "sand-trap", kw: "why wet sand washes out compared to {S}", title: "Why Wet Sand Washes Out Compared to {S}", desc: "Understand why sand slumps off vertical pond shelves during rain while {S} stays anchored." },
      { key: "carpet-risks", kw: "hidden risks of old carpet vs {S}", title: "Hidden Risks of Old Carpet vs {S} Underlayment", desc: "Avoid hidden tack staples, toxic carpet glues, and rotting backing by using clean {S}." },
      { key: "rock-pad-cut", kw: "cutting custom boulder rock pads from {S}", title: "Cutting Custom Boulder Rock Pads From {S}", desc: "Use leftover {S} offcuts directly beneath coping slabs, waterfall rocks, and pump vaults." },
      { key: "drainage-pipe", kw: "pairing perimeter french drains with {S}", title: "Pairing Perimeter French Drains With {S}", desc: "Protect deep basins in high water tables by combining gravel relief drains and {S}." },
      { key: "wet-install", kw: "installing {S} inside a damp muddy excavation", title: "Installing {S} Inside a Damp Muddy Excavation", desc: "Stabilize muddy pond floors and lay {S} cleanly after rain without trapping air pockets." },
      { key: "shelf-draping", kw: "draping {S} over sharp 90 degree plant shelves", title: "Draping {S} Over 90-Degree Plant Shelves", desc: "Cut and overlap relief slits in {S} around tight corners so your liner sits tight without bridging." },
      { key: "root-defense", kw: "how thick must {S} be near mature trees", title: "How Thick Must {S} Be Near Mature Trees?", desc: "Double-layering and vertical root-deflector rules when digging within 15 feet of tree canopies." },
      { key: "edge-tuck", kw: "hiding {S} edges so they do not wick water", title: "Hiding {S} Edges So They Never Wick Water", desc: "Trim {S} 2 inches inside the rubber liner perimeter to eliminate capillary water loss." },
    ],
  },
  {
    id: "pond-liner-seam-tape-patch-repair-kits",
    transTarget: 105,
    infoTarget: 150,
    subjects: [
      "3-Inch EPDM Double-Sided Splice Tape",
      "6-Inch Heavy EPDM Seam Tape",
      "EPDM Cover Strip & Lap Tape",
      "QuickPrime EPDM Scrub Primer",
      "Underwater Butyl Pond Patch Kit",
      "Self-Adhesive EPDM Repair Patch",
      "PVC Vinyl Underwater Glue Kit",
      "RPE & HDPE Poly Seam Tape",
      "Silicone Seam Pressure Roller",
      "Fish-Safe Pond Lap Sealant",
      "Complete Emergency Leak Repair Kit",
    ],
    transAngles: [
      { key: "best-join", kw: "best {S} for joining two pond liners", title: "Best {S} for Joining Two Pond Liners", desc: "Compare permanent watertight {S} kits rated for full-submersion structural pond seams." },
      { key: "best-epdm", kw: "best {S} for 45 mil epdm rubber repairs", title: "Best {S} for 45-Mil EPDM Rubber Repairs", desc: "Top self-vulcanizing {S} solutions tested for peel strength and fish safety on EPDM." },
      { key: "best-underwater", kw: "best {S} for wet and underwater leak fixes", title: "Best {S} for Wet & Underwater Leak Fixes", desc: "Seal punctures below the waterline without draining your koi pond using top-rated {S}." },
      { key: "best-stream", kw: "best {S} for tying stream liner into pond", title: "Best {S} for Connecting Stream & Waterfall Liners", desc: "Watertight {S} combos engineered to join waterfall spillways into main pond basins cleanly." },
      { key: "best-rpe-pvc", kw: "best {S} for rpe hdpe and pvc pond liners", title: "Best {S} for RPE, HDPE & PVC Pond Liners", desc: "Avoid bonding failures with chemistry-matched {S} picks for polyethylene and vinyl liners." },
      { key: "best-large-tear", kw: "best {S} for long tears and boulder punctures", title: "Best {S} for Long Tears & Boulder Punctures", desc: "Wide-format {S} cover strips and reinforcement patches for major multi-inch liner tears." },
      { key: "best-pro-kit", kw: "best contractor {S} kit with primer and roller", title: "Best Contractor {S} Kit With Primer & Roller", desc: "Complete {S} bundles including scrub pads, primer, splice tape, and brass/silicone rollers." },
      { key: "best-budget", kw: "best budget {S} for quick diy pinhole fixes", title: "Best Budget {S} for Quick DIY Pinhole Fixes", desc: "Affordable fish-safe {S} kits under $40 to keep on hand for fast emergency leak repairs." },
      { key: "best-corner", kw: "best {S} for sealing tight corner folds", title: "Best {S} for Sealing Tight Corner Folds & Pleats", desc: "Flexible {S} adhesives and lap sealants that lay flat over multi-layer folded pond corners." },
      { key: "best-skimmer", kw: "best {S} for sealing skimmer and pipe leaks", title: "Best {S} for Sealing Skimmer & Pipe Leaks", desc: "Waterproof {S} gaskets and underwater sealants for stubborn skimmer faceplate drips." },
    ],
    infoTopics: [
      { key: "find-leak", kw: "how to find a hidden leak before using {S}", title: "How to Find a Hidden Pond Leak Before Using {S}", desc: "Use the shut-off water-drop test and milk-dye trace to pinpoint leaks to the exact inch." },
      { key: "surface-prep", kw: "cleaning algae and talc before applying {S}", title: "Cleaning Algae & Talc Before Applying {S}", desc: "Step-by-step scrubbing, isopropyl/primer prep, and drying protocol so {S} never peels." },
      { key: "overlap-width", kw: "minimum overlap margin when seaming with {S}", title: "Minimum Overlap Margin When Seaming With {S}", desc: "Plan 6 to 12 inches of dry liner overlap on a flat board before rolling {S}." },
      { key: "rolling-pressure", kw: "how to roll {S} without trapping air bubbles", title: "How to Roll {S} Without Trapping Air Bubbles", desc: "Roll perpendicular and lengthwise across {S} to vulcanize rubber seams permanently." },
      { key: "temp-window", kw: "minimum temperature for bonding {S} outdoors", title: "Minimum Temperature for Bonding {S} Outdoors", desc: "Keep {S} tape and primer above 45°F–50°F or warm gently for reliable cold-season fixes." },
      { key: "cure-time", kw: "how long to wait before refilling after {S}", title: "How Long to Wait Before Refilling After {S}", desc: "Understand instant-grab splice tape vs 24-hour solvent/sealant cure times for {S}." },
      { key: "round-corners", kw: "why rounding patch corners makes {S} last", title: "Why Rounding Patch Corners Makes {S} Last", desc: "Trimming square edges into smooth circles stops water currents and brushes from lifting {S}." },
      { key: "seam-board", kw: "using a flat plywood seam board with {S}", title: "Using a Flat Plywood Seam Board With {S}", desc: "Why soft dirt ruins seam compression and how a 2x4 ft plywood sheet guarantees flat {S} seals." },
      { key: "underwater-limits", kw: "when underwater {S} works vs draining to dry", title: "When Underwater {S} Works vs Draining to Dry", desc: "Decide between a fast submerged emergency patch and a permanent dry-primed {S} splice." },
      { key: "fish-safe-cure", kw: "is {S} safe for koi and goldfish right away", title: "Is {S} Safe for Koi & Goldfish Right Away?", desc: "Avoid acetic-acid kitchen silicones and verify zero-VOC fish-safe curing for {S}." },
      { key: "material-match", kw: "matching {S} chemistry to epdm pvc or rpe", title: "Matching {S} Chemistry to EPDM, PVC, or RPE", desc: "Quick compatibility matrix so you never apply rubber primer to PVC or vinyl glue to EPDM." },
      { key: "seam-cost-vs-roll", kw: "cost of seaming two rolls with {S} vs one big sheet", title: "Cost of Seaming Two Rolls With {S} vs One Sheet", desc: "Compare seam-tape cost plus 12-inch overlap loss against buying a single oversized roll." },
      { key: "vertical-patch", kw: "patching a vertical wall tear with {S}", title: "Patching a Vertical Wall Tear With {S}", desc: "Hold pressure cleanly on vertical or stepped pond shelves while applying {S}." },
      { key: "cover-strip-when", kw: "when to add a cover strip over {S} seams", title: "When to Add a Cover Strip Over {S} Seams", desc: "Double-seal high-head deep koi basin joins using a 6-inch flashing cover strip over {S}." },
      { key: "inspect-old-seam", kw: "inspecting and resealing aging {S} joins", title: "Inspecting & Resealing Aging {S} Joins", desc: "Spot edge fish-mouths early and reinforce older pond seams with fresh lap sealant." },
    ],
  },
  {
    id: "koi-fish-wildlife-pond-liner-sizing",
    transTarget: 105,
    infoTarget: 155,
    subjects: [
      "6x8x2.5 Ft Garden Pond",
      "8x10x3 Ft Backyard Koi Pond",
      "10x12x3 Ft Stepped Koi Pond",
      "10x15x3.5 Ft Deep Koi Pond",
      "12x16x4 Ft Overwintering Koi Pond",
      "14x18x4 Ft Ecosystem Koi Pond",
      "15x20x4.5 Ft Show Koi Basin",
      "8x12x2.5 Ft Goldfish & Lily Pond",
      "10x14x2.5 Ft Wildlife Frog Pond",
      "12x15x3 Ft Multi-Shelf Pond",
      "6x10x2 Ft Starter Goldfish Pond",
    ],
    transAngles: [
      { key: "best-liner-size", kw: "best pond liner size for {S}", title: "Best Commercial Pond Liner Size for a {S}", desc: "Exact minimum cut math, lowest-waste commercial roll pick, and top 45-mil EPDM & RPE options for a {S}." },
      { key: "best-epdm-kit", kw: "best 45 mil epdm liner kit for {S}", title: "Best 45-Mil EPDM Liner Kit for a {S}", desc: "Compare Firestone PondGard, Anjon, and Aquascape 45-mil EPDM + underlayment kits sized for a {S}." },
      { key: "best-rpe-budget", kw: "best lightweight rpe liner for {S}", title: "Best Lightweight RPE Liner for a {S}", desc: "Cut liner cost and lifting weight on a {S} using puncture-resistant 24-mil reinforced RPE." },
      { key: "best-underlayment", kw: "best geotextile underlayment size for {S}", title: "Best Geotextile Underlayment Size for a {S}", desc: "Matched 6 oz and 8 oz non-woven fabric roll sizes to cushion your {S} with minimal scrap." },
      { key: "lowest-waste", kw: "lowest waste commercial roll cut for {S}", title: "Lowest-Waste Commercial Roll Cut for a {S}", desc: "Compare standard 10x15, 15x20, 20x25, and 25x30 ft sheets to minimize sobrante on a {S}." },
      { key: "best-deep-koi", kw: "best fish safe liner for deep {S}", title: "Best Fish-Safe Liner for a {S} Build", desc: "Top certified zero-leach membranes built for healthy koi, goldfish, and aquatic plants in a {S}." },
      { key: "best-rock-lined", kw: "best puncture proof liner for rock lined {S}", title: "Best Puncture-Proof Liner for a Rock-Lined {S}", desc: "Heavy EPDM and boulder-pad combinations engineered for gravel-bottom {S} ecosystems." },
      { key: "best-all-in-one", kw: "best complete liner and repair bundle for {S}", title: "Best Complete Liner & Seam Bundle for a {S}", desc: "One-order waterproofing kits covering liner, underlayment, and edge prep for a {S}." },
      { key: "best-budget-pvc", kw: "best budget pond liner under 200 for {S}", title: "Best Budget Pond Liner Options for a {S}", desc: "Compare cost-effective RPE and thick PVC alternatives against EPDM for a {S}." },
      { key: "best-cold-winter", kw: "best winter safe liner for {S}", title: "Best Freeze-Safe Liner for a {S} in Cold Zones", desc: "Cold-flexible membranes that survive ice cover and deep winter hibernation in a {S}." },
    ],
    infoTopics: [
      { key: "exact-formula", kw: "exact liner dimensions formula for {S}", title: "Exact Liner Dimensions Formula for a {S}", desc: "Step-by-step L + 2D + 2M cut calculation in feet and meters for a {S} with 1.5 ft overlap." },
      { key: "roll-waste-pct", kw: "how much liner waste on a {S} commercial cut", title: "How Much Liner Waste Occurs on a {S} Cut?", desc: "Compare waste square footage and cost across the top three commercial roll sizes for a {S}." },
      { key: "water-volume", kw: "how many gallons and liters in a {S}", title: "How Many Gallons & Liters Hold Inside a {S}?", desc: "Calculate realistic stepped-shelf water volume to pair pumps and filters with your {S}." },
      { key: "shelf-contour", kw: "how plant shelves change liner size on {S}", title: "How Plant Shelves Change Liner Size on a {S}", desc: "Verify draped fiberglass tape length across marginal shelves before buying a {S} sheet." },
      { key: "depth-tweak", kw: "saving money by adjusting depth on a {S}", title: "Saving Over $120 by Tweaking Depth on a {S}", desc: "See how a 3-inch excavation adjustment drops a {S} into a smaller, lower-waste roll size." },
      { key: "liner-weight", kw: "how heavy is a 45 mil epdm liner for {S}", title: "How Heavy Is a 45-Mil EPDM Liner for a {S}?", desc: "Compare EPDM vs RPE roll weight so you know how many helpers are needed for a {S}." },
      { key: "overlap-guide", kw: "recommended edge overlap margin for a {S}", title: "Recommended Edge Overlap Margin for a {S}", desc: "Choose between 12, 18, and 24 inch anchor margins for coping stone around a {S}." },
      { key: "koi-depth-min", kw: "is depth sufficient for overwintering koi in {S}", title: "Overwintering Koi Depth & Liner Check for {S}", desc: "Evaluate thermal stability, predator safety, and bottom-drain liner flanges on a {S}." },
      { key: "wildlife-ramp", kw: "building a sloped wildlife escape beach in {S}", title: "Building a Wildlife Escape Ramp Inside a {S}", desc: "Design gentle pebbled beach edges for frogs and hedgehogs without wasting liner on a {S}." },
      { key: "kidney-measure", kw: "measuring an irregular kidney shaped {S}", title: "Measuring an Irregular Kidney-Shaped {S}", desc: "Use the enclosing-rectangle grid method plus finished-dig tape check for a kidney {S}." },
      { key: "bottom-drain", kw: "planning a bottom drain cut in a {S} liner", title: "Planning a Bottom-Drain Cut in a {S} Liner", desc: "Position compression flanges cleanly and avoid cutting until water fills the basin floor." },
      { key: "skimmer-cut", kw: "where to place a pond skimmer on a {S}", title: "Where to Place a Pond Skimmer on a {S}", desc: "Prevailing wind placement and watertight faceplate overlap rules for a {S}." },
      { key: "rock-calc", kw: "underlayment rock pad coverage for a {S}", title: "Underlayment & Rock Pad Coverage for a {S}", desc: "Calculate exact 6 oz bottom felt and 8 oz top boulder pad square footage for a {S}." },
      { key: "cost-breakdown", kw: "total liner and underlayment budget for {S}", title: "Total Liner & Underlayment Budget for a {S}", desc: "Full itemized cost table comparing EPDM, RPE, and PVC waterproofing builds for a {S}." },
      { key: "fill-trim-timing", kw: "when to trim excess liner edges on a {S}", title: "When to Trim Excess Liner Edges on a {S}", desc: "Why holding back scissors until the {S} is 100% full prevents costly waterfall-side shortfalls." },
    ],
  },
  {
    id: "waterfall-stream-bog-filter-liners",
    transTarget: 95,
    infoTarget: 145,
    subjects: [
      "10-Ft Backyard Stream Liner",
      "15-Ft Tiered Waterfall Liner",
      "20-Ft Winding Creek Liner",
      "30-Ft Hillside Stream Liner",
      "Pondless Waterfall Basin Liner",
      "Upflow Gravel Bog Filter Liner",
      "Waterfall Spillway Weir Liner",
      "Dual-Cascade Rock Stream Liner",
      "Narrow 3-Ft Stream Channel Liner",
      "Wide 5-Ft Boulder Stream Liner",
    ],
    transAngles: [
      { key: "best-epdm", kw: "best 45 mil epdm {S}", title: "Best 45-Mil EPDM {S} Options", desc: "Compare flexible 45-mil EPDM rolls built to hug jagged waterfall steps and stream banks cleanly." },
      { key: "best-rpe", kw: "best puncture resistant rpe {S}", title: "Best Puncture-Resistant RPE {S}", desc: "Tear-proof reinforced RPE sheets engineered to withstand heavy angular waterfall rocks." },
      { key: "best-kit", kw: "best {S} kit with underlayment and tape", title: "Best {S} Kit With Underlayment & Seam Tape", desc: "Complete waterfall and stream liner kits bundled with 8 oz rock pads and splice tape." },
      { key: "best-roll-width", kw: "best commercial roll width for {S}", title: "Best Commercial Roll Width for a {S}", desc: "Minimize offcut waste by matching your stream width and berm height to standard 10-ft or 15-ft rolls." },
      { key: "best-boulder", kw: "best heavy duty {S} for large boulders", title: "Best Heavy-Duty {S} for Large Boulders", desc: "60-mil EPDM and double-underlayment setups for heavy cascading stone installations." },
      { key: "best-budget", kw: "best budget {S} under 150 dollars", title: "Best Budget {S} Picks Under $150", desc: "Cost-effective waterproof membranes for DIY backyard creeks and compact waterfalls." },
      { key: "best-diy", kw: "best easy install {S} for sloped yards", title: "Best Easy-Install {S} for Sloped Yards", desc: "Pliable, forgiving membranes that fold cleanly around tight stream bends and drop pools." },
      { key: "best-foam", kw: "best waterfall foam and liner seal for {S}", title: "Best Waterfall Foam & Liner Seal Kits for {S}", desc: "Pair fish-safe black expanding pond foam with top {S} membranes to direct water over rocks." },
      { key: "best-bog", kw: "best root proof liner for {S} gravel beds", title: "Best Root-Proof Liner for {S} Gravel Beds", desc: "Protect gravel-filled stream and bog pockets from aggressive aquatic plant rhizomes." },
      { key: "best-seam", kw: "best splice tape kit to connect {S}", title: "Best Splice Tape Kit to Connect a {S} to Main Pond", desc: "Watertight 3-inch and 6-inch seam kits to tie your {S} cleanly into your main pond liner." },
    ],
    infoTopics: [
      { key: "width-formula", kw: "exact width and berm overlap formula for {S}", title: "Exact Width & Berm Overlap Formula for a {S}", desc: "Calculate stream width + 2× berm height + 24-inch edge insurance so splashes never drain your pond." },
      { key: "overlap-shingle", kw: "overlapping {S} panels like roof shingles", title: "Overlapping {S} Panels Like Roof Shingles", desc: "How an 18-inch uphill-over-downhill shingle overlap seals multi-stage cascades without glue." },
      { key: "wicking-fix", kw: "stopping edge wicking leaks along a {S}", title: "Stopping Edge-Wicking Leaks Along a {S}", desc: "Eliminate mysterious daily water loss caused by soil, mulch, or moss dipping into your {S}." },
      { key: "berm-height", kw: "how high to raise side berms on a {S}", title: "How High to Raise Side Berms on a {S}", desc: "Build raised soil ledges 4 to 6 inches above dynamic water flow to keep {S} splashes inside." },
      { key: "spillway-seal", kw: "attaching {S} watertight to a waterfall weir", title: "Attaching {S} Watertight to a Waterfall Weir", desc: "Step-by-step faceplate silicone bead, stainless bolt torque, and top-flap alignment for {S}." },
      { key: "bog-depth", kw: "sizing gravel depth and liner cut for {S}", title: "Sizing Gravel Depth & Liner Cut for a {S}", desc: "Calculate extra fold allowance for 12 to 18 inch gravel upflow beds inside a {S}." },
      { key: "pondless-reservoir", kw: "calculating water holding capacity for {S}", title: "Calculating Reservoir Volume & Liner for a {S}", desc: "Size the underground AquaBlox or gravel basin so pump shutoff never overflows your {S}." },
      { key: "slope-steps", kw: "measuring steep elevation drops on a {S}", title: "Measuring Steep Elevation Drops on a {S}", desc: "Why horizontal map length underestimates sloped runs and how to tape-measure a finished {S}." },
      { key: "rock-cushion", kw: "preventing waterfall rock punctures in {S}", title: "Preventing Waterfall Rock Punctures in {S}", desc: "Place 8 oz geotextile scraps beneath every heavy capstone along your {S} drop zones." },
      { key: "seam-to-pond", kw: "joining a {S} to an existing pond liner", title: "Joining a {S} to an Existing Pond Liner", desc: "Compare dry-primed QuickSeam splicing vs mechanical elevated overlap into a main pond." },
      { key: "flow-rate", kw: "matching pump gph flow to {S} width", title: "Matching Pump GPH Flow to {S} Width", desc: "Prevent side-berm overflow by sizing liner wall height to 100 GPH per inch of weir width." },
      { key: "winding-curves", kw: "handling s curves without waste on a {S}", title: "Handling S-Curves Without Waste on a {S}", desc: "Decide when to buy one wide roll vs shingling two straight cuts on a curving {S}." },
      { key: "winter-drain", kw: "protecting {S} seams from winter ice dams", title: "Protecting {S} Seams From Winter Ice Dams", desc: "Prevent ice-diverted water from spilling over low side edges on a running winter {S}." },
      { key: "cleanout-pipe", kw: "installing a bog cleanout pipe through {S}", title: "Installing a Bog Cleanout Pipe Through {S}", desc: "Route upflow manifolds over the berm whenever possible instead of cutting holes in {S}." },
      { key: "finished-tape", kw: "verifying finished cascade contours for {S}", title: "Verifying Finished Cascade Contours for {S}", desc: "Drape a flexible tape down every drop pool and step before cutting your {S} sheet." },
    ],
  },
  {
    id: "rectangular-raised-patio-container-liners",
    transTarget: 90,
    infoTarget: 135,
    subjects: [
      "4x8x2 Ft Formal Rectangular Pond",
      "6x10x2.5 Ft Courtyard Reflecting Pool",
      "6x12x3 Ft Raised Koi Pond",
      "8x12x3 Ft Cinder-Block Pond",
      "4x6x2 Ft Raised Timber Sleeper Pond",
      "5x10x2.5 Ft Railroad-Tie Pond",
      "8x8x3 Ft Square Formal Pond",
      "3x6x1.5 Ft Cedar Patio Container Pond",
      "10x16x3.5 Ft Formal Architectural Pond",
    ],
    transAngles: [
      { key: "best-epdm", kw: "best 45 mil epdm liner for {S}", title: "Best 45-Mil EPDM Liner for a {S}", desc: "Compare exact commercial EPDM cuts for a {S} with minimal trim waste and crisp 90-degree corner folds." },
      { key: "best-box-weld", kw: "best custom box welded liner for {S}", title: "Best Custom Box-Welded Liner for a {S}", desc: "Eliminate corner pleats entirely inside a {S} using tailored box-welded EPDM and PVC liners." },
      { key: "best-pvc", kw: "best 30 mil pvc liner for {S}", title: "Best 30-Mil PVC Liner for a {S}", desc: "Budget-friendly flexible PVC cuts sized specifically for a {S} with capped coping rails." },
      { key: "best-underlay", kw: "best wall underlayment pad for {S}", title: "Best Wall Underlayment Pad for a {S}", desc: "Protect your {S} membrane from rough concrete block, mortar seams, and timber splinters." },
      { key: "best-rpe", kw: "best lightweight rpe liner for {S}", title: "Best Lightweight RPE Liner for a {S}", desc: "High-strength 24-mil RPE cuts that lower liner cost on large formal {S} structures." },
      { key: "best-clamp", kw: "best top cap edging and trim for {S}", title: "Best Top-Cap Edging & Clamping Hardware for {S}", desc: "Hide liner flaps cleanly beneath wood coping rails, aluminum batten bars, or limestone slabs." },
      { key: "best-kit", kw: "best complete liner and pad kit for {S}", title: "Best Complete Liner & Pad Kit for a {S}", desc: "Matched commercial sheet and protective geotextile felt bundles sized for a {S}." },
      { key: "lowest-waste", kw: "lowest waste commercial liner cut for {S}", title: "Lowest-Waste Commercial Liner Cut for a {S}", desc: "Compare commercial pre-cut sizes to minimize offcut waste and cost on a {S}." },
      { key: "best-sealant", kw: "best corner fold adhesive kit for {S}", title: "Best Corner-Fold Adhesive & Tape Kit for {S}", desc: "Bond hospital-fold vertical pleats flat against 90-degree walls inside a {S}." },
      { key: "best-window", kw: "best liner and bulkhead kit for {S}", title: "Best Liner & Wall Penetration Kit for a {S}", desc: "Seal returns, overflows, and skimmer openings cleanly through vertical {S} walls." },
    ],
    infoTopics: [
      { key: "exact-math", kw: "exact liner formula for 90 degree {S}", title: "Exact Liner Formula for a 90-Degree {S}", desc: "Calculate exact L + 2D + 2M dimensions and top-cap tuck allowance for a vertical-wall {S}." },
      { key: "hospital-fold", kw: "how to hospital fold corners inside a {S}", title: "How to Hospital-Fold Corners Inside a {S}", desc: "Step-by-step triangular dog-ear fold method to make a flat sheet fit a {S} like a custom box." },
      { key: "treated-wood", kw: "isolating liner from pressure treated wood in {S}", title: "Isolating Liner From Pressure-Treated Wood in {S}", desc: "Prevent splinters and copper preservatives from harming membranes inside a timber {S}." },
      { key: "cap-rail", kw: "clamping liner under coping cap rails on {S}", title: "Clamping Liner Under Coping Cap Rails on a {S}", desc: "Hide every millimeter of black rubber cleanly beneath overhanging timber or flagstone coping." },
      { key: "block-cushion", kw: "cushioning cinder block walls inside a {S}", title: "Cushioning Cinder-Block Walls Inside a {S}", desc: "Attach 8 oz geotextile or rigid foam board to masonry walls before dropping a {S} liner." },
      { key: "water-pressure", kw: "hydrostatic wall load bracing for raised {S}", title: "Hydrostatic Wall Load & Liner Tension in a {S}", desc: "Understand outward water pressure on raised walls and avoid drum-tight liner stretching." },
      { key: "waste-compare", kw: "commercial roll waste breakdown for a {S}", title: "Commercial Roll Waste Breakdown for a {S}", desc: "Compare standard pre-cut sizes vs custom box-welded cost on a formal {S}." },
      { key: "deck-weight", kw: "deck load and waterproofing checks for {S}", title: "Deck Load & Waterproofing Checks for a {S}", desc: "Verify pounds-per-square-foot structural safety before filling a patio or balcony {S}." },
      { key: "overflow-pipe", kw: "adding a hidden overflow bulkhead to a {S}", title: "Adding a Hidden Overflow Bulkhead to a {S}", desc: "Keep rainstorms from spilling over level formal coping stones on a {S}." },
      { key: "tape-pleats", kw: "taping vertical corner pleats flat in a {S}", title: "Taping Vertical Corner Pleats Flat in a {S}", desc: "Use 3-inch EPDM splice tape inside folded flaps so algae and debris never trap behind pleats." },
      { key: "finished-check", kw: "measuring finished interior walls of a {S}", title: "Measuring Finished Interior Walls of a {S}", desc: "Check diagonal squareness and true masonry depth before ordering a {S} liner." },
      { key: "winter-freeze", kw: "winterizing an above ground raised {S}", title: "Winterizing an Above-Ground Raised {S}", desc: "Why above-ground {S} walls freeze faster than in-ground ponds and how rigid insulation helps." },
      { key: "custom-vs-flat", kw: "box welded liner vs flat sheet for a {S}", title: "Box-Welded Liner vs Flat Sheet for a {S}", desc: "Weigh 2x custom fabrication cost against 45 minutes of neat DIY corner folding on a {S}." },
      { key: "skimmer-mount", kw: "mounting a through wall skimmer in a {S}", title: "Mounting a Through-Wall Skimmer in a {S}", desc: "Frame wall cutouts cleanly and sandwich the EPDM liner between dual gaskets." },
      { key: "metric-table", kw: "metric and imperial cut sheet for a {S}", title: "Metric & Imperial Cut Sheet for a {S}", desc: "Quick reference dimensions, underlayment area, and water volume in gallons and liters." },
    ],
  },
  {
    id: "large-farm-retention-swim-pond-liners",
    transTarget: 90,
    infoTarget: 135,
    subjects: [
      "20x30x4 Ft Natural Swim Pond",
      "25x40x5 Ft Backyard Swim Pond",
      "30x50x6 Ft Farm Irrigation Pond",
      "20x25x4 Ft Estate Koi Pond",
      "18x30x4 Ft Rainwater Retention Basin",
      "25x35x5 Ft Wildlife Wetland Pond",
      "30x40x5 Ft Livestock Watering Pond",
      "40x60x6 Ft Acreage Pond",
      "16x24x4.5 Ft Plunge Swim Pond",
    ],
    transAngles: [
      { key: "best-rpe", kw: "best 24 mil rpe liner for {S}", title: "Best 24-Mil RPE Liner for a {S}", desc: "Compare lightweight scrim-reinforced RPE rolls engineered to save thousands on a {S}." },
      { key: "best-epdm", kw: "best 45 mil epdm liner for {S}", title: "Best 45-Mil EPDM Liner for a {S}", desc: "Heavy-duty 45-mil and 60-mil rubber membrane options sized for a permanent {S}." },
      { key: "best-hdpe", kw: "best 30 mil hdpe geomembrane for {S}", title: "Best 30-Mil HDPE Geomembrane for a {S}", desc: "UV-stabilized agricultural and commercial geomembranes built for a {S}." },
      { key: "best-underlay", kw: "best heavy geotextile fabric roll for {S}", title: "Best Heavy Geotextile Fabric Roll for a {S}", desc: "Compare 8 oz and 10 oz wide-width underlayment rolls for large {S} subgrades." },
      { key: "best-seam-kit", kw: "best multi panel seam tape kit for {S}", title: "Best Multi-Panel Seam Tape Kit for a {S}", desc: "Join two standard commercial rolls cleanly for an oversized {S} with pro splice kits." },
      { key: "lowest-cost", kw: "lowest cost per sq ft liner for {S}", title: "Lowest Cost Per Sq Ft Liner for a {S}", desc: "Rank commercial EPDM, RPE, and LLDPE rolls by landed freight cost and minimal trim waste." },
      { key: "best-swim-safe", kw: "best bare foot safe liner for {S}", title: "Best Barefoot & Fish-Safe Liner for a {S}", desc: "Certified non-toxic membranes suitable for natural swim zones and aquatic regeneration beds." },
      { key: "best-puncture", kw: "best puncture proof liner for rocky {S}", title: "Best Puncture-Proof Liner for a Rocky {S}", desc: "High-tensile 30-mil RPE and 60-mil EPDM combinations for rough rural {S} excavations." },
      { key: "best-roll-match", kw: "best commercial roll size match for {S}", title: "Best Commercial Roll Size Match for a {S}", desc: "Exact single-roll vs two-panel seam economics for waterproofing a {S}." },
      { key: "best-repair", kw: "best heavy duty repair kit for {S}", title: "Best Heavy-Duty Repair & Patch Kit for a {S}", desc: "Keep commercial-grade splice tape and wide patch rolls ready for long-term {S} upkeep." },
    ],
    infoTopics: [
      { key: "exact-cut", kw: "calculating exact liner roll size for {S}", title: "Calculating Exact Liner Roll Size for a {S}", desc: "Compute required length, width, overlap, and total square footage for a {S}." },
      { key: "single-vs-seam", kw: "single oversized roll vs seaming two rolls for {S}", title: "Single Roll vs Seaming Two Rolls for a {S}", desc: "Compare crane/freight fees of a 1,200 lb roll against on-site seaming of two lighter panels." },
      { key: "freight-weight", kw: "shipping weight and crew size needed for {S}", title: "Shipping Weight & Crew Size Needed for a {S}", desc: "Exact dry weight of 45-mil EPDM vs 24-mil RPE rolls so delivery day runs smoothly." },
      { key: "anchor-trench", kw: "digging a perimeter anchor trench for a {S}", title: "Digging a Perimeter Anchor Trench for a {S}", desc: "Engineer a 12×18 inch backfilled earth trench to hold massive liner tension on a {S}." },
      { key: "gas-venting", kw: "preventing groundwater gas bubbles in a {S}", title: "Preventing Groundwater Gas Bubbles in a {S}", desc: "Install perforated relief pipes and breathable 8 oz geotextile beneath a deep {S}." },
      { key: "regen-zone", kw: "dividing swim basin and wetland zone in {S}", title: "Dividing Swim Basin & Wetland Zone in a {S}", desc: "Plan liner depth transitions over submerged dividing walls inside a {S}." },
      { key: "slope-ratio", kw: "safe earthen bank slope ratio for a {S}", title: "Safe Earthen Bank Slope Ratio for a {S}", desc: "Why 3:1 gradual soil slopes prevent slumping and protect large {S} geomembranes." },
      { key: "wind-uplift", kw: "preventing wind uplift while deploying {S}", title: "Preventing Wind Uplift While Deploying a {S}", desc: "Use sandbags and calm-morning staging to keep giant {S} sheets from catching gusts." },
      { key: "underlay-sqft", kw: "underlayment square footage calculator for {S}", title: "Underlayment Square Footage Guide for a {S}", desc: "Calculate 15-ft wide geotextile roll quantities including 12-inch overlap allowances." },
      { key: "cost-per-sqft", kw: "comparing 25 year total cost of {S} liners", title: "Comparing 25-Year Total Cost of {S} Liners", desc: "Full lifecycle budget modeling across RPE, LLDPE, 45-mil EPDM, and 60-mil EPDM for a {S}." },
      { key: "wildlife-hoof", kw: "protecting {S} shorelines from deer and hooves", title: "Protecting {S} Shorelines From Deer & Wildlife", desc: "Armor shallow entry slopes with washed gravel over 10 oz geotextile to prevent hoof tears." },
      { key: "finished-survey", kw: "laser and tape contour survey for a {S}", title: "Laser & Tape Contour Survey for a {S}", desc: "Verify maximum cross-sectional tape contours across the finished {S} dig before ordering." },
      { key: "overflow-spill", kw: "sizing a stormwater overflow spillway on {S}", title: "Sizing a Stormwater Overflow Spillway on a {S}", desc: "Protect earthen dams and liner anchor trenches during heavy seasonal cloudbursts." },
      { key: "water-volume", kw: "estimating water volume and fill time for {S}", title: "Estimating Water Volume & Fill Time for a {S}", desc: "Calculate total gallons, municipal vs well fill hours, and settling checks for a {S}." },
      { key: "metric-specs", kw: "metric and imperial spec sheet for a {S}", title: "Metric & Imperial Spec Sheet for a {S}", desc: "Convert square meters, roll widths, and kilograms cleanly for international {S} orders." },
    ],
  },
  {
    id: "pond-excavation-measuring-edging-tools",
    transTarget: 90,
    infoTarget: 155,
    subjects: [
      "100-Ft Fiberglass Excavation Tape",
      "Laser Transit & Pond Level Kit",
      "2-Inch EPDM Bottom Drain Flange",
      "Pond Skimmer Faceplate Seal Kit",
      "Pipe Boot & Wall Bulkhead Fitting",
      "Heavy-Duty EPDM Liner Shears",
      "Stone Coping & Edge Anchor Pin Kit",
      "Water Level Sight Tube Tool",
      "Geotextile Seam Pin & Tape Kit",
    ],
    transAngles: [
      { key: "best-measure", kw: "best {S} for measuring backyard pond digs", title: "Best {S} for Measuring Backyard Pond Digs", desc: "Compare accurate, waterproof {S} tools built for rectangular and irregular excavation contours." },
      { key: "best-pro", kw: "best contractor grade {S} for pond builders", title: "Best Contractor-Grade {S} for Pond Builders", desc: "Field-tested {S} hardware trusted by landscape crews for leak-free installations." },
      { key: "best-diy", kw: "best diy {S} for first time pond owners", title: "Best DIY {S} for First-Time Pond Owners", desc: "Easy-to-use {S} essentials that eliminate guesswork during excavation and liner trimming." },
      { key: "best-epdm", kw: "best {S} compatible with 45 mil epdm", title: "Best {S} Compatible With 45-Mil EPDM", desc: "Ensure clean cuts, airtight gaskets, and zero rubber damage with EPDM-rated {S}." },
      { key: "best-budget", kw: "best budget {S} under 50 dollars", title: "Best Budget {S} Picks Under $50", desc: "High-value {S} gear that pays for itself by preventing a single liner miscut or leak." },
      { key: "best-large", kw: "best {S} for deep koi ponds and streams", title: "Best {S} for Deep Koi Ponds & Streams", desc: "Extended-reach and heavy-seal {S} models engineered for 3–6 ft deep excavations." },
      { key: "best-rpe", kw: "best {S} compatible with rpe and pvc liners", title: "Best {S} Compatible With RPE & PVC Liners", desc: "Avoid torn seams or slipping gaskets using {S} hardware verified for poly and vinyl." },
      { key: "best-watertight", kw: "best leak proof {S} for liner penetrations", title: "Best Leak-Proof {S} for Liner Penetrations", desc: "Stainless-bolted compression flanges and fish-safe sealants for permanent underwater seals." },
      { key: "best-edging", kw: "best {S} for natural stone pond edging", title: "Best {S} for Natural Stone Pond Edging", desc: "Anchor liner overlaps invisibly beneath river boulders and flat flagstone coping." },
      { key: "best-kit", kw: "best all in one {S} installation bundle", title: "Best All-in-One {S} Installation Bundle", desc: "Everything needed to level, measure, cut, and seal a backyard pond liner cleanly." },
    ],
    infoTopics: [
      { key: "rect-vs-irreg", kw: "measuring rectangular vs irregular ponds with {S}", title: "Measuring Rectangular vs Irregular Ponds With {S}", desc: "Step-by-step layout method to capture true enclosing dimensions without under-ordering." },
      { key: "when-to-measure", kw: "when to verify finished excavation with {S}", title: "When to Verify Finished Excavation With {S}", desc: "Why you should always dig first and re-measure finished shelves before ordering your liner." },
      { key: "level-rim", kw: "leveling a sloped backyard pond rim with {S}", title: "Leveling a Sloped Backyard Pond Rim With {S}", desc: "Stop lopsided exposed black liner walls by matching rim elevations around the entire perimeter." },
      { key: "cut-safety", kw: "cutting a pond liner safely with {S}", title: "Cutting a Pond Liner Safely With {S}", desc: "Wait until full water weight settles before trimming excess overlap margins cleanly." },
      { key: "pipe-seal", kw: "sealing liner penetrations watertight with {S}", title: "Sealing Liner Penetrations Watertight With {S}", desc: "Cut undersized stretch holes and torque dual EPDM gaskets evenly for zero-drip pipes." },
      { key: "shelf-check", kw: "checking stepped plant shelf depth with {S}", title: "Checking Stepped Plant Shelf Depth With {S}", desc: "Verify 10 to 18 inch marginal ledges and account for vertical riser drops in liner math." },
      { key: "string-grid", kw: "building a 2 foot string grid using {S}", title: "Building a 2-Foot String Grid Using {S}", desc: "Map complex freeform kidney or L-shaped digs into accurate commercial liner rectangles." },
      { key: "capillary-break", kw: "creating a capillary edge break using {S}", title: "Creating a Capillary Edge Break Using {S}", desc: "Keep liner rims 2 inches above water level and isolated from surrounding lawn mulch." },
      { key: "skimmer-cutout", kw: "cutting the skimmer faceplate opening with {S}", title: "Cutting the Skimmer Faceplate Opening With {S}", desc: "Why you bolt the faceplate frame tight first and trim the inside window last." },
      { key: "slope-verify", kw: "measuring stream length and vertical drop with {S}", title: "Measuring Stream Length & Drop With {S}", desc: "Combine horizontal run and stepped waterfall drops so stream liners never fall short." },
      { key: "anchor-trench", kw: "laying out perimeter anchor trenches with {S}", title: "Laying Out Perimeter Anchor Trenches With {S}", desc: "Mark uniform 18-inch overlap setbacks outside your pond lip before laying geotextile." },
      { key: "coping-overhang", kw: "planning flagstone coping overhang with {S}", title: "Planning Flagstone Coping Overhang With {S}", desc: "Position 2-inch stone overhangs to shade EPDM edges from UV rays naturally." },
      { key: "bulkhead-torque", kw: "tightening bulkhead gaskets without pinching liner", title: "Tightening Bulkhead Gaskets Without Pinching Liner", desc: "Prevent bunched rubber ripples and slow leaks when securing {S} flanges." },
      { key: "error-margins", kw: "common pond measuring mistakes caught by {S}", title: "7 Costly Pond Measuring Mistakes Caught by {S}", desc: "Avoid measuring from dirt piles, skipping 2× depth, or ignoring uneven backyard slopes." },
      { key: "metric-check", kw: "imperial to metric conversion checks with {S}", title: "Imperial-to-Metric Conversion Checks With {S}", desc: "Verify feet-to-meters tolerances cleanly when ordering commercial European or US liners." },
      { key: "post-fill-audit", kw: "24 hour post fill perimeter audit using {S}", title: "24-Hour Post-Fill Perimeter Audit Using {S}", desc: "Confirm waterlines stay level and anchor margins hold firm before placing final coping." },
      { key: "recheck-rain", kw: "rechecking collapsed excavation walls after rain with {S}", title: "Rechecking Excavation Walls After Rain With {S}", desc: "Why overnight rain slumping widens pond widths and requires a quick pre-order tape check." },
    ],
  },
];

function slugify(str) {
  return str
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .replace(/-{2,}/g, "-");
}

function normalizeBag(kw) {
  return kw
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w && !["a", "an", "the", "for", "of", "to", "in", "on", "with", "and", "or"].includes(w))
    .sort()
    .join("|");
}

function clampMeta(desc, maxLen = 155) {
  const clean = desc.replace(/\s+/g, " ").trim();
  if (clean.length <= maxLen) return clean;
  return clean.slice(0, maxLen - 1).replace(/\s+\S*$/, "") + ".";
}

const usedSlugs = new Set();
const usedKeywords = new Set();
const usedBags = new Set();
const usedTitles = new Set();
const usedDescs = new Set();

const plan = [];
let nextId = 1;

function tryAdd(entry) {
  const slug = slugify(entry.slug);
  const kw = entry.primaryKeyword.toLowerCase().replace(/\s+/g, " ").trim();
  const bag = `${entry.type}::${normalizeBag(kw)}`;
  const title = entry.title.replace(/\s+/g, " ").trim();
  const desc = clampMeta(entry.metaDescription);

  if (
    usedSlugs.has(slug) ||
    usedKeywords.has(kw) ||
    usedBags.has(bag) ||
    usedTitles.has(title) ||
    usedDescs.has(desc)
  ) {
    return false;
  }

  usedSlugs.add(slug);
  usedKeywords.add(kw);
  usedBags.add(bag);
  usedTitles.add(title);
  usedDescs.add(desc);

  plan.push({
    id: nextId++,
    type: entry.type,
    cluster: entry.cluster,
    slug,
    primaryKeyword: kw,
    secondaryKeywords: entry.secondaryKeywords,
    searchIntentSummary: entry.searchIntentSummary,
    title,
    metaDescription: desc,
    relatedClusterSlugs: [],
    amazonProductFocus: entry.amazonProductFocus,
    targetWords: entry.type === "transactional" ? "1200-1800" : "900-1300",
    minWords: entry.type === "transactional" ? 1100 : 850,
    requiresImage: Boolean(entry.requiresImage),
    uniqueVisualBrief: entry.requiresImage ? entry.uniqueVisualBrief : null,
    status: "pending",
  });
  return true;
}

// 1. Add the EXACT 20 flagship transactional articles with requiresImage: true first
for (const f of FLAGSHIP_IMAGE_ITEMS) {
  const added = tryAdd({
    type: "transactional",
    cluster: f.cluster,
    slug: f.slug,
    primaryKeyword: f.primaryKeyword,
    secondaryKeywords: f.secondaryKeywords,
    searchIntentSummary: `Commercial buyer comparison for ${f.primaryKeyword} evaluating thickness, roll waste, underlayment pairing, and US/ES Amazon pricing.`,
    title: f.title,
    metaDescription: f.metaDescription,
    amazonProductFocus: f.amazonProductFocus,
    requiresImage: true,
    uniqueVisualBrief: f.uniqueVisualBrief,
  });
  if (!added) {
    throw new Error(`Failed to add flagship item: ${f.slug}`);
  }
}

// 2. Fill each cluster to exact transactionalTarget and informationalTarget
for (const c of CLUSTER_SPECS) {
  const existingTrans = plan.filter((p) => p.cluster === c.id && p.type === "transactional").length;
  let needTrans = c.transTarget - existingTrans;

  for (const angle of c.transAngles) {
    for (const subj of c.subjects) {
      if (needTrans <= 0) break;
      const kw = angle.kw.replace("{S}", subj);
      const title = angle.title.replace("{S}", subj);
      const desc = angle.desc.includes("{S}")
        ? angle.desc.replace("{S}", subj)
        : `${subj}: ${angle.desc}`;
      const slug = `${slugify(subj)}-${angle.key}`;
      const ok = tryAdd({
        type: "transactional",
        cluster: c.id,
        slug,
        primaryKeyword: kw,
        secondaryKeywords: [
          `${subj.toLowerCase()} commercial roll sizes`,
          `${subj.toLowerCase()} waste comparison`,
          `${subj.toLowerCase()} underlayment pairing`,
          `${subj.toLowerCase()} amazon price`,
        ],
        searchIntentSummary: `Commercial product comparison targeting "${kw}" with spec table, waste calculation, pros/cons, and buyer guide.`,
        title,
        metaDescription: desc,
        amazonProductFocus: `${subj} — Top Rated Pond Waterproofing Picks`,
        requiresImage: false,
        uniqueVisualBrief: null,
      });
      if (ok) needTrans--;
    }
    if (needTrans <= 0) break;
  }

  // Fallback extra transactional modifiers if any cluster still needs items
  const extraTransMods = [
    { key: "compare-brands", kw: "top rated {S} brand comparison", title: "Top-Rated {S} Brand Comparison & Buyer Review", desc: "Compare leading {S} manufacturers on tensile strength, commercial widths, warranty, and value." },
    { key: "buyers-guide", kw: "{S} buyers guide and size picks", title: "{S} Buyer's Guide & Lowest-Waste Size Picks", desc: "Complete {S} buyer's guide matching pond depth, soil type, and roll cut economics." },
  ];
  for (const mod of extraTransMods) {
    for (const subj of c.subjects) {
      if (needTrans <= 0) break;
      const kw = mod.kw.replace("{S}", subj);
      const title = mod.title.replace("{S}", subj);
      const desc = mod.desc.replace("{S}", subj);
      const ok = tryAdd({
        type: "transactional",
        cluster: c.id,
        slug: `${slugify(subj)}-${mod.key}`,
        primaryKeyword: kw,
        secondaryKeywords: [`${subj.toLowerCase()} review`, `${subj.toLowerCase()} roll cost`, `${subj.toLowerCase()} thickness`],
        searchIntentSummary: `Commercial buyer guide targeting "${kw}" with side-by-side product evaluations.`,
        title,
        metaDescription: desc,
        amazonProductFocus: `${subj} Commercial Pond Waterproofing Picks`,
        requiresImage: false,
        uniqueVisualBrief: null,
      });
      if (ok) needTrans--;
    }
  }

  if (needTrans !== 0) {
    throw new Error(`Cluster ${c.id} transactional shortage: ${needTrans}`);
  }

  // Informational articles (0 images, no "Best" in titles)
  let needInfo = c.infoTarget;
  for (const topic of c.infoTopics) {
    for (const subj of c.subjects) {
      if (needInfo <= 0) break;
      const kw = topic.kw.replace("{S}", subj);
      const title = topic.title.replace("{S}", subj);
      const desc = topic.desc.includes("{S}")
        ? topic.desc.replace("{S}", subj)
        : `${subj}: ${topic.desc}`;
      const slug = `${slugify(subj)}-${topic.key}`;
      const ok = tryAdd({
        type: "informational",
        cluster: c.id,
        slug,
        primaryKeyword: kw,
        secondaryKeywords: [
          `${subj.toLowerCase()} sizing math`,
          `${subj.toLowerCase()} excavation check`,
          `${subj.toLowerCase()} overlap guide`,
        ],
        searchIntentSummary: `Educational step-by-step sizing and excavation guide answering "${kw}" with formulas and data tables.`,
        title,
        metaDescription: desc,
        amazonProductFocus: `${subj} Matched Pond Liner & Underlayment`,
        requiresImage: false,
        uniqueVisualBrief: null,
      });
      if (ok) needInfo--;
    }
    if (needInfo <= 0) break;
  }

  // Extra informational depth topics if needed
  const extraInfoMods = [
    { key: "step-checklist", kw: "pre installation checklist for {S}", title: "Pre-Installation Excavation Checklist for {S}", desc: "Step-by-step subgrade inspection, stone removal, and contour verification checklist for {S}." },
    { key: "troubleshooting", kw: "fixing common sizing and fit issues on {S}", title: "Troubleshooting Sizing & Overlap Issues on {S}", desc: "Diagnose and resolve short overlaps, edge wicking, and corner tension issues on {S}." },
    { key: "storage-care", kw: "proper outdoor storage and handling for {S}", title: "Proper Storage & Cold-Weather Handling for {S}", desc: "Preserve adhesive tack, seam strength, and membrane life with proper storage of {S}." },
    { key: "field-test", kw: "24 hour leak and pressure check after {S}", title: "24-Hour Leak & Waterline Check After Using {S}", desc: "Verify watertight performance, zero drop rates, and secure edges after installing {S}." },
  ];
  for (const mod of extraInfoMods) {
    for (const subj of c.subjects) {
      if (needInfo <= 0) break;
      const kw = mod.kw.replace("{S}", subj);
      const title = mod.title.replace("{S}", subj);
      const desc = mod.desc.replace("{S}", subj);
      const ok = tryAdd({
        type: "informational",
        cluster: c.id,
        slug: `${slugify(subj)}-${mod.key}`,
        primaryKeyword: kw,
        secondaryKeywords: [`${subj.toLowerCase()} installation tips`, `${subj.toLowerCase()} overlap margin`, `${subj.toLowerCase()} contour check`],
        searchIntentSummary: `Educational troubleshooting and excavation guide answering "${kw}".`,
        title,
        metaDescription: desc,
        amazonProductFocus: `${subj} Pond Waterproofing Supplies`,
        requiresImage: false,
        uniqueVisualBrief: null,
      });
      if (ok) needInfo--;
    }
  }

  if (needInfo !== 0) {
    throw new Error(`Cluster ${c.id} informational shortage: ${needInfo}`);
  }
}

// 3. Wire Closed-Ring + Cross-Funnel Internal Links (0 orphan pages, every URL gets >= 3 inbound links)
const byCluster = new Map();
for (const item of plan) {
  if (!byCluster.has(item.cluster)) byCluster.set(item.cluster, []);
  byCluster.get(item.cluster).push(item);
}

for (const [, list] of byCluster.entries()) {
  const transList = list.filter((x) => x.type === "transactional");
  const infoList = list.filter((x) => x.type === "informational");

  for (let i = 0; i < list.length; i++) {
    const item = list[i];
    const rels = new Set();
    // Closed ring over entire cluster ensures every single URL receives >= 2 inbound links
    rels.add(list[(i + 1) % list.length].slug);
    rels.add(list[(i + 2) % list.length].slug);

    // Cross-funnel linking: info -> transactional in cluster, transactional -> sibling trans + info
    if (item.type === "informational") {
      rels.add(transList[i % transList.length].slug);
      rels.add(transList[(i + 7) % transList.length].slug);
    } else {
      rels.add(transList[(i + 3) % transList.length].slug);
      rels.add(infoList[i % infoList.length].slug);
    }

    rels.delete(item.slug);
    item.relatedClusterSlugs = Array.from(rels).slice(0, 4);
  }
}

// Write compact 1-line-per-object JSON
const lines = [
  "[",
  ...plan.map((item, idx) => `  ${JSON.stringify(item)}${idx < plan.length - 1 ? "," : ""}`),
  "]",
];
fs.writeFileSync(PLAN_PATH, lines.join("\n") + "\n", "utf8");

const transCount = plan.filter((p) => p.type === "transactional").length;
const infoCount = plan.filter((p) => p.type === "informational").length;
const imgCount = plan.filter((p) => p.requiresImage === true).length;
console.log(
  `Built data/seo-plan.json: ${plan.length} total (${transCount} transactional, ${infoCount} informational, ${imgCount} requiresImage:true).`
);
