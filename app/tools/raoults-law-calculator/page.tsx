"use client";

import { useMemo, useState } from "react";
import { Beaker } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function RaoultsLawCalculatorPage() {
  const [p0A, setP0A] = useState("450"); // mmHg
  const [p0B, setP0B] = useState("700");
  const [xA, setXA] = useState("0.4");

  const result = useMemo(() => {
    const pa0 = Math.max(0, parseFloat(p0A) || 0);
    const pb0 = Math.max(0, parseFloat(p0B) || 0);
    const xa = Math.min(1, Math.max(0, parseFloat(xA) || 0));
    const xb = 1 - xa;

    const pA = pa0 * xa;
    const pB = pb0 * xb;
    const pTotal = pA + pB;
    const yA = pTotal > 0 ? pA / pTotal : 0;

    return {
      xb: xb.toFixed(3),
      pA: pA.toFixed(2),
      pB: pB.toFixed(2),
      pTotal: pTotal.toFixed(2),
      yA: yA.toFixed(3),
    };
  }, [p0A, p0B, xA]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Raoult&apos;s Law &amp; Vapor Pressure Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Compute Partial Pressures (<span className="font-mono">P_A = P°_A·X_A</span>), Total Vapor Pressure, and Vapor-Phase Mole Fraction (<span className="font-mono">Y_A</span>).
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Beaker className="h-4 w-4 text-primary" />
            Binary Solution Inputs
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Pure P°_A (mmHg / kPa)</label>
              <Input type="number" step="any" min={0} value={p0A} onChange={(e) => setP0A(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Pure P°_B (mmHg / kPa)</label>
              <Input type="number" step="any" min={0} value={p0B} onChange={(e) => setP0B(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Mole Fraction X_A (0 to 1)</label>
              <Input type="number" step="0.01" min={0} max={1} value={xA} onChange={(e) => setXA(e.target.value)} />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-4">
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Total Pressure (P_total)</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">{result.pTotal}</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Partial P_A</div>
              <div className="mt-1 text-2xl font-extrabold text-foreground">{result.pA}</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Partial P_B (X_B = {result.xb})</div>
              <div className="mt-1 text-2xl font-extrabold text-foreground">{result.pB}</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Vapor Mole Frac Y_A</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">{result.yA}</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="raoults-law-calculator"
        title="How to Use the Raoult's Law Calculator"
        steps={[
          "Enter Pure Vapor Pressures P°_A and P°_B in the same unit (mmHg, bar, or kPa).",
          "Enter Liquid Mole Fraction X_A (between 0 and 1).",
          "Read Total Pressure, Partial Pressures, and Vapor-Phase Mole Fraction Y_A.",
        ]}
        faqs={[
          {
            question: "How is Vapor-Phase Mole Fraction Y_A calculated?",
            answer: "By Dalton's Law, Y_A = P_A / P_total.",
          },
          {
            question: "What if Component B is a non-volatile solute?",
            answer: "Set P°_B = 0; then P_total = P°_A · X_A.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/colligative-calculator", label: "Colligative Properties" },
          { href: "/tools/ideal-gas-calculator", label: "Ideal Gas Law (PV = nRT)" },
          { href: "/tools/chemistry-calculator", label: "Chemistry Molarity & pH" },
        ]}
      />
    </div>
  );
}
