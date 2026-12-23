"use client";

import { useMemo, useState } from "react";
import { Droplets } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function StokesReynoldsCalculatorPage() {
  const [viscosity, setViscosity] = useState("0.001"); // Water Pa·s
  const [density, setDensity] = useState("1000");
  const [diameterM, setDiameterM] = useState("0.02");
  const [speedMs, setSpeedMs] = useState("0.5");

  const result = useMemo(() => {
    const eta = Math.max(1e-9, parseFloat(viscosity) || 0.001);
    const rho = Math.max(0, parseFloat(density) || 1000);
    const d = Math.max(0, parseFloat(diameterM) || 0.02);
    const v = Math.max(0, parseFloat(speedMs) || 0.5);

    const re = (rho * v * d) / eta;
    const regime = re < 2000 ? "Laminar Flow" : re <= 4000 ? "Transitional Flow" : "Turbulent Flow";
    const stokesDrag = 6 * Math.PI * eta * (d / 2) * v;

    return {
      re: re.toFixed(0),
      regime,
      stokesDrag: stokesDrag.toExponential(3),
    };
  }, [viscosity, density, diameterM, speedMs]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Stokes&apos; Law &amp; Reynolds Number Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Compute Reynolds Number (<span className="font-mono">Re = ρvD/η</span>), Flow Regime (Laminar vs Turbulent), and Stokes Viscous Drag (<span className="font-mono">6πηrv</span>).
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Droplets className="h-4 w-4 text-primary" />
            Fluid &amp; Flow Inputs
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Viscosity η (Pa·s)</label>
              <Input type="number" step="any" min={0.00001} value={viscosity} onChange={(e) => setViscosity(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Density ρ (kg/m³)</label>
              <Input type="number" step="any" min={0} value={density} onChange={(e) => setDensity(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Pipe/Sphere Dia D (m)</label>
              <Input type="number" step="any" min={0} value={diameterM} onChange={(e) => setDiameterM(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Flow Speed v (m/s)</label>
              <Input type="number" step="any" min={0} value={speedMs} onChange={(e) => setSpeedMs(e.target.value)} />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Reynolds Number (Re)</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">{result.re}</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Flow Regime</div>
              <div className="mt-1 text-xl font-extrabold text-foreground">{result.regime}</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Stokes Drag (6πηrv)</div>
              <div className="mt-1 text-xl font-extrabold text-foreground">{result.stokesDrag} N</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="stokes-reynolds-calculator"
        title="How to Use the Stokes' Law & Reynolds Number Calculator"
        steps={[
          "Enter Dynamic Viscosity η (0.001 Pa·s for water), Density ρ, Diameter D (m), and Speed v (m/s).",
          "Read Reynolds Number Re, Flow Regime, and Stokes Drag Force.",
        ]}
        faqs={[
          {
            question: "What Re values indicate Laminar vs Turbulent pipe flow?",
            answer: "Re < 2000 is Laminar, 2000–4000 is Transitional, and Re > 4000 is Turbulent.",
          },
          {
            question: "What is 1 Poise in Pa·s?",
            answer: "1 Poise = 0.1 Pa·s (N·s/m²).",
          },
        ]}
        relatedLinks={[
          { href: "/tools/fluid-mechanics-calculator", label: "Fluid Pressure & Continuity" },
          { href: "/tools/unit-converter", label: "Science Unit Converter" },
          { href: "/tools/elasticity-modulus-calculator", label: "Stress, Strain & Young's" },
        ]}
      />
    </div>
  );
}
