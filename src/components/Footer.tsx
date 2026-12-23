import Link from "next/link";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-[#d4dfe4] bg-[#071720] text-slate-300">
      <div className="wrap py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-display text-xl font-extrabold text-white">
              PondLinerCut<span className="text-[#34d399]">.com</span>
            </p>
            <p className="mt-3 text-xs leading-relaxed text-slate-400">
              Independent garden pond liner sizing calculator, commercial roll low-waste comparator,
              and technical reviews covering 45-mil EPDM, RPE, PVC, geotextile underlayment, and
              watertight seam repair kits.
            </p>
            <p className="mt-4 text-xs leading-relaxed text-slate-200">
              This website is owned by{" "}
              <Link
                href="/carlos-eden-lingan-borja/"
                className="font-semibold text-[#6ee7b7] underline decoration-[#34d399]/60 underline-offset-2 hover:text-white"
              >
                CARLOS EDEN LINGAN BORJA
              </Link>
              .
            </p>
            <p className="mt-1.5 text-[11px] text-slate-400">
              {LEGAL_OWNER.location} ·{" "}
              <a href={`mailto:${LEGAL_OWNER.email}`} className="text-slate-300 underline hover:text-[#6ee7b7]">
                {LEGAL_OWNER.email}
              </a>
            </p>
          </div>

          <div>
            <p className="font-display text-xs font-extrabold uppercase tracking-wider text-white">
              Liner &amp; Protection Silos
            </p>
            <ul className="mt-3 space-y-2 text-xs">
              {CLUSTERS.slice(0, 5).map((c) => (
                <li key={c.id}>
                  <Link href={`/category/${c.id}/`} className="hover:text-[#34d399]">
                    {c.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-display text-xs font-extrabold uppercase tracking-wider text-white">
              Pond Shapes &amp; Measuring
            </p>
            <ul className="mt-3 space-y-2 text-xs">
              {CLUSTERS.slice(5).map((c) => (
                <li key={c.id}>
                  <Link href={`/category/${c.id}/`} className="hover:text-[#34d399]">
                    {c.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-display text-xs font-extrabold uppercase tracking-wider text-white">
              Trust, Policies &amp; Directory
            </p>
            <ul className="mt-3 space-y-2 text-xs">
              <li>
                <Link href="/guides/" className="hover:text-[#34d399]">
                  Browse All 2,500 Guides
                </Link>
              </li>
              <li>
                <Link href="/about/" className="hover:text-[#34d399]">
                  About Us &amp; Editorial Methodology
                </Link>
              </li>
              <li>
                <Link href="/affiliate-disclosure/" className="hover:text-[#34d399]">
                  Amazon Affiliate Disclosure
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy/" className="hover:text-[#34d399]">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-of-service/" className="hover:text-[#34d399]">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/contact/" className="hover:text-[#34d399]">
                  Legal Notice &amp; Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-[11px] text-slate-400">
          <p>
            © {new Date().getFullYear()} {SITE_DOMAIN} ({LEGAL_OWNER.location}). As an Amazon
            Associate, {SITE_DOMAIN} earns from qualifying purchases on Amazon.com and Amazon.es.
          </p>
        </div>
      </div>
    </footer>
  );
}
