"use client";

import { useMemo, useState } from "react";
import { Flame } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function ThermodynamicsCalculatorPage() {
  // Specific heat Q = m c ΔT
  const [massKg, setMassKg] = useState("2");
  const [specificHeat, setSpecificHeat] = useState("4184"); // Water J/(kg·K)
  const [deltaT, setDeltaT] = useState("25");

  // Carnot engine
  const [tHotK, setTHotK] = useState("600");
  const [tColdK, setTColdK] = useState("300");

  const heatResult = useMemo(() => {
    const m = Math.max(0, parseFloat(massKg) || 0);
    const c = Math.max(0, parseFloat(specificHeat) || 0);
    const dt = parseFloat(deltaT) || 0;
    const joules = m * c * dt;
    const kilojoules = joules / 1000;
    const kcal = joules / 4184;
    return {
      joules: joules.toFixed(1),
      kilojoules: kilojoules.toFixed(3),
      kcal: kcal.toFixed(3),
    };
  }, [massKg, specificHeat, deltaT]);

  const carnotResult = useMemo(() => {
    const th = Math.max(0.01, parseFloat(tHotK) || 600);
    const tc = Math.max(0, parseFloat(tColdK) || 300);
    if (tc >= th) return { efficiency: "0.00%", cop: "N/A (Tc ≥ Th)" };
    const eff = (1 - tc / th) * 100;
    const copRefrig = tc / (th - tc);
    return {
      efficiency: `${eff.toFixed(2)}%`,
      cop: copRefrig.toFixed(2),
    };
  }, [tHotK, tColdK]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Thermodynamics &amp; Carnot Efficiency Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Solve Specific Heat Energy (<span className="font-mono">Q = mcΔT</span>) and Carnot Heat Engine Efficiency (<span className="font-mono">η = 1 − Tc/Th</span>) for Class 11–12, JEE, and NEET.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Flame className="h-4 w-4 text-primary" />
            1. Specific Heat Energy (Q = m · c · ΔT)
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Mass m (kg)</label>
              <Input type="number" step="any" min={0} value={massKg} onChange={(e) => setMassKg(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Specific Heat c (J/kg·K)</label>
              <Input type="number" step="any" min={0} value={specificHeat} onChange={(e) => setSpecificHeat(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Temp Change ΔT (K or °C)</label>
              <Input type="number" step="any" value={deltaT} onChange={(e) => setDeltaT(e.target.value)} />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Heat Energy (Joules)</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">{heatResult.joules} J</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Kilojoules</div>
              <div className="mt-1 text-2xl font-extrabold text-foreground">{heatResult.kilojoules} kJ</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Kilocalories</div>
              <div className="mt-1 text-2xl font-extrabold text-foreground">{heatResult.kcal} kcal</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">2. Carnot Engine Efficiency &amp; Refrigerator COP</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Source Temperature T_hot (Kelvin)</label>
              <Input type="number" step="any" min={1} value={tHotK} onChange={(e) => setTHotK(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Sink Temperature T_cold (Kelvin)</label>
              <Input type="number" step="any" min={0} value={tColdK} onChange={(e) => setTColdK(e.target.value)} />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Carnot Efficiency (η = 1 − Tc/Th)</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">{carnotResult.efficiency}</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Carnot Refrigerator COP (Tc / (Th − Tc))</div>
              <div className="mt-1 text-2xl font-extrabold text-foreground">{carnotResult.cop}</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="thermodynamics-calculator"
        title="How to Use the Thermodynamics & Carnot Calculator"
        steps={[
          "Enter Mass (kg), Specific Heat Capacity (e.g. 4184 J/kg·K for water), and Temperature Change ΔT to compute Heat Q.",
          "Enter Source (Th) and Sink (Tc) temperatures in Kelvin to compute maximum Carnot Efficiency.",
          "Note: Always convert °C to Kelvin (K = °C + 273.15) before computing Carnot efficiency.",
        ]}
        faqs={[
          {
            question: "What is the specific heat of water?",
            answer: "Water has a specific heat capacity of approximately 4184 J/(kg·K) or 1 cal/(g·°C).",
          },
          {
            question: "Can a Carnot engine reach 100% efficiency?",
            answer:
              "No, 100% efficiency would require a sink at absolute zero (0 K), which is physically impossible.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/ideal-gas-calculator", label: "Ideal Gas Law (PV = nRT)" },
          { href: "/tools/unit-converter", label: "Science Unit Converter" },
          { href: "/tools/formula-cheatsheet", label: "Formula Cheat Sheet" },
        ]}
      />
    </div>
  );
}
