"use client";

import { useState } from "react";

const POINTS = [
  {
    id: "length",
    label: "1. Maximum Basin Length (L)",
    summary:
      "Stretch a rigid tape or taut string across the single longest axis of the pond. On irregular kidney shapes, measure the enclosing rectangle—not the narrow waist.",
  },
  {
    id: "depth",
    label: "2. Maximum Vertical Depth (2 × D)",
    summary:
      "Measure from the intended finished water level (not the dirt mound) straight down to the deepest basin floor. Multiply by 2 to cover both opposing walls.",
  },
  {
    id: "overlap",
    label: "3. Anchor Trench & Edge Overlap (2 × M)",
    summary:
      "Add 12 to 24 inches (30–60 cm) on every side so coping boulders, mortar ledges, or buried soil trenches lock the liner in place even as water weight settles.",
  },
  {
    id: "contour",
    label: "4. Finished Excavation Tape Verification",
    summary:
      "Before unrolling or cutting expensive EPDM, drape a flexible fiberglass tape down every vertical drop, plant shelf, and up the opposite rim—order whichever figure is larger.",
  },
];

export default function PondExcavationDiagram() {
  const [active, setActive] = useState(POINTS[0]);

  return (
    <div className="rounded-3xl border border-[#d4dfe4] bg-white p-6 shadow-xs sm:p-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="eyebrow">Finished-Excavation Measuring Protocol</span>
          <h2 className="mt-2 font-display text-2xl font-extrabold text-[#0f1f28] sm:text-3xl">
            How to Measure Rectangular &amp; Irregular Ponds Without Coming Up Short
          </h2>
        </div>
        <span className="rounded-full bg-[#f0fdfa] px-3.5 py-1.5 font-mono text-xs font-bold text-[#0d9488]">
          Cut = L + (2 × D) + (2 × Overlap)
        </span>
      </div>

      <div className="mt-6 grid items-center gap-8 lg:grid-cols-[1.3fr_1fr]">
        {/* Clean Engineering Cross-Section SVG */}
        <div className="overflow-hidden rounded-2xl border border-[#d4dfe4] bg-[#071720] p-4 text-white">
          <svg
            viewBox="0 0 640 270"
            className="h-auto w-full"
            role="img"
            aria-label="Cross-section diagram of a stepped garden pond showing length, maximum depth, plant shelves, and edge anchor overlap margins"
          >
            {/* Soil Background */}
            <rect x="0" y="75" width="640" height="195" fill="#132b38" />
            {/* Water Fill */}
            <path
              d="M 110 85 L 530 85 L 500 135 L 445 135 L 420 215 L 220 215 L 195 135 L 140 135 Z"
              fill="#0284c7"
              fillOpacity="0.32"
            />
            {/* Non-Woven Geotextile Underlayment (Dashed Emerald) */}
            <path
              d="M 48 81 L 106 81 L 136 141 L 191 141 L 216 221 L 424 221 L 449 141 L 504 141 L 534 81 L 592 81"
              fill="none"
              stroke="#34d399"
              strokeWidth="4"
              strokeDasharray="8 5"
            />
            {/* 45-Mil EPDM Liner Membrane (Solid Amber) */}
            <path
              d="M 52 75 L 110 75 L 140 135 L 195 135 L 220 215 L 420 215 L 445 135 L 500 135 L 530 75 L 588 75"
              fill="none"
              stroke="#fbbf24"
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Coping Stones */}
            <rect x="64" y="61" width="52" height="14" rx="5" fill="#94a3b8" />
            <rect x="524" y="61" width="52" height="14" rx="5" fill="#94a3b8" />

            {/* Dimension Callout: Max Length L */}
            <line x1="110" y1="36" x2="530" y2="36" stroke="#38bdf8" strokeWidth="2" />
            <line x1="110" y1="28" x2="110" y2="44" stroke="#38bdf8" strokeWidth="2" />
            <line x1="530" y1="28" x2="530" y2="44" stroke="#38bdf8" strokeWidth="2" />
            <text x="320" y="26" textAnchor="middle" fill="#e0f2fe" fontSize="13" fontWeight="700">
              Max Length (L) or Width (W)
            </text>

            {/* Dimension Callout: Overlap M */}
            <line x1="52" y1="50" x2="110" y2="50" stroke="#fbbf24" strokeWidth="2" />
            <text x="81" y="44" textAnchor="middle" fill="#fde68a" fontSize="11" fontWeight="700">
              Overlap (M)
            </text>
            <line x1="530" y1="50" x2="588" y2="50" stroke="#fbbf24" strokeWidth="2" />
            <text x="559" y="44" textAnchor="middle" fill="#fde68a" fontSize="11" fontWeight="700">
              Overlap (M)
            </text>

            {/* Dimension Callout: Max Depth D */}
            <line x1="320" y1="85" x2="320" y2="215" stroke="#6ee7b7" strokeWidth="2" strokeDasharray="4 3" />
            <text x="328" y="156" fill="#a7f3d0" fontSize="12" fontWeight="700">
              Max Depth (D)
            </text>

            {/* Labels */}
            <text x="166" y="128" textAnchor="middle" fill="#cbd5e1" fontSize="10">
              Plant Shelf
            </text>
            <text x="474" y="128" textAnchor="middle" fill="#cbd5e1" fontSize="10">
              Plant Shelf
            </text>
            <text x="320" y="246" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="600">
              Solid Amber = 45-mil EPDM Liner · Dashed Green = 6–8 oz Non-Woven Geotextile Underlayment
            </text>
          </svg>
        </div>

        {/* Interactive Checkpoint Selector */}
        <div className="space-y-2.5">
          {POINTS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setActive(p)}
              className={`w-full rounded-2xl border p-3.5 text-left transition-all ${
                active.id === p.id
                  ? "border-[#0d9488] bg-[#f0fdfa] shadow-xs"
                  : "border-[#d4dfe4] bg-white hover:border-[#94a3b8]"
              }`}
            >
              <p className="font-display text-sm font-extrabold text-[#0f1f28]">{p.label}</p>
              {active.id === p.id && (
                <p className="mt-1.5 text-xs leading-relaxed text-[#475b66]">{p.summary}</p>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
