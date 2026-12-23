"use client";

import { useMemo, useState } from "react";
import { Percent } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

function nCr(n: number, r: number): number {
  if (r < 0 || r > n) return 0;
  if (r === 0 || r === n) return 1;
  const k = Math.min(r, n - r);
  let res = 1;
  for (let i = 1; i <= k; i++) {
    res = (res * (n - k + i)) / i;
  }
  return res;
}

export default function BinomialProbabilityCalculatorPage() {
  const [nVal, setNVal] = useState("10");
  const [kVal, setKVal] = useState("4");
  const [pVal, setPVal] = useState("0.5");

  const result = useMemo(() => {
    const n = Math.min(100, Math.max(1, parseInt(nVal, 10) || 1));
    const k = Math.min(n, Math.max(0, parseInt(kVal, 10) || 0));
    const p = Math.min(1, Math.max(0, parseFloat(pVal) || 0));
    const q = 1 - p;

    const pmf = (r: number) => nCr(n, r) * Math.pow(p, r) * Math.pow(q, n - r);
    const exact = pmf(k);

    let atMost = 0;
    for (let i = 0; i <= k; i++) {
      atMost += pmf(i);
    }
    const atLeast = Math.max(0, 1 - atMost + exact);
    const mean = n * p;
    const variance = n * p * q;
    const sd = Math.sqrt(variance);

    return {
      n,
      k,
      exact: exact.toFixed(6),
      exactPct: (exact * 100).toFixed(2),
      atMost: atMost.toFixed(6),
      atLeast: atLeast.toFixed(6),
      mean: mean.toFixed(3),
      variance: variance.toFixed(3),
      sd: sd.toFixed(3),
    };
  }, [nVal, kVal, pVal]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Binomial Probability P(X = k) Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Compute <span className="font-mono">P(X = k)</span>, cumulative <span className="font-mono">P(X ≤ k)</span>, <span className="font-mono">P(X ≥ k)</span>, Mean, and Standard Deviation.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Percent className="h-4 w-4 text-primary" />
              Distribution Parameters
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-3 gap-3">
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">Trials (n)</label>
                <Input type="number" min={1} max={100} value={nVal} onChange={(e) => setNVal(e.target.value)} />
              </div>
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">Successes (k)</label>
                <Input type="number" min={0} max={100} value={kVal} onChange={(e) => setKVal(e.target.value)} />
              </div>
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">Prob. (p)</label>
                <Input type="number" min={0} max={1} step="0.05" value={pVal} onChange={(e) => setPVal(e.target.value)} />
              </div>
            </div>
            <div className="rounded-lg border border-border bg-muted/30 p-3 text-xs text-muted-foreground">
              Formula: P(X = k) = ⁿCₖ · pᵏ · (1 − p)ⁿ⁻ᵏ
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Probability &amp; Moments</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Exact Probability P(X = {result.k})</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">
                {result.exact} <span className="text-sm font-medium">({result.exactPct}%)</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-lg border border-border bg-muted/30 p-3">
                <div className="text-xs text-muted-foreground">Cumulative P(X ≤ {result.k})</div>
                <div className="font-bold text-foreground">{result.atMost}</div>
              </div>
              <div className="rounded-lg border border-border bg-muted/30 p-3">
                <div className="text-xs text-muted-foreground">Upper Tail P(X ≥ {result.k})</div>
                <div className="font-bold text-foreground">{result.atLeast}</div>
              </div>
              <div className="rounded-lg border border-border bg-muted/30 p-3">
                <div className="text-xs text-muted-foreground">Mean (np)</div>
                <div className="font-bold text-foreground">{result.mean}</div>
              </div>
              <div className="rounded-lg border border-border bg-muted/30 p-3">
                <div className="text-xs text-muted-foreground">Variance / SD</div>
                <div className="font-bold text-foreground">
                  {result.variance} / {result.sd}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="binomial-probability-calculator"
        title="How to Use the Binomial Probability Calculator"
        steps={[
          "Enter total independent trials n (1 to 100), target successes k, and single-trial success probability p.",
          "Inspect exact P(X = k), cumulative P(X ≤ k), and mean/variance immediately.",
        ]}
        faqs={[
          {
            question: "When does a Binomial Distribution apply?",
            answer: "When there are n fixed independent trials, each with two outcomes (success/failure) and constant success probability p.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/statistics-calculator", label: "Mean, Median & Std Dev Calculator" },
          { href: "/tools/numerical-integration-calculator", label: "Trapezoidal & Simpson's 1/3 Rule" },
        ]}
      />
    </div>
  );
}
