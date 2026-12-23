"use client";

import { useMemo, useState } from "react";
import { BarChart3 } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

function poissonPmf(lambda: number, k: number): number {
  let term = Math.exp(-lambda);
  for (let i = 1; i <= k; i++) {
    term = (term * lambda) / i;
  }
  return term;
}

export default function PoissonDistributionCalculatorPage() {
  const [lambdaText, setLambdaText] = useState("3.5");
  const [kText, setKText] = useState("4");

  const result = useMemo(() => {
    const lambda = Math.max(0.01, Math.min(100, parseFloat(lambdaText) || 1));
    const k = Math.max(0, Math.min(100, parseInt(kText, 10) || 0));

    const exact = poissonPmf(lambda, k);
    let atMost = 0;
    for (let i = 0; i <= k; i++) {
      atMost += poissonPmf(lambda, i);
    }
    const atLeast = Math.max(0, 1 - atMost + exact);

    return {
      k,
      exact: exact.toFixed(6),
      exactPct: (exact * 100).toFixed(2),
      atMost: atMost.toFixed(6),
      atLeast: atLeast.toFixed(6),
      mean: lambda.toFixed(2),
      sd: Math.sqrt(lambda).toFixed(3),
    };
  }, [lambdaText, kText]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Poisson Distribution P(X = k) Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Compute <span className="font-mono">P(X = k) = e⁻λ λᵏ / k!</span>, cumulative probabilities, Mean, and Standard Deviation.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <BarChart3 className="h-4 w-4 text-primary" />
              Rate &amp; Count Parameters
            </CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">Average Rate λ</label>
              <Input type="number" min={0.01} step="0.1" value={lambdaText} onChange={(e) => setLambdaText(e.target.value)} />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">Target Events k</label>
              <Input type="number" min={0} max={100} value={kText} onChange={(e) => setKText(e.target.value)} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Poisson Probabilities</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Exact P(X = {result.k})</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">
                {result.exact} <span className="text-sm font-medium">({result.exactPct}%)</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-lg border border-border bg-muted/30 p-3">
                <div className="text-xs text-muted-foreground">P(X ≤ {result.k})</div>
                <div className="font-bold text-foreground">{result.atMost}</div>
              </div>
              <div className="rounded-lg border border-border bg-muted/30 p-3">
                <div className="text-xs text-muted-foreground">P(X ≥ {result.k})</div>
                <div className="font-bold text-foreground">{result.atLeast}</div>
              </div>
              <div className="rounded-lg border border-border bg-muted/30 p-3">
                <div className="text-xs text-muted-foreground">Mean &amp; Variance</div>
                <div className="font-bold text-foreground">{result.mean}</div>
              </div>
              <div className="rounded-lg border border-border bg-muted/30 p-3">
                <div className="text-xs text-muted-foreground">Std Dev (√λ)</div>
                <div className="font-bold text-foreground">{result.sd}</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="poisson-distribution-calculator"
        title="How to Use the Poisson Distribution Calculator"
        steps={[
          "Enter the expected event rate λ (mean) and target count k.",
          "Inspect exact P(X = k), lower tail P(X ≤ k), and upper tail P(X ≥ k).",
        ]}
        faqs={[
          {
            question: "What is unique about Poisson Mean and Variance?",
            answer: "In a Poisson distribution, both Mean and Variance equal λ.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/binomial-probability-calculator", label: "Binomial Probability Calculator" },
          { href: "/tools/normal-distribution-calculator", label: "Normal Distribution Area Calculator" },
        ]}
      />
    </div>
  );
}
