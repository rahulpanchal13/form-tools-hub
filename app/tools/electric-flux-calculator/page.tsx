"use client";

import { useMemo, useState } from "react";
import { Zap } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const EPSILON_0 = 8.8541878e-12;
const K_ELEC = 8.98755e9;

export default function ElectricFluxCalculatorPage() {
  const [chargeMicroC, setChargeMicroC] = useState("5");
  const [distM, setDistM] = useState("0.5");

  const result = useMemo(() => {
    const q = (parseFloat(chargeMicroC) || 0) * 1e-6;
    const r = Math.max(1e-6, parseFloat(distM) || 0.5);

    const flux = q / EPSILON_0;
    const eField = (K_ELEC * Math.abs(q)) / (r * r);

    return {
      flux: flux.toExponential(3),
      eField: eField >= 10000 ? eField.toExponential(3) : eField.toFixed(2),
    };
  }, [chargeMicroC, distM]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Gauss&apos;s Law &amp; Electric Flux Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Calculate Electric Flux (<span className="font-mono">Φ = q/ε₀</span>) and Radial Electric Field (<span className="font-mono">E = kq/r²</span>).
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Zap className="h-4 w-4 text-primary" />
            Charge &amp; Distance Inputs
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Enclosed Charge q (µC)</label>
              <Input type="number" step="any" value={chargeMicroC} onChange={(e) => setChargeMicroC(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Distance r (meters)</label>
              <Input type="number" step="any" min={0.001} value={distM} onChange={(e) => setDistM(e.target.value)} />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Electric Flux (Φ = q/ε₀)</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">{result.flux} N·m²/C</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Electric Field |E| at r</div>
              <div className="mt-1 text-2xl font-extrabold text-foreground">{result.eField} N/C</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="electric-flux-calculator"
        title="How to Use the Gauss's Law Calculator"
        steps={[
          "Enter Enclosed Charge q in microcoulombs (µC) and Distance r in meters.",
          "Read Total Electric Flux Φ and Electric Field Strength |E|.",
        ]}
        faqs={[
          { question: "Does Electric Flux depend on the radius of the Gaussian sphere?", answer: "No, Φ = q/ε₀ depends only on the enclosed charge." },
        ]}
        relatedLinks={[
          { href: "/tools/capacitor-coulomb-calculator", label: "Capacitor & Coulomb's Law" },
          { href: "/tools/solenoid-field-calculator", label: "Solenoid & Magnetic Field" },
        ]}
      />
    </div>
  );
}
