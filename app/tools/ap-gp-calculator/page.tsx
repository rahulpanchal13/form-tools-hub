"use client";

import { useMemo, useState } from "react";
import { Sigma } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

type Mode = "ap" | "gp";

export default function ApGpCalculatorPage() {
  const [mode, setMode] = useState<Mode>("ap");
  const [firstA, setFirstA] = useState("2");
  const [stepDOrR, setStepDOrR] = useState("3");
  const [termsN, setTermsN] = useState("10");

  const result = useMemo(() => {
    const a = parseFloat(firstA) || 0;
    const dOrR = parseFloat(stepDOrR) || 0;
    const n = Math.max(1, parseInt(termsN, 10) || 1);

    if (mode === "ap") {
      const nth = a + (n - 1) * dOrR;
      const sum = (n / 2) * (2 * a + (n - 1) * dOrR);
      return {
        nth: nth.toFixed(3),
        sum: sum.toFixed(3),
        extraLabel: "Middle / Mean Term",
        extraVal: ((a + nth) / 2).toFixed(3),
      };
    }

    const nth = a * Math.pow(dOrR, n - 1);
    const sum =
      Math.abs(dOrR - 1) < 1e-9
        ? a * n
        : (a * (Math.pow(dOrR, n) - 1)) / (dOrR - 1);
    const infSum = Math.abs(dOrR) < 1 ? (a / (1 - dOrR)).toFixed(4) : "Diverges (|r| ≥ 1)";

    return {
      nth: nth > 1e8 ? nth.toExponential(3) : nth.toFixed(3),
      sum: sum > 1e8 ? sum.toExponential(3) : sum.toFixed(3),
      extraLabel: "Infinite GP Sum S_∞",
      extraVal: infSum,
    };
  }, [mode, firstA, stepDOrR, termsN]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          AP &amp; GP Sequence Sum Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Calculate the <span className="font-mono">n</span>-th term (<span className="font-mono">aₙ</span>), Sum of <span className="font-mono">n</span> terms (<span className="font-mono">Sₙ</span>), and Infinite GP sum for Class 11 Maths &amp; Aptitude.
        </p>
      </div>

      <div className="flex gap-2">
        <Button type="button" variant={mode === "ap" ? "default" : "outline"} onClick={() => setMode("ap")}>
          Arithmetic Progression (AP)
        </Button>
        <Button type="button" variant={mode === "gp" ? "default" : "outline"} onClick={() => setMode("gp")}>
          Geometric Progression (GP)
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Sigma className="h-4 w-4 text-primary" />
            Sequence Parameters
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">First Term (a)</label>
              <Input type="number" step="any" value={firstA} onChange={(e) => setFirstA(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">
                {mode === "ap" ? "Common Difference (d)" : "Common Ratio (r)"}
              </label>
              <Input type="number" step="any" value={stepDOrR} onChange={(e) => setStepDOrR(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Number of Terms (n)</label>
              <Input type="number" min={1} value={termsN} onChange={(e) => setTermsN(e.target.value)} />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">n-th Term (aₙ)</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">{result.nth}</div>
            </div>
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Sum of {termsN} Terms (Sₙ)</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">{result.sum}</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">{result.extraLabel}</div>
              <div className="mt-1 text-lg font-extrabold text-foreground">{result.extraVal}</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="ap-gp-calculator"
        title="How to Use the AP & GP Calculator"
        steps={[
          "Select Arithmetic Progression (AP) or Geometric Progression (GP).",
          "Enter First Term a, Difference d (or Ratio r), and Term Count n.",
          "Read n-th term, Sum Sₙ, and Infinite GP Sum.",
        ]}
        faqs={[
          { question: "When does an Infinite GP converge?", answer: "Only when |r| < 1, giving S_∞ = a / (1 − r)." },
        ]}
        relatedLinks={[
          { href: "/tools/equation-solver", label: "Quadratic Equation Solver" },
          { href: "/tools/aptitude-calculator", label: "Aptitude Speed & Work" },
        ]}
      />
    </div>
  );
}
