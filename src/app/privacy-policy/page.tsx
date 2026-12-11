import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Privacy Policy — ${SITE_DOMAIN}`,
  description: `Privacy Policy describing data collection, cookies, Google AdSense, Amazon Associates, and AI chat logging on ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/privacy-policy/` },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <span className="eyebrow">Legal &amp; Data Protection</span>
      <h1 className="mt-2 font-display text-3xl font-extrabold text-[#0f1f28] sm:text-4xl">
        Privacy Policy
      </h1>
      <div className="prose-plc mt-6 rounded-3xl border border-[#d4dfe4] bg-white p-6 sm:p-8">
        <p>
          <strong>Last updated:</strong> December 10, 2026
        </p>
        <p>
          This Privacy Policy explains how <strong>{SITE_DOMAIN}</strong>, owned and operated by{" "}
          <strong>{LEGAL_OWNER.name}</strong>, domiciled in <strong>{LEGAL_OWNER.location}</strong>{" "}
          (email:{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="text-[#0d9488] underline">
            {LEGAL_OWNER.email}
          </a>
          ), collects, uses, and protects information when you visit our website.
        </p>

        <h2>1. Information We Collect</h2>
        <p>
          You can browse {SITE_DOMAIN} and use the interactive Pond Liner Calculator without
          creating an account. If you voluntarily use our online AI Pond Liner Assistant, we store
          your chat messages, a random anonymous browser identifier, and the page URL in our secure
          database solely to answer your sizing questions and improve editorial accuracy. Do not
          submit sensitive personal or financial details in chat.
        </p>

        <h2>2. Cookies, Google AdSense &amp; Amazon Affiliate Links</h2>
        <p>
          {SITE_DOMAIN} uses Google AdSense Auto Ads (publisher{" "}
          <code>ca-pub-1070738569472471</code>) to serve relevant advertisements. Google and third-party
          vendors may use cookies to serve ads based on prior visits. You can manage or opt out of
          personalized advertising at Google Ads Settings. Outbound product links route to
          Amazon.com or Amazon.es using affiliate tags so Amazon can attribute qualifying referrals
          under Amazon&apos;s own Privacy Notice.
        </p>

        <h2>3. Your Privacy Rights &amp; Contact</h2>
        <p>
          To request access to, correction of, or deletion of any inquiry or chat session associated
          with your email or visitor ID, contact <strong>{LEGAL_OWNER.name}</strong> at{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="text-[#0d9488] underline">
            {LEGAL_OWNER.email}
          </a>
          .
        </p>
      </div>
    </div>
  );
}
