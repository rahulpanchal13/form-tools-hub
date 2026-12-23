"use client";

import { useMemo, useState } from "react";
import { FlaskConical } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function EnzymeKineticsCalculatorPage() {
  const [vmax, setVmax] = useState("100");
  const [km, setKm] = useState("5");
  const [substrate, setSubstrate] = useState("10");

  const result = useMemo(() => {
    const vm = Math.max(0, parseFloat(vmax) || 0);
    const k = Math.max(1e-6, parseFloat(km) || 1);
    const s = Math.max(0, parseFloat(substrate) || 0);

    const v = (vm * s) / (k + s);
    const pctVmax = vm > 0 ? (v / vm) * 100 : 0;
    const xIntercept = -1 / k;
    const yIntercept = vm > 0 ? 1 / vm : 0;

    return {
      v: v.toFixed(3),
      pctVmax: pctVmax.toFixed(1),
      xIntercept: xIntercept.toFixed(4),
      yIntercept: yIntercept.toFixed(4),
    };
  }, [vmax, km, substrate]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Enzyme Kinetics (Michaelis-Menten) Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Compute initial velocity <span className="font-mono">v = V_max[S] / (K_m + [S])</span> and Lineweaver-Burk intercepts.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <FlaskConical className="h-4 w-4 text-primary" />
              Kinetic Constants
            </CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-3 gap-3">
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">V_max (μM/min)</label>
              <Input type="number" min={0} value={vmax} onChange={(e) => setVmax(e.target.value)} />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">K_m (mM)</label>
              <Input type="number" min={0.001} step="0.5" value={km} onChange={(e) => setKm(e.target.value)} />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">[S] (mM)</label>
              <Input type="number" min={0} step="0.5" value={substrate} onChange={(e) => setSubstrate(e.target.value)} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Velocity &amp; Lineweaver-Burk</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Reaction Velocity (v)</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">
                {result.v} μM/min <span className="text-sm font-medium">({result.pctVmax}% V_max)</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-lg border border-border bg-muted/30 p-3">
                <div className="text-xs text-muted-foreground">X-Intercept (−1/K_m)</div>
                <div className="font-bold text-foreground">{result.xIntercept}</div>
              </div>
              <div className="rounded-lg border border-border bg-muted/30 p-3">
                <div className="text-xs text-muted-foreground">Y-Intercept (1/V_max)</div>
                <div className="font-bold text-foreground">{result.yIntercept}</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="enzyme-kinetics-calculator"
        title="How Michaelis-Menten & Lineweaver-Burk Work"
        steps={[
          "Enter V_max, Michaelis constant K_m, and Substrate concentration [S].",
          "When [S] = K_m, reaction velocity v equals exactly 50% of V_max.",
        ]}
        faqs={[
          {
            question: "What does a smaller K_m indicate?",
            answer: "A lower K_m indicates higher binding affinity between enzyme and substrate.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/dna-primer-tm-calculator", label: "DNA Primer Tm & GC% Calc" },
          { href: "/tools/serial-dilution-calculator", label: "Serial Dilution Calculator" },
        ]}
      />
    </div>
  );
}
