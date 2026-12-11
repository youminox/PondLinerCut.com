import Link from "next/link";
import { SITE_DOMAIN } from "@/lib/site";

const NAV_LINKS = [
  { href: "/#calculator", label: "Liner Calculator" },
  { href: "/#featured-reviews", label: "Top Liner Reviews" },
  { href: "/category/epdm-rubber-pond-liners/", label: "EPDM Liners" },
  { href: "/category/pond-underlayment-geotextile-rock-pads/", label: "Underlayment" },
  { href: "/category/pond-liner-seam-tape-patch-repair-kits/", label: "Repair Kits" },
  { href: "/guides/", label: "All 2,500 Guides" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#071720]/95 text-white backdrop-blur-md">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 font-display text-lg font-extrabold tracking-tight">
          <span className="grid h-8 w-8 place-items-center rounded-xl bg-gradient-to-br from-[#10b981] to-[#0284c7] text-sm font-black text-[#04181e]">
            PL
          </span>
          <span>
            {SITE_DOMAIN.replace(".com", "")}
            <span className="text-[#34d399]">.com</span>
          </span>
        </Link>

        <nav aria-label="Main Navigation" className="hidden items-center gap-5 text-xs font-semibold text-slate-200 lg:flex">
          {NAV_LINKS.map((item) => (
            <Link key={item.href} href={item.href} className="transition-colors hover:text-[#34d399]">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/#calculator"
            data-magnetic
            className="btn btn-emerald !px-4 !py-2 text-xs"
          >
            Calculate Cut →
          </Link>
        </div>
      </div>
    </header>
  );
}
