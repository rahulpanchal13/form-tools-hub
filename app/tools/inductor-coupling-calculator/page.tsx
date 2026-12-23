"use client";

import { useMemo, useState } from "react";
import { Zap } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function InductorCouplingCalculatorPage() {
  const [l1, setL1] = useState("40"); // mH
  const [l2, setL2] = useState("90"); // mH
  const [k, setK] = useState("0.5");
  const [current, setCurrent] = useState("2.5"); // A

  const result = useMemo(() => {
    const valL1 = Math.max(0, parseFloat(l1) || 0);
    const valL2 = Math.max(0, parseFloat(l2) || 0);
    const kClamped = Math.min(1, Math.max(0, parseFloat(k) || 0));
    const i = parseFloat(current) || 0;

    const mutualM = kClamped * Math.sqrt(valL1 * valL2);
    const seriesAiding = valL1 + valL2 + 2 * mutualM;
    const seriesOpposing = Math.max(0, valL1 + valL2 - 2 * mutualM);

    const denomAid = valL1 + valL2 - 2 * mutualM;
    const denomOpp = valL1 + valL2 + 2 * mutualM;
    const parallelAiding =
      denomAid > 0 ? (valL1 * valL2 - mutualM * mutualM) / denomAid : 0;
    const parallelOpposing =
      denomOpp > 0 ? (valL1 * valL2 - mutualM * mutualM) / denomOpp : 0;

    // Energy in mJ when L is in mH and I is in A: 0.5 * L(mH) * I^2 = mJ
    const energyAidingMj = 0.5 * seriesAiding * i * i;
    const energyOpposingMj = 0.5 * seriesOpposing * i * i;

    return {
      mutualM: mutualM.toFixed(3),
      seriesAiding: seriesAiding.toFixed(3),
      seriesOpposing: seriesOpposing.toFixed(3),
      parallelAiding: parallelAiding.toFixed(3),
      parallelOpposing: parallelOpposing.toFixed(3),
      energyAidingMj: energyAidingMj.toFixed(2),
      energyOpposingMj: energyOpposingMj.toFixed(2),
    };
  }, [l1, l2, k, current]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Inductor Coupling &amp; Energy (½LI²) Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Compute Mutual Inductance (<span className="font-mono">M = k√(L₁L₂)</span>), Series &amp; Parallel Coupled Inductance, and Magnetic Energy.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Zap className="h-4 w-4 text-primary" />
              Coil Parameters
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">Inductor L₁ (mH)</label>
                <Input type="number" min={0} step="0.1" value={l1} onChange={(e) => setL1(e.target.value)} />
              </div>
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">Inductor L₂ (mH)</label>
                <Input type="number" min={0} step="0.1" value={l2} onChange={(e) => setL2(e.target.value)} />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">Coupling Coefficient k (0–1)</label>
                <Input type="number" min={0} max={1} step="0.05" value={k} onChange={(e) => setK(e.target.value)} />
              </div>
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">Series Current I (A)</label>
                <Input type="number" step="0.1" value={current} onChange={(e) => setCurrent(e.target.value)} />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Coupled Inductance &amp; Stored Energy</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Mutual Inductance (M)</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">{result.mutualM} mH</div>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-lg border border-border bg-muted/30 p-3">
                <div className="text-xs text-muted-foreground">Series Aiding (L₁+L₂+2M)</div>
                <div className="font-bold text-foreground">{result.seriesAiding} mH</div>
                <div className="text-[11px] text-muted-foreground">Energy: {result.energyAidingMj} mJ</div>
              </div>
              <div className="rounded-lg border border-border bg-muted/30 p-3">
                <div className="text-xs text-muted-foreground">Series Opposing (L₁+L₂−2M)</div>
                <div className="font-bold text-foreground">{result.seriesOpposing} mH</div>
                <div className="text-[11px] text-muted-foreground">Energy: {result.energyOpposingMj} mJ</div>
              </div>
              <div className="rounded-lg border border-border bg-muted/30 p-3">
                <div className="text-xs text-muted-foreground">Parallel Aiding</div>
                <div className="font-bold text-foreground">{result.parallelAiding} mH</div>
              </div>
              <div className="rounded-lg border border-border bg-muted/30 p-3">
                <div className="text-xs text-muted-foreground">Parallel Opposing</div>
                <div className="font-bold text-foreground">{result.parallelOpposing} mH</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="inductor-coupling-calculator"
        title="How to Calculate Mutual Inductance & Coupled Coils"
        steps={[
          "Enter self-inductances L₁ and L₂ in millihenries (mH) and coupling factor k (0 to 1).",
          "Enter current I in Amperes to compute stored magnetic energy ½·L_eq·I² in millijoules.",
        ]}
        faqs={[
          {
            question: "What is the difference between Series Aiding and Opposing?",
            answer: "In Series Aiding, fluxes add up (L_eq = L₁ + L₂ + 2M); in Series Opposing, fluxes oppose each other (L_eq = L₁ + L₂ − 2M).",
          },
        ]}
        relatedLinks={[
          { href: "/tools/ohms-law-power", label: "Ohm's Law & Power Calculator" },
          { href: "/tools/capacitor-rc-calculator", label: "Capacitor & RC Time Constant" },
        ]}
      />
    </div>
  );
}
