"use client";

import { useMemo, useState } from "react";
import { BarChart3 } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

// Abramowitz & Stegun erf approximation
function normalCdf(z: number): number {
  const t = 1 / (1 + 0.2316419 * Math.abs(z));
  const d = 0.3989423 * Math.exp((-z * z) / 2);
  const prob =
    d *
    t *
    (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
  return z > 0 ? 1 - prob : prob;
}

export default function ZScoreCalculatorPage() {
  const [rawX, setRawX] = useState("85");
  const [meanMu, setMeanMu] = useState("70");
  const [stdSigma, setStdSigma] = useState("10");

  const result = useMemo(() => {
    const x = parseFloat(rawX) || 0;
    const mu = parseFloat(meanMu) || 0;
    const sigma = Math.max(1e-9, parseFloat(stdSigma) || 1);

    const z = (x - mu) / sigma;
    const cdf = normalCdf(z);
    const percentile = cdf * 100;

    return {
      z: z.toFixed(4),
      percentile: percentile.toFixed(2),
      abovePct: (100 - percentile).toFixed(2),
    };
  }, [rawX, meanMu, stdSigma]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Z-Score &amp; Normal Percentile Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Compute Standard Z-Score (<span className="font-mono">z = (x − μ)/σ</span>) and Cumulative Normal Distribution Percentile % for Statistics &amp; Data Science.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <BarChart3 className="h-4 w-4 text-primary" />
            Distribution Inputs
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Observed Value (x)</label>
              <Input type="number" step="any" value={rawX} onChange={(e) => setRawX(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Population Mean (μ)</label>
              <Input type="number" step="any" value={meanMu} onChange={(e) => setMeanMu(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Std Deviation (σ)</label>
              <Input type="number" step="any" min={0.0001} value={stdSigma} onChange={(e) => setStdSigma(e.target.value)} />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Z-Score (z)</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">{result.z}</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Percentile P(Z ≤ z)</div>
              <div className="mt-1 text-2xl font-extrabold text-foreground">{result.percentile}%</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Right Tail P(Z &gt; z)</div>
              <div className="mt-1 text-2xl font-extrabold text-foreground">{result.abovePct}%</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="zscore-calculator"
        title="How to Use the Z-Score & Percentile Calculator"
        steps={[
          "Enter your raw score x, Population Mean μ, and Standard Deviation σ.",
          "Read Z-Score, Cumulative Percentile P(Z ≤ z), and Upper Tail P(Z > z).",
        ]}
        faqs={[
          {
            question: "What does a Z-score of +1.5 mean?",
            answer: "Your value is 1.5 standard deviations above the mean (around the 93.3rd percentile).",
          },
          {
            question: "Need to compute Mean and Std Dev from raw numbers first?",
            answer: "Use our Mean & Std Dev Statistics Calculator.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/statistics-calculator", label: "Mean & Std Dev Calculator" },
          { href: "/tools/rank-estimator", label: "Rank & Percentile Estimator" },
          { href: "/tools/set-theory-calculator", label: "Set Operations (A ∪ B)" },
        ]}
      />
    </div>
  );
}
