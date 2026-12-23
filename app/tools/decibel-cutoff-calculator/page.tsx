"use client";

import { useMemo, useState } from "react";
import { Sliders } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function DecibelCutoffCalculatorPage() {
  const [ratio, setRatio] = useState("10");
  const [rOhm, setROhm] = useState("1000");
  const [cUf, setCUf] = useState("0.1");

  const dbRes = useMemo(() => {
    const val = Math.max(1e-9, parseFloat(ratio) || 1);
    return {
      voltageDb: (20 * Math.log10(val)).toFixed(2),
      powerDb: (10 * Math.log10(val)).toFixed(2),
    };
  }, [ratio]);

  const rcRes = useMemo(() => {
    const r = Math.max(1e-3, parseFloat(rOhm) || 1000);
    const c = Math.max(1e-12, (parseFloat(cUf) || 0.1) * 1e-6);
    const fc = 1 / (2 * Math.PI * r * c);
    const wc = 1 / (r * c);
    return {
      fc: fc.toFixed(2),
      wc: wc.toFixed(2),
    };
  }, [rOhm, cUf]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Decibel (dB) Gain &amp; RC Cutoff Frequency Calc
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Convert Voltage/Power ratios to dB and compute Bode corner frequency (<span className="font-mono">f_c = 1 / 2πRC</span>).
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Sliders className="h-4 w-4 text-primary" />
              1. Linear Ratio → Decibels (dB)
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">Gain Ratio (V_out/V_in or P_out/P_in)</label>
              <Input type="number" min={0.0001} step="0.5" value={ratio} onChange={(e) => setRatio(e.target.value)} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-border bg-primary/10 p-3">
                <div className="text-xs text-muted-foreground">Voltage Gain (20 log₁₀)</div>
                <div className="text-xl font-extrabold text-primary">{dbRes.voltageDb} dB</div>
              </div>
              <div className="rounded-xl border border-border bg-muted/30 p-3">
                <div className="text-xs text-muted-foreground">Power Gain (10 log₁₀)</div>
                <div className="text-xl font-extrabold text-foreground">{dbRes.powerDb} dB</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">2. RC Filter Cutoff Frequency</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">R (Ω)</label>
                <Input type="number" min={1} value={rOhm} onChange={(e) => setROhm(e.target.value)} />
              </div>
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">C (μF)</label>
                <Input type="number" min={0.0001} step="0.01" value={cUf} onChange={(e) => setCUf(e.target.value)} />
              </div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">−3 dB Cutoff Frequency (f_c)</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">{rcRes.fc} Hz</div>
              <div className="text-xs text-muted-foreground">Corner ω_c: {rcRes.wc} rad/s</div>
            </div>
          </CardContent>
        </Card>
      </div>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="decibel-cutoff-calculator"
        title="How Decibels & −3 dB Cutoff Frequency Work"
        steps={[
          "Voltage gain in dB uses 20·log₁₀(A_v); Power gain uses 10·log₁₀(A_p).",
          "At cutoff frequency f_c = 1/(2πRC), filter output drops by −3.01 dB.",
        ]}
        faqs={[
          {
            question: "What is −3 dB in voltage ratio?",
            answer: "1/√2 ≈ 0.7071 of the passband voltage (50% power).",
          },
        ]}
        relatedLinks={[
          { href: "/tools/rc-rl-time-constant", label: "RC & RL Time Constant Calc" },
          { href: "/tools/opamp-gain-calculator", label: "Op-Amp Gain Calculator" },
        ]}
      />
    </div>
  );
}
