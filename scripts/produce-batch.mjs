#!/usr/bin/env node
/**
 * Persistent Stage 1 Pilot & Stage 2 Batch Producer for PondLinerCut.com
 * - Reads pending items from data/seo-plan.json
 * - Writes natural, zero-cliché US English pond-liner sizing, commercial-roll waste,
 *   underlayment, and repair articles to src/content/articles/<slug>.json
 *   AND keeps src/content/articles-index.json synced
 * - Enforces strict word count gates:
 *     informational: 900-1,300 words (strict floor >= 850), ZERO images
 *     transactional: 1,200-1,800 words (strict floor >= 1,100)
 *       - ONLY the 20 items with requiresImage === true call generateImageForItem (< 100 KB .webp)
 *       - Remaining 980 transactional items have image: null & requiresImage: false
 * - Automatically prioritizes all pending requiresImage === true items first so Home photo gallery is 20/20 in Batch 1
 *
 * Usage:
 *   node scripts/produce-batch.mjs --pilot
 *   node scripts/produce-batch.mjs --limit 25
 *   node scripts/produce-batch.mjs --all --batch-size 25
 */
import fs from "node:fs";
import path from "node:path";
import {
  generateImageForItem,
  loadUsedPrompts,
  saveUsedPrompts,
} from "./generate-image.mjs";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");
const INDEX_PATH = path.join(ROOT, "src", "content", "articles-index.json");
fs.mkdirSync(ARTICLES_DIR, { recursive: true });

const PUBLISHED_DATE = "2026-12-10";

function loadPlan() {
  return JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
}

function savePlan(items) {
  const lines = [
    "[",
    ...items.map((it, i) => `  ${JSON.stringify(it)}${i < items.length - 1 ? "," : ""}`),
    "]",
  ];
  fs.writeFileSync(PLAN_PATH, lines.join("\n") + "\n", "utf8");
}

function hashSeed(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function pick(arr, seed, offset = 0) {
  return arr[(seed + offset) % arr.length];
}

function countWords(str) {
  if (!str) return 0;
  return String(str).trim().split(/\s+/).filter(Boolean).length;
}

function countArticleWords(article) {
  let total = 0;
  total += countWords(article.title);
  total += countWords(article.directAnswer);
  if (article.comparisonTable) {
    for (const h of article.comparisonTable.headers || []) total += countWords(h);
    for (const r of article.comparisonTable.rows || []) {
      for (const c of r) total += countWords(c);
    }
  }
  for (const p of article.products || []) {
    total += countWords(p.name) + countWords(p.bestFor) + countWords(p.analysis);
    for (const s of p.keySpecs || []) total += countWords(s);
    for (const pr of p.pros || []) total += countWords(pr);
    for (const co of p.cons || []) total += countWords(co);
  }
  for (const sec of article.sections || []) {
    total += countWords(sec.heading);
    for (const p of sec.paragraphs || []) total += countWords(p);
    for (const b of sec.bullets || []) total += countWords(b);
    if (sec.callout) total += countWords(sec.callout.label) + countWords(sec.callout.text);
    if (sec.table) {
      for (const h of sec.table.headers || []) total += countWords(h);
      for (const r of sec.table.rows || []) {
        for (const c of r) total += countWords(c);
      }
    }
  }
  if (article.buyersGuide) {
    total += countWords(article.buyersGuide.heading);
    for (const p of article.buyersGuide.paragraphs || []) total += countWords(p);
  }
  for (const f of article.faqs || []) {
    total += countWords(f.question) + countWords(f.answer);
  }
  return total;
}

// =========================================================================
// CLUSTER ENGINEERING PROFILES (Real Pond Waterproofing Brands, Cuts & Specs)
// =========================================================================
const CLUSTER_PROFILES = {
  "epdm-rubber-pond-liners": {
    family: "45-Mil & 60-Mil Fish-Safe EPDM Rubber",
    typicalCut: "10×15 ft to 25×30 ft · 45 mil (1.14 mm) · 0.29 lbs/sq ft",
    excavationRule: "Warm EPDM in direct sun for 30 minutes before folding, and never trim perimeter overlap until water fills 100% of the basin.",
    wasteTip: "Trimming 3 inches off maximum basin depth often drops a borderline 15.5×19.5 ft calculation down into a standard 15×20 ft commercial roll, cutting rubber waste by 180+ sq ft.",
    products: [
      {
        name: "Firestone PondGard 45-Mil Fish-Safe EPDM Pond Liner",
        badge: "Top Overall EPDM",
        materialGrade: "45-Mil (1.14 mm) EPDM",
        bestFor: "Deep koi ponds, freeze-thaw climates, and rock-edged backyard water gardens",
        rollSizes: "10×15, 15×20, 20×25, 25×30 ft",
        priceRange: "$165 – $540",
        keySpecs: ["300%+ elongation", "Cold flex to -40°F", "20-year UV warranty", "Zero fish-toxic leachates"],
        pros: ["Conforms tightly to irregular shelves and kidney curves without bridging", "Zero fire-retardants or algicides—tested safe for koi and amphibians", "Bonds permanently with 3-inch QuickSeam double-sided splice tape"],
        cons: ["Heavy at 0.29 lbs/sq ft (a 20×25 ft sheet weighs roughly 145 lbs dry)", "Requires 6–8 oz non-woven geotextile underneath over sharp shale"],
        queryUS: "Firestone PondGard 45 mil EPDM pond liner",
        queryES: "Firestone PondGard lamina EPDM estanque 1mm",
      },
      {
        name: "Anjon Manufacturing 45-Mil EPDM + Lifeguard Underlayment Kit",
        badge: "Best Value Bundle",
        materialGrade: "45-Mil EPDM + 6 oz Felt",
        bestFor: "Homeowners wanting matched liner and protective felt in a single shipment",
        rollSizes: "10×12, 10×15, 15×20, 20×25 ft",
        priceRange: "$189 – $580",
        keySpecs: ["25-year limited warranty", "Matched 6 oz non-woven felt", "Fish & plant safe", "Pre-folded commercial cuts"],
        pros: ["Eliminates math errors between liner area and protective underlayment coverage", "Supple calendered rubber handles steep 90-degree shelves cleanly", "Competitive landed price per square foot on mid-sized backyard rolls"],
        cons: ["Larger 20×30 ft bundles ship in multiple heavy boxes requiring two helpers", "Factory talc coating should be wiped clean before applying splice primer"],
        queryUS: "Anjon 45 mil EPDM pond liner with underlayment",
        queryES: "kit lamina estanque EPDM con malla geotextil",
      },
      {
        name: "Aquascape 45-Mil Contractor EPDM Pond & Stream Liner",
        badge: "Best Ecosystem Grade",
        materialGrade: "45-Mil (1.14 mm) EPDM",
        bestFor: "Rock-and-gravel ecosystem ponds, skimmers, and waterfall spillways",
        rollSizes: "10×15, 15×20, 20×20, 20×25 ft",
        priceRange: "$175 – $525",
        keySpecs: ["Uniform 45-mil gauge", "High UV ozone resistance", "20-year guarantee", "Skimmer-gasket ready"],
        pros: ["Consistent edge-to-edge thickness resists pinching under granite coping", "Soft corner-folding memory keeps box folds neat on vertical walls", "Trusted contractor compatibility with EPDM bulkhead and weir flanges"],
        cons: ["Priced slightly above generic 24-mil RPE on large rural excavations", "Dark matte surface heats quickly in midsummer sun during installation"],
        queryUS: "Aquascape 45 mil EPDM pond liner",
        queryES: "Aquascape lamina EPDM estanque jardin",
      },
      {
        name: "PondMAX Heavy-Duty 45-Mil Fish-Safe Rubber Liner",
        badge: "Best Flexible Mid-Range",
        materialGrade: "45-Mil (1.14 mm) EPDM",
        bestFor: "Mid-sized ornamental ponds, irregular bays, and raised sleeper builds",
        rollSizes: "8×10, 10×15, 15×15, 15×20 ft",
        priceRange: "$95 – $315",
        keySpecs: ["1.14 mm aquatic rubber", "Flexible down to freezing", "UV & ozone stable", "Low-waste pre-cuts"],
        pros: ["Wide spread of compact pre-cut sizes minimizes waste on 6×8 and 8×10 ponds", "Soft rubber surface grips flat slate edging cleanly without sliding", "Easy to cut and patch with standard butyl EPDM repair kits"],
        cons: ["Not as widely stocked in 30×50 ft commercial rolls as Firestone", "Still requires boulder rock pads directly beneath sharp waterfall stones"],
        queryUS: "PondMAX 45 mil EPDM rubber pond liner",
        queryES: "lamina caucho EPDM estanque 1mm peces",
      },
      {
        name: "Firestone 60-Mil Heavy Commercial EPDM Geomembrane",
        badge: "Best Heavy Commercial",
        materialGrade: "60-Mil (1.52 mm) EPDM",
        bestFor: "Natural swim ponds, boulder-armored edges, and 35+ year permanent builds",
        rollSizes: "15×20, 20×25, 20×30, 30×50 ft",
        priceRange: "$360 – $1,450",
        keySpecs: ["1.52 mm extra-thick rubber", "0.39 lbs/sq ft mass", "Extreme tear resistance", "30–40 yr service life"],
        pros: ["Extra 33% thickness over 45-mil absorbs heavy masonry and boulder pressure", "Virtually immune to accidental garden rake nicks along shallow rims", "Handles extreme freeze-thaw ground movement without seam fatigue"],
        cons: ["Very heavy—requires 3 to 4 people or machinery to deploy wide sheets", "Stiffer to fold into tight 90-degree corners on compact raised beds"],
        queryUS: "60 mil EPDM pond liner heavy duty",
        queryES: "lamina EPDM estanque 1.5mm gruesa",
      },
    ],
  },
  "hdpe-rpe-lldpe-pond-liners": {
    family: "24-Mil RPE, 20-Mil LLDPE & 30-Mil HDPE Liners",
    typicalCut: "15×20 ft to 30×50 ft · 24 mil (0.61 mm) · 0.11 lbs/sq ft",
    excavationRule: "Because reinforced RPE stretches far less than EPDM, drape a flexible fiberglass tape across every shelf contour before ordering so walls never bridge.",
    wasteTip: "RPE weighs roughly 60% less than 45-mil EPDM—choosing a 20×25 ft RPE cut saves $190 in material and 85 lbs of lifting weight over rubber.",
    products: [
      {
        name: "BTL Liners ArmorPro 24-Mil Scrim-Reinforced RPE Pond Liner",
        badge: "Top Reinforced RPE",
        materialGrade: "24-Mil Scrim RPE",
        bestFor: "Rocky excavations, large koi/wildlife ponds, and lightweight 2-person installs",
        rollSizes: "15×20, 20×25, 20×30, 30×50 ft",
        priceRange: "$135 – $690",
        keySpecs: ["Woven HDPE scrim core", "0.11 lbs/sq ft weight", "NSF-61 fish-safe", "20-year UV rating"],
        pros: ["Internal scrim weave halts puncture propagation across sharp subsoil", "Less than half the shipping weight of 45-mil EPDM on big ponds", "High tensile strength resists invasive maple and willow root tips"],
        cons: ["Stiffer fold creases than rubber on tight sub-6-foot courtyard basins", "Requires poly-compatible butyl seam tape or heat welding instead of rubber cement"],
        queryUS: "BTL ArmorPro 24 mil RPE pond liner",
        queryES: "lamina estanque polietileno reforzado RPE HDPE",
      },
      {
        name: "30-Mil Heavy-Duty Reinforced RPE Pond Geomembrane",
        badge: "Best Rocky-Soil Shield",
        materialGrade: "30-Mil Heavy RPE",
        bestFor: "Natural swim ponds, boulder slopes, and rural rainwater retention",
        rollSizes: "20×25, 20×30, 25×35, 30×50 ft",
        priceRange: "$260 – $980",
        keySpecs: ["30-mil laminated scrim", "High UV carbon black", "Extreme tear strength", "Aquaculture certified"],
        pros: ["Handles exposed above-waterline sunlight for 20+ years without chalking", "Resists wildlife hoof traffic and shifting gravel on shallow ramps", "Delivers near-EPDM longevity at 30–40% lower cost per square foot"],
        cons: ["Requires neat accordion-style pleat tucking on 90-degree formal corners", "Overkill stiffness for tiny patio container tubs under 8×10 ft"],
        queryUS: "30 mil reinforced polyethylene RPE pond liner",
        queryES: "geomembrana HDPE estanque 0.75mm reforzada",
      },
      {
        name: "20-Mil Flexible LLDPE Fish-Safe Pond Liner",
        badge: "Best Budget Large Sheet",
        materialGrade: "20-Mil Flexible LLDPE",
        bestFor: "Wide backyard wildlife ponds and budget builds on smooth loam or clay",
        rollSizes: "10×15, 15×20, 20×25, 25×30 ft",
        priceRange: "$78 – $310",
        keySpecs: ["Linear low-density poly", "More pliable than HDPE", "Zero plasticizers", "Lightweight fold pack"],
        pros: ["Drapes more naturally over rounded pond shelves than rigid 30-mil HDPE", "Lowest cost per square foot among true fish-safe poly membranes", "Easy single-person carry on 15×20 ft commercial cuts"],
        cons: ["Lacks internal woven scrim—always pair with 6 oz non-woven underlayment", "Lower puncture rating under jagged waterfall boulders than 45-mil EPDM"],
        queryUS: "20 mil LLDPE fish safe pond liner",
        queryES: "lamina LLDPE polietileno estanque flexible",
      },
      {
        name: "30-Mil Textured HDPE Slope-Grip Pond Liner",
        badge: "Best Steep-Slope Poly",
        materialGrade: "30-Mil Textured HDPE",
        bestFor: "Steep gravel-covered banks, retention basins, and root-heavy zones",
        rollSizes: "15×25, 20×30, 30×40 ft",
        priceRange: "$195 – $740",
        keySpecs: ["Micro-textured grip", "Root & chemical resistant", "UV stabilized", "High puncture yield"],
        pros: ["Textured friction surface keeps washed river gravel from sliding down banks", "Blocks aggressive bamboo and tree roots effectively", "Zero leaching into potable irrigation or wildlife water supplies"],
        cons: ["Rigid in cold weather—install above 55°F so membrane relaxes flat", "Bulkhead flanges require clean elastomeric gaskets and even torque"],
        queryUS: "30 mil HDPE pond liner fish safe",
        queryES: "lamina HDPE geomembrana estanque 0.8mm",
      },
    ],
  },
  "pvc-flexible-preformed-pond-liners": {
    family: "20–30 Mil Flexible PVC & Box-Welded / Preformed Basins",
    typicalCut: "8×10 ft to 15×20 ft · 20–30 mil PVC · 0.19 lbs/sq ft",
    excavationRule: "Keep exposed PVC rims shaded under coping flagstones or water so UV rays do not pull plasticizers out of the top 6 inches.",
    wasteTip: "Compact garden builds under 8×10×2 ft pair cleanly with a 15×15 ft or 12×15 ft cut, trimming upfront sheet spend under $110.",
    products: [
      {
        name: "TotalPond 20-Mil Textured Flexible PVC Pond Liner",
        badge: "Best Starter Budget PVC",
        materialGrade: "20-Mil Textured PVC",
        bestFor: "Compact ornamental garden ponds, shaded courtyards, and patio tubs",
        rollSizes: "7×10, 10×13, 13×20 ft",
        priceRange: "$38 – $119",
        keySpecs: ["Textured biofilm finish", "Lightweight easy cut", "10-year limited warranty", "Fish & plant safe"],
        pros: ["Textured finish accelerates beneficial nitrifying biofilm growth", "Cuts effortlessly with household shears around raised wood rims", "Lowest entry price for weekend starter water gardens"],
        cons: ["UV exposure dries thin 20-mil PVC faster than EPDM if edges stay bare", "Requires 6 oz underlayment pad over any rocky or root-filled soil"],
        queryUS: "TotalPond flexible PVC pond liner",
        queryES: "lamina PVC estanque jardin 0.5mm flexible",
      },
      {
        name: "TetraPond 30-Mil Heavy-Duty Flexible PVC Liner",
        badge: "Best Thick 30-Mil PVC",
        materialGrade: "30-Mil (0.76 mm) PVC",
        bestFor: "Goldfish ponds, raised timber beds, and stone-covered garden basins",
        rollSizes: "10×12, 10×15, 12×15, 15×20 ft",
        priceRange: "$68 – $185",
        keySpecs: ["50% thicker than 20-mil", "UV-stabilized resin", "Pliable corner folding", "Solvent-weld repairable"],
        pros: ["Noticeably higher tear resistance under river gravel than thin 20-mil sheets", "Repairs cleanly in minutes with underwater PVC vinyl cement", "Folds neatly into square timber frames without thick springy pleats"],
        cons: ["Stiffens below 40°F—install on a mild sunny afternoon", "Shorter 10–15 year UV horizon than 45-mil EPDM rubber"],
        queryUS: "30 mil flexible PVC pond liner fish safe",
        queryES: "lamina PVC estanque 1mm gruesa flexible",
      },
      {
        name: "Custom Box-Welded Architectural Pond Liner (PVC / EPDM)",
        badge: "Best Zero-Pleat Formal",
        materialGrade: "30-Mil PVC / 45-Mil EPDM",
        bestFor: "Formal rectangular reflecting pools and masonry courtyard koi basins",
        rollSizes: "4×8×2, 6×10×2.5, 8×12×3 ft tailored",
        priceRange: "$180 – $620",
        keySpecs: ["Factory-welded 90° corners", "Zero corner folds", "Exact wall drop fit", "Top-cap hem overlap"],
        pros: ["Eliminates unsightly corner pleats along crisp architectural block walls", "Drops straight into finished masonry frames with zero cutting waste", "Leaves no hidden folds where pond sludge and detritus can collect"],
        cons: ["Requires exact finished-wall measurements at six points before ordering", "Higher cost per square foot than folding a standard flat sheet yourself"],
        queryUS: "box welded rectangular pond liner",
        queryES: "lamina estanque rectangular soldada a medida",
      },
      {
        name: "Rigid HDPE Preformed Garden Pond Shell (50–275 Gal)",
        badge: "Best Rigid Drop-In",
        materialGrade: "Molded Rigid HDPE",
        bestFor: "Small urban gardens, rental homes, and instant built-in plant ledges",
        rollSizes: "50 gal, 125 gal, 165 gal, 275 gal",
        priceRange: "$79 – $265",
        keySpecs: ["Built-in plant shelves", "UV-resistant molded shell", "Zero folding needed", "Relocatable"],
        pros: ["Pre-engineered marginal shelves make plant placement effortless", "Can be dug up and relocated if you remodel your patio", "Immune to small root pokes when bedded cleanly in damp sand"],
        cons: ["Limited to shallow 18–24 inch depths—too shallow for full-grown koi", "Requires painstaking rim leveling and damp sand backfill to avoid cracks"],
        queryUS: "preformed rigid HDPE garden pond liner",
        queryES: "estanque prefabricado rigido HDPE jardin",
      },
    ],
  },
  "pond-underlayment-geotextile-rock-pads": {
    family: "6 oz & 8 oz Non-Woven Geotextile Underlayment & Rock Pads",
    typicalCut: "Match liner sq ft + 5–10% strip overlap · 6 oz (200 gsm) to 8 oz (270 gsm)",
    excavationRule: "Trim geotextile underlayment 2 inches short of the rubber liner's outer edge so fabric never peeks into soil and wicks pond water out by capillary action.",
    wasteTip: "Use leftover trimmed underlayment strips as top-side rock pads directly underneath heavy waterfall boulders and coping slabs.",
    products: [
      {
        name: "Anjon Lifeguard 6 oz Non-Woven Geotextile Pond Underlayment",
        badge: "Best All-Round 6 oz Felt",
        materialGrade: "6 oz Non-Woven Polypropylene",
        bestFor: "Standard loam, clay, and sandy garden ponds under 45-mil EPDM or RPE",
        rollSizes: "10×15, 15×20, 20×25, 15×50 ft",
        priceRange: "$45 – $185",
        keySpecs: ["400%+ puncture boost", "Breathable gas venting", "Rot & mildew proof", "Needle-punched felt"],
        pros: ["Vents subsurface soil gases so liners never float after heavy storms", "Soft lofted fibers cushion small gravel pieces missed during raking", "Will never rot, smell, or leach glues like salvaged household carpet"],
        cons: ["Extremely sharp shale or 150-lb boulders warrant stepping up to 8 oz", "Needs 6–12 inch overlaps taped together on steep vertical walls"],
        queryUS: "Anjon Lifeguard 6 oz pond underlayment geotextile",
        queryES: "manta geotextil no tejida estanque 300g",
      },
      {
        name: "8 oz Heavy-Duty Non-Woven Geotextile Rock Pad & Underlayment",
        badge: "Best Heavy 8 oz Shield",
        materialGrade: "8 oz (270 gsm) Non-Woven",
        bestFor: "Rocky excavations, root-heavy backyards, and top-side boulder cushions",
        rollSizes: "10×15, 12×25, 15×20, 15×30 ft",
        priceRange: "$68 – $245",
        keySpecs: ["High-density 8 oz felt", "Extreme puncture resistance", "Top & bottom liner safe", "Zero chemical binders"],
        pros: ["Ideal double-duty shield beneath the liner and over EPDM under heavy rocks", "Resists burrowing rodent claws, sharp stones, and concrete crack edges", "High hydrostatic flow rate keeps groundwater pressure equalized"],
        cons: ["Bulky roll volume when ordering wide 15×30 ft contractor lengths", "Requires sharp utility shears or hook blades to trim cleanly"],
        queryUS: "8 oz non woven geotextile pond underlayment rock pad",
        queryES: "geotextil protector estanque 400g alta densidad",
      },
      {
        name: "Aquascape Non-Woven Geotextile Pond Underlayment",
        badge: "Best Contractor Felt",
        materialGrade: "Needle-Punched Polypropylene",
        bestFor: "Rock-and-gravel ecosystem ponds, streams, and pondless basins",
        rollSizes: "10×15, 15×20, 15×50 ft",
        priceRange: "$55 – $210",
        keySpecs: ["Consistent high loft", "Drainage-friendly weave", "UV-stable fibers", "Ecosystem pond rated"],
        pros: ["Drapes smoothly down curved shelves without wrinkling under rubber", "Trusted protection beneath washed river rock beds and AquaBlox basins", "Holds overlap alignment cleanly when weighted with smooth stones"],
        cons: ["Slightly higher cost per sq ft than bulk civil-engineering geotextile rolls", "Must be trimmed inside the liner rim to prevent edge wicking"],
        queryUS: "Aquascape pond underlayment geotextile",
        queryES: "malla protectora geotextil estanque Aquascape",
      },
      {
        name: "10 oz Commercial Boulder & Root-Barrier Geotextile Mat",
        badge: "Best Root & Concrete Pad",
        materialGrade: "10 oz Heavy Felt",
        bestFor: "Relining rough cracked concrete basins and shielding near mature trees",
        rollSizes: "6×25, 12×25, 15×20 ft",
        priceRange: "$89 – $279",
        keySpecs: ["Extra-thick 10 oz cushion", "Concrete-crack isolation", "Heavy boulder load", "Tear resistant"],
        pros: ["Bridges jagged mortar joints and spalled concrete without telegraphing through EPDM", "Absorbs 200+ lb capstone point loads on waterfall ledges", "Prevents sharp tree-root stubs from poking upwards during dry summers"],
        cons: ["Thicker seams require careful placement so folds stay flat under coping", "Higher upfront cost than standard 6 oz felt on smooth dirt digs"],
        queryUS: "10 oz heavy duty non woven geotextile pond underlayment",
        queryES: "fieltro geotextil grueso 500g estanque rocas",
      },
    ],
  },
  "pond-liner-seam-tape-patch-repair-kits": {
    family: "EPDM Splice Tape, Primer, Cover Strips & Underwater Patch Kits",
    typicalCut: "Add 12 in (30 cm) liner overlap per structural seam · 3\" or 6\" tape width",
    excavationRule: "Always support EPDM seams over a flat 2×4 ft plywood board while priming and rolling—soft garden soil absorbs roller pressure and causes pinhole channels.",
    wasteTip: "Before paying to seam two smaller rolls, subtract 12 inches of overlap loss plus $55–$90 in tape and primer to check if a single larger commercial roll costs less.",
    products: [
      {
        name: "Firestone QuickSeam 3\" Double-Sided EPDM Splice Tape & Primer Kit",
        badge: "Best Structural Seam Kit",
        materialGrade: "3\" Self-Vulcanizing Butyl + Primer",
        bestFor: "Permanently joining two EPDM liner panels or tying stream runs into ponds",
        rollSizes: "3\" × 25 ft, 3\" × 50 ft, 3\" × 100 ft",
        priceRange: "$42 – $118",
        keySpecs: ["True vulcanizing bond", "Includes QuickPrime & scrubber", "Submerged-rated", "Fish-safe cured"],
        pros: ["Creates a molecular bond stronger than the surrounding EPDM rubber", "Dry, clean peel-and-roll install beats messy brush-on liquid contact cements", "Handles continuous hydrostatic pressure at 4–6 ft koi pond depths"],
        cons: ["Requires dry, clean, primed surfaces above 45°F during installation", "Not compatible with polyethylene RPE or vinyl PVC sheets"],
        queryUS: "Firestone QuickSeam 3 inch EPDM pond liner seam tape kit",
        queryES: "cinta union doble cara EPDM estanque imprimacion",
      },
      {
        name: "6-Inch Self-Adhesive EPDM Cover Strip & Tear Patch Roll",
        badge: "Best Long-Tear Repair",
        materialGrade: "6\" Cured EPDM + Butyl Backing",
        bestFor: "Sealing long rock cuts, spade slices, and reinforcing high-stress seams",
        rollSizes: "6\" × 10 ft, 6\" × 25 ft",
        priceRange: "$34 – $79",
        keySpecs: ["Wide 6-inch coverage", "Built-in butyl adhesive", "Round-corner trimmable", "UV & frost proof"],
        pros: ["Generous 3-inch margin on both sides of a tear stops peel-back permanently", "Cured EPDM top skin matches existing 45-mil black pond liner seamlessly", "Ideal for capping structural lap seams inside deep koi basins"],
        cons: ["Requires scrubbing algae and applying EPDM primer for maximum tack", "Needs firm rolling with a silicone or brass seam roller"],
        queryUS: "6 inch EPDM pond liner cover strip patch tape",
        queryES: "banda reparacion parche EPDM 15cm estanque",
      },
      {
        name: "Fish-Safe Underwater Pond Liner Patch & Sealant Kit",
        badge: "Best Emergency Wet Fix",
        materialGrade: "Underwater Butyl Patch + MS Polymer",
        bestFor: "Stopping active leaks below the waterline without evacuating koi fish",
        rollSizes: "8×8 in patches + 10 oz sealant tube",
        priceRange: "$24 – $49",
        keySpecs: ["Cures underwater", "Zero-solvent fish safe", "Works on EPDM, PVC & RPE", "Fast 10-min grab"],
        pros: ["Saves emergency fish-holding tank setup when a pinhole leaks mid-season", "Neutral-cure MS polymer adhesive bonds damp rubber, poly, and skimmer frames", "Compact kit stores cleanly in a shed for weekend peace of mind"],
        cons: ["Surface must still be brushed completely free of slippery biofilm algae", "Large structural multi-panel seams should still be drained and taped dry"],
        queryUS: "underwater fish safe pond liner patch repair kit",
        queryES: "kit reparacion fugas estanque bajo agua seguro peces",
      },
      {
        name: "2-Inch Silicone Seam Roller & Brass Detail Roller Set",
        badge: "Essential Seam Tool",
        materialGrade: "High-Temp Silicone + Brass Edge Roller",
        bestFor: "Pressing air pockets out of EPDM splice tape, cover strips, and patches",
        rollSizes: "2\" Silicone + 6 mm Brass Penny Roller",
        priceRange: "$18 – $34",
        keySpecs: ["Ball-bearing smooth roll", "Brass corner detail wheel", "Hardwood grip", "Zero liner gouging"],
        pros: ["Applies even high-PSI pressure so butyl tape bonds completely edge to edge", "Narrow brass roller flattens tricky T-joints and folded corner step-downs", "Prevents microscopic air channels that cause slow mysterious pond leaks"],
        cons: ["Must still be paired with a rigid flat backing board beneath the liner", "Clean primer residue off rollers promptly after use"],
        queryUS: "silicone pond liner seam roller brass detail roller",
        queryES: "rodillo silicona presion uniones lamina EPDM",
      },
    ],
  },
  "koi-fish-wildlife-pond-liner-sizing": {
    family: "Koi Basin, Goldfish & Stepped-Shelf Wildlife Liners",
    typicalCut: "L + 2D + 2M (minimum 1.5 ft overlap) · 45-mil EPDM or 24-mil RPE",
    excavationRule: "Koi ponds require 3 to 5 ft minimum depth for predator defense and winter survival—always check finished stepped shelves with a draped fiberglass tape before buying.",
    wasteTip: "Compare both orientations of standard commercial sheets (15×20 vs 20×20 vs 20×25 ft) before finalizing pond width; shaving 6 inches off a shelf can save $150+.",
    products: [
      {
        name: "Firestone PondGard 15×20 Ft 45-Mil Koi Pond Liner",
        badge: "Most Popular Backyard Cut",
        materialGrade: "45-Mil Fish-Safe EPDM",
        bestFor: "Classic 8×12×2.5 ft or 7×12×3 ft stepped koi and goldfish ponds",
        rollSizes: "15×20 ft (300 sq ft)",
        priceRange: "$245 – $295",
        keySpecs: ["300 sq ft commercial cut", "87 lbs dry weight", "Certified fish-safe", "20-year UV warranty"],
        pros: ["Sweet-spot backyard size manageable by two adults on install day", "Zero plasticizer leaching keeps sensitive koi gills and water plants safe", "Hugs 12-inch marginal plant shelves smoothly with clean corner folds"],
        cons: ["Falls short on ponds deeper than 3.5 ft unless width is narrowed under 6 ft", "Pair with 315 sq ft of 6 oz non-woven geotextile underlayment"],
        queryUS: "15x20 45 mil Firestone PondGard EPDM pond liner",
        queryES: "lamina EPDM estanque 4x6 metros 1mm peces",
      },
      {
        name: "Anjon 20×25 Ft 45-Mil EPDM Deep Koi Liner + Underlayment Kit",
        badge: "Best Deep Koi Bundle",
        materialGrade: "45-Mil EPDM + 6 oz Felt",
        bestFor: "10×15×3.5 ft and 11×16×3 ft overwintering koi ponds with shelves",
        rollSizes: "20×25 ft (500 sq ft)",
        priceRange: "$440 – $540",
        keySpecs: ["500 sq ft matched kit", "145 lbs rubber weight", "25-year limited warranty", "Bottom-drain compatible"],
        pros: ["Covers deep 3.5 to 4 ft overwintering zones with full 1.5 ft edge overlap", "Included geotextile underlayment shields deep floors from sharp subsoil", "Eliminates risky center seams on 1,500 to 3,000 gallon koi basins"],
        cons: ["Heavy roll needs three helpers or a hand truck to carry into backyards", "Requires careful pre-dig tape verification to stay inside 20×25 limits"],
        queryUS: "20x25 45 mil EPDM pond liner with underlayment",
        queryES: "lamina EPDM estanque 6x8 metros con geotextil",
      },
      {
        name: "BTL ArmorPro 20×25 Ft 24-Mil Fish-Safe RPE Wildlife Liner",
        badge: "Best Lightweight Large Cut",
        materialGrade: "24-Mil Scrim RPE",
        bestFor: "Large wildlife frog ponds and rocky-soil koi excavations on a budget",
        rollSizes: "20×25 ft (500 sq ft)",
        priceRange: "$245 – $310",
        keySpecs: ["55 lbs dry weight", "NSF-61 fish-safe", "Woven puncture scrim", "Saves ~$190 vs EPDM"],
        pros: ["90 pounds lighter than an identical 20×25 ft 45-mil EPDM sheet", "Blocks roots and angular stones along sloped amphibian escape beaches", "Low cost per square foot lets you build larger wildlife habitats"],
        cons: ["Slightly crisper corner pleats than rubber along vertical walls", "Confirm exact stepped shelf contour first since RPE stretches minimally"],
        queryUS: "20x25 24 mil reinforced RPE fish safe pond liner",
        queryES: "lamina estanque HDPE reforzado 6x8 metros",
      },
      {
        name: "Aquascape 10×15 Ft 45-Mil EPDM Starter Koi & Lily Liner",
        badge: "Best Compact Garden Cut",
        materialGrade: "45-Mil Fish-Safe EPDM",
        bestFor: "4×9×2 ft and 5×10×2 ft goldfish, water-lily, and wildlife ponds",
        rollSizes: "10×15 ft (150 sq ft)",
        priceRange: "$135 – $175",
        keySpecs: ["150 sq ft commercial cut", "44 lbs easy lift", "20-year warranty", "Pliable rubber finish"],
        pros: ["Single person can unroll, center, and fold in under an hour", "Minimal trim waste for compact suburban backyard water gardens", "Long-term 45-mil rubber upgrade over short-lived budget PVC"],
        cons: ["Too narrow for 3-foot-deep koi basins wider than 3 feet", "Add a 10×15 ft 6 oz underlayment pad underneath for full protection"],
        queryUS: "10x15 45 mil Aquascape EPDM pond liner",
        queryES: "lamina estanque EPDM 3x5 metros 1mm",
      },
    ],
  },
  "waterfall-stream-bog-filter-liners": {
    family: "Waterfall, Winding Stream & Upflow Bog Filter Liners",
    typicalCut: "Stream Width + (2 × Berm Depth) + 2–3 ft Splash Insurance · 45-mil EPDM",
    excavationRule: "Never skimp on stream width—build soil side berms 4 to 6 inches above dynamic water flow and leave 18 inches of uphill-over-downhill shingle overlap at every drop.",
    wasteTip: "Buying a dedicated 10×15 ft or 10×25 ft stream strip and overlapping it 18 inches into the main pond often saves 300+ sq ft of waste versus buying one giant L-shaped sheet.",
    products: [
      {
        name: "Aquascape 10×15 Ft & 10×25 Ft 45-Mil EPDM Stream Liner",
        badge: "Best Stream & Cascade Cut",
        materialGrade: "45-Mil Flexible EPDM",
        bestFor: "2 to 4 ft wide backyard creeks, stepped cascades, and pondless spillways",
        rollSizes: "10×15, 10×20, 10×25, 10×50 ft",
        priceRange: "$145 – $435",
        keySpecs: ["10-ft contractor width", "High rock-pinch resistance", "Pliable bend folds", "20-year UV life"],
        pros: ["10-foot width gives full splash-berm insurance on 3-to-4-foot streams", "Conforms cleanly around winding S-curves and drop pools without puckering", "Ties effortlessly into waterfall weir boxes with silicone and stainless screws"],
        cons: ["Heavy boulder drops require extra 8 oz top-side rock pad cushions", "Long 50-ft rolls should be cut or shingled neatly along curved slopes"],
        queryUS: "10x25 45 mil EPDM waterfall stream pond liner",
        queryES: "lamina EPDM cascada arroyo estanque 3x8m",
      },
      {
        name: "Firestone PondGard 45-Mil Bog & Wetland Filter Liner",
        badge: "Best Bog Filter Liner",
        materialGrade: "45-Mil Fish-Safe EPDM",
        bestFor: "12–18 inch gravel-filled upflow bog filters planted with aggressive iris",
        rollSizes: "10×12, 10×15, 15×15 ft",
        priceRange: "$125 – $235",
        keySpecs: ["Zero root penetration", "Gravel-load rated", "Watertight bulkhead ready", "Fish & plant safe"],
        pros: ["Resists vigorous sedge, rush, and water-iris roots inside pea-gravel beds", "High elongation handles uneven gravel settling over perforated PVC manifolds", "Pairs seamlessly with 3-inch splice tape to join directly to main ponds"],
        cons: ["Always double-pad the bog floor with 8 oz felt before dumping angular gravel", "Plan extra 18-inch spillway lip where the bog overflows into the main basin"],
        queryUS: "Firestone 45 mil EPDM pond liner bog filter",
        queryES: "lamina EPDM filtro pantano grava estanque",
      },
      {
        name: "8 oz Top-Side Waterfall Boulder Cushion & Underlayment",
        badge: "Essential Waterfall Shield",
        materialGrade: "8 oz Needle-Punched Felt",
        bestFor: "Protecting stream liners beneath 100+ lb weir rocks and cascade ledges",
        rollSizes: "5×25, 10×15, 10×25 ft",
        priceRange: "$48 – $135",
        keySpecs: ["High-density boulder pad", "Stops shear punctures", "Rot-proof polypropylene", "Easy utility-knife cut"],
        pros: ["Prevents heavy waterfall stones from grinding pinholes into rubber over winter", "Trims neatly behind boulders so zero fabric remains visible above water", "Extends stream liner reliability under active turbulent flow"],
        cons: ["Keep top-side pads fully submerged or inside the berm so they never wick water", "Adds a small upfront cost that saves expensive waterfall teardown repairs"],
        queryUS: "8 oz geotextile waterfall rock pad pond underlayment",
        queryES: "manta geotextil 400g protector rocas cascada",
      },
      {
        name: "Fish-Safe Black Expanding Waterfall Foam & Sealant Kit",
        badge: "Best Flow Director",
        materialGrade: "UV-Resistant Black Polyurethane Foam",
        bestFor: "Channelling water over cascade rocks instead of letting it vanish underneath",
        rollSizes: "12 oz & 24 oz cans + applicator",
        priceRange: "$22 – $58",
        keySpecs: ["Fish & plant safe cured", "UV-stable charcoal black", "Bonds stone to EPDM", "Zero structural leak"],
        pros: ["Forces 100% of pump GPH over visible stone lips for louder, fuller cascades", "Blends naturally into dark rock shadows once cured", "Helps lock smaller framing pebbles securely along stream berms"],
        cons: ["Foam directs flow—it is NOT a substitute for proper raised liner berms", "Trim cured foam neatly and dust with dry sand for an invisible finish"],
        queryUS: "black fish safe waterfall pond foam sealant",
        queryES: "espuma negra cascada estanque segura peces",
      },
    ],
  },
  "rectangular-raised-patio-container-liners": {
    family: "Formal Rectangular, Raised Timber & Masonry Wall Liners",
    typicalCut: "Internal L + (2 × Wall Height) + (2 × Cap Overlap) · 45-mil EPDM or Box-Welded",
    excavationRule: "Measure internal rectangular length, width, and wall depth at six points and check diagonals for squareness before cutting or ordering box-welded liners.",
    wasteTip: "Hospital-folding a standard 12×15 ft EPDM sheet into a 4×8×2.5 ft raised timber pond cuts cost by nearly 50% compared to custom factory box-welding.",
    products: [
      {
        name: "Firestone 45-Mil EPDM Cut for Raised Timber & Block Ponds",
        badge: "Best Fold-Friendly EPDM",
        materialGrade: "45-Mil Fish-Safe EPDM",
        bestFor: "DIY hospital-fold raised railway-sleeper and cinder-block koi ponds",
        rollSizes: "10×12, 12×15, 15×15, 15×20 ft",
        priceRange: "$120 – $290",
        keySpecs: ["Crisp corner-fold memory", "Splinter-resistant w/ felt", "Clamps under top rails", "20-year UV rating"],
        pros: ["Tucks cleanly into tight 90-degree triangular pleats taped flat with splice tape", "Clamps effortlessly underneath overhanging cedar or limestone cap rails", "Handles mild wood shifting and thermal expansion without tearing"],
        cons: ["Line rough timber sleepers or masonry block with 8 oz felt or rigid foam first", "Leaves folded triangular flaps in corners unless taped flush"],
        queryUS: "12x15 45 mil EPDM pond liner raised pond",
        queryES: "lamina EPDM estanque elevado madera 4x5m",
      },
      {
        name: "Custom Box-Welded 30-Mil / 45-Mil Rectangular Pond Liner",
        badge: "Best Zero-Pleat Finish",
        materialGrade: "Factory Box-Welded Membrane",
        bestFor: "Architectural courtyard reflecting pools requiring dead-flat vertical walls",
        rollSizes: "Custom 4×8, 6×10, 6×12, 8×12 ft",
        priceRange: "$195 – $590",
        keySpecs: ["Zero corner pleats", "Laser-cut wall height", "Built-in top flange", "Clean modern look"],
        pros: ["Installs in minutes with zero wrestling over bulky rubber dog-ears", "Eliminates hidden corner pockets where organic sludge accumulates", "Ideal for sleek dark-mirror contemporary architectural reflecting pools"],
        cons: ["Zero tolerance for inaccurate wall measurements—measure finished frame first", "Lead times and per-square-foot pricing run higher than flat rolls"],
        queryUS: "custom box welded rectangular pond liner",
        queryES: "lamina estanque rectangular medida esquinas soldadas",
      },
      {
        name: "TotalPond 8×10 & 10×12 Flexible Patio Container Liner",
        badge: "Best Patio & Deck Tub",
        materialGrade: "20–30 Mil Flexible PVC / EPDM",
        bestFor: "Cedar planter boxes, half-barrel water gardens, and balcony tubs",
        rollSizes: "7×10, 8×10, 10×12 ft",
        priceRange: "$36 – $95",
        keySpecs: ["Compact low-waste cuts", "Easy scissor trimming", "Lightweight handling", "Fish & lily safe"],
        pros: ["Sized specifically for 2×4 ft to 4×6 ft patio builds with minimal scrap", "Soft enough to staple cleanly above the waterline beneath wood trim caps", "Budget-friendly waterproofing for small urban terraces"],
        cons: ["Check balcony structural weight limits before filling (>8.34 lbs per gallon)", "Shield top rim with wood trim so UV rays do not dry thin PVC"],
        queryUS: "8x10 flexible pond liner patio container water garden",
        queryES: "lamina estanque terraza jardinera 2x3m",
      },
      {
        name: "8 oz Wall-Cushion Geotextile Pad for Timber & Masonry",
        badge: "Essential Wall Barrier",
        materialGrade: "8 oz Non-Woven Polypropylene",
        bestFor: "Isolating membranes from treated lumber splinters and concrete mortar",
        rollSizes: "6×25, 10×15, 12×15 ft",
        priceRange: "$44 – $115",
        keySpecs: ["Protects against splinters", "Blocks masonry abrasion", "Easy contact-tack mount", "Rot-proof felt"],
        pros: ["Prevents rough cinder-block seams from abrading EPDM under hydrostatic load", "Creates a clean physical barrier against pressure-treated timber chemicals", "Fast to hang along interior walls before lowering the liner"],
        cons: ["Use stainless staples only near the very top cap rail above water level", "Overlap wall strips cleanly at corners so no sharp block edge peeks through"],
        queryUS: "8 oz geotextile felt underlayment raised pond wall",
        queryES: "fieltro geotextil protector paredes estanque elevado",
      },
    ],
  },
  "large-farm-retention-swim-pond-liners": {
    family: "Large Commercial Rolls (25×30 to 30×50 ft) & Multi-Panel Seams",
    typicalCut: "25×30 ft, 30×40 ft, 30×50 ft or Seamed RPE/EPDM Panels",
    excavationRule: "Anchor oversized liners in a 12×18 inch perimeter earth trench backfilled with compacted soil, and stage sandbags every 8 feet to stop wind uplift during unrolling.",
    wasteTip: "On basins above 1,200 sq ft, switching from 45-mil EPDM to 24-mil or 30-mil reinforced RPE saves 35–45% on material and eliminates crane/forklift freight surcharges.",
    products: [
      {
        name: "BTL ArmorPro 30×50 Ft 24-Mil & 30-Mil Reinforced RPE Roll",
        badge: "Best Large-Pond Value",
        materialGrade: "24–30 Mil Scrim RPE",
        bestFor: "Natural swim ponds, farm irrigation reservoirs, and acreage wildlife basins",
        rollSizes: "25×30, 30×40, 30×50, 40×60 ft",
        priceRange: "$540 – $1,890",
        keySpecs: ["165–220 lbs manageable roll", "NSF-61 potable/fish safe", "High tear-stop scrim", "20-year UV life"],
        pros: ["Saves $800+ and over 300 lbs of freight weight vs equivalent 45-mil EPDM", "Scrim core handles rural rocky clay and shifting bank loads safely", "Factory-welded custom mega-panels available for zero field seaming"],
        cons: ["Requires smooth 3:1 earthen bank slopes and 8 oz underlayment below gravel", "Needs calm low-wind morning weather when unfolding wide 30×50 ft sheets"],
        queryUS: "30x50 reinforced polyethylene RPE farm pond liner",
        queryES: "lamina estanque grande riego 10x15m HDPE reforzado",
      },
      {
        name: "Firestone PondGard 25×30 & 30×50 Ft 45-Mil EPDM Roll",
        badge: "Best Natural Swim Pond EPDM",
        materialGrade: "45-Mil Fish-Safe EPDM",
        bestFor: "Barefoot-friendly natural swimming ponds with planted regeneration zones",
        rollSizes: "25×30, 25×50, 30×50 ft",
        priceRange: "$720 – $1,650",
        keySpecs: ["Soft underfoot feel", "300% stretch over contours", "20–30+ yr life", "Easy field QuickSeam"],
        pros: ["Smooth flexible rubber conforms over dividing regeneration walls cleanly", "Easy to seam a second panel on-site using 3-inch QuickSeam splice tape", "Proven 30+ year track record in European and US natural swimming ponds"],
        cons: ["A 30×50 ft roll weighs ~435 lbs—requires liftgate delivery and 4–5 crew", "Higher per-square-foot investment than scrim-reinforced RPE"],
        queryUS: "25x30 30x50 45 mil Firestone PondGard EPDM pond liner",
        queryES: "rollo lamina EPDM estanque natural 8x10m 1mm",
      },
      {
        name: "30-Mil Agricultural HDPE Retention Basin Geomembrane",
        badge: "Best UV Retention Basin",
        materialGrade: "30-Mil UV-Stabilized HDPE",
        bestFor: "Stormwater retention ponds, livestock waterers, and fluctuating shorelines",
        rollSizes: "20×30, 30×50, 40×50 ft",
        priceRange: "$490 – $1,420",
        keySpecs: ["Chemical & UV immune", "High puncture yield", "Exposed-shoreline rated", "Zero soil leaching"],
        pros: ["Withstands dry-down periods and intense direct sun without cracking", "Blocks livestock hoof punctures when armored with washed gravel ramps", "Economical coverage for rural acreage basins over 1,500 sq ft"],
        cons: ["Less pliable than EPDM around sharp internal ledges", "Field seaming large HDPE panels requires wedge welding or heavy poly tape"],
        queryUS: "30 mil HDPE retention farm pond liner roll",
        queryES: "geomembrana HDPE embalse balsa riego 0.75mm",
      },
      {
        name: "15×50 Ft Commercial 8 oz Non-Woven Geotextile Roll",
        badge: "Best Large-Dig Underlayment",
        materialGrade: "8 oz Non-Woven Polypropylene",
        bestFor: "Covering wide swim ponds and rural digs rapidly with fewer strip overlaps",
        rollSizes: "12×50, 15×50, 15×100 ft",
        priceRange: "$165 – $480",
        keySpecs: ["750–1,500 sq ft rolls", "Vents groundwater gas", "High puncture cushion", "Contractor grade"],
        pros: ["15-ft wide rolls cut installation time in half across large basins", "Critical gas-venting pathway beneath heavy deep-water basins", "Doubles as gravel-armor padding on natural swim-pond entry stairs"],
        cons: ["Calculate an extra 10% square footage for 12-inch strip overlaps", "Keep rolls dry before unrolling so they remain lightweight to position"],
        queryUS: "15x50 8 oz non woven geotextile pond underlayment roll",
        queryES: "rollo geotextil no tejido 400g estanque grande",
      },
    ],
  },
  "pond-excavation-measuring-edging-tools": {
    family: "Excavation Measuring Tapes, Bulkheads & Edge Anchoring Hardware",
    typicalCut: "Verify both enclosing rectangle AND draped tape contour after digging",
    excavationRule: "Never cut a pond liner or skim-box window until the excavation is 100% finished, rim levels are verified with a transit or water level, and full water weight settles the sheet.",
    wasteTip: "Spending $25 on a 100-ft waterproof fiberglass reel tape before ordering your liner prevents $200+ restocking fees or emergency splicing on miscut sheets.",
    products: [
      {
        name: "100-Ft Open-Reel Waterproof Fiberglass Excavation Tape",
        badge: "Best Contour Measuring Tool",
        materialGrade: "Non-Stretch Fiberglass Ribbon",
        bestFor: "Draping down finished pond walls, shelves, and irregular kidney basins",
        rollSizes: "100 ft (30 m) dual imperial/metric",
        priceRange: "$18 – $32",
        keySpecs: ["Dual ft/in & cm/m markings", "Mud & water washable", "Zero metal rust", "Flexible contour drape"],
        pros: ["Follows stepped plant shelves and curved floors accurately without kinking", "Rinses clean after muddy excavation checks with zero blade rust", "Dual feet and meter graduations simplify US and European roll sizing"],
        cons: ["Requires a stake or second person to hold the zero hook on wide digs", "Do not pull violently over jagged concrete corners"],
        queryUS: "100 ft fiberglass open reel tape measure waterproof",
        queryES: "cinta metrica fibra vidrio 30m impermeable",
      },
      {
        name: "2-Inch & 3-Inch Heavy EPDM Compression Bulkhead Flange Kit",
        badge: "Best Watertight Penetration",
        materialGrade: "Schedule-80 ABS + Dual EPDM Gaskets",
        bestFor: "Bottom drains, wall returns, overflows, and gravity filter pipes",
        rollSizes: "1.5\", 2\", 3\", 4\" pipe sizes",
        priceRange: "$22 – $59",
        keySpecs: ["Stainless steel bolts", "Dual ribbed EPDM gaskets", "Zero-drip clamping", "Fish-safe materials"],
        pros: ["Compresses 45-mil EPDM evenly without twisting or bunching rubber", "Allows clean underwater plumbing without relying solely on silicone caulk", "Built for 20+ years submerged under deep koi basin water pressure"],
        cons: ["Cut the liner hole slightly undersized and trim inside the bolted ring last", "Never overtighten bolts unevenly—alternate in a star pattern"],
        queryUS: "2 inch pond liner bulkhead fitting EPDM gasket flange",
        queryES: "pasamuros estanque junta EPDM brida estanca",
      },
      {
        name: "Fish-Safe Black 100% Pond Silicone & Skimmer Faceplate Sealant",
        badge: "Best Skimmer & Weir Seal",
        materialGrade: "Neutral-Cure Aquatic Silicone",
        bestFor: "Sealing skimmer faceplates, waterfall spillways, and pipe boots",
        rollSizes: "10.1 oz caulk tube (2-pack)",
        priceRange: "$19 – $36",
        keySpecs: ["Zero toxic fungicides", "High-adhesion neutral cure", "Bonds EPDM, ABS & PVC", "Waterproof in 24 hrs"],
        pros: ["Safe for sensitive koi and fry—no mold-inhibitor additives like bath caulk", "Stays permanently elastic through summer heat and winter freeze-thaw cycles", "Creates an airtight gasket bead behind skimmer and spillway faceplates"],
        cons: ["Requires dry, isopropyl-cleaned liner surfaces prior to application", "Allow full 24-hour cure before submerging skimmer cutouts"],
        queryUS: "fish safe black pond silicone sealant skimmer weir",
        queryES: "silicona negra estanque segura peces skimmer",
      },
      {
        name: "Heavy-Duty Offset EPDM Pond Liner Shears & Edge Anchor Kit",
        badge: "Best Clean Trimming Kit",
        materialGrade: "Serrated Stainless Blades + Anchor Pins",
        bestFor: "Trimming post-fill overlap edges cleanly without snagging 45-mil rubber",
        rollSizes: "10\" offset shears + landscape anchors",
        priceRange: "$24 – $46",
        keySpecs: ["Micro-serrated blades", "Zero-slip rubber cut", "Ergonomic offset grip", "Clean straight lines"],
        pros: ["Slices cleanly through thick 45-mil and 60-mil EPDM without jagged tears", "Prevents accidental knife slips that could slice the liner below the waterline", "Offset handles keep knuckles clear of coping stone during perimeter trimming"],
        cons: ["Wait until the pond is completely filled and settled before making final cuts", "Keep utility blades sharp when trimming thick 8 oz geotextile underneath"],
        queryUS: "heavy duty rubber EPDM pond liner shears scissors",
        queryES: "tijeras corte lamina EPDM caucho estanque",
      },
    ],
  },
};

const INFO_HEADING_SETS = [
  [
    "Exact Liner Cut Formula and Real-World Margin Math",
    "Commercial Roll Size Comparison and Waste Breakdown",
    "Measuring Rectangular vs. Irregular Excavations Accurately",
    "When to Verify Dimensions Over the Finished Excavation",
    "Underlayment Pairing, Edge Anchoring, and Mistake Prevention",
  ],
  [
    "Step-by-Step Sizing Equation in Feet and Meters",
    "How Commercial Roll Widths Affect Trim Waste and Total Cost",
    "Rectangular Wall Geometry vs. Freeform Kidney Contours",
    "Post-Excavation Flexible Tape Verification Protocol",
    "Protecting Your Membrane With Geotextile Felt and Proper Overlaps",
  ],
  [
    "Core Calculation Breakdown: Length, Width, Depth, and Overlap",
    "Comparing Standard Pre-Cut Sheets for Minimum Waste",
    "Handling Vertical 90-Degree Walls vs. Sloped Plant Shelves",
    "Why Re-Measuring After Digging Prevents Costly Shortfalls",
    "Field Installation Checklist: Underlayment, Folding, and Trimming",
  ],
];

const TRANS_BUYER_HEADINGS = [
  "How to Pick the Lowest-Waste Commercial Cut Without Coming Up Short",
  "Buyer's Guide: Matching Membrane Thickness, Roll Size, and Underlayment",
  "Choosing Between EPDM, RPE, and PVC Before Ordering Your Liner Roll",
];

function buildDimensionsFromTitle(title, seed) {
  const match = title.match(/(\d+(?:\.\d+)?)x(\d+(?:\.\d+)?)(?:x(\d+(?:\.\d+)?))?/i);
  if (match) {
    const a = Number(match[1]);
    const b = Number(match[2]);
    const d = match[3] ? Number(match[3]) : null;
    if (d) {
      const ov = 1.5;
      const reqL = Number((Math.max(a, b) + 2 * d + 2 * ov).toFixed(1));
      const reqW = Number((Math.min(a, b) + 2 * d + 2 * ov).toFixed(1));
      return { pondL: Math.max(a, b), pondW: Math.min(a, b), depth: d, overlap: ov, reqL, reqW };
    }
    // Roll size like 15x20 mentioned directly
    return {
      pondL: Math.max(4, Math.max(a, b) - 7),
      pondW: Math.max(3, Math.min(a, b) - 7),
      depth: 2.5,
      overlap: 1.5,
      reqL: Math.max(a, b),
      reqW: Math.min(a, b),
    };
  }
  const presets = [
    { pondL: 10, pondW: 8, depth: 2.5, overlap: 1.5, reqL: 18, reqW: 16 },
    { pondL: 12, pondW: 8, depth: 3.0, overlap: 1.5, reqL: 21, reqW: 17 },
    { pondL: 14, pondW: 10, depth: 3.0, overlap: 1.5, reqL: 23, reqW: 19 },
    { pondL: 8, pondW: 6, depth: 2.0, overlap: 1.5, reqL: 15, reqW: 13 },
    { pondL: 15, pondW: 10, depth: 3.5, overlap: 1.5, reqL: 25, reqW: 20 },
  ];
  return presets[seed % presets.length];
}

function getBestCommercialRolls(reqL, reqW) {
  const sizes = [
    [10, 12], [10, 15], [12, 15], [15, 15], [15, 20], [15, 25],
    [20, 20], [20, 25], [20, 30], [25, 30], [25, 35], [30, 40], [30, 50],
  ];
  const reqLong = Math.max(reqL, reqW);
  const reqShort = Math.min(reqL, reqW);
  const reqArea = reqLong * reqShort;
  const fits = sizes
    .filter(([w, l]) => l >= reqLong && w >= reqShort)
    .map(([w, l]) => {
      const area = w * l;
      const waste = Math.max(0, area - reqArea);
      const wastePct = Math.round((waste / area) * 100);
      return {
        label: `${w} × ${l} ft`,
        metric: `${(w * 0.3048).toFixed(1)} × ${(l * 0.3048).toFixed(1)} m`,
        area,
        waste: Math.round(waste),
        wastePct,
        epdmCost: `$${Math.round(area * 0.92)}`,
        rpeCost: `$${Math.round(area * 0.54)}`,
        epdmLbs: `${Math.round(area * 0.29)} lbs`,
      };
    });
  if (fits.length >= 3) return fits.slice(0, 3);
  return [
    { label: "20 × 30 ft", metric: "6.1 × 9.1 m", area: 600, waste: 95, wastePct: 16, epdmCost: "$552", rpeCost: "$324", epdmLbs: "174 lbs" },
    { label: "25 × 30 ft", metric: "7.6 × 9.1 m", area: 750, waste: 145, wastePct: 19, epdmCost: "$690", rpeCost: "$405", epdmLbs: "218 lbs" },
    { label: "30 × 50 ft (or 2× Seamed)", metric: "9.1 × 15.2 m", area: 1500, waste: 260, wastePct: 17, epdmCost: "$1,380", rpeCost: "$810", epdmLbs: "435 lbs" },
  ];
}

function buildInformationalArticle(item) {
  const seed = hashSeed(item.slug);
  const prof = CLUSTER_PROFILES[item.cluster] || CLUSTER_PROFILES["epdm-rubber-pond-liners"];
  const dims = buildDimensionsFromTitle(item.title, seed);
  const rolls = getBestCommercialRolls(dims.reqL, dims.reqW);
  const bestRoll = rolls[0];
  const headings = pick(INFO_HEADING_SETS, seed);

  const directAnswer = `For ${item.primaryKeyword}, start with the standard basin equation: Liner Length = Max Length (${dims.pondL} ft) + 2 × Max Depth (${dims.depth} ft) + 2 × Edge Overlap (${dims.overlap} ft) = ${dims.reqL} ft, and Liner Width = ${dims.pondW} + ${(2 * dims.depth).toFixed(1)} + ${(2 * dims.overlap).toFixed(1)} = ${dims.reqW} ft. The lowest-waste commercial sheet that covers this footprint is ${bestRoll.label} (${bestRoll.wastePct}% trim waste), provided you verify the finished excavation with a flexible fiberglass tape before ordering.`;

  const sections = [
    {
      heading: headings[0],
      paragraphs: [
        `Accurate sizing for ${item.primaryKeyword} begins by separating surface water dimensions from total membrane travel. Every vertical foot of pond depth consumes two feet of liner across both opposing walls, and every exterior stone coping ledge or buried anchor trench requires another 12 to 24 inches (30 to 60 cm) of margin around the entire rim. Using ${dims.pondL} × ${dims.pondW} ft at ${dims.depth} ft maximum depth with a ${dims.overlap} ft exterior margin yields an exact minimum cut of ${dims.reqW} × ${dims.reqL} ft (${Math.round(dims.reqL * dims.reqW)} sq ft / ${((dims.reqL * dims.reqW) / 10.7639).toFixed(1)} m²).`,
        `Builders who skip the exterior margin or treat sloped walls as flat diagonals almost always run 8 to 14 inches short once water weight pulls the membrane tight against the corners. In ${prof.family.toLowerCase()} builds, water pressure settles the sheet into every soil micro-contour, pulling up to 4 inches of overlap inward from each side during the first 24 hours of filling. Keeping at least 18 inches of perimeter overlap lets your coping boulders or backfilled anchor trench grip the rubber without creeping.`,
      ],
      bullets: [
        `Minimum required length: ${dims.pondL} ft + (2 × ${dims.depth} ft) + (2 × ${dims.overlap} ft) = ${dims.reqL} ft (${(dims.reqL * 0.3048).toFixed(2)} m).`,
        `Minimum required width: ${dims.pondW} ft + (2 × ${dims.depth} ft) + (2 × ${dims.overlap} ft) = ${dims.reqW} ft (${(dims.reqW * 0.3048).toFixed(2)} m).`,
        `Matched non-woven geotextile underlayment target: ${Math.ceil(bestRoll.area * 1.05)} sq ft (includes 5–8% strip overlap).`,
      ],
    },
    {
      heading: headings[1],
      paragraphs: [
        `Because factories manufacture waterproof pond liners in fixed roll widths (typically 10, 15, 20, 25, and 30 feet), minimizing trim waste ("sobrante") is where smart planning saves real money. Looking at ${item.primaryKeyword}, stepping up one unnecessary roll tier can add 150 to 250 square feet of dead offcut rubber—costing an extra $140 to $230 in 45-mil EPDM plus 45 to 70 pounds of extra weight to wrestle into your yard.`,
        `${prof.wasteTip} Compare the three closest commercial pre-cut dimensions below before finalizing your excavation stakes. If your calculated cut exceeds a standard roll by just 4 to 6 inches, adjusting maximum depth by 2 inches or narrowing one marginal shelf keeps your build safely inside the lower-waste commercial tier.`,
      ],
      table: {
        headers: ["Commercial Roll Cut", "Metric Equivalent", "Total Area", "Est. Trim Waste", "45-Mil EPDM Cost", "24-Mil RPE Cost"],
        rows: rolls.map((r, i) => [
          i === 0 ? `${r.label} (Least Waste)` : r.label,
          r.metric,
          `${r.area} sq ft`,
          `${r.waste} sq ft (${r.wastePct}%)`,
          `${r.epdmCost} (${r.epdmLbs})`,
          r.rpeCost,
        ]),
      },
    },
    {
      heading: headings[2],
      paragraphs: [
        `Measuring a formal rectangular pond is straightforward because all four walls meet at crisp 90-degree corners: you measure straight interior length, straight interior width, and true vertical wall depth at all four corners to verify the floor is level. The critical watch-out on rectangular and raised sleeper ponds is corner-pleat geometry—folded dog-ear pleats sit flush against vertical walls cleanly only if the sheet has full 2× depth plus 12 to 18 inches of cap-rail clamping allowance.`,
        `Irregular kidney-shaped, figure-eight, and natural wildlife ponds require a different layout discipline. Stake a taut string rectangle enclosing the widest outer lobes of the entire excavation, never the narrow center waist. Measure the single longest axis and the single widest axis of that enclosing box, and always plug the deepest pocket depth into the formula—even if half the pond sits on a 12-inch shallow plant shelf.`,
      ],
      callout: {
        label: "Excavation Field Rule",
        text: prof.excavationRule,
      },
    },
    {
      heading: headings[3],
      paragraphs: [
        `The single best habit for ${item.primaryKeyword} is to finish 100% of your excavation—including marginal plant shelves, skimmer recess, waterfall catch basin, and level rim grading—before placing the liner order. Soil collapses after a light rain, hidden tree roots force wider curves, and builders routinely dig 4 to 6 inches deeper than their original paper sketch.`,
        `Once the dirt work is complete and sharp stones are raked out, run a flexible 100-foot fiberglass tape directly down one wall, tight across every stepped shelf, across the deepest floor, and back up the opposite rim. Add your exterior anchor margin (1.5 ft × 2 = 3 ft) to both draped contour readings. Whenever the draped-tape contour number exceeds your quick L + 2D + 2M estimate, always order based on the larger finished-excavation tape reading.`,
      ],
      bullets: [
        "Verify perimeter rim level with a laser transit or clear water-level tube before measuring—a 4-inch backyard slope leaves ugly exposed black liner on the high bank.",
        "Re-measure immediately if heavy rain softens or widens earthen walls between excavation day and liner delivery.",
        "Wait until water fills the basin 100% and settles all wall creases before trimming excess overlap margins with offset liner shears.",
      ],
    },
    {
      heading: headings[4],
      paragraphs: [
        `Choosing the right membrane and protective underlayment completes the sizing plan for ${item.primaryKeyword}. Under every 45-mil EPDM rubber, 24-mil reinforced RPE, or 30-mil flexible PVC sheet, lay 6 oz or 8 oz needle-punched non-woven polypropylene geotextile felt. Unlike old household carpet (which rots and hides rusty tack staples) or loose masonry sand (which washes off vertical shelves), non-woven geotextile boosts puncture resistance over 400% while venting trapped subsurface soil gases.`,
        `Keep the underlayment trimmed 2 inches shorter than the waterproof liner around the outside edge so soil moisture never wicks water out of the pond via capillary action. Save your trimmed liner scraps flat in a dry garage or shed: exact-match offcuts make permanent future patches fast when paired with EPDM primer and self-vulcanizing butyl splice tape.`,
      ],
    },
  ];

  // Add a compact 6th section on ~35% of informational items for natural length variety (950–1,260 words)
  if (seed % 3 === 0) {
    sections.push({
      heading: "Quick Seam, Bulkhead, and Seasonal Maintenance Checks",
      paragraphs: [
        `Whenever your finished basin connects to a cascading stream, wetland bog filter, or bottom drain, inspect penetration placement before cutting any membrane. Keep stream runs shingled at least 18 inches uphill-over-downhill into the main pond, or join panels dry on a flat plywood seam board using 3-inch double-sided QuickSeam tape and silicone pressure rollers.`,
        `For skimmer faceplates and 2-inch bottom-drain bulkheads, clamp dual EPDM gaskets evenly in a star pattern with stainless hardware and fish-safe neutral-cure silicone, trimming the interior liner window only after the flange bolts are seated.`,
      ],
    });
  }

  const faqs = [
    {
      question: `What is the lowest-waste commercial liner size for ${item.primaryKeyword}?`,
      answer: `Based on a ${dims.pondL} × ${dims.pondW} × ${dims.depth} ft basin with ${dims.overlap} ft of edge overlap per side (minimum cut ${dims.reqW} × ${dims.reqL} ft), a standard ${bestRoll.label} commercial sheet covers the dig with approximately ${bestRoll.wastePct}% trim waste. Always confirm draped contour measurements on the finished excavation before ordering.`,
    },
    {
      question: "Should I buy the liner before or after finishing the pond excavation?",
      answer: "Always finish digging, shaping plant shelves, and leveling the perimeter rim first. Excavations almost always turn out 4 to 8 inches wider or deeper than planned, and measuring the finished hole with a flexible fiberglass tape prevents costly short-liner returns.",
    },
    {
      question: "How much extra underlayment fabric do I need compared to my liner size?",
      answer: "Order non-woven 6 oz or 8 oz geotextile underlayment equal to your commercial liner square footage plus 5% to 10% for overlapping adjacent fabric strips cleanly by 6 to 12 inches across the basin floor and shelves.",
    },
  ];

  const article = {
    slug: item.slug,
    type: "informational",
    cluster: item.cluster,
    title: item.title,
    metaDescription: item.metaDescription,
    primaryKeyword: item.primaryKeyword,
    secondaryKeywords: item.secondaryKeywords || [],
    searchIntentSummary: item.searchIntentSummary,
    amazonProductFocus: item.amazonProductFocus,
    linerSpecBadge: {
      targetBuild: `${dims.pondL}×${dims.pondW}×${dims.depth} ft Basin Profile`,
      recommendedMaterial: prof.family,
      keyCutDimensions: `Min ${dims.reqW}×${dims.reqL} ft → Roll ${bestRoll.label}`,
      excavationNote: "Verify over finished dig with flexible tape",
    },
    publishedAt: PUBLISHED_DATE,
    updatedAt: PUBLISHED_DATE,
    readTime: "6 min read",
    wordCount: 0,
    requiresImage: false,
    image: null,
    imageAlt: null,
    imageWidth: null,
    imageHeight: null,
    directAnswer,
    sections,
    faqs,
    relatedSlugs: item.relatedClusterSlugs || [],
  };

  article.wordCount = countArticleWords(article);
  article.readTime = `${Math.max(4, Math.round(article.wordCount / 210))} min read`;
  return article;
}

function buildTransactionalArticle(item, imageMeta) {
  const seed = hashSeed(item.slug);
  const prof = CLUSTER_PROFILES[item.cluster] || CLUSTER_PROFILES["epdm-rubber-pond-liners"];
  const dims = buildDimensionsFromTitle(item.title, seed);
  const rolls = getBestCommercialRolls(dims.reqL, dims.reqW);
  const bestRoll = rolls[0];
  const buyerHeading = pick(TRANS_BUYER_HEADINGS, seed);

  // Rotate product order subtly by seed so sibling comparisons lead with the best contextual match
  const baseProds = prof.products;
  const rotated = baseProds.map((_, idx) => baseProds[(idx + (seed % baseProds.length)) % baseProds.length]);
  const selectedProds = rotated.slice(0, Math.min(4, rotated.length)).map((p, idx) => {
    const analysisA = `${p.name} earns its spot for ${item.primaryKeyword} thanks to ${p.materialGrade} construction that balances puncture defense, cold-weather foldability, and practical commercial roll sizes (${p.rollSizes}). On a ${dims.pondL} × ${dims.pondW} × ${dims.depth} ft basin with ${dims.overlap} ft anchor overlap, matching this liner to a ${bestRoll.label} cut holds trim waste around ${bestRoll.wastePct}%.`;
    const analysisB = `${p.bestFor} benefit because ${p.pros[0].toLowerCase()}, though note that ${p.cons[0].toLowerCase()}. Verify finished excavation contours with a flexible tape and lay 6–8 oz non-woven geotextile underneath before filling.`;
    return {
      ...p,
      badge: idx === 0 ? `Top Pick · ${p.badge}` : p.badge,
      analysis: `${analysisA} ${analysisB}`,
    };
  });

  const comparisonTable = {
    headers: ["Model / System", "Material Grade", "Commercial Sizes", "Best Use Case", "Typical Price"],
    rows: selectedProds.map((p) => [
      p.name,
      p.materialGrade,
      p.rollSizes,
      p.bestFor,
      p.priceRange,
    ]),
  };

  const directAnswer = `For ${item.primaryKeyword}, ${selectedProds[0].name} (${selectedProds[0].materialGrade}) leads our comparison on waterproof durability, fish-safe chemistry, and predictable commercial roll sizing. For a typical ${dims.pondL} × ${dims.pondW} × ${dims.depth} ft dig with ${dims.overlap} ft overlap (minimum ${dims.reqW} × ${dims.reqL} ft), ordering the ${bestRoll.label} commercial sheet minimizes trim waste to ${bestRoll.wastePct}% (${bestRoll.waste} sq ft) while keeping total liner and underlayment costs efficient.`;

  const sections = [
    {
      heading: `Commercial Roll Waste & Cost Breakdown for ${item.title.replace(/^Best\s+/i, "")}`,
      paragraphs: [
        `Picking the right brand for ${item.primaryKeyword} solves only half the equation—picking the commercial cut size with minimal trim waste often saves more money than switching manufacturers. Standard factory pre-cuts jump in 5-foot widths and lengths, meaning a 4-inch over-dig can push you from a ${rolls[0].label} sheet (${rolls[0].area} sq ft) into a ${rolls[1]?.label || "next-tier"} sheet (${rolls[1]?.area || rolls[0].area + 100} sq ft).`,
        `${prof.wasteTip} Use the commercial cut comparison below alongside our interactive Pond Liner Calculator to verify your exact waste percentage, shipping weight, and matched geotextile underlayment coverage before checking out on Amazon US or Amazon Spain.`,
      ],
      table: {
        headers: ["Commercial Cut", "Metric Size", "Sheet Area", "Est. Sobrante / Waste", "Est. EPDM Cost", "Est. RPE Cost"],
        rows: rolls.map((r, i) => [
          i === 0 ? `${r.label} (Optimal Cut)` : r.label,
          r.metric,
          `${r.area} sq ft`,
          `${r.waste} sq ft (${r.wastePct}%)`,
          `${r.epdmCost} (${r.epdmLbs})`,
          r.rpeCost,
        ]),
      },
    },
    {
      heading: "Verifying Rectangular & Irregular Excavation Contours Before You Buy",
      paragraphs: [
        `Never finalize an order for ${item.primaryKeyword} from rough sketch measurements drawn on graph paper before breaking ground. Digging almost always shifts wall angles, deepens pockets around tree roots, and creates wider marginal plant shelves than originally staked. On rectangular formal ponds, check interior wall depth at all four corners plus diagonal squareness; on irregular kidney or wildlife ponds, string an enclosing rectangle across the widest lobes and deepest basin zone.`,
        `Before clicking order—or before unrolling and trimming any membrane—drape a flexible 100-foot fiberglass tape from one outside anchor edge down every shelf, across the deepest bottom, and up the opposite rim. Add 3 feet (1.5 ft per side) for coping-stone anchoring. If that real draped contour exceeds L + 2D + 2M, size your commercial sheet to the draped tape figure so corners never pull tight once filled.`,
      ],
      callout: {
        label: "Contractor Verification Tip",
        text: prof.excavationRule,
      },
    },
  ];

  // Add an extra deep-dive technical section on seeded items to vary transactional length naturally (1,280–1,680 words)
  if (seed % 3 !== 0) {
    sections.push({
      heading: "Underlayment Protection, Seam Compatibility, and Leak-Proof Edging",
      paragraphs: [
        `Even the thickest 45-mil EPDM or 30-mil reinforced RPE liner relies on subgrade preparation to deliver its full 20-to-30-year service life. Pair every commercial cut with 6 oz non-woven polypropylene geotextile felt on smooth loam or clay, stepping up to heavy 8 oz needle-punched underlayment over rocky shale, rough concrete relines, or aggressive tree roots. Trim the felt 2 inches inside the rubber liner perimeter so soil moisture never wicks water over the rim.`,
        `When joining a stream liner, bog filter, or second commercial roll, match your splice kit strictly to membrane chemistry: use QuickPrime scrubber primer and 3-inch self-vulcanizing QuickSeam butyl tape on EPDM, poly-rated seam tape or heat welding on RPE/HDPE, and aquatic vinyl solvent cement on flexible PVC. Keep trimmed liner offcuts flat and dry as exact-match emergency repair patches.`,
      ],
      bullets: [
        "Confirm fish-safe aquatic certification—never substitute hardware roofing EPDM treated with toxic fire-retardants.",
        "Warm folded EPDM or PVC sheets in sunlight for 30 minutes prior to positioning to relax shipping creases cleanly.",
        "Delay final perimeter scissor trimming until 100% water fill settles every shelf fold and wall pleat.",
      ],
    });
  }

  const buyersGuide = {
    heading: buyerHeading,
    paragraphs: [
      `When comparing options for ${item.primaryKeyword}, evaluate four engineering factors in order: (1) certified fish and aquatic plant safety (zero toxic plasticizers or roofing fire retardants), (2) membrane flexibility versus puncture resistance (45-mil EPDM wins on irregular shelves and freeze-thaw cold climates, while 24-mil scrim RPE wins on rocky soil and 60% lighter two-person handling), (3) commercial roll size match to keep trim waste below 20%, and (4) complete accessory pairing including 6–8 oz non-woven geotextile underlayment and chemistry-matched seam or patch kits.`,
      `Always inspect roll weight before delivery day: 45-mil EPDM weighs 0.29 lbs per square foot (so a 20×25 ft sheet weighs ~145 lbs), whereas 24-mil RPE weighs just 0.11 lbs per square foot (~55 lbs for the same footprint). Confirming finished excavation dimensions with a flexible fiberglass tape and matching both liner and underlayment in one order avoids return freight fees and keeps your weekend pond build moving smoothly.`,
    ],
  };

  const faqs = [
    {
      question: `Which product is the top pick for ${item.primaryKeyword}?`,
      answer: `${selectedProds[0].name} is our top recommendation for most builds because it combines ${selectedProds[0].materialGrade} durability with reliable commercial sizing (${selectedProds[0].rollSizes}). Budget-conscious or large-basin builders looking for lighter lifting weight should also compare ${selectedProds[1]?.name || "24-mil reinforced RPE"}.`,
    },
    {
      question: "How do I avoid buying too much wasted pond liner?",
      answer: `Calculate Liner Length = Max Length + (2 × Max Depth) + (2 × Overlap) and verify with a flexible tape over the finished excavation. Comparing standard commercial cuts (${rolls.map((r) => r.label).join(", ")}) lets you spot when tweaking depth by 2 to 3 inches saves over $150 in excess rubber.`,
    },
    {
      question: "Can I install a pond liner without geotextile underlayment?",
      answer: "Skipping underlayment voids many warranties and exposes your liner to hidden stones, frost-heaved gravel, burrowing rodents, and trapped subsurface gas bubbles. Installing breathable 6 oz or 8 oz non-woven geotextile felt adds modest upfront cost while multiplying puncture protection over 400%.",
    },
  ];

  const hasPhoto = Boolean(item.requiresImage === true && imageMeta?.imagePath);
  const article = {
    slug: item.slug,
    type: "transactional",
    cluster: item.cluster,
    title: item.title,
    metaDescription: item.metaDescription,
    primaryKeyword: item.primaryKeyword,
    secondaryKeywords: item.secondaryKeywords || [],
    searchIntentSummary: item.searchIntentSummary,
    amazonProductFocus: item.amazonProductFocus,
    linerSpecBadge: {
      targetBuild: `${dims.pondL}×${dims.pondW}×${dims.depth} ft Reference Cut`,
      recommendedMaterial: selectedProds[0].materialGrade,
      keyCutDimensions: `Least-Waste Roll: ${bestRoll.label} (${bestRoll.wastePct}% waste)`,
      excavationNote: "Confirm draped tape contour on finished dig",
    },
    publishedAt: PUBLISHED_DATE,
    updatedAt: PUBLISHED_DATE,
    readTime: "7 min read",
    wordCount: 0,
    requiresImage: hasPhoto,
    image: hasPhoto ? imageMeta.imagePath : null,
    imageAlt: hasPhoto
      ? `${item.title} — realistic backyard pond liner construction and waterproofing comparison`
      : null,
    imageWidth: hasPhoto ? imageMeta.width : null,
    imageHeight: hasPhoto ? imageMeta.height : null,
    directAnswer,
    comparisonTable,
    products: selectedProds,
    sections,
    buyersGuide,
    faqs,
    relatedSlugs: item.relatedClusterSlugs || [],
  };

  article.wordCount = countArticleWords(article);
  article.readTime = `${Math.max(5, Math.round(article.wordCount / 210))} min read`;
  return article;
}

function rebuildArticlesIndex(plan) {
  const entries = [];
  for (const item of plan) {
    if (item.status !== "completed") continue;
    const p = path.join(ARTICLES_DIR, `${item.slug}.json`);
    if (!fs.existsSync(p)) continue;
    const art = JSON.parse(fs.readFileSync(p, "utf8"));
    entries.push({
      slug: art.slug,
      type: art.type,
      cluster: art.cluster,
      title: art.title,
      metaDescription: art.metaDescription,
      primaryKeyword: art.primaryKeyword,
      wordCount: art.wordCount,
      requiresImage: Boolean(art.requiresImage && art.image),
      image: art.image || null,
      imageWidth: art.imageWidth || null,
      imageHeight: art.imageHeight || null,
      imageAlt: art.imageAlt || null,
      readTime: art.readTime,
      updatedAt: art.updatedAt,
    });
  }
  fs.writeFileSync(INDEX_PATH, JSON.stringify(entries) + "\n", "utf8");
  return entries.length;
}

async function processBatch(plan, targets, usedPrompts) {
  let processed = 0;
  for (const idx of targets) {
    const item = plan[idx];
    let imageMeta = null;

    if (item.type === "transactional" && item.requiresImage === true) {
      imageMeta = await generateImageForItem(item, idx, usedPrompts);
      saveUsedPrompts(usedPrompts);
    }

    const article =
      item.type === "transactional"
        ? buildTransactionalArticle(item, imageMeta)
        : buildInformationalArticle(item);

    const floor = item.type === "transactional" ? 1100 : 850;
    if (article.wordCount < floor) {
      throw new Error(
        `WORD COUNT GATE FAILED on ${item.slug} (${item.type}): ${article.wordCount} < ${floor}`
      );
    }

    const outPath = path.join(ARTICLES_DIR, `${item.slug}.json`);
    fs.writeFileSync(outPath, JSON.stringify(article, null, 2) + "\n", "utf8");
    plan[idx].status = "completed";
    processed++;
  }

  savePlan(plan);
  const indexed = rebuildArticlesIndex(plan);
  return { processed, indexed };
}

async function main() {
  const args = process.argv.slice(2);
  const isPilot = args.includes("--pilot");
  const isAll = args.includes("--all");
  const limitIdx = args.indexOf("--limit");
  const batchSizeIdx = args.indexOf("--batch-size");
  const limit = limitIdx >= 0 ? Number(args[limitIdx + 1]) || 25 : 25;
  const batchSize = batchSizeIdx >= 0 ? Number(args[batchSizeIdx + 1]) || 25 : 25;

  const plan = loadPlan();
  const usedPrompts = loadUsedPrompts();

  if (isPilot) {
    // Pick 3 Stage 1 pilot pages: 1 informational, 1 transactional WITH image, 1 transactional WITHOUT image
    const idxTransImg = plan.findIndex(
      (i) => i.status === "pending" && i.type === "transactional" && i.requiresImage === true
    );
    const idxTransNoImg = plan.findIndex(
      (i) => i.status === "pending" && i.type === "transactional" && i.requiresImage === false
    );
    const idxInfo = plan.findIndex(
      (i) => i.status === "pending" && i.type === "informational"
    );
    const targets = [idxTransImg, idxTransNoImg, idxInfo].filter((i) => i >= 0);
    if (targets.length === 0) {
      console.log("Pilot items already completed.");
      return;
    }
    const res = await processBatch(plan, targets, usedPrompts);
    console.log(
      `STAGE 1 PILOT COMPLETE: generated ${res.processed} pilot pages (${targets.map((i) => plan[i].slug).join(", ")}), indexed=${res.indexed}.`
    );
    return;
  }

  const getNextTargets = (maxCount) => {
    const pendingWithImg = [];
    const pendingOther = [];
    for (let i = 0; i < plan.length; i++) {
      if (plan[i].status !== "pending") continue;
      if (plan[i].type === "transactional" && plan[i].requiresImage === true) {
        pendingWithImg.push(i);
      } else {
        pendingOther.push(i);
      }
    }
    return [...pendingWithImg, ...pendingOther].slice(0, maxCount);
  };

  if (isAll) {
    let batchNum = 0;
    while (true) {
      const targets = getNextTargets(batchSize);
      if (targets.length === 0) break;
      batchNum++;
      const res = await processBatch(plan, targets, usedPrompts);
      if (batchNum <= 5 || batchNum % 10 === 0 || targets.length < batchSize) {
        console.log(
          `Batch #${batchNum} complete: +${res.processed} pages | Total completed: ${res.indexed}/${plan.length}`
        );
      }
    }
    console.log(`ALL BATCHES COMPLETE: ${plan.filter((i) => i.status === "completed").length}/${plan.length} completed.`);
    return;
  }

  const targets = getNextTargets(limit);
  if (targets.length === 0) {
    console.log("All items already completed!");
    return;
  }
  const res = await processBatch(plan, targets, usedPrompts);
  console.log(`Batch complete: +${res.processed} pages | Total completed: ${res.indexed}/${plan.length}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
