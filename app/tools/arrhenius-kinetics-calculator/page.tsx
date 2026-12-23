"use client";

import { useMemo, useState } from "react";
import { Flame } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const R_JOULE = 8.31446;

export default function ArrheniusKineticsCalculatorPage() {
  const [k1, setK1] = useState("0.02");
  const [t1, setT1] = useState("300");
  const [k2, setK2] = useState("0.08");
  const [t2, setT2] = useState("320");

  const result = useMemo(() => {
    const rate1 = Math.max(1e-15, parseFloat(k1) || 0.02);
    const rate2 = Math.max(1e-15, parseFloat(k2) || 0.08);
    const temp1 = Math.max(1, parseFloat(t1) || 300);
    const temp2 = Math.max(1, parseFloat(t2) || 320);

    if (Math.abs(temp1 - temp2) < 1e-6) return null;

    const invDiff = 1 / temp1 - 1 / temp2;
    const eaJ = (R_JOULE * Math.log(rate2 / rate1)) / invDiff;

    return {
      eaKj: (eaJ / 1000).toFixed(3),
      eaKcal: (eaJ / 4184).toFixed(3),
      ratio: (rate2 / rate1).toFixed(2),
    };
  }, [k1, t1, k2, t2]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Arrhenius Activation Energy (<span className="font-mono">Eₐ</span>) Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Solve the two-temperature Arrhenius equation <span className="font-mono">ln(k₂/k₁) = (Eₐ/R)(1/T₁ − 1/T₂)</span> for Chemical Kinetics.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Flame className="h-4 w-4 text-primary" />
            Rate Constants &amp; Temperatures (Kelvin)
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Rate Constant k₁</label>
              <Input type="number" step="any" min={0} value={k1} onChange={(e) => setK1(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Temperature T₁ (K)</label>
              <Input type="number" step="any" min={1} value={t1} onChange={(e) => setT1(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Rate Constant k₂</label>
              <Input type="number" step="any" min={0} value={k2} onChange={(e) => setK2(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Temperature T₂ (K)</label>
              <Input type="number" step="any" min={1} value={t2} onChange={(e) => setT2(e.target.value)} />
            </div>
          </div>

          {result ? (
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-border bg-primary/10 p-4">
                <div className="text-xs text-muted-foreground">Activation Energy (Eₐ)</div>
                <div className="mt-1 text-2xl font-extrabold text-primary">{result.eaKj} kJ/mol</div>
              </div>
              <div className="rounded-xl border border-border bg-muted/30 p-4">
                <div className="text-xs text-muted-foreground">In kcal/mol</div>
                <div className="mt-1 text-2xl font-extrabold text-foreground">{result.eaKcal} kcal/mol</div>
              </div>
              <div className="rounded-xl border border-border bg-muted/30 p-4">
                <div className="text-xs text-muted-foreground">Rate Factor (k₂ / k₁)</div>
                <div className="mt-1 text-2xl font-extrabold text-foreground">{result.ratio}×</div>
              </div>
            </div>
          ) : (
            <p className="text-xs text-destructive">T₁ and T₂ must be different.</p>
          )}
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="arrhenius-kinetics-calculator"
        title="How to Use the Arrhenius Activation Energy Calculator"
        steps={[
          "Enter Rate Constant k₁ at Temperature T₁ (in Kelvin) and k₂ at Temperature T₂ (in Kelvin).",
          "Both k₁ and k₂ must be in the same units.",
          "Read Activation Energy Eₐ in kJ/mol and kcal/mol immediately.",
        ]}
        faqs={[
          {
            question: "Why does reaction rate roughly double for every 10°C rise?",
            answer: "Higher temperature increases the fraction of molecules possessing energy ≥ Eₐ exponentially.",
          },
          {
            question: "What value of Gas Constant R is used?",
            answer: "R = 8.31446 J/(mol·K) is used.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/half-life-calculator", label: "Half-Life & Decay Calc" },
          { href: "/tools/chemistry-calculator", label: "Chemistry Molarity & pH" },
          { href: "/tools/ideal-gas-calculator", label: "Ideal Gas Law (PV = nRT)" },
        ]}
      />
    </div>
  );
}
