"use client";

import { useMemo, useState } from "react";
import { TestTube } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function BeerLambertCalculatorPage() {
  const [molarAbs, setMolarAbs] = useState("1500"); // L/(mol·cm)
  const [concM, setConcM] = useState("0.0004"); // mol/L
  const [pathCm, setPathCm] = useState("1"); // cm

  const result = useMemo(() => {
    const eps = Math.max(0, parseFloat(molarAbs) || 0);
    const c = Math.max(0, parseFloat(concM) || 0);
    const l = Math.max(0, parseFloat(pathCm) || 0);

    const absorbance = eps * c * l;
    const transmittancePct = Math.pow(10, -absorbance) * 100;

    return {
      absorbance: absorbance.toFixed(4),
      transmittancePct: transmittancePct.toFixed(2),
    };
  }, [molarAbs, concM, pathCm]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Beer-Lambert Law &amp; Spectrophotometer Calc
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Calculate Absorbance (<span className="font-mono">A = ε · c · l</span>) and % Transmittance (<span className="font-mono">T% = 10^(−A) × 100</span>) for Analytical Chemistry &amp; Pharmacy labs.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <TestTube className="h-4 w-4 text-primary" />
            Spectrophotometer Inputs
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Molar Absorptivity ε (L/mol·cm)</label>
              <Input type="number" step="any" min={0} value={molarAbs} onChange={(e) => setMolarAbs(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Concentration c (mol/L)</label>
              <Input type="number" step="any" min={0} value={concM} onChange={(e) => setConcM(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Cuvette Path Length l (cm)</label>
              <Input type="number" step="any" min={0} value={pathCm} onChange={(e) => setPathCm(e.target.value)} />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Absorbance (A = ε·c·l)</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">{result.absorbance}</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">% Transmittance (T%)</div>
              <div className="mt-1 text-2xl font-extrabold text-foreground">{result.transmittancePct}%</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="beer-lambert-calculator"
        title="How to Use the Beer-Lambert Law Calculator"
        steps={[
          "Enter Molar Absorptivity ε (L/(mol·cm)), Concentration c (M), and Cuvette Path Length l (typically 1 cm).",
          "Read Absorbance A and % Transmittance immediately.",
          "Useful for UV-Vis spectroscopy experiments in Chemistry, Biochemistry, and Pharmacy.",
        ]}
        faqs={[
          {
            question: "What is the relationship between Absorbance and Transmittance?",
            answer: "A = −log₁₀(T) = 2 − log₁₀(%T).",
          },
          {
            question: "What is the standard cuvette path length?",
            answer: "Most laboratory UV-Vis cuvettes have a standard path length of 1.0 cm.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/chemistry-calculator", label: "Chemistry Molarity & pH" },
          { href: "/tools/buffer-ph-calculator", label: "Buffer Solution pH Calc" },
          { href: "/tools/lab-observation-table", label: "Lab Observation & Slope" },
        ]}
      />
    </div>
  );
}
