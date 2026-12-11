import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `About ${SITE_DOMAIN} & Editorial Methodology`,
  description: `Learn how ${SITE_DOMAIN} calculates pond liner cuts, compares commercial roll waste, and evaluates EPDM, RPE, PVC liners, underlayment, and repair kits.`,
  alternates: { canonical: `${SITE_URL}/about/` },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <span className="eyebrow">E-E-A-T &amp; Editorial Transparency</span>
      <h1 className="mt-2 font-display text-3xl font-extrabold text-[#0f1f28] sm:text-4xl">
        About {SITE_DOMAIN}
      </h1>
      <p className="mt-4 text-base leading-relaxed text-[#475b66]">
        {SITE_DOMAIN} is an independent garden pond waterproofing, liner-sizing, and materials
        reference operated by <strong>{LEGAL_OWNER.name}</strong> ({LEGAL_OWNER.location}). We built{" "}
        {SITE_NAME} to solve the two most costly problems DIY pond builders and landscapers face:
        ordering a sheet that falls short across stepped shelves, or overspending on high-waste
        commercial roll cuts.
      </p>

      <section id="methodology" className="mt-8 rounded-3xl border border-[#d4dfe4] bg-white p-6 sm:p-8">
        <h2 className="font-display text-2xl font-extrabold text-[#0f1f28]">
          How We Research &amp; Evaluate Products
        </h2>
        <ol className="mt-4 space-y-3 text-sm leading-relaxed text-[#1c2e38]">
          <li>
            <strong>1. Excavation Geometry &amp; Contour Verification:</strong> Every sizing guide
            verifies the standard <code>L + (2 × D_max) + (2 × M)</code> cut against real-world
            finished-excavation fiberglass-tape contours so 90° walls, kidney bays, and plant
            shelves never cause shortfall surprises.
          </li>
          <li>
            <strong>2. Commercial Roll Waste &amp; Cost Per Square Foot:</strong> We benchmark
            standard pre-cut widths and lengths (`8×10` through `30×50 ft`) to calculate trim waste
            percentages, total lifting weight in pounds/kilograms, and matched non-woven geotextile
            underlayment square footage.
          </li>
          <li>
            <strong>3. Membrane Chemistry &amp; Aquatic Safety:</strong> We distinguish certified
            fish-safe 45-mil and 60-mil EPDM rubber (zero plasticizer leaching), scrim-reinforced
            24-mil RPE/LLDPE, and 20–30 mil flexible PVC—highlighting real puncture resistance, UV
            life, and cold-weather foldability without fabricated star ratings.
          </li>
          <li>
            <strong>4. Seam, Bulkhead &amp; Repair Reliability:</strong> Our repair comparisons test
            compatibility across EPDM butyl splice tapes, primer scrubbers, cover strips, and
            underwater patch kits so leaks stay permanently sealed.
          </li>
        </ol>
      </section>

      <section className="mt-8 rounded-2xl border border-[#d4dfe4] bg-[#eaf1f4]/60 p-6 text-sm text-[#475b66]">
        <p>
          <strong>Publisher &amp; Owner:</strong> {LEGAL_OWNER.name} · {LEGAL_OWNER.location} ·{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-semibold text-[#0d9488] underline">
            {LEGAL_OWNER.email}
          </a>
        </p>
        <p className="mt-2">
          Read our{" "}
          <Link href="/affiliate-disclosure/" className="font-semibold text-[#0d9488] underline">
            Amazon Affiliate Disclosure
          </Link>{" "}
          or{" "}
          <Link href="/contact/" className="font-semibold text-[#0d9488] underline">
            Contact &amp; Legal Notice
          </Link>
          .
        </p>
      </section>
    </div>
  );
}
