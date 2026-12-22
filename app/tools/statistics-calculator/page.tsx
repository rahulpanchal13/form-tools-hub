"use client";

import { useMemo, useState } from "react";
import { BarChart3 } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function StatisticsCalculatorPage() {
  const [rawInput, setRawInput] = useState("12, 15, 18, 22, 22, 25, 30");

  const stats = useMemo(() => {
    const nums = rawInput
      .split(/[\s,;]+/)
      .map((s) => Number(s.trim()))
      .filter((n) => !Number.isNaN(n) && rawInput.trim() !== "");

    if (nums.length === 0) return null;

    const sorted = [...nums].sort((a, b) => a - b);
    const n = sorted.length;
    const sum = sorted.reduce((acc, v) => acc + v, 0);
    const mean = sum / n;

    const median =
      n % 2 === 1
        ? sorted[(n - 1) / 2]
        : (sorted[n / 2 - 1] + sorted[n / 2]) / 2;

    const freq = new Map<number, number>();
    let maxFreq = 0;
    for (const v of sorted) {
      const f = (freq.get(v) || 0) + 1;
      freq.set(v, f);
      if (f > maxFreq) maxFreq = f;
    }
    const modes =
      maxFreq > 1
        ? Array.from(freq.entries())
            .filter(([, f]) => f === maxFreq)
            .map(([k]) => k)
        : [];

    const sqDiffSum = sorted.reduce((acc, v) => acc + Math.pow(v - mean, 2), 0);
    const popVariance = sqDiffSum / n;
    const popStdDev = Math.sqrt(popVariance);
    const sampleStdDev = n > 1 ? Math.sqrt(sqDiffSum / (n - 1)) : 0;

    return {
      count: n,
      sum,
      mean,
      median,
      modeText: modes.length > 0 ? modes.join(", ") : "No repeated mode",
      min: sorted[0],
      max: sorted[n - 1],
      range: sorted[n - 1] - sorted[0],
      popVariance,
      popStdDev,
      sampleStdDev,
    };
  }, [rawInput]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Mean, Median, Mode &amp; Standard Deviation Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Paste comma or space-separated numbers to calculate Mean, Median, Mode,
          Range, Variance, and Standard Deviation instantly.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <BarChart3 className="h-4 w-4 text-primary" />
            Enter Dataset Numbers
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="stat-input">
              Numbers (separated by comma, space, or new line)
            </Label>
            <Textarea
              id="stat-input"
              rows={3}
              value={rawInput}
              onChange={(e) => setRawInput(e.target.value)}
              placeholder="e.g. 10, 20, 20, 30, 40"
              className="font-mono text-sm"
            />
          </div>

          {stats && (
            <div className="grid gap-3 sm:grid-cols-3">
              {[
                { label: "Mean (Average)", val: stats.mean.toFixed(4) },
                { label: "Median", val: stats.median.toFixed(4) },
                { label: "Mode", val: stats.modeText },
                { label: "Std. Dev (Population σ)", val: stats.popStdDev.toFixed(4) },
                { label: "Std. Dev (Sample s)", val: stats.sampleStdDev.toFixed(4) },
                { label: "Variance (σ²)", val: stats.popVariance.toFixed(4) },
                { label: "Count (N)", val: String(stats.count) },
                { label: "Sum", val: String(Number(stats.sum.toFixed(4))) },
                {
                  label: "Range (Max - Min)",
                  val: `${Number(stats.range.toFixed(4))} (${stats.min}–${stats.max})`,
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-lg border border-border bg-muted/30 p-3"
                >
                  <div className="text-xs text-muted-foreground">{item.label}</div>
                  <div className="mt-1 text-base font-bold text-foreground">
                    {item.val}
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="statistics-calculator"
        title="How to Calculate Mean, Median, Mode & Standard Deviation"
        steps={[
          "Enter or paste your numbers separated by commas or spaces.",
          "Instantly view Mean, Median, Mode, Count, Sum, and Range.",
          "Check both Population (σ) and Sample (s) Standard Deviation plus Variance.",
        ]}
        faqs={[
          {
            question: "What is the difference between Population and Sample Std. Dev?",
            answer:
              "Population divides by N, while Sample divides by (N - 1) for unbiased estimation from a sample.",
          },
          {
            question: "Can I paste numbers directly from Excel or a table?",
            answer:
              "Yes, spaces, commas, semicolons, and newlines are all supported automatically.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/equation-solver", label: "Equation Solver" },
          { href: "/tools/unit-converter", label: "Science Unit Converter" },
          { href: "/tools/percentage-cgpa", label: "Percentage & CGPA Calc" },
        ]}
      />
    </div>
  );
}
