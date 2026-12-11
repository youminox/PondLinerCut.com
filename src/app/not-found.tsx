import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap py-20 text-center">
      <span className="eyebrow">404 — Page Not Found</span>
      <h1 className="mt-3 font-display text-4xl font-extrabold text-[#0f1f28]">
        This Pond Guide Could Not Be Found
      </h1>
      <p className="mx-auto mt-3 max-w-lg text-sm text-[#475b66]">
        Return to the interactive Pond Liner Size &amp; Roll Waste Calculator or explore our 10
        waterproofing silos.
      </p>
      <div className="mt-7 flex justify-center gap-3">
        <Link href="/" className="btn btn-emerald text-xs">
          Back to Liner Calculator
        </Link>
        <Link href="/guides/" className="btn btn-ghost text-xs">
          Browse All Guides
        </Link>
      </div>
    </div>
  );
}
