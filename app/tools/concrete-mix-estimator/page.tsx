"use client";

import { useMemo, useState } from "react";
import { Hammer } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const GRADES = {
  M15: { label: "M15 (1 : 2 : 4)", c: 1, s: 2, a: 4 },
  M20: { label: "M20 (1 : 1.5 : 3)", c: 1, s: 1.5, a: 3 },
  M25: { label: "M25 (1 : 1 : 2)", c: 1, s: 1, a: 2 },
};

export default function ConcreteMixEstimatorPage() {
  const [grade, setGrade] = useState<keyof typeof GRADES>("M20");
  const [wetVol, setWetVol] = useState("1"); // m^3

  const qty = useMemo(() => {
    const wet = Math.max(0, parseFloat(wetVol) || 0);
    const dry = wet * 1.54;
    const g = GRADES[grade];
    const sumParts = g.c + g.s + g.a;

    const cementVol = (g.c / sumParts) * dry;
    const sandVol = (g.s / sumParts) * dry;
    const aggVol = (g.a / sumParts) * dry;
    const cementBags = cementVol / 0.0347; // 50 kg bag ≈ 0.0347 m^3

    return {
      dry: dry.toFixed(3),
      bags: cementBags.toFixed(1),
      sand: sandVol.toFixed(3),
      agg: aggVol.toFixed(3),
    };
  }, [grade, wetVol]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Civil Concrete Mix (M15 / M20 / M25) Estimator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Estimate 50 kg Cement Bags, Sand, and Aggregate volumes from Wet Concrete Volume (<span className="font-mono">1.54×</span> dry factor).
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Hammer className="h-4 w-4 text-primary" />
            Grade &amp; Volume
          </CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Nominal Mix Grade</label>
            <select
              value={grade}
              onChange={(e) => setGrade(e.target.value as keyof typeof GRADES)}
              className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
            >
              {Object.entries(GRADES).map(([k, v]) => (
                <option key={k} value={k}>
                  {v.label}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Wet Concrete Volume (m³)</label>
            <Input type="number" min={0} step="0.25" value={wetVol} onChange={(e) => setWetVol(e.target.value)} />
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-xl border border-border bg-primary/10 p-4">
          <div className="text-xs text-muted-foreground">Cement Bags (50 kg)</div>
          <div className="text-2xl font-extrabold text-primary">{qty.bags}</div>
        </div>
        <div className="rounded-xl border border-border bg-muted/30 p-4">
          <div className="text-xs text-muted-foreground">Dry Volume</div>
          <div className="text-2xl font-extrabold text-foreground">{qty.dry} m³</div>
        </div>
        <div className="rounded-xl border border-border bg-muted/30 p-4">
          <div className="text-xs text-muted-foreground">Sand (Fine Agg.)</div>
          <div className="text-2xl font-extrabold text-foreground">{qty.sand} m³</div>
        </div>
        <div className="rounded-xl border border-border bg-muted/30 p-4">
          <div className="text-xs text-muted-foreground">Coarse Aggregate</div>
          <div className="text-2xl font-extrabold text-foreground">{qty.agg} m³</div>
        </div>
      </div>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="concrete-mix-estimator"
        title="How Nominal Concrete Quantities Are Estimated"
        steps={[
          "Select M15, M20, or M25 mix ratio and enter required wet volume in m³.",
          "Multiply wet volume by 1.54 for dry volume, then divide proportionally by ratio sum.",
        ]}
        faqs={[
          {
            question: "What is the volume of one 50 kg cement bag?",
            answer: "Approximately 0.0347 m³ (1.226 cubic feet).",
          },
        ]}
        relatedLinks={[
          { href: "/tools/beam-bending-calculator", label: "Beam Bending & Shear Force" },
          { href: "/tools/unit-converter", label: "General Unit Converter" },
        ]}
      />
    </div>
  );
}
