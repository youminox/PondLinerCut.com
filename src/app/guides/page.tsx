import type { Metadata } from "next";
import Link from "next/link";
import { getAllArticleIndex } from "@/lib/articles";
import { CLUSTERS, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "All Pond Liner Reviews & Excavation Sizing Guides",
  description:
    "Browse the complete index of PondLinerCut.com reviews and excavation measuring guides across 10 waterproofing silos.",
  alternates: { canonical: `${SITE_URL}/guides/` },
};

const PER_PAGE = 60;

export default function GuidesIndexPage() {
  const all = getAllArticleIndex();
  const totalPages = Math.max(1, Math.ceil(all.length / PER_PAGE));
  const slice = all.slice(0, PER_PAGE);

  return (
    <div className="wrap py-10">
      <header className="rounded-3xl bg-[#071720] p-7 text-white sm:p-10">
        <span className="text-xs font-extrabold uppercase tracking-wider text-[#6ee7b7]">
          Complete HTML Directory · Zero Orphan Architecture
        </span>
        <h1 className="mt-2 font-display text-3xl font-extrabold sm:text-4xl">
          All Pond Liner Reviews &amp; Sizing Guides ({all.length.toLocaleString()})
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-300">
          Jump straight into any of our 10 waterproofing silos below or browse page by page.
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          {CLUSTERS.map((c) => (
            <Link
              key={c.id}
              href={`/category/${c.id}/`}
              className="rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-white hover:bg-[#10b981] hover:text-[#042419]"
            >
              {c.shortName}
            </Link>
          ))}
        </div>
      </header>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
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

      {totalPages > 1 && (
        <nav aria-label="Directory Pagination" className="mt-8 flex flex-wrap gap-1.5 text-xs font-bold">
          <span className="rounded-lg bg-[#071720] px-3 py-1.5 text-white">1</span>
          {Array.from({ length: totalPages - 1 }, (_, i) => i + 2).map((p) => (
            <Link
              key={p}
              href={`/guides/page/${p}/`}
              className="rounded-lg border border-[#d4dfe4] bg-white px-3 py-1.5 text-[#0f1f28] hover:border-[#0d9488]"
            >
              {p}
            </Link>
          ))}
        </nav>
      )}
    </div>
  );
}
