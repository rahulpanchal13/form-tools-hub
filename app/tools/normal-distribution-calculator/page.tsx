"use client";

import { useMemo, useState } from "react";
import { Activity } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

// Abramowitz & Stegun 7.1.26 erf approximation
function erfApprox(x: number): number {
  const sign = x < 0 ? -1 : 1;
  const ax = Math.abs(x);
  const t = 1 / (1 + 0.3275911 * ax);
  const y =
    1 -
    (((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t +
      0.254829592) *
      t) *
      Math.exp(-ax * ax);
  return sign * y;
}

function normalCdf(z: number): number {
  return 0.5 * (1 + erfApprox(z / Math.SQRT2));
}

export default function NormalDistributionCalculatorPage() {
  const [xVal, setXVal] = useState("78");
  const [meanVal, setMeanVal] = useState("70");
  const [sdVal, setSdVal] = useState("5");

  const result = useMemo(() => {
    const x = parseFloat(xVal) || 0;
    const mu = parseFloat(meanVal) || 0;
    const sigma = Math.max(1e-6, parseFloat(sdVal) || 1);

    const z = (x - mu) / sigma;
    const cdf = normalCdf(z);
    const upper = 1 - cdf;
    const twoTail = 2 * Math.min(cdf, upper);

    return {
      z: z.toFixed(4),
      cdf: cdf.toFixed(5),
      cdfPct: (cdf * 100).toFixed(2),
      upper: upper.toFixed(5),
      upperPct: (upper * 100).toFixed(2),
      twoTail: twoTail.toFixed(5),
    };
  }, [xVal, meanVal, sdVal]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Normal Distribution &amp; Z-Table Area Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Compute <span className="font-mono">Z = (x − μ)/σ</span> and cumulative Gaussian probabilities <span className="font-mono">P(Z ≤ z)</span>.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Activity className="h-4 w-4 text-primary" />
              Distribution Inputs
            </CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-3 gap-3">
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">Value (x)</label>
              <Input type="number" step="0.5" value={xVal} onChange={(e) => setXVal(e.target.value)} />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">Mean (μ)</label>
              <Input type="number" step="0.5" value={meanVal} onChange={(e) => setMeanVal(e.target.value)} />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">Std Dev (σ)</label>
              <Input type="number" min={0.01} step="0.5" value={sdVal} onChange={(e) => setSdVal(e.target.value)} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Z-Score &amp; Curve Areas</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Standard Score (Z)</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">{result.z}</div>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-lg border border-border bg-muted/30 p-3">
                <div className="text-xs text-muted-foreground">Left Area P(X ≤ x)</div>
                <div className="font-bold text-foreground">
                  {result.cdf} ({result.cdfPct}%)
                </div>
              </div>
              <div className="rounded-lg border border-border bg-muted/30 p-3">
                <div className="text-xs text-muted-foreground">Right Area P(X &gt; x)</div>
                <div className="font-bold text-foreground">
                  {result.upper} ({result.upperPct}%)
                </div>
              </div>
              <div className="col-span-2 rounded-lg border border-border bg-muted/30 p-3">
                <div className="text-xs text-muted-foreground">Two-Tailed Area P(|Z| ≥ |z|)</div>
                <div className="font-bold text-foreground">{result.twoTail}</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="normal-distribution-calculator"
        title="How to Find Normal Distribution Area Without a Z-Table"
        steps={[
          "Enter observation x, population mean μ, and standard deviation σ.",
          "Read the exact Z-score, left-tail cumulative area, right-tail area, and two-tailed p-value.",
        ]}
        faqs={[
          {
            question: "What percentage of data lies within ±1σ and ±2σ?",
            answer: "Roughly 68.27% within ±1σ and 95.45% within ±2σ.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/zscore-calculator", label: "Z-Score & Outlier Checker" },
          { href: "/tools/poisson-distribution-calculator", label: "Poisson Distribution Calculator" },
        ]}
      />
    </div>
  );
}
