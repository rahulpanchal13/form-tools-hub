"use client";

import { useMemo, useState } from "react";
import { Timer } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function RcRlTimeConstantPage() {
  const [rOhm, setROhm] = useState("10000");
  const [cUf, setCUf] = useState("100");
  const [lMh, setLMh] = useState("500");
  const [vSource, setVSource] = useState("12");
  const [timeSec, setTimeSec] = useState("1");

  const result = useMemo(() => {
    const r = Math.max(0.001, parseFloat(rOhm) || 1);
    const c = Math.max(0, (parseFloat(cUf) || 0) * 1e-6);
    const l = Math.max(0, (parseFloat(lMh) || 0) * 1e-3);
    const v0 = parseFloat(vSource) || 0;
    const t = Math.max(0, parseFloat(timeSec) || 0);

    const tauRc = r * c;
    const tauRl = l / r;
    const vCharging = tauRc > 0 ? v0 * (1 - Math.exp(-t / tauRc)) : v0;
    const vDischarging = tauRc > 0 ? v0 * Math.exp(-t / tauRc) : 0;

    return {
      tauRc: tauRc.toFixed(4),
      tauRlMs: (tauRl * 1000).toFixed(4),
      vCharging: vCharging.toFixed(3),
      vDischarging: vDischarging.toFixed(3),
    };
  }, [rOhm, cUf, lMh, vSource, timeSec]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          RC &amp; RL Time Constant (<span className="font-mono">τ</span>) Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Compute RC Time Constant (<span className="font-mono">τ = RC</span>), RL Time Constant (<span className="font-mono">L/R</span>), and Capacitor Charging/Discharging Voltage at time <span className="font-mono">t</span>.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Timer className="h-4 w-4 text-primary" />
            Circuit Parameters
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-3 md:grid-cols-5">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Resistance R (Ω)</label>
              <Input type="number" min={0.01} value={rOhm} onChange={(e) => setROhm(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Capacitance C (µF)</label>
              <Input type="number" min={0} value={cUf} onChange={(e) => setCUf(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Inductance L (mH)</label>
              <Input type="number" min={0} value={lMh} onChange={(e) => setLMh(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Supply V₀ (V)</label>
              <Input type="number" step="any" value={vSource} onChange={(e) => setVSource(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Time t (s)</label>
              <Input type="number" step="any" min={0} value={timeSec} onChange={(e) => setTimeSec(e.target.value)} />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-4">
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">RC Time Constant (τ = RC)</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">{result.tauRc} s</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">RL Time Constant (L/R)</div>
              <div className="mt-1 text-2xl font-extrabold text-foreground">{result.tauRlMs} ms</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Charging V(t)</div>
              <div className="mt-1 text-2xl font-extrabold text-foreground">{result.vCharging} V</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Discharging V(t)</div>
              <div className="mt-1 text-2xl font-extrabold text-foreground">{result.vDischarging} V</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="rc-rl-time-constant"
        title="How to Use the RC & RL Time Constant Calculator"
        steps={[
          "Enter Resistance R (Ω), Capacitance C (µF), and Inductance L (mH).",
          "Enter Supply Voltage V₀ and Elapsed Time t (seconds).",
          "Read τ_RC, τ_RL, Charging Voltage, and Discharging Voltage.",
        ]}
        faqs={[
          {
            question: "How much does a capacitor charge in 1 time constant (t = τ)?",
            answer: "In 1τ, a capacitor charges to 63.2% of V₀; in 5τ, it is > 99.3% charged.",
          },
          {
            question: "What is the unit of R × C?",
            answer: "Ohms × Farads equals Seconds.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/capacitor-coulomb-calculator", label: "Capacitor & Coulomb's Law" },
          { href: "/tools/ac-circuit-calculator", label: "AC Circuit & RLC Resonance" },
          { href: "/tools/timer-555-calculator", label: "555 Timer IC Calculator" },
        ]}
      />
    </div>
  );
}
