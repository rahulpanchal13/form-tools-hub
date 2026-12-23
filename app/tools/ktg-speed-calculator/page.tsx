"use client";

import { useMemo, useState } from "react";
import { Wind } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const R_GAS = 8.31446;

export default function KtgSpeedCalculatorPage() {
  const [tempK, setTempK] = useState("300");
  const [molarMassG, setMolarMassG] = useState("28"); // N2

  const result = useMemo(() => {
    const t = Math.max(0, parseFloat(tempK) || 0);
    const mKg = Math.max(1e-6, (parseFloat(molarMassG) || 28) / 1000);

    const vRms = Math.sqrt((3 * R_GAS * t) / mKg);
    const vAvg = Math.sqrt((8 * R_GAS * t) / (Math.PI * mKg));
    const vMp = Math.sqrt((2 * R_GAS * t) / mKg);
    const keJPerMol = 1.5 * R_GAS * t;

    return {
      vRms: vRms.toFixed(1),
      vAvg: vAvg.toFixed(1),
      vMp: vMp.toFixed(1),
      keKjPerMol: (keJPerMol / 1000).toFixed(3),
    };
  }, [tempK, molarMassG]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Kinetic Theory of Gases (<span className="font-mono">v_rms, v_avg, v_mp</span>)
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Calculate Root Mean Square (<span className="font-mono">√3RT/M</span>), Average, Most Probable Speeds, and Molar Kinetic Energy.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        <Button type="button" variant="outline" size="sm" onClick={() => setMolarMassG("2.016")}>H₂ (2 g/mol)</Button>
        <Button type="button" variant="outline" size="sm" onClick={() => setMolarMassG("28.014")}>N₂ (28 g/mol)</Button>
        <Button type="button" variant="outline" size="sm" onClick={() => setMolarMassG("32")}>O₂ (32 g/mol)</Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Wind className="h-4 w-4 text-primary" />
            Gas Temperature &amp; Molar Mass
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Temperature T (Kelvin)</label>
              <Input type="number" step="any" min={0} value={tempK} onChange={(e) => setTempK(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Molar Mass M (g/mol)</label>
              <Input type="number" step="any" min={0.1} value={molarMassG} onChange={(e) => setMolarMassG(e.target.value)} />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-4">
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">v_rms (√3RT/M)</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">{result.vRms} m/s</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">v_avg (√8RT/πM)</div>
              <div className="mt-1 text-2xl font-extrabold text-foreground">{result.vAvg} m/s</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">v_mp (√2RT/M)</div>
              <div className="mt-1 text-2xl font-extrabold text-foreground">{result.vMp} m/s</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Avg KE (3/2 RT)</div>
              <div className="mt-1 text-xl font-extrabold text-primary">{result.keKjPerMol} kJ/mol</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="ktg-speed-calculator"
        title="How to Calculate Gas Molecular Speeds"
        steps={[
          "Select a gas preset (H₂, N₂, O₂) or enter Molar Mass in g/mol.",
          "Enter Temperature in Kelvin (K = °C + 273.15).",
          "Read v_rms, v_avg, v_mp, and Translational Kinetic Energy.",
        ]}
        faqs={[
          { question: "What is the order of gas speeds?", answer: "v_rms > v_avg > v_mp (ratio 1.732 : 1.596 : 1.414)." },
        ]}
        relatedLinks={[
          { href: "/tools/ideal-gas-calculator", label: "Ideal Gas Law (PV = nRT)" },
          { href: "/tools/thermodynamics-calculator", label: "Thermodynamics & Carnot" },
        ]}
      />
    </div>
  );
}
