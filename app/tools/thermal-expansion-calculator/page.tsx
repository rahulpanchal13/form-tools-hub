"use client";

import { useMemo, useState } from "react";
import { Thermometer } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function ThermalExpansionCalculatorPage() {
  const [alpha, setAlpha] = useState("1.2e-5"); // Steel / °C
  const [lengthM, setLengthM] = useState("10");
  const [deltaT, setDeltaT] = useState("50");

  const result = useMemo(() => {
    const a = Math.max(0, parseFloat(alpha) || 0);
    const l = Math.max(0, parseFloat(lengthM) || 0);
    const dt = parseFloat(deltaT) || 0;

    const dlMm = a * l * dt * 1000;
    const pctArea = 2 * a * dt * 100;
    const pctVol = 3 * a * dt * 100;

    return {
      dlMm: dlMm.toFixed(3),
      finalLenM: (l + dlMm / 1000).toFixed(6),
      pctArea: pctArea.toFixed(4),
      pctVol: pctVol.toFixed(4),
    };
  }, [alpha, lengthM, deltaT]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Thermal Expansion (Linear, Area &amp; Volume) Calc
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Calculate Linear Expansion (<span className="font-mono">ΔL = αLΔT</span>), % Area Expansion (<span className="font-mono">β = 2α</span>), and % Volume Expansion (<span className="font-mono">γ = 3α</span>).
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        <Button type="button" variant="outline" size="sm" onClick={() => setAlpha("1.2e-5")}>Steel (1.2×10⁻⁵)</Button>
        <Button type="button" variant="outline" size="sm" onClick={() => setAlpha("2.3e-5")}>Aluminium (2.3×10⁻⁵)</Button>
        <Button type="button" variant="outline" size="sm" onClick={() => setAlpha("1.7e-5")}>Copper (1.7×10⁻⁵)</Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Thermometer className="h-4 w-4 text-primary" />
            Material &amp; Temperature Change
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Linear Coeff α (/°C)</label>
              <Input value={alpha} onChange={(e) => setAlpha(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Initial Length L (m)</label>
              <Input type="number" step="any" min={0} value={lengthM} onChange={(e) => setLengthM(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Temp Change ΔT (°C or K)</label>
              <Input type="number" step="any" value={deltaT} onChange={(e) => setDeltaT(e.target.value)} />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Change in Length (ΔL)</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">{result.dlMm} mm</div>
              <div className="text-xs text-muted-foreground">Final L = {result.finalLenM} m</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Area Expansion (2αΔT)</div>
              <div className="mt-1 text-2xl font-extrabold text-foreground">{result.pctArea}%</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Volume Expansion (3αΔT)</div>
              <div className="mt-1 text-2xl font-extrabold text-foreground">{result.pctVol}%</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="thermal-expansion-calculator"
        title="How to Use the Thermal Expansion Calculator"
        steps={[
          "Select a metal preset (Steel, Aluminium, Copper) or enter custom α (/°C).",
          "Enter Initial Length L (m) and Temperature Change ΔT (°C).",
          "Read ΔL (mm), Final Length, and % Area & Volume expansion.",
        ]}
        faqs={[
          {
            question: "How are α, β, and γ related for isotropic solids?",
            answer: "α : β : γ = 1 : 2 : 3.",
          },
          {
            question: "Why are gaps left between railway tracks?",
            answer: "To allow linear thermal expansion during hot summer afternoons without buckling.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/thermodynamics-calculator", label: "Thermodynamics & Carnot" },
          { href: "/tools/elasticity-modulus-calculator", label: "Stress, Strain & Young's" },
          { href: "/tools/unit-converter", label: "Science Unit Converter" },
        ]}
      />
    </div>
  );
}
