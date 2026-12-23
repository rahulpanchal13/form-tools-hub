"use client";

import { useMemo, useState } from "react";
import { Droplets } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const ATM_PA = 101325;
const G = 9.81;

export default function FluidMechanicsCalculatorPage() {
  // Hydrostatic & Efflux
  const [density, setDensity] = useState("1000"); // Water kg/m³
  const [depthM, setDepthM] = useState("5");

  // Continuity A1*v1 = A2*v2
  const [area1, setArea1] = useState("12"); // cm²
  const [vel1, setVel1] = useState("2.5"); // m/s
  const [area2, setArea2] = useState("4"); // cm²

  const hydroResult = useMemo(() => {
    const rho = Math.max(0, parseFloat(density) || 0);
    const h = Math.max(0, parseFloat(depthM) || 0);
    const gaugePa = rho * G * h;
    const totalPa = ATM_PA + gaugePa;
    const effluxSpeed = Math.sqrt(2 * G * h);

    return {
      gaugeKpa: (gaugePa / 1000).toFixed(2),
      totalKpa: (totalPa / 1000).toFixed(2),
      totalAtm: (totalPa / ATM_PA).toFixed(3),
      effluxSpeed: effluxSpeed.toFixed(3),
    };
  }, [density, depthM]);

  const contResult = useMemo(() => {
    const a1 = Math.max(0.0001, parseFloat(area1) || 1);
    const v1 = Math.max(0, parseFloat(vel1) || 0);
    const a2 = Math.max(0.0001, parseFloat(area2) || 1);
    const v2 = (a1 * v1) / a2;
    const flowRateLps = a1 * 1e-4 * v1 * 1000; // m³/s -> L/s
    return {
      v2: v2.toFixed(3),
      flowRateLps: flowRateLps.toFixed(3),
    };
  }, [area1, vel1, area2]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Fluid Pressure, Continuity &amp; Efflux Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Solve Hydrostatic Pressure (<span className="font-mono">P = P₀ + ρgh</span>), Torricelli Efflux Velocity (<span className="font-mono">√2gh</span>), and Pipe Continuity (<span className="font-mono">A₁v₁ = A₂v₂</span>).
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Droplets className="h-4 w-4 text-primary" />
            1. Hydrostatic Pressure &amp; Torricelli Efflux
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">
                Fluid Density ρ (kg/m³ — Water = 1000)
              </label>
              <Input type="number" min={0} value={density} onChange={(e) => setDensity(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Depth / Head h (meters)</label>
              <Input type="number" step="any" min={0} value={depthM} onChange={(e) => setDepthM(e.target.value)} />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Gauge Pressure (ρgh)</div>
              <div className="mt-1 text-2xl font-extrabold text-foreground">{hydroResult.gaugeKpa} kPa</div>
            </div>
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Absolute Pressure (P₀ + ρgh)</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">{hydroResult.totalKpa} kPa</div>
              <div className="text-xs text-muted-foreground">{hydroResult.totalAtm} atm</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Efflux Speed (√2gh)</div>
              <div className="mt-1 text-2xl font-extrabold text-foreground">{hydroResult.effluxSpeed} m/s</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">2. Pipe Continuity Equation (A₁v₁ = A₂v₂)</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Inlet Area A₁ (cm²)</label>
              <Input type="number" step="any" min={0.01} value={area1} onChange={(e) => setArea1(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Inlet Speed v₁ (m/s)</label>
              <Input type="number" step="any" min={0} value={vel1} onChange={(e) => setVel1(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Outlet Area A₂ (cm²)</label>
              <Input type="number" step="any" min={0.01} value={area2} onChange={(e) => setArea2(e.target.value)} />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Outlet Speed (v₂)</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">{contResult.v2} m/s</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Volume Flow Rate (Q)</div>
              <div className="mt-1 text-2xl font-extrabold text-foreground">{contResult.flowRateLps} L/s</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="fluid-mechanics-calculator"
        title="How to Use the Fluid Mechanics Calculator"
        steps={[
          "Enter Fluid Density ρ (1000 kg/m³ for water, 13600 for mercury) and Depth h (m).",
          "Read Gauge Pressure, Absolute Pressure (including 101.325 kPa atmospheric), and Torricelli Efflux Speed.",
          "Enter Pipe Areas A₁, A₂ and Speed v₁ to compute Outlet Speed v₂ and Volume Flow Rate.",
        ]}
        faqs={[
          {
            question: "What is Torricelli's Law?",
            answer:
              "The speed of fluid flowing out of a small opening at depth h below the surface equals √(2gh), the same as free fall from height h.",
          },
          {
            question: "Why does water speed up in a narrower pipe?",
            answer: "By continuity A₁v₁ = A₂v₂, smaller cross-section area A₂ gives higher velocity v₂.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/physics-motion-calculator", label: "Kinematics & Projectile" },
          { href: "/tools/ideal-gas-calculator", label: "Ideal Gas Law (PV = nRT)" },
          { href: "/tools/unit-converter", label: "Science Unit Converter" },
        ]}
      />
    </div>
  );
}
