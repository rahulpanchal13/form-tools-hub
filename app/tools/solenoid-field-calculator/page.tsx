"use client";

import { useMemo, useState } from "react";
import { Magnet } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const MU_0 = 4 * Math.PI * 1e-7;

export default function SolenoidFieldCalculatorPage() {
  const [currentA, setCurrentA] = useState("5");
  const [turnsPerM, setTurnsPerM] = useState("1000"); // n for solenoid
  const [distCm, setDistCm] = useState("10"); // r or R

  const result = useMemo(() => {
    const i = Math.max(0, parseFloat(currentA) || 0);
    const n = Math.max(0, parseFloat(turnsPerM) || 0);
    const rM = Math.max(1e-6, (parseFloat(distCm) || 10) / 100);

    const bSolenoid = MU_0 * n * i;
    const bWire = (MU_0 * i) / (2 * Math.PI * rM);
    const bLoop = (MU_0 * i) / (2 * rM);

    return {
      bSolenoidMt: (bSolenoid * 1000).toFixed(4),
      bWireUt: (bWire * 1e6).toFixed(3),
      bLoopUt: (bLoop * 1e6).toFixed(3),
    };
  }, [currentA, turnsPerM, distCm]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Solenoid, Wire &amp; Loop Magnetic Field Calc
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Compute Magnetic Field <span className="font-mono">B</span> for Solenoid (<span className="font-mono">μ₀nI</span>), Straight Wire (<span className="font-mono">μ₀I/2πr</span>), and Circular Loop Center (<span className="font-mono">μ₀I/2R</span>).
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Magnet className="h-4 w-4 text-primary" />
            Conductor Inputs
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Current I (Amperes)</label>
              <Input type="number" step="any" min={0} value={currentA} onChange={(e) => setCurrentA(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Solenoid Turns/m (n)</label>
              <Input type="number" step="any" min={0} value={turnsPerM} onChange={(e) => setTurnsPerM(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Distance r / Radius R (cm)</label>
              <Input type="number" step="any" min={0.01} value={distCm} onChange={(e) => setDistCm(e.target.value)} />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Solenoid Inside (μ₀nI)</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">{result.bSolenoidMt} mT</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Straight Wire (μ₀I/2πr)</div>
              <div className="mt-1 text-2xl font-extrabold text-foreground">{result.bWireUt} µT</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Loop Center (μ₀I/2R)</div>
              <div className="mt-1 text-2xl font-extrabold text-foreground">{result.bLoopUt} µT</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="solenoid-field-calculator"
        title="How to Calculate Magnetic Field B"
        steps={[
          "Enter Current I (A), Solenoid Turn Density n (turns/meter), and Radius/Distance (cm).",
          "Read Magnetic Field in millitesla (mT) and microtesla (µT).",
        ]}
        faqs={[
          { question: "What is μ₀?", answer: "Permeability of free space μ₀ = 4π × 10⁻⁷ T·m/A." },
        ]}
        relatedLinks={[
          { href: "/tools/magnetic-force-calculator", label: "Magnetic Force & Cyclotron" },
          { href: "/tools/ac-circuit-calculator", label: "AC Circuit & RLC Resonance" },
        ]}
      />
    </div>
  );
}
