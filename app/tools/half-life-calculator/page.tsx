"use client";

import { useMemo, useState } from "react";
import { Hourglass } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function HalfLifeCalculatorPage() {
  const [n0, setN0] = useState("100");
  const [halfLife, setHalfLife] = useState("8");
  const [elapsed, setElapsed] = useState("24");
  const [unit, setUnit] = useState("days");

  const result = useMemo(() => {
    const initial = Math.max(0, parseFloat(n0) || 0);
    const tHalf = Math.max(1e-9, parseFloat(halfLife) || 1);
    const t = Math.max(0, parseFloat(elapsed) || 0);

    const nHalfLives = t / tHalf;
    const remaining = initial * Math.pow(0.5, nHalfLives);
    const decayed = initial - remaining;
    const pctRemaining = initial > 0 ? (remaining / initial) * 100 : 0;
    const lambda = Math.LN2 / tHalf;
    const meanLife = 1 / lambda;

    return {
      nHalfLives: nHalfLives.toFixed(2),
      remaining: remaining < 0.001 && remaining > 0 ? remaining.toExponential(3) : remaining.toFixed(4),
      decayed: decayed.toFixed(4),
      pctRemaining: pctRemaining.toFixed(2),
      lambda: lambda.toFixed(5),
      meanLife: meanLife.toFixed(3),
    };
  }, [n0, halfLife, elapsed]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Half-Life &amp; First-Order Kinetics Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Solve radioactive decay and 1st-order chemical kinetics (<span className="font-mono">N = N₀ · (½)^(t/t½)</span>) for Class 12, JEE, and NEET.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Hourglass className="h-4 w-4 text-primary" />
            Decay &amp; Kinetics Inputs
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-4">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Initial Amount (N₀)</label>
              <Input type="number" step="any" min={0} value={n0} onChange={(e) => setN0(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Half-Life (t½)</label>
              <Input type="number" step="any" min={0.0001} value={halfLife} onChange={(e) => setHalfLife(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Elapsed Time (t)</label>
              <Input type="number" step="any" min={0} value={elapsed} onChange={(e) => setElapsed(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Time Unit</label>
              <Input value={unit} onChange={(e) => setUnit(e.target.value)} placeholder="days / min / yrs" />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Remaining Quantity (N)</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">{result.remaining}</div>
              <div className="text-xs text-muted-foreground">{result.pctRemaining}% remaining</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Decayed / Reacted (N₀ − N)</div>
              <div className="mt-1 text-2xl font-extrabold text-foreground">{result.decayed}</div>
              <div className="text-xs text-muted-foreground">{result.nHalfLives} half-lives elapsed</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Decay Constant (λ = 0.693/t½)</div>
              <div className="mt-1 text-xl font-extrabold text-foreground">
                {result.lambda} / {unit || "unit"}
              </div>
              <div className="text-xs text-muted-foreground">
                Mean Life τ = {result.meanLife} {unit}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="half-life-calculator"
        title="How to Use the Half-Life & First-Order Kinetics Calculator"
        steps={[
          "Enter the Initial Quantity N₀ (grams, nuclei, or % = 100).",
          "Enter the Half-Life t½ and Elapsed Time t in the same time unit (seconds, minutes, days, or years).",
          "Read the Remaining Quantity N, Decayed Amount, Rate/Decay Constant λ, and Mean Life τ.",
        ]}
        faqs={[
          {
            question: "How does decay constant λ relate to half-life t½?",
            answer: "λ = ln(2) / t½ ≈ 0.69315 / t½.",
          },
          {
            question: "Does this work for First-Order Chemical Reactions too?",
            answer:
              "Yes, 1st-order chemical kinetics follows the exact same exponential decay law [A] = [A]₀ e^(−kt).",
          },
        ]}
        relatedLinks={[
          { href: "/tools/chemistry-calculator", label: "Chemistry Molarity & pH" },
          { href: "/tools/periodic-lookup", label: "Periodic Table Lookup (1–36)" },
          { href: "/tools/scientific-notation", label: "Scientific Notation" },
        ]}
      />
    </div>
  );
}
