import type { AmazonProductRecommendation } from "@/lib/amazon";
import AmazonButton from "@/components/AmazonButton";

interface AmazonProductCardProps {
  product: AmazonProductRecommendation;
  eyebrow?: string;
}

export default function AmazonProductCard({
  product,
  eyebrow = "Recommended Pond Liner & Waterproofing Gear",
}: AmazonProductCardProps) {
  return (
    <aside className="card spot my-8 border-[#99f6e4] bg-gradient-to-br from-white via-[#f2fbf9] to-[#edf7f5] p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#0d9488]">
          {eyebrow}
        </span>
        <span className="rounded-full bg-[#d1fae5] px-3 py-0.5 text-[11px] font-bold text-[#065f46]">
          {product.badge}
        </span>
      </div>

      <div className="mt-3 grid gap-4 md:grid-cols-[1.5fr_1fr] md:items-center">
        <div>
          <h3 className="font-display text-xl font-extrabold text-[#0f1f28]">{product.title}</h3>
          <p className="mt-1.5 text-sm text-[#475b66]">{product.subtitle}</p>
          <div className="mt-3 flex flex-wrap gap-2 text-xs">
            <span className="rounded-lg bg-[#071720] px-2.5 py-1 font-mono font-semibold text-[#6ee7b7]">
              {product.materialSpec}
            </span>
            <span className="rounded-lg border border-[#d4dfe4] bg-white px-2.5 py-1 font-semibold text-[#0f1f28]">
              {product.warrantyOrRating}
            </span>
          </div>
          <ul className="mt-3 space-y-1.5 text-xs text-[#1c2e38]">
            {product.features.map((f) => (
              <li key={f} className="flex items-start gap-2">
                <span className="mt-0.5 font-bold text-[#059669]">✓</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col items-start gap-3 rounded-2xl border border-[#d4dfe4] bg-white p-4 md:items-end md:text-right">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#475b66]">
              Typical Range
            </p>
            <p className="font-display text-2xl font-extrabold text-[#0f1f28]">
              {product.priceRange}
            </p>
          </div>
          <AmazonButton
            queryUS={product.queryUS}
            queryES={product.queryES}
            asinUS={product.asinUS}
            asinES={product.asinES}
            label={product.ctaLabel}
            className="btn btn-amber shine w-full justify-center text-xs sm:text-sm"
          />
          <p className="text-[10px] leading-snug text-[#64748b]">
            Affiliate link (US/ES geo-routed). Buying via Amazon supports our independent liner
            guides at no extra cost to you.
          </p>
        </div>
      </div>
    </aside>
  );
}
