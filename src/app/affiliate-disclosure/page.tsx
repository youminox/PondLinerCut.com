import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Amazon Affiliate Disclosure — ${SITE_DOMAIN}`,
  description: `Official Amazon Associates affiliate disclosure for ${SITE_DOMAIN} operated by ${LEGAL_OWNER.name}.`,
  alternates: { canonical: `${SITE_URL}/affiliate-disclosure/` },
};

export default function AffiliateDisclosurePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <span className="eyebrow">FTC &amp; Amazon Associates Transparency</span>
      <h1 className="mt-2 font-display text-3xl font-extrabold text-[#0f1f28] sm:text-4xl">
        Amazon Affiliate Disclosure
      </h1>
      <div className="prose-plc mt-6 rounded-3xl border border-[#d4dfe4] bg-white p-6 sm:p-8">
        <p>
          <strong>As an Amazon Associate, {SITE_DOMAIN} earns from qualifying purchases.</strong>
        </p>
        <p>
          {SITE_DOMAIN} is owned and operated by <strong>{LEGAL_OWNER.name}</strong>, domiciled in{" "}
          <strong>{LEGAL_OWNER.location}</strong> (contact:{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="text-[#0d9488] underline">
            {LEGAL_OWNER.email}
          </a>
          ). This website participates in the Amazon Services LLC Associates Program (United States,
          tracking ID <code>charlielingan-20</code>) and the Amazon EU Associates Programme (Spain,
          tracking ID <code>charlielingan-21</code>), affiliate advertising programs designed to
          provide a means for sites to earn advertising fees by advertising and linking to
          Amazon.com and Amazon.es.
        </p>
        <p>
          Every outbound commercial link to Amazon on {SITE_DOMAIN} is clearly marked with{" "}
          <code>rel=&quot;nofollow sponsored&quot;</code> and opens in a new tab. Clicking an
          affiliate link and purchasing a pond liner, geotextile underlayment, seam tape, or repair
          kit never increases your price on Amazon.
        </p>
        <p>
          Product pricing, roll dimensions, and availability on Amazon can change at any time.
          Always verify final sheet dimensions and seller specifications on the Amazon product page
          before completing your purchase.
        </p>
      </div>
    </div>
  );
}
