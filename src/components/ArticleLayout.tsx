import Link from "next/link";
import {
  type ArticleData,
  type ArticleIndexEntry,
  slugifyHeading,
} from "@/lib/articles";
import { getClusterAmazonProduct } from "@/lib/amazon";
import { getClusterById, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";
import AmazonButton from "@/components/AmazonButton";
import AmazonProductCard from "@/components/AmazonProductCard";
import ReadingProgress from "@/components/ReadingProgress";

interface ArticleLayoutProps {
  article: ArticleData;
  relatedArticles: ArticleIndexEntry[];
}

export default function ArticleLayout({ article, relatedArticles }: ArticleLayoutProps) {
  const cluster = getClusterById(article.cluster);
  const clusterName = cluster?.name || "Pond Liner Sizing & Comparisons";
  const clusterProduct = getClusterAmazonProduct(article.cluster);
  const isTransactional = article.type === "transactional";
  const hasRealPhoto = Boolean(isTransactional && article.requiresImage && article.image);
  const canonicalUrl = `${SITE_URL}/${article.slug}/`;

  const tocItems: { id: string; label: string }[] = [];
  if (isTransactional && article.comparisonTable) {
    tocItems.push({ id: "quick-comparison", label: "Quick Liner Specs & Cost Comparison" });
  }
  if (isTransactional && article.products && article.products.length > 0) {
    tocItems.push({ id: "product-evaluations", label: "Hands-On Liner & Kit Evaluations" });
  }
  for (const sec of article.sections) {
    const id = sec.id || slugifyHeading(sec.heading);
    tocItems.push({ id, label: sec.heading });
  }
  if (isTransactional && article.buyersGuide) {
    tocItems.push({ id: "buyers-guide", label: article.buyersGuide.heading });
  }
  if (article.faqs && article.faqs.length > 0) {
    tocItems.push({ id: "faqs", label: "Frequently Asked Questions" });
  }

  // Valid, spam-free JSON-LD (STRICTLY NO fabricated AggregateRating)
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      {
        "@type": "ListItem",
        position: 2,
        name: clusterName,
        item: `${SITE_URL}/category/${article.cluster}/`,
      },
      { "@type": "ListItem", position: 3, name: article.title, item: canonicalUrl },
    ],
  };

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.metaDescription,
    mainEntityOfPage: canonicalUrl,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    author: {
      "@type": "Organization",
      name: `${SITE_NAME} Waterproofing & Sizing Desk`,
      url: `${SITE_URL}/about/`,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_DOMAIN,
      url: `${SITE_URL}/`,
    },
    ...(hasRealPhoto && article.image ? { image: [`${SITE_URL}${article.image}`] } : {}),
  };

  const faqJsonLd =
    article.faqs && article.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: article.faqs.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: f.answer,
            },
          })),
        }
      : null;

  const itemListJsonLd =
    isTransactional && article.products && article.products.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: article.title,
          itemListElement: article.products.map((p, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            name: p.name,
            description: p.bestFor,
          })),
        }
      : null;

  return (
    <>
      <ReadingProgress />
      <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
        />
        {faqJsonLd && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
          />
        )}
        {itemListJsonLd && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
          />
        )}

        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-1.5 text-xs text-[#475b66]">
          <Link href="/" className="hover:text-[#0d9488]">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link href={`/category/${article.cluster}/`} className="hover:text-[#0d9488]">
            {cluster?.shortName || clusterName}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="font-semibold text-[#0f1f28]">{article.title}</span>
        </nav>

        {/* Affiliate Transparency Notice Near Top */}
        <div className="mb-6 rounded-xl border border-[#d4dfe4] bg-white px-4 py-2.5 text-xs text-[#475b66]">
          <strong className="text-[#0f1f28]">Affiliate &amp; Sizing Disclosure:</strong>{" "}
          {SITE_DOMAIN} evaluates pond liners, non-woven geotextile underlayment, and repair kits by
          membrane mil thickness, commercial roll waste, and fish-safe chemistry. Purchasing via our
          Amazon links may earn us a commission at no extra cost to you.{" "}
          <Link href="/about/#methodology" className="font-semibold text-[#0d9488] underline">
            How we research &amp; evaluate products
          </Link>
          .
        </div>

        {/* TEMPLATE HEADER: Variant A (ONLY 20 flagship transactional w/ verified <100 KB WebP) vs Variant B (Clean Typographic Blueprint — ZERO img tags) */}
        <header
          className={`rounded-3xl border p-6 sm:p-8 ${
            hasRealPhoto
              ? "border-[#d4dfe4] bg-white shadow-sm"
              : "border-[#163847] bg-gradient-to-br from-[#071720] via-[#0d2533] to-[#0f302d] text-white shadow-md"
          }`}
        >
          <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
            <Link
              href={`/category/${article.cluster}/`}
              className={`rounded-full px-3 py-1 transition-colors ${
                hasRealPhoto
                  ? "bg-[#ccfbf1] text-[#0f766e] hover:bg-[#99f6e4]"
                  : "bg-white/10 text-[#6ee7b7] hover:bg-white/20"
              }`}
            >
              {cluster?.shortName || clusterName}
            </Link>
            <span
              className={`rounded-full px-3 py-1 ${
                hasRealPhoto
                  ? "bg-[#fef3c7] text-[#92400e]"
                  : "bg-[#f59e0b]/20 text-[#fde68a]"
              }`}
            >
              {isTransactional ? "Buying Guide & Roll Comparison" : "Excavation & Sizing Guide"}
            </span>
            <span className={hasRealPhoto ? "text-[#475b66]" : "text-slate-300"}>
              Updated {article.updatedAt} · {article.readTime}
            </span>
          </div>

          <h1
            className={`mt-4 font-display text-3xl font-extrabold tracking-tight sm:text-4xl ${
              hasRealPhoto ? "text-[#0f1f28]" : "text-white"
            }`}
          >
            {article.title}
          </h1>

          {/* Liner Engineering Spec Strip */}
          {article.linerSpecBadge && (
            <div
              className={`mt-5 grid gap-2.5 rounded-2xl border p-4 text-xs sm:grid-cols-3 ${
                hasRealPhoto
                  ? "border-[#d4dfe4] bg-[#f6f8f7] text-[#0f1f28]"
                  : "border-white/15 bg-white/8 text-slate-100"
              }`}
            >
              <div>
                <div className={`text-[10px] font-bold uppercase tracking-wider ${hasRealPhoto ? "text-[#0d9488]" : "text-[#6ee7b7]"}`}>
                  Target Build
                </div>
                <div className="mt-0.5 font-semibold">{article.linerSpecBadge.targetBuild}</div>
              </div>
              <div>
                <div className={`text-[10px] font-bold uppercase tracking-wider ${hasRealPhoto ? "text-[#b45309]" : "text-[#fbbf24]"}`}>
                  Recommended Grade
                </div>
                <div className="mt-0.5 font-semibold">{article.linerSpecBadge.recommendedMaterial}</div>
              </div>
              <div>
                <div className={`text-[10px] font-bold uppercase tracking-wider ${hasRealPhoto ? "text-[#0284c7]" : "text-[#38bdf8]"}`}>
                  Key Cut &amp; Overlap
                </div>
                <div className="mt-0.5 font-mono text-[11px] font-semibold">
                  {article.linerSpecBadge.keyCutDimensions}
                </div>
              </div>
            </div>
          )}

          {/* ONLY renders <img> on the exact 20 flagship transactional articles with verified local <100 KB WebP */}
          {hasRealPhoto && article.image && (
            <figure className="mt-6 overflow-hidden rounded-2xl border border-[#d4dfe4] bg-[#071720]">
              <img
                src={article.image}
                alt={article.imageAlt || article.title}
                width={article.imageWidth || 840}
                height={article.imageHeight || 560}
                decoding="async"
                className="h-auto w-full object-cover"
              />
            </figure>
          )}
        </header>

        {/* Quick Verdict / Featured Snippet Direct Answer */}
        <section className="mt-7 rounded-2xl border-l-4 border-[#10b981] bg-white p-5 shadow-xs sm:p-6">
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#059669]">
            {isTransactional ? "Quick Verdict — Best Commercial Cut & Material Pick" : "Direct Sizing Answer"}
          </p>
          <p className="mt-2 text-base leading-relaxed text-[#0f1f28]">{article.directAnswer}</p>
        </section>

        {/* Table of Contents (Jump Links) */}
        {tocItems.length > 0 && (
          <nav
            aria-label="Table of Contents"
            className="mt-6 rounded-2xl border border-[#d4dfe4] bg-white p-5"
          >
            <p className="font-display text-xs font-extrabold uppercase tracking-wider text-[#475b66]">
              On This Page
            </p>
            <ol className="mt-2.5 grid gap-1.5 text-sm sm:grid-cols-2">
              {tocItems.map((item, idx) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="inline-flex items-baseline gap-2 font-medium text-[#0f1f28] hover:text-[#0d9488] hover:underline"
                  >
                    <span className="font-mono text-xs text-[#64748b]">
                      {String(idx + 1).padStart(2, "0")}.
                    </span>
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        )}

        {/* Transactional Above-the-Fold Quick Comparison Table */}
        {isTransactional && article.comparisonTable && (
          <section id="quick-comparison" className="mt-8">
            <h2 className="font-display text-2xl font-extrabold text-[#0f1f28]">
              Quick Liner Specs &amp; Cost Comparison
            </h2>
            <div className="mt-3 overflow-x-auto rounded-2xl border border-[#d4dfe4] bg-white shadow-xs">
              <table className="w-full border-collapse text-left text-xs sm:text-sm">
                <thead>
                  <tr className="bg-[#eaf1f4] text-[#0f1f28]">
                    {article.comparisonTable.headers.map((h) => (
                      <th key={h} className="px-4 py-3 font-display font-bold">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {article.comparisonTable.rows.map((row, idx) => (
                    <tr key={idx} className="border-t border-[#e2e8f0] odd:bg-white even:bg-[#f8faf9]">
                      {row.map((cell, cIdx) => (
                        <td key={cIdx} className={`px-4 py-3 ${cIdx === 0 ? "font-bold text-[#0f1f28]" : "text-[#334155]"}`}>
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Transactional Detailed Product Breakdowns */}
        {isTransactional && article.products && article.products.length > 0 && (
          <section id="product-evaluations" className="mt-10 space-y-6">
            <h2 className="font-display text-2xl font-extrabold text-[#0f1f28]">
              Hands-On Liner, Underlayment &amp; Repair Kit Evaluations
            </h2>
            {article.products.map((prod, idx) => (
              <div
                key={prod.name}
                className="card spot rounded-2xl border border-[#d4dfe4] bg-white p-5 sm:p-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#0d9488]">
                      #{idx + 1} · {prod.badge || prod.materialGrade}
                    </span>
                    <h3 className="mt-1 font-display text-xl font-extrabold text-[#0f1f28]">
                      {prod.name}
                    </h3>
                  </div>
                  {prod.priceRange && (
                    <span className="rounded-full bg-[#eaf1f4] px-3 py-1 font-mono text-xs font-bold text-[#0f1f28]">
                      {prod.priceRange}
                    </span>
                  )}
                </div>

                <div className="mt-3 flex flex-wrap gap-2 text-xs">
                  <span className="rounded-lg bg-[#071720] px-2.5 py-1 font-mono font-semibold text-[#6ee7b7]">
                    {prod.materialGrade}
                  </span>
                  <span className="rounded-lg bg-[#f0fdfa] px-2.5 py-1 font-semibold text-[#0f766e]">
                    Sizes: {prod.rollSizes}
                  </span>
                </div>

                <p className="mt-3 text-sm font-semibold text-[#0f1f28]">
                  Best for: <span className="font-normal text-[#475b66]">{prod.bestFor}</span>
                </p>

                <p className="mt-3 text-sm leading-relaxed text-[#1c2e38]">{prod.analysis}</p>

                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-xl bg-[#f0fdf4] p-3.5 text-xs">
                    <p className="font-display font-extrabold text-[#166534]">Pros</p>
                    <ul className="mt-1.5 space-y-1 text-[#14532d]">
                      {prod.pros.map((p) => (
                        <li key={p}>+ {p}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-xl bg-[#fef2f2] p-3.5 text-xs">
                    <p className="font-display font-extrabold text-[#991b1b]">Cons</p>
                    <ul className="mt-1.5 space-y-1 text-[#7f1d1d]">
                      {prod.cons.map((c) => (
                        <li key={c}>− {c}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#e2e8f0] pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {prod.keySpecs.map((spec) => (
                      <span
                        key={spec}
                        className="rounded-md border border-[#d4dfe4] bg-[#f6f8f7] px-2 py-0.5 font-mono text-[11px] text-[#334155]"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                  <AmazonButton
                    queryUS={prod.queryUS}
                    queryES={prod.queryES}
                    asinUS={prod.asinUS}
                    asinES={prod.asinES}
                    label="Check Sizes & Price"
                  />
                </div>
              </div>
            ))}
          </section>
        )}

        {/* Main Editorial Sections */}
        <div className="prose-plc mt-8">
          {article.sections.map((sec, idx) => {
            const id = sec.id || slugifyHeading(sec.heading);
            return (
              <section key={id} id={id} className="scroll-mt-24">
                <h2>{sec.heading}</h2>
                {sec.paragraphs.map((p, pIdx) => (
                  <p key={pIdx}>{p}</p>
                ))}
                {sec.bullets && sec.bullets.length > 0 && (
                  <ul className="my-4 space-y-2 rounded-2xl border border-[#d4dfe4] bg-white p-5 text-sm">
                    {sec.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5">
                        <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#10b981]" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {sec.callout && (
                  <div className="my-5 rounded-2xl border border-[#99f6e4] bg-[#f0fdfa] p-4 text-sm text-[#0f1f28]">
                    <p className="font-display text-xs font-extrabold uppercase tracking-wider text-[#0d9488]">
                      {sec.callout.label}
                    </p>
                    <p className="!mb-0 mt-1 text-sm">{sec.callout.text}</p>
                  </div>
                )}
                {sec.table && (
                  <div className="my-5 overflow-x-auto rounded-2xl border border-[#d4dfe4] bg-white">
                    <table>
                      <thead>
                        <tr>
                          {sec.table.headers.map((h) => (
                            <th key={h}>{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {sec.table.rows.map((r, rIdx) => (
                          <tr key={rIdx}>
                            {r.map((cell, cIdx) => (
                              <td key={cIdx}>{cell}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {/* Contextual Amazon Product Card inside Informational & Transactional articles */}
                {idx === 1 && <AmazonProductCard product={clusterProduct} />}
              </section>
            );
          })}
        </div>

        {/* Fallback Amazon card if an article had < 2 sections */}
        {article.sections.length < 2 && <AmazonProductCard product={clusterProduct} />}

        {/* Transactional Buyer's Guide */}
        {isTransactional && article.buyersGuide && (
          <section
            id="buyers-guide"
            className="mt-10 rounded-3xl border border-[#d4dfe4] bg-white p-6 shadow-xs sm:p-8"
          >
            <span className="eyebrow">Buying Criteria &amp; Cut Verification</span>
            <h2 className="mt-2 font-display text-2xl font-extrabold text-[#0f1f28]">
              {article.buyersGuide.heading}
            </h2>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#1c2e38]">
              {article.buyersGuide.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
            <div className="mt-5">
              <Link href="/#calculator" className="btn btn-emerald text-xs">
                Run Your Dimensions in the Low-Waste Calculator →
              </Link>
            </div>
          </section>
        )}

        {/* FAQs Accordion */}
        {article.faqs && article.faqs.length > 0 && (
          <section id="faqs" className="mt-10">
            <h2 className="font-display text-2xl font-extrabold text-[#0f1f28]">
              Frequently Asked Questions
            </h2>
            <div className="mt-4 space-y-3">
              {article.faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="group rounded-2xl border border-[#d4dfe4] bg-white p-5 open:shadow-sm"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-bold text-[#0f1f28]">
                    <span>{faq.question}</span>
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#f0fdfa] text-[#0d9488] transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-[#475b66]">{faq.answer}</p>
                </details>
              ))}
            </div>
          </section>
        )}

        {/* E-E-A-T Editorial Author / Methodology Box */}
        <section className="mt-10 rounded-2xl border border-[#d4dfe4] bg-[#eaf1f4]/60 p-5 text-xs text-[#475b66]">
          <p className="font-display text-sm font-extrabold text-[#0f1f28]">
            {SITE_NAME} Waterproofing &amp; Pond Engineering Editorial Desk
          </p>
          <p className="mt-1.5 leading-relaxed">
            Every cut specification on {SITE_DOMAIN} is verified using standard excavation geometry
            (<code>L + 2D + 2M</code>) alongside finished-excavation draped-tape shelf verification,
            commercial roll waste percentages, and manufacturer technical sheets for EPDM, RPE, PVC,
            and non-woven geotextiles.{" "}
            <Link href="/about/#methodology" className="font-semibold text-[#0d9488] underline">
              Read our evaluation methodology
            </Link>
            .
          </p>
        </section>

        {/* Related Cluster Guides (Zero Orphan Cross-Linking) */}
        {relatedArticles.length > 0 && (
          <section className="mt-12 border-t border-[#d4dfe4] pt-8">
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-display text-xl font-extrabold text-[#0f1f28]">
                Related Guides in {cluster?.shortName || clusterName}
              </h2>
              <Link
                href={`/category/${article.cluster}/`}
                className="text-xs font-bold text-[#0d9488] hover:underline"
              >
                View full silo →
              </Link>
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {relatedArticles.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/${rel.slug}/`}
                  className="card spot block p-4"
                >
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#0d9488]">
                    {rel.type === "transactional" ? "Liner Comparison" : "Sizing Guide"}
                  </span>
                  <h3 className="mt-1 font-display text-sm font-bold text-[#0f1f28]">
                    {rel.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs text-[#475b66]">{rel.metaDescription}</p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </article>
    </>
  );
}
