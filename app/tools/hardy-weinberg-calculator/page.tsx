"use client";

import { useMemo, useState } from "react";
import { Dna } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function HardyWeinbergCalculatorPage() {
  const [pFreq, setPFreq] = useState("0.7");
  const [popSize, setPopSize] = useState("1000");

  const result = useMemo(() => {
    const p = Math.min(1, Math.max(0, parseFloat(pFreq) || 0));
    const q = 1 - p;
    const pop = Math.max(1, parseInt(popSize, 10) || 1000);

    const pp = p * p;
    const twoPq = 2 * p * q;
    const qq = q * q;

    return {
      q: q.toFixed(3),
      ppPct: (pp * 100).toFixed(1),
      twoPqPct: (twoPq * 100).toFixed(1),
      qqPct: (qq * 100).toFixed(1),
      ppCount: Math.round(pp * pop),
      twoPqCount: Math.round(twoPq * pop),
      qqCount: Math.round(qq * pop),
    };
  }, [pFreq, popSize]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Hardy-Weinberg Equilibrium (NEET Biology) Calc
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Solve <span className="font-mono">p + q = 1</span> and <span className="font-mono">p² + 2pq + q² = 1</span> for Homozygous Dominant, Heterozygous Carrier, and Recessive frequencies.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Dna className="h-4 w-4 text-primary" />
            Population &amp; Allele Inputs
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">
                Dominant Allele Frequency p (0 to 1)
              </label>
              <Input type="number" step="0.01" min={0} max={1} value={pFreq} onChange={(e) => setPFreq(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Population Size (N)</label>
              <Input type="number" min={1} value={popSize} onChange={(e) => setPopSize(e.target.value)} />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-4">
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Recessive Allele (q = 1−p)</div>
              <div className="mt-1 text-2xl font-extrabold text-foreground">{result.q}</div>
            </div>
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Dominant AA (p²)</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">{result.ppPct}%</div>
              <div className="text-xs text-muted-foreground">{result.ppCount} individuals</div>
            </div>
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Carrier Aa (2pq)</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">{result.twoPqPct}%</div>
              <div className="text-xs text-muted-foreground">{result.twoPqCount} individuals</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Recessive aa (q²)</div>
              <div className="mt-1 text-2xl font-extrabold text-foreground">{result.qqPct}%</div>
              <div className="text-xs text-muted-foreground">{result.qqCount} individuals</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="hardy-weinberg-calculator"
        title="How to Use the Hardy-Weinberg Calculator"
        steps={[
          "Enter Dominant Allele Frequency p (between 0 and 1) and Population Size N.",
          "Read Recessive Allele q and exact percentages/counts for AA (p²), Aa (2pq), and aa (q²).",
        ]}
        faqs={[
          {
            question: "What does 2pq represent?",
            answer: "2pq represents the frequency of heterozygous individuals (carriers) in the population.",
          },
          {
            question: "If 16% of a population shows the recessive trait (aa), what is q?",
            answer: "q² = 0.16, so q = √0.16 = 0.40 and p = 1 − 0.40 = 0.60.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/statistics-calculator", label: "Mean & Std Dev Calculator" },
          { href: "/tools/percentage-change", label: "Percentage Change Calc" },
          { href: "/tools/exam-countdown", label: "Exam Countdown & Syllabus" },
        ]}
      />
    </div>
  );
}
