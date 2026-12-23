"use client";

import { useMemo, useState } from "react";
import { Flame } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function CalorimetryConductionCalculatorPage() {
  // Mixing: T_eq = (m1*c1*T1 + m2*c2*T2) / (m1*c1 + m2*c2)
  const [m1, setM1] = useState("200");
  const [c1, setC1] = useState("4.184");
  const [t1, setT1] = useState("80");

  const [m2, setM2] = useState("300");
  const [c2, setC2] = useState("4.184");
  const [t2, setT2] = useState("25");

  // Conduction: dQ/dt = k * A * dT / L
  const [kCond, setKCond] = useState("385"); // Copper W/mK
  const [area, setArea] = useState("0.01"); // m^2
  const [deltaT, setDeltaT] = useState("60"); // K or C
  const [length, setLength] = useState("0.5"); // m

  const mixResult = useMemo(() => {
    const vm1 = Math.max(0, parseFloat(m1) || 0);
    const vc1 = Math.max(0, parseFloat(c1) || 0);
    const vt1 = parseFloat(t1) || 0;
    const vm2 = Math.max(0, parseFloat(m2) || 0);
    const vc2 = Math.max(0, parseFloat(c2) || 0);
    const vt2 = parseFloat(t2) || 0;

    const denom = vm1 * vc1 + vm2 * vc2;
    const tEq = denom > 0 ? (vm1 * vc1 * vt1 + vm2 * vc2 * vt2) / denom : 0;
    const heatExchanged = vm1 * vc1 * Math.abs(vt1 - tEq);

    return {
      tEq: tEq.toFixed(2),
      heatExchanged: heatExchanged.toFixed(1),
    };
  }, [m1, c1, t1, m2, c2, t2]);

  const condResult = useMemo(() => {
    const k = Math.max(0, parseFloat(kCond) || 0);
    const a = Math.max(0, parseFloat(area) || 0);
    const dt = parseFloat(deltaT) || 0;
    const l = Math.max(1e-6, parseFloat(length) || 1);

    const rate = (k * a * dt) / l;
    const rThermal = k * a > 0 ? l / (k * a) : 0;
    return {
      rate: rate.toFixed(2),
      rThermal: rThermal.toFixed(4),
    };
  }, [kCond, area, deltaT, length]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Calorimetry &amp; Thermal Conduction Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Compute Calorimetry Mixing Temperature (<span className="font-mono">Q = mcΔT</span>) and Steady-State Conduction Rate (<span className="font-mono">kAΔT/L</span>).
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Flame className="h-4 w-4 text-primary" />
              1. Calorimetry Mixing (No Phase Change)
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid grid-cols-3 gap-2">
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">m₁ (g)</label>
                <Input type="number" value={m1} onChange={(e) => setM1(e.target.value)} />
              </div>
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">c₁ (J/g·K)</label>
                <Input type="number" step="0.01" value={c1} onChange={(e) => setC1(e.target.value)} />
              </div>
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">T₁ (°C)</label>
                <Input type="number" value={t1} onChange={(e) => setT1(e.target.value)} />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">m₂ (g)</label>
                <Input type="number" value={m2} onChange={(e) => setM2(e.target.value)} />
              </div>
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">c₂ (J/g·K)</label>
                <Input type="number" step="0.01" value={c2} onChange={(e) => setC2(e.target.value)} />
              </div>
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">T₂ (°C)</label>
                <Input type="number" value={t2} onChange={(e) => setT2(e.target.value)} />
              </div>
            </div>
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Equilibrium Temp (T_eq)</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">{mixResult.tEq} °C</div>
              <div className="text-xs text-muted-foreground">Heat Exchanged: {mixResult.heatExchanged} J</div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">2. Steady-State Thermal Conduction</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">Conductivity k (W/m·K)</label>
                <Input type="number" value={kCond} onChange={(e) => setKCond(e.target.value)} />
              </div>
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">Area A (m²)</label>
                <Input type="number" step="0.001" value={area} onChange={(e) => setArea(e.target.value)} />
              </div>
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">Temp Diff ΔT (K)</label>
                <Input type="number" value={deltaT} onChange={(e) => setDeltaT(e.target.value)} />
              </div>
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">Length L (m)</label>
                <Input type="number" step="0.05" value={length} onChange={(e) => setLength(e.target.value)} />
              </div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Heat Flow Rate (dQ/dt)</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">{condResult.rate} W</div>
              <div className="text-xs text-muted-foreground">Thermal Resistance: {condResult.rThermal} K/W</div>
            </div>
          </CardContent>
        </Card>
      </div>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="calorimetry-conduction-calculator"
        title="How to Solve Calorimetry & Heat Conduction"
        steps={[
          "Enter mass, specific heat, and initial temperatures of two bodies to find equilibrium mixing temperature.",
          "For rod conduction, enter thermal conductivity k, cross-sectional area A, length L, and ΔT.",
        ]}
        faqs={[
          {
            question: "What is Thermal Resistance R_th?",
            answer: "R_th = L / (k · A) in K/W, analogous to electrical resistance in series/parallel heat flow.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/gas-work-calculator", label: "Thermodynamic Gas Work Calculator" },
          { href: "/tools/thermal-expansion-calculator", label: "Thermal Expansion Calculator" },
        ]}
      />
    </div>
  );
}
