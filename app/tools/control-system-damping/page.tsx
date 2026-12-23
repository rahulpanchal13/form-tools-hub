"use client";

import { useMemo, useState } from "react";
import { Activity } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function ControlSystemDampingPage() {
  const [zetaText, setZetaText] = useState("0.5");
  const [wnText, setWnText] = useState("4");

  const res = useMemo(() => {
    const z = Math.max(0, parseFloat(zetaText) || 0);
    const wn = Math.max(0.01, parseFloat(wnText) || 1);

    let regime = "Underdamped (0 < ζ < 1)";
    if (z === 0) regime = "Undamped (ζ = 0)";
    else if (z === 1) regime = "Critically Damped (ζ = 1)";
    else if (z > 1) regime = "Overdamped (ζ > 1)";

    const under = z > 0 && z < 1;
    const wd = under ? wn * Math.sqrt(1 - z * z) : 0;
    const mp = under ? Math.exp((-Math.PI * z) / Math.sqrt(1 - z * z)) * 100 : 0;
    const tp = under ? Math.PI / wd : 0;
    const ts2 = z > 0 ? 4 / (z * wn) : Infinity;

    return {
      regime,
      wd: under ? wd.toFixed(3) : "—",
      mp: under ? mp.toFixed(2) : z === 0 ? "100.00" : "0.00",
      tp: under ? tp.toFixed(3) : "—",
      ts2: Number.isFinite(ts2) ? ts2.toFixed(3) : "∞",
    };
  }, [zetaText, wnText]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Control Systems 2nd-Order Damping &amp; Overshoot
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Compute Step Response metrics (<span className="font-mono">%Mₚ, Tₚ, Tₛ, ω_d</span>) from <span className="font-mono">ζ</span> and <span className="font-mono">ωₙ</span>.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Activity className="h-4 w-4 text-primary" />
              System Parameters
            </CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">Damping Ratio ζ</label>
              <Input type="number" min={0} step="0.05" value={zetaText} onChange={(e) => setZetaText(e.target.value)} />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">Natural Freq ωₙ (rad/s)</label>
              <Input type="number" min={0.1} step="0.5" value={wnText} onChange={(e) => setWnText(e.target.value)} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">{res.regime}</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-3 text-sm">
            <div className="rounded-xl border border-border bg-primary/10 p-3">
              <div className="text-xs text-muted-foreground">% Overshoot (Mₚ)</div>
              <div className="text-xl font-extrabold text-primary">{res.mp}%</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-3">
              <div className="text-xs text-muted-foreground">Settling Time (2% Tₛ)</div>
              <div className="text-xl font-extrabold text-foreground">{res.ts2} s</div>
            </div>
            <div className="rounded-lg border border-border bg-muted/30 p-3">
              <div className="text-xs text-muted-foreground">Peak Time (Tₚ)</div>
              <div className="font-bold">{res.tp} s</div>
            </div>
            <div className="rounded-lg border border-border bg-muted/30 p-3">
              <div className="text-xs text-muted-foreground">Damped Freq (ω_d)</div>
              <div className="font-bold">{res.wd} rad/s</div>
            </div>
          </CardContent>
        </Card>
      </div>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="control-system-damping"
        title="How 2nd-Order Step Response Metrics Work"
        steps={[
          "Enter Damping Ratio ζ and Natural Frequency ωₙ (rad/s).",
          "Inspect regime classification, % Overshoot, Peak Time, and 2% Settling Time (4/ζωₙ).",
        ]}
        faqs={[
          {
            question: "Which ζ gives fastest response without overshoot?",
            answer: "Critically damped (ζ = 1) gives fastest settling with zero overshoot.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/rlc-resonance-calculator", label: "RLC Series Resonance & Q-Factor" },
          { href: "/tools/eigenvalue-matrix-calculator", label: "2×2 Matrix Eigenvalues" },
        ]}
      />
    </div>
  );
}
