import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import AmazonProductCard from "@/components/AmazonProductCard";
import { getClusterAmazonProduct } from "@/lib/amazon";
import { getArticlesByCluster } from "@/lib/articles";
import { CLUSTERS, getClusterById, INFO_PER_HUB_PAGE, SITE_URL } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return CLUSTERS.map((c) => ({ cluster: c.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ cluster: string }>;
}): Promise<Metadata> {
  const { cluster: clusterId } = await params;
  const cluster = getClusterById(clusterId);
  if (!cluster) return {};
  const canonical = `${SITE_URL}/category/${cluster.id}/`;
  return {
    title: `${cluster.name} — Sizing & Liner Reviews`,
    description: cluster.description,
    alternates: { canonical },
  };
}

export default async function CategoryHubPage({
  params,
}: {
  params: Promise<{ cluster: string }>;
}) {
  const { cluster: clusterId } = await params;
  const cluster = getClusterById(clusterId);
  if (!cluster) notFound();

  const items = getArticlesByCluster(cluster.id);
  const transactional = items.filter((i) => i.type === "transactional");
  const informational = items.filter((i) => i.type === "informational");

  const totalInfoPages = Math.max(1, Math.ceil(informational.length / INFO_PER_HUB_PAGE));
  const page1Info = informational.slice(0, INFO_PER_HUB_PAGE);
  const clusterProduct = getClusterAmazonProduct(cluster.id);

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      {
        "@type": "ListItem",
        position: 2,
        name: cluster.name,
        item: `${SITE_URL}/category/${cluster.id}/`,
      },
    ],
  };

  return (
    <div className="wrap py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-1.5 text-xs text-[#475b66]">
        <Link href="/" className="hover:text-[#0d9488]">
          Home
        </Link>
        <span aria-hidden="true">/</span>
        <span className="font-semibold text-[#0f1f28]">{cluster.shortName}</span>
      </nav>

      <header className="rounded-3xl bg-gradient-to-br from-[#071720] via-[#0d2533] to-[#0f302d] p-7 text-white sm:p-10">
        <span className="text-xs font-extrabold uppercase tracking-wider text-[#6ee7b7]">
          {cluster.eyebrow}
        </span>
        <h1 className="mt-2 font-display text-3xl font-extrabold sm:text-4xl">{cluster.name}</h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-300">
          {cluster.description}
        </p>
        <div className="mt-5 flex flex-wrap gap-2 text-xs font-bold">
          <span className="rounded-full bg-white/10 px-3 py-1 text-[#6ee7b7]">
            {transactional.length} Transactional Liner Comparisons
          </span>
          <span className="rounded-full bg-white/10 px-3 py-1 text-[#7dd3fc]">
            {informational.length} Excavation &amp; Sizing Guides
          </span>
        </div>
      </header>

      <AmazonProductCard product={clusterProduct} />

      {/* ALL Transactional Articles linked directly here (2 clicks from Home) */}
      <section className="mt-10">
        <h2 className="font-display text-2xl font-extrabold text-[#0f1f28]">
          Pond Liner, Underlayment &amp; Kit Buying Guides ({transactional.length})
        </h2>
        <p className="mt-1 text-xs text-[#475b66]">
          Compare commercial sheet sizes, mil thickness, waste percentages, and Amazon US/ES value.
        </p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {transactional.map((art) => (
            <Link
              key={art.slug}
              href={`/${art.slug}/`}
              className="card spot group flex flex-col overflow-hidden"
            >
              {art.requiresImage && art.image && (
                <div className="aspect-[3/2] w-full overflow-hidden bg-[#071720]">
                  <img
                    src={art.image}
                    alt={art.imageAlt || art.title}
                    width={art.imageWidth || 840}
                    height={art.imageHeight || 560}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              )}
              <div className="flex flex-1 flex-col p-4">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#0d9488]">
                  {art.requiresImage ? "Featured Photo Review" : "Liner Buying Comparison"}
                </span>
                <h3 className="mt-1 font-display text-base font-bold text-[#0f1f28] group-hover:text-[#0d9488]">
                  {art.title}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-xs text-[#475b66]">{art.metaDescription}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Informational Guides Page 1 + Direct Static Pagination Links to Pages 2..N (<= 3 clicks from Home) */}
      <section className="mt-14">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-extrabold text-[#0f1f28]">
              Excavation Measuring &amp; Technical Sizing Guides ({informational.length})
            </h2>
            <p className="mt-1 text-xs text-[#475b66]">
              Page 1 of {totalInfoPages} · Static crawlable HTML directory
            </p>
          </div>
          {totalInfoPages > 1 && (
            <nav aria-label="Cluster Pagination" className="flex flex-wrap gap-1.5 text-xs font-bold">
              <span className="rounded-lg bg-[#071720] px-3 py-1.5 text-white">1</span>
              {Array.from({ length: totalInfoPages - 1 }, (_, i) => i + 2).map((p) => (
                <Link
                  key={p}
                  href={`/category/${cluster.id}/page/${p}/`}
                  className="rounded-lg border border-[#d4dfe4] bg-white px-3 py-1.5 text-[#0f1f28] hover:border-[#0d9488] hover:text-[#0d9488]"
                >
                  {p}
                </Link>
              ))}
            </nav>
          )}
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {page1Info.map((art) => (
            <Link key={art.slug} href={`/${art.slug}/`} className="card spot block p-4">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#059669]">
                Sizing Guide · {art.readTime}
              </span>
              <h3 className="mt-1 font-display text-sm font-bold text-[#0f1f28]">{art.title}</h3>
              <p className="mt-1 line-clamp-2 text-xs text-[#475b66]">{art.metaDescription}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
