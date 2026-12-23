"use client";

import { useMemo, useState } from "react";
import { Calculator } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function NegativeMarkingCalculatorPage() {
  const [correct, setCorrect] = useState("62");
  const [wrong, setWrong] = useState("14");
  const [unattempted, setUnattempted] = useState("14");
  const [posMark, setPosMark] = useState("4");
  const [negMark, setNegMark] = useState("1");

  const applyPreset = (p: string, n: string) => {
    setPosMark(p);
    setNegMark(n);
  };

  const result = useMemo(() => {
    const c = Math.max(0, parseInt(correct, 10) || 0);
    const w = Math.max(0, parseInt(wrong, 10) || 0);
    const u = Math.max(0, parseInt(unattempted, 10) || 0);
    const p = Math.max(0, parseFloat(posMark) || 0);
    const n = Math.max(0, parseFloat(negMark) || 0);

    const totalQ = c + w + u;
    const attempted = c + w;
    const maxMarks = totalQ * p;
    const positiveScore = c * p;
    const negativeDeduction = w * n;
    const netScore = positiveScore - negativeDeduction;
    const accuracy = attempted > 0 ? (c / attempted) * 100 : 0;
    const pctScore = maxMarks > 0 ? (netScore / maxMarks) * 100 : 0;

    return {
      totalQ,
      attempted,
      maxMarks: maxMarks.toFixed(1),
      positiveScore: positiveScore.toFixed(2),
      negativeDeduction: negativeDeduction.toFixed(2),
      netScore: netScore.toFixed(2),
      accuracy: accuracy.toFixed(1),
      pctScore: pctScore.toFixed(1),
    };
  }, [correct, wrong, unattempted, posMark, negMark]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Competitive Exam Negative Marking Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Check your exact Net Score, Negative Marks Lost, and Accuracy % for JEE, NEET, GPSC, SSC, and UPSC mock tests.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        <Button type="button" variant="outline" size="sm" onClick={() => applyPreset("4", "1")}>
          JEE / NEET (+4 / -1)
        </Button>
        <Button type="button" variant="outline" size="sm" onClick={() => applyPreset("1", "0.25")}>
          SSC / Bank (+1 / -0.25)
        </Button>
        <Button type="button" variant="outline" size="sm" onClick={() => applyPreset("2", "0.66")}>
          UPSC Prelims (+2 / -0.66)
        </Button>
        <Button type="button" variant="outline" size="sm" onClick={() => applyPreset("1", "0.33")}>
          GPSC (+1 / -0.33)
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Calculator className="h-4 w-4 text-primary" />
            Attempt &amp; Marking Scheme
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-5">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Correct</label>
              <Input type="number" min={0} value={correct} onChange={(e) => setCorrect(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Wrong</label>
              <Input type="number" min={0} value={wrong} onChange={(e) => setWrong(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Unattempted</label>
              <Input type="number" min={0} value={unattempted} onChange={(e) => setUnattempted(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">+Marks / Right</label>
              <Input type="number" step="any" min={0} value={posMark} onChange={(e) => setPosMark(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">-Marks / Wrong</label>
              <Input type="number" step="any" min={0} value={negMark} onChange={(e) => setNegMark(e.target.value)} />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-4">
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Net Score</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">
                {result.netScore} / {result.maxMarks}
              </div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Positive Marks</div>
              <div className="mt-1 text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">
                +{result.positiveScore}
              </div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Negative Lost</div>
              <div className="mt-1 text-2xl font-extrabold text-destructive">
                -{result.negativeDeduction}
              </div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Accuracy %</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">
                {result.accuracy}%
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="negative-marking-calculator"
        title="How to Use the Negative Marking Calculator"
        steps={[
          "Click an exam preset (JEE/NEET, SSC, UPSC, GPSC) or enter custom +Marks and -Marks.",
          "Enter your Correct, Wrong, and Unattempted question counts.",
          "Review your Net Score, Negative Marks Lost, and Accuracy % immediately.",
        ]}
        faqs={[
          {
            question: "How is Accuracy % calculated?",
            answer: "Accuracy % = (Correct Answers / Total Attempted Questions) × 100.",
          },
          {
            question: "Does this support 1/3rd and 1/4th negative marking?",
            answer: "Yes, you can use 0.33, 0.25, 0.66, or any custom decimal deduction.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/omr-grader", label: "OMR Sheet Grader" },
          { href: "/tools/rank-estimator", label: "Rank & Percentile Estimator" },
          { href: "/tools/exam-countdown", label: "Exam Countdown & Syllabus" },
        ]}
      />
    </div>
  );
}
