"use client";

import { useMemo, useState } from "react";
import { Layers } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function ElasticityModulusCalculatorPage() {
  const [forceN, setForceN] = useState("2000");
  const [areaMm2, setAreaMm2] = useState("10");
  const [origLenM, setOrigLenM] = useState("2.0");
  const [deltaLMm, setDeltaLMm] = useState("2.0");

  const result = useMemo(() => {
    const f = Math.max(0, parseFloat(forceN) || 0);
    const aM2 = Math.max(1e-12, (parseFloat(areaMm2) || 1) * 1e-6);
    const l0 = Math.max(1e-9, parseFloat(origLenM) || 1);
    const dl = Math.max(1e-12, (parseFloat(deltaLMm) || 0) * 1e-3);

    const stressPa = f / aM2;
    const strain = dl / l0;
    const youngsPa = strain > 0 ? stressPa / strain : 0;
    const energyDensity = 0.5 * stressPa * strain; // J/m³

    return {
      stressMpa: (stressPa / 1e6).toFixed(2),
      strain: strain.toExponential(3),
      youngsGpa: (youngsPa / 1e9).toFixed(2),
      energyDensityKj: (energyDensity / 1000).toFixed(3),
    };
  }, [forceN, areaMm2, origLenM, deltaLMm]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Stress, Strain &amp; Young&apos;s Modulus Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Compute Tensile Stress (<span className="font-mono">F/A</span>), Longitudinal Strain (<span className="font-mono">ΔL/L</span>), Young&apos;s Modulus (<span className="font-mono">Y</span> in GPa), and Elastic Energy Density.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Layers className="h-4 w-4 text-primary" />
            Material &amp; Load Inputs
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Applied Force F (N)</label>
              <Input type="number" step="any" min={0} value={forceN} onChange={(e) => setForceN(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Cross-Section Area A (mm²)</label>
              <Input type="number" step="any" min={0.001} value={areaMm2} onChange={(e) => setAreaMm2(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Original Length L (m)</label>
              <Input type="number" step="any" min={0.001} value={origLenM} onChange={(e) => setOrigLenM(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Elongation ΔL (mm)</label>
              <Input type="number" step="any" min={0.0001} value={deltaLMm} onChange={(e) => setDeltaLMm(e.target.value)} />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-4">
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Tensile Stress (σ)</div>
              <div className="mt-1 text-2xl font-extrabold text-foreground">{result.stressMpa} MPa</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Strain (ε = ΔL/L)</div>
              <div className="mt-1 text-xl font-extrabold text-foreground">{result.strain}</div>
            </div>
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Young&apos;s Modulus (Y)</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">{result.youngsGpa} GPa</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Energy Density (½σε)</div>
              <div className="mt-1 text-xl font-extrabold text-foreground">{result.energyDensityKj} kJ/m³</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="elasticity-modulus-calculator"
        title="How to Use the Stress, Strain & Young's Modulus Calculator"
        steps={[
          "Enter the Tensile Force F in Newtons and Cross-Sectional Area A in mm².",
          "Enter Original Length L (m) and measured Elongation ΔL (mm).",
          "Read Stress (MPa), dimensionless Strain, Young's Modulus (GPa), and Elastic Energy Density.",
        ]}
        faqs={[
          {
            question: "What is the Young's Modulus of Steel?",
            answer: "Structural steel typically has Young's Modulus Y ≈ 200 GPa (2 × 10¹¹ N/m²).",
          },
          {
            question: "Does Strain have any unit?",
            answer: "No, Strain (ΔL / L) is a dimensionless ratio.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/work-energy-calculator", label: "Work, Power & Energy" },
          { href: "/tools/fluid-mechanics-calculator", label: "Fluid Pressure & Continuity" },
          { href: "/tools/unit-converter", label: "Science Unit Converter" },
        ]}
      />
    </div>
  );
}
