import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Legal Notice & Contact — ${SITE_DOMAIN}`,
  description: `Legal ownership details and editorial contact information for ${SITE_DOMAIN} (${LEGAL_OWNER.name}, ${LEGAL_OWNER.location}).`,
  alternates: { canonical: `${SITE_URL}/contact/` },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <span className="eyebrow">Legal Notice &amp; Editorial Contact</span>
      <h1 className="mt-2 font-display text-3xl font-extrabold text-[#0f1f28] sm:text-4xl">
        Legal Notice &amp; Contact
      </h1>
      <div className="prose-plc mt-6 rounded-3xl border border-[#d4dfe4] bg-white p-6 sm:p-8">
        <h2>Website Ownership</h2>
        <ul>
          <li>
            <strong>Website:</strong> {SITE_DOMAIN} ({SITE_URL})
          </li>
          <li>
            <strong>Owner / Publisher:</strong> {LEGAL_OWNER.name}
          </li>
          <li>
            <strong>Domicile:</strong> {LEGAL_OWNER.location}
          </li>
          <li>
            <strong>Email:</strong>{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="font-semibold text-[#0d9488] underline">
              {LEGAL_OWNER.email}
            </a>
          </li>
        </ul>

        <h2>Editorial Corrections &amp; Sizing Inquiries</h2>
        <p>
          Spotted a discontinued commercial liner roll size, updated manufacturer mil rating, or
          want us to add a specialized pond calculation? Email{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-semibold text-[#0d9488] underline">
            {LEGAL_OWNER.email}
          </a>{" "}
          with the subject line <code>PondLinerCut.com Feedback</code>. For instant liner cut
          questions, you can also use our live AI Pond Liner Assistant in the bottom-right corner of
          any page.
        </p>
      </div>
    </div>
  );
}
