"use client";

import { useMemo, useState } from "react";
import { Radio } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function RlcResonanceCalculatorPage() {
  const [rOhm, setROhm] = useState("20");
  const [lMh, setLMh] = useState("100");
  const [cUf, setCUf] = useState("10");

  const result = useMemo(() => {
    const r = Math.max(0.01, parseFloat(rOhm) || 1);
    const l = Math.max(1e-9, (parseFloat(lMh) || 1) * 1e-3);
    const c = Math.max(1e-12, (parseFloat(cUf) || 1) * 1e-6);

    const fr = 1 / (2 * Math.PI * Math.sqrt(l * c));
    const bw = r / (2 * Math.PI * l);
    const q = (1 / r) * Math.sqrt(l / c);
    const f1 = Math.max(0, fr - bw / 2);
    const f2 = fr + bw / 2;

    return {
      fr: fr.toFixed(2),
      bw: bw.toFixed(2),
      q: q.toFixed(2),
      f1: f1.toFixed(2),
      f2: f2.toFixed(2),
    };
  }, [rOhm, lMh, cUf]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          RLC Series Resonance &amp; Q-Factor Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Compute Resonant Frequency (<span className="font-mono">f₀</span>), Quality Factor (<span className="font-mono">Q</span>), and Bandwidth (<span className="font-mono">Δf</span>).
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Radio className="h-4 w-4 text-primary" />
              Component Values
            </CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-3 gap-3">
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">R (Ω)</label>
              <Input type="number" min={0.01} value={rOhm} onChange={(e) => setROhm(e.target.value)} />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">L (mH)</label>
              <Input type="number" min={0.01} value={lMh} onChange={(e) => setLMh(e.target.value)} />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">C (μF)</label>
              <Input type="number" min={0.01} value={cUf} onChange={(e) => setCUf(e.target.value)} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Resonance Metrics</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Resonant Frequency (f₀)</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">{result.fr} Hz</div>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-lg border border-border bg-muted/30 p-3">
                <div className="text-xs text-muted-foreground">Quality Factor (Q)</div>
                <div className="font-bold text-foreground">{result.q}</div>
              </div>
              <div className="rounded-lg border border-border bg-muted/30 p-3">
                <div className="text-xs text-muted-foreground">Bandwidth (Δf)</div>
                <div className="font-bold text-foreground">{result.bw} Hz</div>
              </div>
              <div className="col-span-2 rounded-lg border border-border bg-muted/30 p-3">
                <div className="text-xs text-muted-foreground">Half-Power Frequencies (f₁, f₂)</div>
                <div className="font-bold text-foreground">
                  {result.f1} Hz — {result.f2} Hz
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="rlc-resonance-calculator"
        title="How Series RLC Resonance Works"
        steps={[
          "Enter Resistance R (Ω), Inductance L (mH), and Capacitance C (μF).",
          "At resonance X_L = X_C, so impedance equals R and current is maximum.",
        ]}
        faqs={[
          {
            question: "How are Q-factor and Bandwidth related?",
            answer: "Bandwidth Δf = f₀ / Q = R / (2πL).",
          },
        ]}
        relatedLinks={[
          { href: "/tools/ac-circuit-calculator", label: "AC Circuit Impedance Calculator" },
          { href: "/tools/inductor-coupling-calculator", label: "Inductor Coupling & ½LI² Calc" },
        ]}
      />
    </div>
  );
}
