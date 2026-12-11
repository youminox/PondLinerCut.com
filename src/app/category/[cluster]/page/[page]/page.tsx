import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getArticlesByCluster } from "@/lib/articles";
import { CLUSTERS, getClusterById, INFO_PER_HUB_PAGE, SITE_URL } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  const params: { cluster: string; page: string }[] = [];
  for (const c of CLUSTERS) {
    const infoCount = getArticlesByCluster(c.id).filter((a) => a.type === "informational").length;
    const totalPages = Math.max(1, Math.ceil(infoCount / INFO_PER_HUB_PAGE));
    for (let p = 2; p <= totalPages; p++) {
      params.push({ cluster: c.id, page: String(p) });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ cluster: string; page: string }>;
}): Promise<Metadata> {
  const { cluster: clusterId, page } = await params;
  const cluster = getClusterById(clusterId);
  if (!cluster) return {};
  const canonical = `${SITE_URL}/category/${cluster.id}/page/${page}/`;
  return {
    title: `${cluster.shortName} Guides — Page ${page}`,
    description: `${cluster.description} Browse page ${page} of excavation measuring and pond liner sizing guides.`,
    alternates: { canonical },
  };
}

export default async function CategoryHubPaginatedPage({
  params,
}: {
  params: Promise<{ cluster: string; page: string }>;
}) {
  const { cluster: clusterId, page: pageParam } = await params;
  const cluster = getClusterById(clusterId);
  const pageNum = Number(pageParam);
  if (!cluster || !Number.isInteger(pageNum) || pageNum < 2) notFound();

  const informational = getArticlesByCluster(cluster.id).filter((a) => a.type === "informational");
  const totalPages = Math.max(1, Math.ceil(informational.length / INFO_PER_HUB_PAGE));
  if (pageNum > totalPages) notFound();

  const start = (pageNum - 1) * INFO_PER_HUB_PAGE;
  const slice = informational.slice(start, start + INFO_PER_HUB_PAGE);

  return (
    <div className="wrap py-10">
      <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-1.5 text-xs text-[#475b66]">
        <Link href="/" className="hover:text-[#0d9488]">
          Home
        </Link>
        <span>/</span>
        <Link href={`/category/${cluster.id}/`} className="hover:text-[#0d9488]">
          {cluster.shortName}
        </Link>
        <span>/</span>
        <span className="font-semibold text-[#0f1f28]">Page {pageNum}</span>
      </nav>

      <header className="rounded-3xl bg-[#071720] p-6 text-white sm:p-8">
        <span className="text-xs font-extrabold uppercase tracking-wider text-[#6ee7b7]">
          {cluster.eyebrow}
        </span>
        <h1 className="mt-1 font-display text-2xl font-extrabold sm:text-3xl">
          {cluster.name} — Sizing Guides (Page {pageNum} of {totalPages})
        </h1>
      </header>

      <nav aria-label="Pagination" className="mt-6 flex flex-wrap gap-1.5 text-xs font-bold">
        <Link
          href={`/category/${cluster.id}/`}
          className="rounded-lg border border-[#d4dfe4] bg-white px-3 py-1.5 text-[#0f1f28] hover:border-[#0d9488]"
        >
          1
        </Link>
        {Array.from({ length: totalPages - 1 }, (_, i) => i + 2).map((p) => (
          <Link
            key={p}
            href={`/category/${cluster.id}/page/${p}/`}
            className={`rounded-lg px-3 py-1.5 ${
              p === pageNum
                ? "bg-[#071720] text-white"
                : "border border-[#d4dfe4] bg-white text-[#0f1f28] hover:border-[#0d9488]"
            }`}
          >
            {p}
          </Link>
        ))}
      </nav>

      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {slice.map((art) => (
          <Link key={art.slug} href={`/${art.slug}/`} className="card spot block p-4">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#059669]">
              Sizing Guide · {art.readTime}
            </span>
            <h2 className="mt-1 font-display text-sm font-bold text-[#0f1f28]">{art.title}</h2>
            <p className="mt-1 line-clamp-2 text-xs text-[#475b66]">{art.metaDescription}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
