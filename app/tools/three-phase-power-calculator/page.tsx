"use client";

import { useMemo, useState } from "react";
import { Zap } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function ThreePhasePowerCalculatorPage() {
  const [vl, setVl] = useState("415"); // V
  const [il, setIl] = useState("15"); // A
  const [pf, setPf] = useState("0.85");

  // Star-Delta balanced resistor
  const [rDelta, setRDelta] = useState("30");

  const power = useMemo(() => {
    const v = Math.max(0, parseFloat(vl) || 0);
    const i = Math.max(0, parseFloat(il) || 0);
    const cosPhi = Math.min(1, Math.max(0, parseFloat(pf) || 0));
    const sinPhi = Math.sqrt(Math.max(0, 1 - cosPhi * cosPhi));

    const sKva = (Math.sqrt(3) * v * i) / 1000;
    const pKw = sKva * cosPhi;
    const qKvar = sKva * sinPhi;

    return {
      pKw: pKw.toFixed(3),
      qKvar: qKvar.toFixed(3),
      sKva: sKva.toFixed(3),
    };
  }, [vl, il, pf]);

  const rStarVal = useMemo(() => {
    const d = Math.max(0, parseFloat(rDelta) || 0);
    return (d / 3).toFixed(2);
  }, [rDelta]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Three-Phase AC Power &amp; Star-Delta Converter
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Compute 3-Phase Active (kW), Reactive (kVAR), and Apparent Power (kVA), plus balanced Star-Delta conversion.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Zap className="h-4 w-4 text-primary" />
              1. 3-Phase Line Parameters
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-3 gap-2">
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">Line V_L (V)</label>
                <Input type="number" min={0} value={vl} onChange={(e) => setVl(e.target.value)} />
              </div>
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">Line I_L (A)</label>
                <Input type="number" min={0} value={il} onChange={(e) => setIl(e.target.value)} />
              </div>
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">cos φ (0–1)</label>
                <Input type="number" min={0} max={1} step="0.05" value={pf} onChange={(e) => setPf(e.target.value)} />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="rounded-xl border border-border bg-primary/10 p-3">
                <div className="text-[11px] text-muted-foreground">Active (P)</div>
                <div className="text-lg font-extrabold text-primary">{power.pKw} kW</div>
              </div>
              <div className="rounded-xl border border-border bg-muted/30 p-3">
                <div className="text-[11px] text-muted-foreground">Reactive (Q)</div>
                <div className="text-lg font-extrabold text-foreground">{power.qKvar} kVAR</div>
              </div>
              <div className="rounded-xl border border-border bg-muted/30 p-3">
                <div className="text-[11px] text-muted-foreground">Apparent (S)</div>
                <div className="text-lg font-extrabold text-foreground">{power.sKva} kVA</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">2. Balanced Delta (Δ) → Star (Y)</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">Delta Resistance R_Δ (Ω)</label>
              <Input type="number" min={0} value={rDelta} onChange={(e) => setRDelta(e.target.value)} />
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Equivalent Star Resistance (R_Y = R_Δ / 3)</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">{rStarVal} Ω</div>
            </div>
          </CardContent>
        </Card>
      </div>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="three-phase-power-calculator"
        title="How 3-Phase Power & Star-Delta Conversion Work"
        steps={[
          "Enter Line Voltage (V_L), Line Current (I_L), and Power Factor (cos φ) for 3-phase power triangle values.",
          "For balanced loads, R_Y = R_Δ / 3 and R_Δ = 3 · R_Y.",
        ]}
        faqs={[
          {
            question: "What is the formula for 3-phase Active Power?",
            answer: "P = √3 · V_L · I_L · cos φ.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/rlc-resonance-calculator", label: "RLC Series Resonance Calculator" },
          { href: "/tools/transformer-calculator", label: "Transformer Turns & Efficiency" },
        ]}
      />
    </div>
  );
}
