"use client";

import { useMemo, useState } from "react";
import { TrendingUp } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function LinearRegressionCalculatorPage() {
  const [xText, setXText] = useState("1, 2, 3, 4, 5");
  const [yText, setYText] = useState("2.1, 3.9, 6.2, 7.8, 10.1");

  const result = useMemo(() => {
    const xs = xText.split(/[\s,]+/).map(Number).filter((v) => !Number.isNaN(v));
    const ys = yText.split(/[\s,]+/).map(Number).filter((v) => !Number.isNaN(v));
    const n = Math.min(xs.length, ys.length);
    if (n < 2) {
      return { valid: false, n, m: "—", c: "—", r: "—", r2: "—" };
    }

    let sumX = 0, sumY = 0, sumXY = 0, sumX2 = 0, sumY2 = 0;
    for (let i = 0; i < n; i++) {
      sumX += xs[i];
      sumY += ys[i];
      sumXY += xs[i] * ys[i];
      sumX2 += xs[i] * xs[i];
      sumY2 += ys[i] * ys[i];
    }

    const denomX = n * sumX2 - sumX * sumX;
    const denomY = n * sumY2 - sumY * sumY;
    const num = n * sumXY - sumX * sumY;

    const m = denomX !== 0 ? num / denomX : 0;
    const c = (sumY - m * sumX) / n;
    const rDenom = Math.sqrt(Math.max(0, denomX * denomY));
    const r = rDenom > 0 ? num / rDenom : 0;

    return {
      valid: true,
      n,
      m: m.toFixed(4),
      c: c.toFixed(4),
      r: r.toFixed(4),
      r2: (r * r).toFixed(4),
    };
  }, [xText, yText]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Linear Regression &amp; Correlation (r) Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Find the Least-Squares Best-Fit Line (<span className="font-mono">y = mx + c</span>), Pearson <span className="font-mono">r</span>, and <span className="font-mono">R²</span>.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <TrendingUp className="h-4 w-4 text-primary" />
              Paired Data (n = {result.n})
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">X Values (comma/space separated)</label>
              <Input value={xText} onChange={(e) => setXText(e.target.value)} />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">Y Values (comma/space separated)</label>
              <Input value={yText} onChange={(e) => setYText(e.target.value)} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Regression Equation &amp; Fit</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Best-Fit Line</div>
              <div className="mt-1 font-mono text-xl font-extrabold text-primary">
                y = {result.m}x + ({result.c})
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-lg border border-border bg-muted/30 p-3">
                <div className="text-xs text-muted-foreground">Correlation (r)</div>
                <div className="font-bold text-foreground">{result.r}</div>
              </div>
              <div className="rounded-lg border border-border bg-muted/30 p-3">
                <div className="text-xs text-muted-foreground">R² (Goodness of Fit)</div>
                <div className="font-bold text-foreground">{result.r2}</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="linear-regression-calculator"
        title="How to Compute Linear Regression & Pearson r"
        steps={[
          "Enter matching lists of X and Y observations separated by commas or spaces.",
          "Read slope m, intercept c, correlation coefficient r, and coefficient of determination R².",
        ]}
        faqs={[
          {
            question: "What does R² close to 1 indicate?",
            answer: "An R² near 1.0 means the linear model explains nearly all variance in Y.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/statistics-calculator", label: "Mean, Median & Std Dev Calculator" },
          { href: "/tools/zscore-calculator", label: "Z-Score & Normal Percentile" },
        ]}
      />
    </div>
  );
}
