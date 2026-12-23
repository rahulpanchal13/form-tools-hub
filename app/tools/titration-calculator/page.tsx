"use client";

import { useMemo, useState } from "react";
import { FlaskConical } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function TitrationCalculatorPage() {
  const [n1, setN1] = useState("0.1"); // Titrant Normality
  const [v1, setV1] = useState("18.4"); // Burette reading mL
  const [v2, setV2] = useState("20.0"); // Pipette volume mL
  const [nFactor, setNFactor] = useState("1"); // 1 for HCl/NaOH, 2 for H2SO4

  const result = useMemo(() => {
    const norm1 = Math.max(0, parseFloat(n1) || 0);
    const vol1 = Math.max(0, parseFloat(v1) || 0);
    const vol2 = Math.max(1e-6, parseFloat(v2) || 20);
    const nf = Math.max(1, parseInt(nFactor, 10) || 1);

    const n2 = (norm1 * vol1) / vol2;
    const m2 = n2 / nf;

    return {
      n2: n2.toFixed(4),
      m2: m2.toFixed(4),
    };
  }, [n1, v1, v2, nFactor]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Acid-Base Titration (<span className="font-mono">N₁V₁ = N₂V₂</span>) Calc
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Find unknown Analyte Normality (<span className="font-mono">N₂</span>) and Molarity (<span className="font-mono">M₂</span>) from burette and pipette readings.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <FlaskConical className="h-4 w-4 text-primary" />
            Titration Readings
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Known Normality N₁ (N)</label>
              <Input type="number" step="any" min={0} value={n1} onChange={(e) => setN1(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Burette Volume V₁ (mL)</label>
              <Input type="number" step="any" min={0} value={v1} onChange={(e) => setV1(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Pipette Volume V₂ (mL)</label>
              <Input type="number" step="any" min={0.1} value={v2} onChange={(e) => setV2(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Analyte n-factor</label>
              <Input type="number" min={1} value={nFactor} onChange={(e) => setNFactor(e.target.value)} />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Unknown Normality (N₂)</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">{result.n2} N</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Unknown Molarity (M₂ = N₂/n)</div>
              <div className="mt-1 text-2xl font-extrabold text-foreground">{result.m2} M</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="titration-calculator"
        title="How to Use the Titration Calculator"
        steps={[
          "Enter Known Titrant Normality N₁, Burette Volume V₁ (mL), and Pipette Volume V₂ (mL).",
          "Set Analyte n-factor (1 for HCl/NaOH, 2 for H₂SO₄/Oxalic acid).",
          "Read Unknown Normality N₂ and Molarity M₂.",
        ]}
        faqs={[
          { question: "How are Normality and Molarity related?", answer: "Normality = Molarity × n-factor." },
        ]}
        relatedLinks={[
          { href: "/tools/chemistry-calculator", label: "Chemistry Molarity & pH" },
          { href: "/tools/buffer-ph-calculator", label: "Buffer Solution pH Calc" },
        ]}
      />
    </div>
  );
}
