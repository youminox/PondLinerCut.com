import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Terms of Service — ${SITE_DOMAIN}`,
  description: `Terms of Service and sizing disclaimer governing use of ${SITE_DOMAIN} operated by ${LEGAL_OWNER.name}.`,
  alternates: { canonical: `${SITE_URL}/terms-of-service/` },
};

export default function TermsOfServicePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <span className="eyebrow">Website Terms</span>
      <h1 className="mt-2 font-display text-3xl font-extrabold text-[#0f1f28] sm:text-4xl">
        Terms of Service
      </h1>
      <div className="prose-plc mt-6 rounded-3xl border border-[#d4dfe4] bg-white p-6 sm:p-8">
        <p>
          <strong>Last updated:</strong> December 10, 2026
        </p>
        <p>
          By accessing or using <strong>{SITE_DOMAIN}</strong>, owned by{" "}
          <strong>{LEGAL_OWNER.name}</strong> (domiciled in <strong>{LEGAL_OWNER.location}</strong>,
          contact:{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="text-[#0d9488] underline">
            {LEGAL_OWNER.email}
          </a>
          ), you agree to these Terms of Service.
        </p>

        <h2>1. Informational &amp; Excavation Sizing Disclaimer</h2>
        <p>
          The Pond Liner Size Calculator, commercial roll waste comparisons, and technical guides on{" "}
          {SITE_DOMAIN} are provided for informational and planning purposes. Actual excavation
          geometry, soil settling, steep vertical walls, and rock anchoring vary by site. Always
          verify finished excavation contours with a flexible fiberglass measuring tape before
          ordering or cutting any waterproof pond liner.
        </p>

        <h2>2. Intellectual Property &amp; Third-Party Links</h2>
        <p>
          All original calculator logic, diagrams, text, and editorial comparisons on {SITE_DOMAIN}{" "}
          are the property of {LEGAL_OWNER.name}. Third-party trademarks (such as Firestone
          PondGard, Anjon, Aquascape, BTL, TotalPond, and Amazon) belong to their respective
          owners. We are not responsible for fulfillment, shipping, warranties, or returns handled
          by third-party merchants.
        </p>

        <h2>3. Limitation of Liability</h2>
        <p>
          {SITE_DOMAIN} and {LEGAL_OWNER.name} are not liable for incidental or consequential
          damages arising from excavation errors, miscut liners, or product installations based on
          estimates generated on this website.
        </p>
      </div>
    </div>
  );
}
