export type PondShape = "rectangular" | "irregular" | "stepped-koi" | "stream-waterfall";
export type LinerMaterialId = "epdm-45" | "rpe-24" | "pvc-30" | "epdm-60";

export interface LinerMaterialSpec {
  id: LinerMaterialId;
  name: string;
  shortName: string;
  thicknessLabel: string;
  weightLbsPerSqFt: number;
  estPricePerSqFtUSD: number;
  estPricePerSqFtEUR: number;
  lifespanLabel: string;
  fishSafe: string;
  queryUS: string;
  queryES: string;
  bestUse: string;
}

export const LINER_MATERIALS: LinerMaterialSpec[] = [
  {
    id: "epdm-45",
    name: "45-Mil Fish-Safe EPDM Rubber",
    shortName: "45-Mil EPDM",
    thicknessLabel: "45 mil (1.14 mm)",
    weightLbsPerSqFt: 0.29,
    estPricePerSqFtUSD: 0.92,
    estPricePerSqFtEUR: 0.88,
    lifespanLabel: "20–30+ years",
    fishSafe: "Certified Fish & Plant Safe",
    queryUS: "45 mil EPDM pond liner",
    queryES: "lamina estanque EPDM 1mm",
    bestUse: "Koi ponds, irregular shelves, cold climates, waterfall basins",
  },
  {
    id: "rpe-24",
    name: "24-Mil Reinforced RPE / LLDPE",
    shortName: "24-Mil RPE",
    thicknessLabel: "24 mil (0.61 mm)",
    weightLbsPerSqFt: 0.11,
    estPricePerSqFtUSD: 0.54,
    estPricePerSqFtEUR: 0.52,
    lifespanLabel: "15–25 years",
    fishSafe: "Fish-Safe (NSF-61 Grade)",
    queryUS: "24 mil reinforced RPE pond liner",
    queryES: "lamina estanque HDPE reforzado",
    bestUse: "Large basins, rocky soil, lightweight 2-person installs",
  },
  {
    id: "pvc-30",
    name: "30-Mil Flexible PVC Pond Liner",
    shortName: "30-Mil PVC",
    thicknessLabel: "30 mil (0.76 mm)",
    weightLbsPerSqFt: 0.19,
    estPricePerSqFtUSD: 0.46,
    estPricePerSqFtEUR: 0.44,
    lifespanLabel: "10–15 years",
    fishSafe: "Aquatic-Safe PVC",
    queryUS: "30 mil flexible PVC pond liner",
    queryES: "lamina PVC estanque 0.8mm",
    bestUse: "Compact garden ponds, patio tubs, budget builds under rock cover",
  },
  {
    id: "epdm-60",
    name: "60-Mil Heavy Commercial EPDM",
    shortName: "60-Mil EPDM",
    thicknessLabel: "60 mil (1.52 mm)",
    weightLbsPerSqFt: 0.39,
    estPricePerSqFtUSD: 1.28,
    estPricePerSqFtEUR: 1.22,
    lifespanLabel: "30–40+ years",
    fishSafe: "Certified Fish & Wildlife Safe",
    queryUS: "60 mil EPDM pond liner heavy duty",
    queryES: "lamina EPDM estanque 1.5mm",
    bestUse: "Natural swim ponds, boulder-lined edges, commercial water gardens",
  },
];

export interface CommercialSheetSize {
  id: string;
  widthFt: number;
  lengthFt: number;
  labelImperial: string;
  labelMetric: string;
}

export const COMMERCIAL_SHEET_SIZES: CommercialSheetSize[] = [
  { id: "8x10", widthFt: 8, lengthFt: 10, labelImperial: "8 × 10 ft", labelMetric: "2.4 × 3.0 m" },
  { id: "10x12", widthFt: 10, lengthFt: 12, labelImperial: "10 × 12 ft", labelMetric: "3.0 × 3.7 m" },
  { id: "10x15", widthFt: 10, lengthFt: 15, labelImperial: "10 × 15 ft", labelMetric: "3.0 × 4.6 m" },
  { id: "12x15", widthFt: 12, lengthFt: 15, labelImperial: "12 × 15 ft", labelMetric: "3.7 × 4.6 m" },
  { id: "15x15", widthFt: 15, lengthFt: 15, labelImperial: "15 × 15 ft", labelMetric: "4.6 × 4.6 m" },
  { id: "15x20", widthFt: 15, lengthFt: 20, labelImperial: "15 × 20 ft", labelMetric: "4.6 × 6.1 m" },
  { id: "15x25", widthFt: 15, lengthFt: 25, labelImperial: "15 × 25 ft", labelMetric: "4.6 × 7.6 m" },
  { id: "20x20", widthFt: 20, lengthFt: 20, labelImperial: "20 × 20 ft", labelMetric: "6.1 × 6.1 m" },
  { id: "20x25", widthFt: 20, lengthFt: 25, labelImperial: "20 × 25 ft", labelMetric: "6.1 × 7.6 m" },
  { id: "20x30", widthFt: 20, lengthFt: 30, labelImperial: "20 × 30 ft", labelMetric: "6.1 × 9.1 m" },
  { id: "25x30", widthFt: 25, lengthFt: 30, labelImperial: "25 × 30 ft", labelMetric: "7.6 × 9.1 m" },
  { id: "25x35", widthFt: 25, lengthFt: 35, labelImperial: "25 × 35 ft", labelMetric: "7.6 × 10.7 m" },
  { id: "30x40", widthFt: 30, lengthFt: 40, labelImperial: "30 × 40 ft", labelMetric: "9.1 × 12.2 m" },
  { id: "30x50", widthFt: 30, lengthFt: 50, labelImperial: "30 × 50 ft", labelMetric: "9.1 × 15.2 m" },
];

export interface CommercialMatchResult {
  sheet: CommercialSheetSize;
  sheetAreaSqFt: number;
  wasteSqFt: number;
  wastePercent: number;
  extraLengthFt: number;
  extraWidthFt: number;
  estimatedCostUSD: number;
  estimatedCostEUR: number;
  weightLbs: number;
  weightKg: number;
  isLowestWaste: boolean;
}

export function evaluateCommercialSheets(
  reqLengthFt: number,
  reqWidthFt: number,
  material: LinerMaterialSpec
): CommercialMatchResult[] {
  const reqLong = Math.max(reqLengthFt, reqWidthFt);
  const reqShort = Math.min(reqLengthFt, reqWidthFt);
  const reqArea = reqLong * reqShort;

  const matches = COMMERCIAL_SHEET_SIZES.filter((s) => {
    const sLong = Math.max(s.lengthFt, s.widthFt);
    const sShort = Math.min(s.lengthFt, s.widthFt);
    return sLong >= reqLong && sShort >= reqShort;
  }).map((s) => {
    const sLong = Math.max(s.lengthFt, s.widthFt);
    const sShort = Math.min(s.lengthFt, s.widthFt);
    const sheetAreaSqFt = sLong * sShort;
    const wasteSqFt = Math.max(0, sheetAreaSqFt - reqArea);
    const wastePercent = sheetAreaSqFt > 0 ? (wasteSqFt / sheetAreaSqFt) * 100 : 0;
    const weightLbs = sheetAreaSqFt * material.weightLbsPerSqFt;
    return {
      sheet: s,
      sheetAreaSqFt,
      wasteSqFt,
      wastePercent,
      extraLengthFt: sLong - reqLong,
      extraWidthFt: sShort - reqShort,
      estimatedCostUSD: Math.round(sheetAreaSqFt * material.estPricePerSqFtUSD),
      estimatedCostEUR: Math.round(sheetAreaSqFt * material.estPricePerSqFtEUR),
      weightLbs: Math.round(weightLbs),
      weightKg: Math.round(weightLbs * 0.4536),
      isLowestWaste: false,
    };
  });

  matches.sort((a, b) => a.sheetAreaSqFt - b.sheetAreaSqFt);
  if (matches.length > 0) {
    matches[0].isLowestWaste = true;
  }
  return matches.slice(0, 5);
}
