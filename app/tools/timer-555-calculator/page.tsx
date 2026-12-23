"use client";

import { useMemo, useState } from "react";
import { Cpu } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function Timer555CalculatorPage() {
  const [r1Kohm, setR1Kohm] = useState("10"); // kΩ
  const [r2Kohm, setR2Kohm] = useState("47"); // kΩ
  const [capUf, setCapUf] = useState("10"); // µF

  const result = useMemo(() => {
    const r1 = Math.max(0.01, (parseFloat(r1Kohm) || 10) * 1000);
    const r2 = Math.max(0.01, (parseFloat(r2Kohm) || 47) * 1000);
    const c = Math.max(1e-12, (parseFloat(capUf) || 10) * 1e-6);

    const tHigh = 0.693 * (r1 + r2) * c;
    const tLow = 0.693 * r2 * c;
    const period = tHigh + tLow;
    const freq = period > 0 ? 1 / period : 0;
    const duty = period > 0 ? (tHigh / period) * 100 : 0;
    const monoPulse = 1.1 * r1 * c;

    return {
      freq: freq.toFixed(3),
      duty: duty.toFixed(1),
      tHighMs: (tHigh * 1000).toFixed(2),
      tLowMs: (tLow * 1000).toFixed(2),
      monoMs: (monoPulse * 1000).toFixed(2),
    };
  }, [r1Kohm, r2Kohm, capUf]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          555 Timer IC (Astable &amp; Monostable) Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Calculate 555 Timer Astable Frequency, Duty Cycle %, High/Low time, and Monostable Pulse Width (<span className="font-mono">1.1·R₁·C</span>).
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Cpu className="h-4 w-4 text-primary" />
            Resistor &amp; Capacitor Values
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Resistor R₁ (kΩ)</label>
              <Input type="number" step="any" min={0.01} value={r1Kohm} onChange={(e) => setR1Kohm(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Resistor R₂ (kΩ)</label>
              <Input type="number" step="any" min={0.01} value={r2Kohm} onChange={(e) => setR2Kohm(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Capacitor C (µF)</label>
              <Input type="number" step="any" min={0.0001} value={capUf} onChange={(e) => setCapUf(e.target.value)} />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-4">
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Astable Frequency</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">{result.freq} Hz</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Duty Cycle</div>
              <div className="mt-1 text-2xl font-extrabold text-foreground">{result.duty}%</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">T_high / T_low</div>
              <div className="mt-1 text-sm font-extrabold text-foreground">
                {result.tHighMs} / {result.tLowMs} ms
              </div>
            </div>
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Monostable Pulse (1.1 R₁C)</div>
              <div className="mt-1 text-xl font-extrabold text-primary">{result.monoMs} ms</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="timer-555-calculator"
        title="How to Use the 555 Timer IC Calculator"
        steps={[
          "Enter R₁ (kΩ), R₂ (kΩ), and Capacitor C (µF).",
          "Read Astable Frequency (Hz), Duty Cycle %, T_high, and T_low immediately.",
          "Monostable output pulse width (1.1 · R₁ · C) is also computed automatically.",
        ]}
        faqs={[
          {
            question: "Why is standard 555 astable duty cycle always > 50%?",
            answer: "Because the capacitor charges through (R₁ + R₂) and discharges only through R₂.",
          },
          {
            question: "What formula gives Astable Frequency?",
            answer: "f = 1.44 / ((R₁ + 2R₂) · C).",
          },
        ]}
        relatedLinks={[
          { href: "/tools/voltage-divider-calculator", label: "Voltage & Current Divider" },
          { href: "/tools/resistor-ohms-calculator", label: "Resistor & Ohm's Law" },
          { href: "/tools/opamp-gain-calculator", label: "Op-Amp Gain Calculator" },
        ]}
      />
    </div>
  );
}
