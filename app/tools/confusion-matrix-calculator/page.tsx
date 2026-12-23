"use client";

import { useMemo, useState } from "react";
import { BarChart2 } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function ConfusionMatrixCalculatorPage() {
  const [tp, setTp] = useState("85");
  const [fp, setFp] = useState("10");
  const [fn, setFn] = useState("15");
  const [tn, setTn] = useState("90");

  const metrics = useMemo(() => {
    const vTp = Math.max(0, parseFloat(tp) || 0);
    const vFp = Math.max(0, parseFloat(fp) || 0);
    const vFn = Math.max(0, parseFloat(fn) || 0);
    const vTn = Math.max(0, parseFloat(tn) || 0);

    const total = vTp + vFp + vFn + vTn;
    const acc = total > 0 ? (vTp + vTn) / total : 0;
    const prec = vTp + vFp > 0 ? vTp / (vTp + vFp) : 0;
    const rec = vTp + vFn > 0 ? vTp / (vTp + vFn) : 0;
    const spec = vTn + vFp > 0 ? vTn / (vTn + vFp) : 0;
    const f1 = prec + rec > 0 ? (2 * prec * rec) / (prec + rec) : 0;

    return {
      acc: (acc * 100).toFixed(2),
      prec: (prec * 100).toFixed(2),
      rec: (rec * 100).toFixed(2),
      spec: (spec * 100).toFixed(2),
      f1: (f1 * 100).toFixed(2),
    };
  }, [tp, fp, fn, tn]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          ML Confusion Matrix &amp; F1-Score Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Enter TP, FP, FN, and TN counts to compute Accuracy, Precision, Recall, Specificity, and F1-Score.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <BarChart2 className="h-4 w-4 text-primary" />
              Confusion Matrix Counts
            </CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">True Positive (TP)</label>
              <Input type="number" min={0} value={tp} onChange={(e) => setTp(e.target.value)} />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">False Positive (FP)</label>
              <Input type="number" min={0} value={fp} onChange={(e) => setFp(e.target.value)} />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">False Negative (FN)</label>
              <Input type="number" min={0} value={fn} onChange={(e) => setFn(e.target.value)} />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">True Negative (TN)</label>
              <Input type="number" min={0} value={tn} onChange={(e) => setTn(e.target.value)} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Classification Metrics</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-3 text-sm">
            <div className="col-span-2 rounded-xl border border-border bg-primary/10 p-3">
              <div className="text-xs text-muted-foreground">F1-Score (Harmonic Mean)</div>
              <div className="text-2xl font-extrabold text-primary">{metrics.f1}%</div>
            </div>
            <div className="rounded-lg border border-border bg-muted/30 p-3">
              <div className="text-xs text-muted-foreground">Accuracy</div>
              <div className="font-bold">{metrics.acc}%</div>
            </div>
            <div className="rounded-lg border border-border bg-muted/30 p-3">
              <div className="text-xs text-muted-foreground">Precision</div>
              <div className="font-bold">{metrics.prec}%</div>
            </div>
            <div className="rounded-lg border border-border bg-muted/30 p-3">
              <div className="text-xs text-muted-foreground">Recall (Sensitivity)</div>
              <div className="font-bold">{metrics.rec}%</div>
            </div>
            <div className="rounded-lg border border-border bg-muted/30 p-3">
              <div className="text-xs text-muted-foreground">Specificity</div>
              <div className="font-bold">{metrics.spec}%</div>
            </div>
          </CardContent>
        </Card>
      </div>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="confusion-matrix-calculator"
        title="How Confusion Matrix Metrics Are Defined"
        steps={[
          "Enter TP, FP, FN, and TN from your classifier's validation predictions.",
          "F1-Score balances Precision and Recall, ideal for imbalanced datasets.",
        ]}
        faqs={[
          {
            question: "When is Accuracy misleading?",
            answer: "On imbalanced datasets (e.g., 99% negative), predicting all negatives gives 99% Accuracy but 0% Recall.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/statistics-calculator", label: "Mean, Median & Std Dev Calculator" },
          { href: "/tools/linear-regression-calculator", label: "Linear Regression & Pearson r" },
        ]}
      />
    </div>
  );
}
