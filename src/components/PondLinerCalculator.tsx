"use client";

import { useMemo, useState } from "react";
import {
  evaluateCommercialSheets,
  LINER_MATERIALS,
  type LinerMaterialId,
  type PondShape,
} from "@/lib/pond-sizes";
import AmazonButton from "@/components/AmazonButton";
import { openChat } from "@/lib/chat-constants";

type UnitMode = "imperial" | "metric";

const SHAPE_OPTIONS: { id: PondShape; label: string; note: string }[] = [
  {
    id: "rectangular",
    label: "Formal Rectangular",
    note: "90° vertical walls need full 2× depth plus crisp corner box-fold allowance.",
  },
  {
    id: "irregular",
    label: "Irregular / Kidney",
    note: "Measure the single widest & longest enclosing rectangle across the dig.",
  },
  {
    id: "stepped-koi",
    label: "Stepped-Shelf Koi Pond",
    note: "Verify with a flexible fiberglass tape draped across finished shelves before cutting.",
  },
  {
    id: "stream-waterfall",
    label: "Stream / Waterfall Run",
    note: "Add extra uphill spillway apron overlap (+2 ft) to prevent edge wicking.",
  },
];

const FT_PER_M = 3.28084;
const SQFT_PER_SQM = 10.7639;

export default function PondLinerCalculator() {
  const [unit, setUnit] = useState<UnitMode>("imperial");
  const [shape, setShape] = useState<PondShape>("stepped-koi");
  const [materialId, setMaterialId] = useState<LinerMaterialId>("epdm-45");
  const [contourMode, setContourMode] = useState(false);

  // Stored internally in feet for clean precision
  const [lengthFt, setLengthFt] = useState<number>(12);
  const [widthFt, setWidthFt] = useState<number>(8);
  const [depthFt, setDepthFt] = useState<number>(3);
  const [overlapFt, setOverlapFt] = useState<number>(1.5);

  // Optional draped-tape contour verification inputs (in feet)
  const [drapedLengthFt, setDrapedLengthFt] = useState<number>(18.5);
  const [drapedWidthFt, setDrapedWidthFt] = useState<number>(14.5);

  const material = useMemo(
    () => LINER_MATERIALS.find((m) => m.id === materialId) || LINER_MATERIALS[0],
    [materialId]
  );

  const toDisplay = (ft: number) =>
    unit === "imperial" ? Number(ft.toFixed(2)) : Number((ft / FT_PER_M).toFixed(2));
  const fromDisplay = (val: number) =>
    unit === "imperial" ? Math.max(0.5, val) : Math.max(0.5, val * FT_PER_M);

  const calc = useMemo(() => {
    const formulaL = lengthFt + 2 * depthFt + 2 * overlapFt;
    const formulaW = widthFt + 2 * depthFt + 2 * overlapFt;

    const contourL = drapedLengthFt + 2 * overlapFt;
    const contourW = drapedWidthFt + 2 * overlapFt;

    const reqLengthFt = contourMode ? Math.max(formulaL, contourL) : formulaL;
    const reqWidthFt = contourMode ? Math.max(formulaW, contourW) : formulaW;
    const reqAreaSqFt = reqLengthFt * reqWidthFt;

    // Approximate pond water volume
    const shapeFactor =
      shape === "rectangular" ? 0.96 : shape === "stepped-koi" ? 0.78 : shape === "stream-waterfall" ? 0.55 : 0.72;
    const approxGallons = Math.round(lengthFt * widthFt * depthFt * shapeFactor * 7.48052);
    const approxLiters = Math.round(approxGallons * 3.78541);

    const commercialMatches = evaluateCommercialSheets(reqLengthFt, reqWidthFt, material);
    const bestMatch = commercialMatches[0] || null;
    const underlaymentSqFt = Math.ceil((bestMatch ? bestMatch.sheetAreaSqFt : reqAreaSqFt) * 1.05);

    const contourExceedsFormula = contourMode && (contourL > formulaL + 0.15 || contourW > formulaW + 0.15);

    return {
      formulaL,
      formulaW,
      reqLengthFt,
      reqWidthFt,
      reqAreaSqFt,
      approxGallons,
      approxLiters,
      commercialMatches,
      bestMatch,
      underlaymentSqFt,
      contourExceedsFormula,
    };
  }, [lengthFt, widthFt, depthFt, overlapFt, drapedLengthFt, drapedWidthFt, contourMode, shape, material]);

  const fmtDim = (ft: number) =>
    unit === "imperial" ? `${ft.toFixed(1)} ft` : `${(ft / FT_PER_M).toFixed(2)} m`;
  const fmtArea = (sqft: number) =>
    unit === "imperial"
      ? `${Math.round(sqft).toLocaleString()} sq ft`
      : `${(sqft / SQFT_PER_SQM).toFixed(1)} m²`;

  const activeShapeMeta = SHAPE_OPTIONS.find((s) => s.id === shape)!;

  return (
    <div
      id="calculator"
      className="rounded-3xl border border-white/15 bg-white p-5 text-[#0f1f28] shadow-2xl sm:p-7"
    >
      {/* Top Bar: Units + Mode */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#d4dfe4] pb-4">
        <div>
          <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#0d9488]">
            Exact Cut &amp; Commercial Roll Waste Calculator
          </p>
          <h2 className="mt-0.5 font-display text-xl font-extrabold text-[#0f1f28] sm:text-2xl">
            Size Your Pond Liner &amp; Compare Commercial Roll Costs
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-full border border-[#cbd5e1] bg-[#f6f8f7] p-1 text-xs font-bold">
            <button
              type="button"
              onClick={() => setUnit("imperial")}
              className={`rounded-full px-3 py-1 transition-colors ${
                unit === "imperial" ? "bg-[#071720] text-white" : "text-[#475b66] hover:text-[#0f1f28]"
              }`}
            >
              Feet (US)
            </button>
            <button
              type="button"
              onClick={() => setUnit("metric")}
              className={`rounded-full px-3 py-1 transition-colors ${
                unit === "metric" ? "bg-[#071720] text-white" : "text-[#475b66] hover:text-[#0f1f28]"
              }`}
            >
              Meters (EU/ES)
            </button>
          </div>
        </div>
      </div>

      {/* Pond Shape Selector */}
      <div className="mt-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {SHAPE_OPTIONS.map((opt) => (
          <button
            key={opt.id}
            type="button"
            onClick={() => setShape(opt.id)}
            className={`rounded-2xl border p-3 text-left transition-all ${
              shape === opt.id
                ? "border-[#0d9488] bg-[#f0fdfa] shadow-xs ring-2 ring-[#10b981]/25"
                : "border-[#d4dfe4] bg-white hover:border-[#94a3b8]"
            }`}
          >
            <p className="font-display text-xs font-extrabold text-[#0f1f28]">{opt.label}</p>
            <p className="mt-1 text-[11px] leading-snug text-[#475b66]">{opt.note}</p>
          </button>
        ))}
      </div>

      {/* Inputs + Live Results Grid */}
      <div className="mt-6 grid gap-6 lg:grid-cols-[1.05fr_1.25fr]">
        {/* Left: Dimension & Material Controls */}
        <div className="space-y-4 rounded-2xl border border-[#d4dfe4] bg-[#f6f8f7] p-4 sm:p-5">
          <div className="grid grid-cols-2 gap-3">
            <label className="block">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#475b66]">
                Max Length ({unit === "imperial" ? "ft" : "m"})
              </span>
              <input
                type="number"
                step="0.5"
                min="1"
                max={unit === "imperial" ? 80 : 25}
                value={toDisplay(lengthFt)}
                onChange={(e) => setLengthFt(fromDisplay(Number(e.target.value) || 1))}
                className="mt-1 w-full rounded-xl border border-[#cbd5e1] bg-white px-3 py-2 font-mono text-sm font-bold text-[#0f1f28] outline-none focus:border-[#0d9488]"
              />
            </label>

            <label className="block">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#475b66]">
                Max Width ({unit === "imperial" ? "ft" : "m"})
              </span>
              <input
                type="number"
                step="0.5"
                min="1"
                max={unit === "imperial" ? 60 : 20}
                value={toDisplay(widthFt)}
                onChange={(e) => setWidthFt(fromDisplay(Number(e.target.value) || 1))}
                className="mt-1 w-full rounded-xl border border-[#cbd5e1] bg-white px-3 py-2 font-mono text-sm font-bold text-[#0f1f28] outline-none focus:border-[#0d9488]"
              />
            </label>

            <label className="block">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#475b66]">
                Max Depth ({unit === "imperial" ? "ft" : "m"})
              </span>
              <input
                type="number"
                step="0.25"
                min="0.5"
                max={unit === "imperial" ? 12 : 4}
                value={toDisplay(depthFt)}
                onChange={(e) => setDepthFt(fromDisplay(Number(e.target.value) || 0.5))}
                className="mt-1 w-full rounded-xl border border-[#cbd5e1] bg-white px-3 py-2 font-mono text-sm font-bold text-[#0f1f28] outline-none focus:border-[#0d9488]"
              />
            </label>

            <label className="block">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#475b66]">
                Edge Overlap ({unit === "imperial" ? "ft/side" : "m/side"})
              </span>
              <input
                type="number"
                step="0.25"
                min="0.5"
                max={unit === "imperial" ? 4 : 1.5}
                value={toDisplay(overlapFt)}
                onChange={(e) => setOverlapFt(fromDisplay(Number(e.target.value) || 0.5))}
                className="mt-1 w-full rounded-xl border border-[#cbd5e1] bg-white px-3 py-2 font-mono text-sm font-bold text-[#0f1f28] outline-none focus:border-[#0d9488]"
              />
            </label>
          </div>

          {/* Quick Overlap Presets */}
          <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
            <span className="font-semibold text-[#475b66]">Overlap margin:</span>
            {[1, 1.5, 2].map((ov) => (
              <button
                key={ov}
                type="button"
                onClick={() => setOverlapFt(ov)}
                className={`rounded-full px-2.5 py-0.5 font-mono font-bold transition-colors ${
                  Math.abs(overlapFt - ov) < 0.05
                    ? "bg-[#0d9488] text-white"
                    : "border border-[#cbd5e1] bg-white text-[#475b66] hover:border-[#0d9488]"
                }`}
              >
                {unit === "imperial" ? `${ov} ft` : `${(ov / FT_PER_M).toFixed(2)} m`}
              </button>
            ))}
          </div>

          {/* Material Selector */}
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#475b66]">
              Waterproof Membrane Material
            </span>
            <div className="mt-1.5 grid grid-cols-2 gap-2">
              {LINER_MATERIALS.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMaterialId(m.id)}
                  className={`rounded-xl border px-3 py-2 text-left transition-all ${
                    materialId === m.id
                      ? "border-[#0d9488] bg-[#071720] text-white"
                      : "border-[#cbd5e1] bg-white text-[#0f1f28] hover:border-[#0d9488]"
                  }`}
                >
                  <div className="font-display text-xs font-extrabold">{m.shortName}</div>
                  <div
                    className={`mt-0.5 font-mono text-[10px] ${
                      materialId === m.id ? "text-[#6ee7b7]" : "text-[#475b66]"
                    }`}
                  >
                    {m.thicknessLabel} · ~${m.estPricePerSqFtUSD.toFixed(2)}/ft²
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Finished Excavation Flexible-Tape Contour Check */}
          <div className="rounded-xl border border-[#99f6e4] bg-white p-3">
            <label className="flex cursor-pointer items-start gap-2.5">
              <input
                type="checkbox"
                checked={contourMode}
                onChange={(e) => setContourMode(e.target.checked)}
                className="mt-1 accent-[#0d9488]"
              />
              <div>
                <span className="font-display text-xs font-extrabold text-[#0f1f28]">
                  Verify Over Finished Excavation (Flexible Tape Contour Check)
                </span>
                <p className="mt-0.5 text-[11px] text-[#475b66]">
                  Drape a flexible fiberglass tape from rim to rim across the deepest basin and
                  stepped plant shelves before ordering.
                </p>
              </div>
            </label>

            {contourMode && (
              <div className="mt-3 grid grid-cols-2 gap-2.5 border-t border-[#e2e8f0] pt-3">
                <label className="block">
                  <span className="text-[10px] font-bold uppercase text-[#475b66]">
                    Draped Tape Length ({unit === "imperial" ? "ft" : "m"})
                  </span>
                  <input
                    type="number"
                    step="0.5"
                    min="2"
                    value={toDisplay(drapedLengthFt)}
                    onChange={(e) => setDrapedLengthFt(fromDisplay(Number(e.target.value) || 2))}
                    className="mt-1 w-full rounded-lg border border-[#cbd5e1] bg-[#f8fafc] px-2.5 py-1.5 font-mono text-xs font-bold"
                  />
                </label>
                <label className="block">
                  <span className="text-[10px] font-bold uppercase text-[#475b66]">
                    Draped Tape Width ({unit === "imperial" ? "ft" : "m"})
                  </span>
                  <input
                    type="number"
                    step="0.5"
                    min="2"
                    value={toDisplay(drapedWidthFt)}
                    onChange={(e) => setDrapedWidthFt(fromDisplay(Number(e.target.value) || 2))}
                    className="mt-1 w-full rounded-lg border border-[#cbd5e1] bg-[#f8fafc] px-2.5 py-1.5 font-mono text-xs font-bold"
                  />
                </label>
              </div>
            )}
          </div>
        </div>

        {/* Right: Exact Required Dimensions & Lowest-Waste Commercial Sheet Comparator */}
        <div className="flex flex-col justify-between gap-4">
          {/* Primary Output Summary Cards */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            <div className="rounded-2xl bg-[#071720] p-4 text-white">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#6ee7b7]">
                Minimum Liner Cut
              </p>
              <p className="mt-1 font-mono text-lg font-extrabold sm:text-xl">
                {fmtDim(calc.reqWidthFt)} × {fmtDim(calc.reqLengthFt)}
              </p>
              <p className="mt-1 text-[11px] text-slate-300">
                Required area: {fmtArea(calc.reqAreaSqFt)}
              </p>
            </div>

            <div className="rounded-2xl border border-[#99f6e4] bg-[#f0fdfa] p-4">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#0d9488]">
                Lowest-Waste Roll
              </p>
              <p className="mt-1 font-mono text-lg font-extrabold text-[#0f1f28] sm:text-xl">
                {calc.bestMatch
                  ? unit === "imperial"
                    ? calc.bestMatch.sheet.labelImperial
                    : calc.bestMatch.sheet.labelMetric
                  : "Multi-Panel Seam"}
              </p>
              <p className="mt-1 text-[11px] font-semibold text-[#065f46]">
                {calc.bestMatch
                  ? `${calc.bestMatch.wastePercent.toFixed(1)}% trim waste · ~$${calc.bestMatch.estimatedCostUSD}`
                  : "Requires 2 seamed rolls"}
              </p>
            </div>

            <div className="col-span-2 rounded-2xl border border-[#d4dfe4] bg-white p-4 sm:col-span-1">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#475b66]">
                Underlayment &amp; Volume
              </p>
              <p className="mt-1 font-mono text-lg font-extrabold text-[#0f1f28]">
                {fmtArea(calc.underlaymentSqFt)}
              </p>
              <p className="mt-1 text-[11px] text-[#475b66]">
                Est. ~{unit === "imperial" ? `${calc.approxGallons.toLocaleString()} gal` : `${calc.approxLiters.toLocaleString()} L`} pond
              </p>
            </div>
          </div>

          {calc.contourExceedsFormula && (
            <div className="rounded-xl border border-amber-300 bg-amber-50 px-3.5 py-2.5 text-xs text-amber-950">
              <strong>Finished-Excavation Alert:</strong> Your draped tape measurement exceeds the{" "}
              <code>L + 2D + 2M</code> shortcut. We automatically sized the commercial cuts below to
              your larger contour measurement so your liner will not pull short on stepped walls.
            </div>
          )}

          {/* Commercial Roll Size Comparison Table */}
          <div className="overflow-x-auto rounded-2xl border border-[#d4dfe4] bg-white">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="bg-[#eaf1f4] text-[#0f1f28]">
                  <th className="px-3 py-2.5 font-display font-bold">Commercial Size</th>
                  <th className="px-3 py-2.5 font-display font-bold">Waste / Sobrante</th>
                  <th className="px-3 py-2.5 font-display font-bold">Weight</th>
                  <th className="px-3 py-2.5 font-display font-bold">Est. Cost</th>
                  <th className="px-3 py-2.5 font-display font-bold text-right">Shop</th>
                </tr>
              </thead>
              <tbody>
                {calc.commercialMatches.length > 0 ? (
                  calc.commercialMatches.map((m) => (
                    <tr
                      key={m.sheet.id}
                      className={`border-t border-[#e2e8f0] ${
                        m.isLowestWaste ? "bg-[#f0fdfa]" : "bg-white"
                      }`}
                    >
                      <td className="px-3 py-2.5 font-mono font-bold text-[#0f1f28]">
                        {unit === "imperial" ? m.sheet.labelImperial : m.sheet.labelMetric}
                        {m.isLowestWaste && (
                          <span className="ml-2 inline-block rounded-full bg-[#10b981] px-2 py-0.5 font-sans text-[9px] font-extrabold uppercase text-[#042419]">
                            Least Waste
                          </span>
                        )}
                      </td>
                      <td className="px-3 py-2.5 font-mono text-[#475b66]">
                        {fmtArea(m.wasteSqFt)} ({m.wastePercent.toFixed(0)}%)
                      </td>
                      <td className="px-3 py-2.5 font-mono text-[#475b66]">
                        {unit === "imperial" ? `${m.weightLbs} lbs` : `${m.weightKg} kg`}
                      </td>
                      <td className="px-3 py-2.5 font-mono font-bold text-[#0f1f28]">
                        {unit === "imperial" ? `~$${m.estimatedCostUSD}` : `~€${m.estimatedCostEUR}`}
                      </td>
                      <td className="px-3 py-2.5 text-right">
                        <AmazonButton
                          queryUS={`${m.sheet.widthFt}x${m.sheet.lengthFt} ${material.queryUS}`}
                          queryES={`${material.queryES} ${m.sheet.labelMetric}`}
                          label="Check"
                          className="inline-flex items-center gap-1 rounded-full bg-[#f59e0b] px-3 py-1 font-display text-[11px] font-extrabold text-[#1c1003] hover:bg-[#d97706] hover:text-white"
                        />
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="px-4 py-4 text-xs text-[#475b66]">
                      Your required sheet ({fmtDim(calc.reqWidthFt)} × {fmtDim(calc.reqLengthFt)})
                      exceeds standard 30×50 ft single sheets. Join two commercial rolls using 3-inch
                      QuickSeam double-sided EPDM splice tape + primer (add 12 in / 30 cm per seam overlap).
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Bottom Action Row */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#f6f8f7] px-4 py-3 text-xs text-[#475b66]">
            <span>
              <strong>{activeShapeMeta.label}:</strong> {material.name} · {material.lifespanLabel} ·{" "}
              {material.fishSafe}
            </span>
            <button
              type="button"
              onClick={() =>
                openChat(
                  `My ${activeShapeMeta.label.toLowerCase()} pond is ${fmtDim(lengthFt)} long by ${fmtDim(widthFt)} wide and ${fmtDim(depthFt)} deep with ${fmtDim(overlapFt)} overlap. Which ${material.shortName} roll size and underlayment gives me the least waste?`
                )
              }
              className="font-display font-bold text-[#0d9488] underline hover:text-[#071720]"
            >
              Ask AI to double-check this cut →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
