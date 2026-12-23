"use client";

import { useMemo, useState } from "react";
import { Sigma } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function NumericalIntegrationCalculatorPage() {
  const [stepH, setStepH] = useState("0.2");
  const [yList, setYList] = useState("1, 0.9615, 0.8621, 0.7353, 0.6098, 0.5");

  const result = useMemo(() => {
    const h = Math.max(0, parseFloat(stepH) || 0);
    const ys = yList
      .split(/[\s,]+/)
      .map((s) => parseFloat(s))
      .filter((v) => !Number.isNaN(v));

    if (ys.length < 2) {
      return {
        count: ys.length,
        intervals: 0,
        trap: "—",
        simpson: "Need ≥ 2 points",
        simpsonValid: false,
      };
    }

    const n = ys.length - 1;
    // Trapezoidal: (h/2) * [y0 + yn + 2*(y1 + ... + y_{n-1})]
    let midSum = 0;
    for (let i = 1; i < n; i++) midSum += ys[i];
    const trapVal = (h / 2) * (ys[0] + ys[n] + 2 * midSum);

    // Simpson's 1/3 requires even number of intervals n (odd number of points)
    const simpsonValid = n % 2 === 0;
    let simpsonStr = "Requires even intervals (odd y-points)";
    if (simpsonValid) {
      let oddSum = 0;
      let evenSum = 0;
      for (let i = 1; i < n; i++) {
        if (i % 2 === 1) oddSum += ys[i];
        else evenSum += ys[i];
      }
      const simpVal = (h / 3) * (ys[0] + ys[n] + 4 * oddSum + 2 * evenSum);
      simpsonStr = simpVal.toFixed(6);
    }

    return {
      count: ys.length,
      intervals: n,
      trap: trapVal.toFixed(6),
      simpson: simpsonStr,
      simpsonValid,
    };
  }, [stepH, yList]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Numerical Integration (Trapezoidal &amp; Simpson&apos;s 1/3)
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Approximate definite integrals <span className="font-mono">∫y dx</span> from equally spaced ordinates <span className="font-mono">y₀, y₁, ..., yₙ</span>.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Sigma className="h-4 w-4 text-primary" />
              Tabulated Ordinates
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">Step Size (h = Δx)</label>
              <Input type="number" step="0.05" min={0} value={stepH} onChange={(e) => setStepH(e.target.value)} />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">
                y-values (comma or space separated)
              </label>
              <Input value={yList} onChange={(e) => setYList(e.target.value)} />
              <div className="text-[11px] text-muted-foreground">
                Points: {result.count} | Sub-intervals (n): {result.intervals}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Integral Approximations</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Trapezoidal Rule</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">{result.trap}</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Simpson&apos;s 1/3 Rule</div>
              <div
                className={`mt-1 font-extrabold ${
                  result.simpsonValid ? "text-2xl text-foreground" : "text-sm text-amber-600 dark:text-amber-400"
                }`}
              >
                {result.simpson}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="numerical-integration-calculator"
        title="How to Apply Trapezoidal & Simpson's 1/3 Rule"
        steps={[
          "Enter the uniform step size h = (b − a)/n and list the tabulated ordinates y₀, y₁, ..., yₙ.",
          "Note that Simpson's 1/3 rule requires an even number of intervals n (odd number of y-values).",
        ]}
        faqs={[
          {
            question: "Which rule is more accurate for smooth curves?",
            answer: "Simpson's 1/3 rule fits parabolic arcs and generally achieves O(h⁴) accuracy compared to O(h²) for the Trapezoidal rule.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/binomial-probability-calculator", label: "Binomial Probability Calculator" },
          { href: "/tools/matrix-determinant-calculator", label: "Matrix & Determinant Solver" },
        ]}
      />
    </div>
  );
}
