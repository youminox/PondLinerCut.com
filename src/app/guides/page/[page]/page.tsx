import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllArticleIndex } from "@/lib/articles";
import { SITE_URL } from "@/lib/site";

export const dynamicParams = false;
const PER_PAGE = 60;

export function generateStaticParams() {
  const all = getAllArticleIndex();
  const totalPages = Math.max(1, Math.ceil(all.length / PER_PAGE));
  const params: { page: string }[] = [];
  for (let p = 2; p <= totalPages; p++) {
    params.push({ page: String(p) });
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ page: string }>;
}): Promise<Metadata> {
  const { page } = await params;
  return {
    title: `Pond Liner Guides Directory — Page ${page}`,
    description: `Browse page ${page} of PondLinerCut.com pond liner reviews, commercial roll waste breakdowns, and excavation guides.`,
    alternates: { canonical: `${SITE_URL}/guides/page/${page}/` },
  };
}

export default async function GuidesPaginatedPage({
  params,
}: {
  params: Promise<{ page: string }>;
}) {
  const { page } = await params;
  const pageNum = Number(page);
  const all = getAllArticleIndex();
  const totalPages = Math.max(1, Math.ceil(all.length / PER_PAGE));
  if (!Number.isInteger(pageNum) || pageNum < 2 || pageNum > totalPages) notFound();

  const start = (pageNum - 1) * PER_PAGE;
  const slice = all.slice(start, start + PER_PAGE);

  return (
    <div className="wrap py-10">
      <h1 className="font-display text-2xl font-extrabold text-[#0f1f28] sm:text-3xl">
        All Pond Liner Guides — Page {pageNum} of {totalPages}
      </h1>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {slice.map((art) => (
          <Link key={art.slug} href={`/${art.slug}/`} className="card spot block p-4">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#0d9488]">
              {art.type === "transactional" ? "Liner Comparison" : "Sizing Guide"} · {art.readTime}
            </span>
            <h2 className="mt-1 font-display text-sm font-bold text-[#0f1f28]">{art.title}</h2>
            <p className="mt-1 line-clamp-2 text-xs text-[#475b66]">{art.metaDescription}</p>
          </Link>
        ))}
      </div>

      <nav aria-label="Directory Pagination" className="mt-8 flex flex-wrap gap-1.5 text-xs font-bold">
        <Link
          href="/guides/"
          className="rounded-lg border border-[#d4dfe4] bg-white px-3 py-1.5 text-[#0f1f28] hover:border-[#0d9488]"
        >
          1
        </Link>
        {Array.from({ length: totalPages - 1 }, (_, i) => i + 2).map((p) => (
          <Link
            key={p}
            href={`/guides/page/${p}/`}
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
    </div>
  );
}
