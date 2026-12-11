import Link from "next/link";
import PondLinerCalculator from "@/components/PondLinerCalculator";
import PondExcavationDiagram from "@/components/PondExcavationDiagram";
import SplitHeading from "@/components/SplitHeading";
import AmazonProductCard from "@/components/AmazonProductCard";
import { POND_LINER_CATALOG } from "@/lib/amazon";
import {
  getAllArticleIndex,
  getFeaturedInformationalArticles,
  getFeaturedTransactionalArticlesWithImages,
} from "@/lib/articles";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

const TICKER_ROW_1 = [
  "Firestone PondGard · 45-Mil Fish-Safe EPDM",
  "Anjon Manufacturing · EPDM + Lifeguard 6 oz Felt",
  "Aquascape 45-Mil EPDM · Waterfall & Stream Grade",
  "BTL ArmorPro 24-Mil RPE · 60% Lighter Scrim Core",
  "QuickSeam 3\" Double-Sided Splice Tape + Primer",
  "Non-Woven 8 oz Geotextile Boulder Rock Pads",
  "Commercial Pre-Cuts: 10×15, 15×20, 20×25, 25×30 ft",
  "30-Mil Flexible PVC · Compact & Raised Garden Builds",
];

const TICKER_ROW_2 = [
  "Liner Length = Max Length + (2 × Max Depth) + (2 × Overlap)",
  "Verify Finished Excavation Shelves With Flexible Fiberglass Tape",
  "Compare Commercial Roll Waste % & Cost Per Sq Ft",
  "45-Mil EPDM vs 24-Mil RPE vs 30-Mil PVC",
  "Watertight Skimmer Bulkhead & Seam Splice Guides",
  "US (Amazon.com) & Spain/EU (Amazon.es) Geo-Matched Links",
];

const HOME_FAQS = [
  {
    q: "How do I calculate the exact pond liner size I need?",
    a: "Use the standard basin formula: Liner Length = Max Length + (2 × Max Depth) + (2 × Edge Overlap), and Liner Width = Max Width + (2 × Max Depth) + (2 × Edge Overlap). Use at least 1.5 ft (45 cm) of overlap per side so anchor trenches or coping boulders grip the membrane cleanly without slipping as water weight settles.",
  },
  {
    q: "When should I re-check measurements over the finished excavation?",
    a: "Always re-measure after digging is 100% complete and before ordering or cutting your liner. Drape a flexible fiberglass tape down one wall, across every plant shelf, across the deepest floor, and up the opposite rim. Vertical 90-degree walls, irregular kidney bays, or undulating floors can add 1 to 2 extra feet over the basic L + 2D shortcut.",
  },
  {
    q: "How do I choose the commercial liner roll size with the least waste?",
    a: "Standard pre-cut sheets jump in 5-foot increments (10×15, 15×20, 15×25, 20×25, 20×30 ft). Sometimes adjusting your excavation depth by 3 inches or shifting a plant shelf lets you drop from a 20×25 ft roll (500 sq ft) to a 15×20 ft roll (300 sq ft)—saving over $180 in rubber and 60 pounds of lifting weight.",
  },
  {
    q: "Do I really need non-woven geotextile underlayment beneath a 45-mil EPDM pond liner?",
    a: "Yes. Needle-punched 6 oz or 8 oz non-woven polypropylene underlayment increases puncture resistance by over 400%, shields the underside from sharp gravel and tree roots, and vents trapped soil gas so groundwater never bubbles your liner upward. Avoid old carpet scraps (which rot) or loose sand (which washes out on sloped walls).",
  },
];

export default function HomePage() {
  const allArticles = getAllArticleIndex();
  // STRICT RULE: ONLY transactional articles with verified local .webp < 100 KB images
  const photoComparisons = getFeaturedTransactionalArticlesWithImages(20);
  const featuredInfo = getFeaturedInformationalArticles(6);

  const clusterCounts = new Map<string, { trans: number; info: number }>();
  for (const a of allArticles) {
    const cur = clusterCounts.get(a.cluster) || { trans: 0, info: 0 };
    if (a.type === "transactional") cur.trans++;
    else cur.info++;
    clusterCounts.set(a.cluster, cur);
  }

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_DOMAIN,
    url: `${SITE_URL}/`,
    description:
      "Calculate garden pond liner dimensions, compare commercial roll sizes for minimal waste and cost, and master rectangular and irregular pond excavation measuring.",
  };

  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    email: LEGAL_OWNER.email,
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: HOME_FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* 1. HERO AURORA + INTERACTIVE POND LINER & WASTE CALCULATOR (prunex1.com 60fps Engine) */}
      <section className="hero pb-16 pt-12 sm:pt-16">
        <div className="hero-aurora" aria-hidden="true" />
        <div className="hero-grid" aria-hidden="true" />

        <div className="wrap">
          <div className="mx-auto max-w-4xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-semibold text-[#a7f3d0]">
              <span className="h-2 w-2 rounded-full bg-[#10b981]" />
              Liner Cut Sizing · Commercial Roll Waste &amp; Cost Comparator · Feet &amp; Meters
            </span>
            <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Calculate Your Exact Pond Liner Cut.{" "}
              <span className="text-gradient">Buy the Least-Waste Roll.</span>
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Estimate waterproof sheet dimensions from length, width, maximum depth, and anchor
              overlap—then compare commercial EPDM, RPE, and PVC roll sizes by trim waste, weight,
              and total project cost.
            </p>
          </div>

          <div className="mt-9">
            <PondLinerCalculator />
          </div>

          {/* Precision Metrics Strip */}
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              { stat: "1,000 Reviews", label: "Liner, Underlayment & Kit Comparisons" },
              { stat: "1,500 Guides", label: "Excavation & Contour Sizing Specs" },
              { stat: "14 Roll Cuts", label: "Lowest-Waste Commercial Matching" },
              { stat: "10 Silos", label: "EPDM, RPE, PVC, Koi & Streams" },
            ].map((m) => (
              <div
                key={m.label}
                data-reveal
                className="rounded-2xl border border-white/12 bg-white/8 p-4 text-center"
              >
                <div className="font-display text-2xl font-extrabold text-white">{m.stat}</div>
                <div className="mt-1 text-xs font-medium text-slate-300">{m.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. DUAL MARQUEE TICKER (Adapted directly from prunex1.com) */}
      <div className="border-b border-[#d4dfe4] bg-white py-5">
        <div className="marquee">
          {[0, 1].map((k) => (
            <div
              key={k}
              className="marquee-track font-display text-base font-bold text-[#0f1f28]/85"
              aria-hidden={k === 1}
            >
              {TICKER_ROW_1.map((t) => (
                <span key={t} className="flex items-center gap-3 whitespace-nowrap">
                  <span className="h-2.5 w-2.5 rotate-45 rounded-[2px] bg-gradient-to-br from-[#10b981] to-[#0284c7]" />
                  {t}
                </span>
              ))}
            </div>
          ))}
        </div>
        <div className="marquee reverse mt-3" aria-hidden="true">
          {[0, 1].map((k) => (
            <div
              key={k}
              className="marquee-track text-xs font-semibold uppercase tracking-[0.14em] text-[#0d9488]"
            >
              {TICKER_ROW_2.map((t) => (
                <span key={t} className="flex items-center gap-3 whitespace-nowrap">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#f59e0b]" />
                  {t}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 3. MANDATORY HOME VISUAL SECTION: EXCLUSIVELY TRANSACTIONAL ARTICLES WITH VERIFIED <100 KB WEBP PHOTOS */}
      {photoComparisons.length > 0 && (
        <section id="featured-reviews" className="wrap py-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="eyebrow">Featured Field-Verified Pond Liner Reviews</span>
              <SplitHeading
                text="Top Pond Liner, Underlayment & Repair Guides"
                accent={{ text: "With Real Field Photography", className: "text-[#0d9488]" }}
                className="mt-2 font-display text-3xl font-extrabold text-[#0f1f28] sm:text-4xl"
              />
              <p className="mt-2 max-w-2xl text-sm text-[#475b66]">
                Our 20 flagship buying comparisons spanning 45-mil EPDM, reinforced RPE, box-welded
                PVC, geotextile rock pads, seam splice kits, and excavation measuring tools.
              </p>
            </div>
            <Link href="/guides/" data-magnetic className="btn btn-ghost text-xs">
              Browse All 1,000 Liner Reviews →
            </Link>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {photoComparisons.map((art) => (
              <Link
                key={art.slug}
                href={`/${art.slug}/`}
                data-reveal
                className="card spot group flex flex-col overflow-hidden"
              >
                <div className="aspect-[3/2] w-full overflow-hidden bg-[#071720]">
                  <img
                    src={art.image!}
                    alt={art.imageAlt || art.title}
                    width={art.imageWidth || 840}
                    height={art.imageHeight || 560}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#059669]">
                    ✓ Verified Liner Comparison
                  </span>
                  <h3 className="mt-1.5 font-display text-base font-bold leading-snug text-[#0f1f28] group-hover:text-[#0d9488]">
                    {art.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#475b66]">
                    {art.metaDescription}
                  </p>
                  <div className="mt-auto pt-3 text-xs font-bold text-[#0f1f28] group-hover:text-[#0d9488]">
                    Compare rolls, specs &amp; waste →
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* 4. INTERACTIVE FINISHED-EXCAVATION MEASUREMENT DIAGRAM */}
      <section className="wrap py-10">
        <PondExcavationDiagram />
      </section>

      {/* 5. BENTO GRID OF ALL 10 SEO CLUSTERS / SILOS (<= 3 Clicks Crawl Architecture) */}
      <section className="wrap py-16">
        <div className="max-w-2xl">
          <span className="eyebrow">Explore by Membrane, Pond Type &amp; Protection</span>
          <SplitHeading
            text="10 Dedicated Pond Waterproofing Silos"
            accent={{ text: "Across Every Backyard Build", className: "text-[#0d9488]" }}
            className="mt-2 font-display text-3xl font-extrabold text-[#0f1f28] sm:text-4xl"
          />
          <p className="mt-2 text-sm text-[#475b66]">
            Every URL is organized into clean thematic silos—from 45-mil EPDM koi ponds and
            waterfall stream overlaps to 8 oz geotextile underlayment and underwater butyl repair kits.
          </p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {CLUSTERS.map((c, idx) => {
            const counts = clusterCounts.get(c.id) || {
              trans: c.transactionalTarget,
              info: c.informationalTarget,
            };
            const isHeroTile = idx === 0;
            return (
              <Link
                key={c.id}
                href={`/category/${c.id}/`}
                data-reveal
                className={`card spot group flex flex-col p-6 ${
                  isHeroTile
                    ? "border-transparent bg-gradient-to-br from-[#071720] via-[#0d2533] to-[#0f302d] text-white md:col-span-2 lg:col-span-1"
                    : "bg-white text-[#0f1f28]"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-[10px] font-extrabold uppercase tracking-wider ${
                      isHeroTile ? "text-[#6ee7b7]" : "text-[#0d9488]"
                    }`}
                  >
                    {c.eyebrow}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold ${
                      isHeroTile
                        ? "bg-white/15 text-white"
                        : "bg-[#eaf1f4] text-[#0f1f28]"
                    }`}
                  >
                    {counts.trans + counts.info} guides
                  </span>
                </div>
                <h3 className="mt-3 font-display text-lg font-extrabold leading-snug">
                  {c.name}
                </h3>
                <p
                  className={`mt-2 text-xs leading-relaxed ${
                    isHeroTile ? "text-slate-300" : "text-[#475b66]"
                  }`}
                >
                  {c.description}
                </p>
                <div
                  className={`mt-auto flex items-center justify-between pt-4 text-xs font-bold ${
                    isHeroTile ? "text-[#fde68a]" : "text-[#0d9488]"
                  }`}
                >
                  <span>
                    {counts.trans} Reviews · {counts.info} Sizing Guides
                  </span>
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 6. CURATED AMAZON GEAR BENCHMARKS */}
      <section className="wrap py-8">
        <span className="eyebrow">Contractor-Verified Waterproofing Benchmarks</span>
        <h2 className="mt-2 font-display text-2xl font-extrabold text-[#0f1f28] sm:text-3xl">
          Most Reliable Liners, Underlayment &amp; Seam Kits
        </h2>
        <div className="mt-4">
          <AmazonProductCard
            product={POND_LINER_CATALOG.FIRESTONE_PONDGARD_45MIL}
            eyebrow="Top Fish-Safe Rubber Membrane"
          />
          <AmazonProductCard
            product={POND_LINER_CATALOG.GEOTEXTILE_UNDERLAYMENT_6OZ}
            eyebrow="Essential Puncture & Root Shield"
          />
        </div>
      </section>

      {/* 7. FEATURED EXCAVATION & MEASURING GUIDES (Clean Typographic Cards — Zero Images) */}
      {featuredInfo.length > 0 && (
        <section className="wrap py-14">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="eyebrow">Step-by-Step Excavation &amp; Math Guides</span>
              <h2 className="mt-2 font-display text-2xl font-extrabold text-[#0f1f28] sm:text-3xl">
                Measuring Rectangular, Kidney &amp; Stepped Ponds
              </h2>
            </div>
            <Link href="/guides/" className="text-xs font-bold text-[#0d9488] hover:underline">
              Explore all 1,500 sizing guides →
            </Link>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {featuredInfo.map((art) => (
              <Link key={art.slug} href={`/${art.slug}/`} data-reveal className="card spot p-5">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#0d9488]">
                  Technical Sizing Guide · {art.readTime}
                </span>
                <h3 className="mt-2 font-display text-base font-bold text-[#0f1f28]">
                  {art.title}
                </h3>
                <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#475b66]">
                  {art.metaDescription}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* 8. HOME FAQs */}
      <section className="wrap py-14">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <span className="eyebrow">Pond Liner Sizing FAQs</span>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-[#0f1f28]">
              Fast Answers Before You Excavate or Order
            </h2>
            <p className="mt-3 text-sm text-[#475b66]">
              Avoid the two most expensive pond-building mistakes: ordering a liner 12 inches too
              short on stepped shelves, or paying for 200 sq ft of unnecessary roll waste.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/about/#methodology" className="btn btn-ghost text-xs">
                How We Calculate &amp; Review
              </Link>
            </div>
          </div>

          <div className="space-y-3">
            {HOME_FAQS.map((f) => (
              <details
                key={f.q}
                className="group rounded-2xl border border-[#d4dfe4] bg-white p-5 open:shadow-sm"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-bold text-[#0f1f28]">
                  <span>{f.q}</span>
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#f0fdfa] text-[#0d9488] transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-[#475b66]">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
