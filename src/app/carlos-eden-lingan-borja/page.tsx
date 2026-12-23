import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

const CANONICAL_URL = `${SITE_URL}/carlos-eden-lingan-borja/`;

export const metadata: Metadata = {
  title: `CARLOS EDEN LINGAN BORJA (Charlie Lingan) — Owner of ${SITE_DOMAIN}`,
  description: `Official ownership and editorial accountability profile of CARLOS EDEN LINGAN BORJA (Charlie Lingan), founder and publisher of ${SITE_DOMAIN}.`,
  alternates: {
    canonical: CANONICAL_URL,
  },
  openGraph: {
    type: "profile",
    url: CANONICAL_URL,
    title: `CARLOS EDEN LINGAN BORJA (Charlie Lingan) — Owner of ${SITE_DOMAIN}`,
    description: `Meet CARLOS EDEN LINGAN BORJA (Charlie Lingan), owner and editorial director behind ${SITE_DOMAIN}, our garden pond liner sizing calculator and waterproofing guide hub.`,
  },
};

const profileSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: CANONICAL_URL,
  name: `CARLOS EDEN LINGAN BORJA (Charlie Lingan) — Owner of ${SITE_DOMAIN}`,
  inLanguage: "en-US",
  mainEntity: {
    "@type": "Person",
    name: "Carlos Eden Lingan Borja",
    alternateName: "Charlie Lingan",
    email: "info@charlielingan.com",
    url: "https://charlielingan.com",
    sameAs: ["https://charlielingan.com"],
    jobTitle: `Founder, Legal Owner & Editorial Director of ${SITE_DOMAIN}`,
    worksFor: {
      "@type": "Organization",
      name: SITE_DOMAIN,
      url: `${SITE_URL}/`,
    },
  },
};

export default function OwnerProfilePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileSchema) }}
      />

      {/* Variant 2: Compact Aquatic Slate Hero Header */}
      <section className="hero py-14 sm:py-18">
        <div className="hero-aurora" aria-hidden="true" />
        <div className="hero-grid" aria-hidden="true" />
        <div className="wrap">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#34d399]/35 bg-[#34d399]/10 px-3.5 py-1 font-display text-xs font-bold uppercase tracking-[0.14em] text-[#6ee7b7]">
              Official Publisher &amp; Legal Ownership Notice
            </span>
            <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              CARLOS EDEN LINGAN BORJA{" "}
              <span className="text-gradient">(Charlie Lingan)</span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-200 sm:text-lg">
              <strong>{SITE_DOMAIN}</strong> is owned, published, and editorially directed by{" "}
              <strong className="text-white">
                CARLOS EDEN LINGAN BORJA, better known as Charlie Lingan
              </strong>
              . This page establishes transparent legal proprietorship, editorial accountability,
              and direct reader contact for every pond liner dimension calculator, commercial roll
              comparison, and technical waterproofing reference published under {SITE_NAME}.
            </p>
            <div className="mt-6 flex flex-wrap gap-2.5 text-xs font-semibold text-slate-200">
              <span className="rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5">
                Google E-E-A-T Publisher Accountability
              </span>
              <span className="rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5">
                Google AdSense Transparent Ownership
              </span>
              <span className="rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5">
                Amazon Associates Operating Agreement Compliant
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Variant 2: Asymmetric Two-Column Editorial + Credential Sidebar */}
      <div className="wrap py-12 sm:py-16">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Primary Editorial Narrative (7 cols) */}
          <div className="space-y-8 lg:col-span-7">
            <article className="card p-6 sm:p-8">
              <span className="eyebrow">Mission &amp; Waterproofing Purpose</span>
              <h2 className="mt-2 font-display text-2xl font-extrabold text-[#0f1f28] sm:text-3xl">
                Why PondLinerCut.com Was Built for Precision Liner Sizing &amp; Roll Economics
              </h2>
              <div className="mt-4 space-y-4 text-[0.98rem] leading-relaxed text-[#1c2e38]">
                <p>
                  Excavating a garden koi basin, formal raised reflecting pool, or stepped wetland
                  bog filter leaves zero margin for guesswork once you unroll a heavy waterproof
                  membrane. Ordering a liner that falls twelve inches short across a plant shelf
                  forces risky underwater splices or a costly replacement shipment, while guessing
                  too high wastes hundreds of dollars on trimmed offcuts of 45-mil EPDM or
                  reinforced polyethylene.
                </p>
                <p>
                  {SITE_DOMAIN} was created to replace rough backyard estimates with verifiable
                  excavation math and commercial roll-width comparisons. By combining maximum length,
                  width, depth, and edge-anchoring overlap against standard factory sheet increments,
                  our tools and membrane guides help homeowners and landscape builders compare EPDM
                  rubber, scrim-reinforced RPE, flexible PVC, non-woven geotextile underlayment, and
                  watertight seam repair kits with clarity before spending a dollar.
                </p>
              </div>
            </article>

            <article className="card p-6 sm:p-8">
              <span className="eyebrow">Editorial Accountability &amp; Disclosures</span>
              <h2 className="mt-2 font-display text-2xl font-extrabold text-[#0f1f28] sm:text-3xl">
                Publishing Standards, AdSense &amp; Amazon Associates Governance at PondLinerCut.com
              </h2>
              <div className="mt-4 space-y-4 text-[0.98rem] leading-relaxed text-[#1c2e38]">
                <p>
                  As sole founder, legal owner, and editorial director of {SITE_DOMAIN}, CARLOS EDEN
                  LINGAN BORJA assumes direct responsibility for site methodology, specification
                  accuracy, advertising transparency, and affiliate disclosures. Every technical
                  review, commercial sheet breakdown, and sizing table is structured around Google
                  E-E-A-T principles—prioritizing practical geometry, fish-safe material chemistry,
                  and honest trade-offs over promotional hype.
                </p>
                <p>
                  To keep our pond liner calculator and technical library completely free for
                  builders worldwide, {SITE_DOMAIN} participates in Google AdSense and operates in
                  full adherence to the Amazon Associates Operating Agreement. Advertising slots and
                  affiliate links never dictate which membrane thickness, geotextile fabric weight,
                  or roll size our calculator recommends for a given excavation footprint.
                </p>
              </div>
            </article>
          </div>

          {/* Right Entrepreneurial Credential Sidebar (5 cols) */}
          <aside className="space-y-6 lg:col-span-5">
            <section className="rounded-[20px] border border-[#0d9488]/30 bg-gradient-to-br from-[#071720] via-[#0d2533] to-[#0f302d] p-6 text-slate-200 shadow-lg sm:p-7">
              <span className="inline-block rounded-md bg-[#10b981]/20 px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#6ee7b7]">
                Verified Owner Credentials
              </span>
              <h2 className="mt-3 font-display text-xl font-extrabold text-white sm:text-2xl">
                Entrepreneurial Track Record &amp; Brands Led by the PondLinerCut.com Founder
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Beyond engineering niche calculators and technical publishing platforms such as{" "}
                {SITE_DOMAIN}, Charlie Lingan is a digital entrepreneur and long-term brand builder
                whose operating trajectory spans established commercial ventures including{" "}
                <strong className="text-white">You Minox</strong>,{" "}
                <strong className="text-white">Venzzio</strong>, and{" "}
                <strong className="text-white">Proflimsa</strong>.
              </p>

              <div className="mt-5 grid grid-cols-3 gap-2.5 text-center">
                <div className="rounded-xl border border-white/10 bg-white/5 px-2.5 py-3">
                  <p className="font-display text-sm font-bold text-white">You Minox</p>
                  <p className="mt-0.5 text-[11px] text-slate-400">Digital Brand</p>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/5 px-2.5 py-3">
                  <p className="font-display text-sm font-bold text-white">Venzzio</p>
                  <p className="mt-0.5 text-[11px] text-slate-400">Commerce Brand</p>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/5 px-2.5 py-3">
                  <p className="font-display text-sm font-bold text-white">Proflimsa</p>
                  <p className="mt-0.5 text-[11px] text-slate-400">Operating Brand</p>
                </div>
              </div>

              <div className="mt-5 rounded-xl border border-[#34d399]/25 bg-black/25 p-4 text-sm leading-relaxed text-slate-200">
                <p>
                  Readers, partners, and verification reviewers who want to explore Charlie
                  Lingan&apos;s broader digital publishing portfolio, entrepreneurial background, and
                  official personal hub can visit{" "}
                  <a
                    href="https://charlielingan.com"
                    target="_blank"
                    rel="noopener"
                    className="font-semibold text-[#6ee7b7] underline decoration-[#34d399] underline-offset-2 hover:text-white"
                  >
                    charlielingan.com
                  </a>{" "}
                  directly.
                </p>
              </div>

              <dl className="mt-5 space-y-2 border-t border-white/10 pt-4 text-xs">
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-400">Legal Owner</dt>
                  <dd className="text-right font-semibold text-white">{LEGAL_OWNER.name}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-400">Known As</dt>
                  <dd className="text-right font-semibold text-white">Charlie Lingan</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-400">Domicile</dt>
                  <dd className="text-right font-semibold text-white">{LEGAL_OWNER.location}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-400">Official Email</dt>
                  <dd className="text-right font-semibold text-[#6ee7b7]">info@charlielingan.com</dd>
                </div>
              </dl>
            </section>
          </aside>
        </div>

        {/* Full-Width Direct Contact Band */}
        <section className="mt-10 rounded-[24px] border border-[#d4dfe4] bg-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl">
              <span className="eyebrow">Direct Publisher Communication</span>
              <h2 className="mt-2 font-display text-2xl font-extrabold text-[#0f1f28]">
                Direct Editorial Desk for PondLinerCut.com Corrections &amp; Sizing Inquiries
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#475b66]">
                If you notice an updated manufacturer liner roll specification, want to suggest a
                new pond shape calculation, or need to reach the publisher regarding editorial
                corrections, press inquiries, or commercial collaborations, please write directly to{" "}
                <a
                  href="mailto:info@charlielingan.com"
                  className="font-semibold text-[#0d9488] underline underline-offset-2 hover:text-[#0f1f28]"
                >
                  info@charlielingan.com
                </a>
                .
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <a href="mailto:info@charlielingan.com" className="btn btn-emerald text-sm">
                Email info@charlielingan.com
              </a>
              <Link href="/" className="btn btn-ghost text-sm">
                Open Liner Calculator
              </Link>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-t border-[#d4dfe4] pt-4 text-xs font-medium text-[#475b66]">
            <Link href="/about/" className="hover:text-[#0d9488] underline">
              About &amp; Methodology
            </Link>
            <Link href="/affiliate-disclosure/" className="hover:text-[#0d9488] underline">
              Amazon Affiliate Disclosure
            </Link>
            <Link href="/privacy-policy/" className="hover:text-[#0d9488] underline">
              Privacy Policy
            </Link>
            <Link href="/terms-of-service/" className="hover:text-[#0d9488] underline">
              Terms of Service
            </Link>
            <Link href="/contact/" className="hover:text-[#0d9488] underline">
              Legal Notice &amp; Contact
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
