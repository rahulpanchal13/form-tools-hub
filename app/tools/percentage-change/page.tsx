"use client";

import { useMemo, useState } from "react";
import { TrendingUp } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function PercentageChangePage() {
  const [oldVal, setOldVal] = useState("120");
  const [newVal, setNewVal] = useState("156");

  const stats = useMemo(() => {
    const o = Number(oldVal) || 0;
    const n = Number(newVal) || 0;
    const diff = n - o;
    const pct = o !== 0 ? (diff / Math.abs(o)) * 100 : 0;
    return {
      diff,
      pct,
      isIncrease: diff >= 0,
      valid: o !== 0,
    };
  }, [oldVal, newVal]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Marks Improvement &amp; Percentage Change Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Compare your previous mock test or semester score with your latest score
          to find exact percentage increase or decrease.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <TrendingUp className="h-4 w-4 text-primary" />
            Compare Old vs New Value
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="pc-old">Previous Score / Value</Label>
              <Input
                id="pc-old"
                type="number"
                value={oldVal}
                onChange={(e) => setOldVal(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="pc-new">New Score / Value</Label>
              <Input
                id="pc-new"
                type="number"
                value={newVal}
                onChange={(e) => setNewVal(e.target.value)}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 rounded-xl border border-border bg-muted/40 p-4 text-center">
            <div>
              <div className="text-xs text-muted-foreground">
                {stats.isIncrease ? "Percentage Increase" : "Percentage Decrease"}
              </div>
              <div
                className={`mt-1 text-3xl font-extrabold ${
                  stats.isIncrease
                    ? "text-emerald-600 dark:text-emerald-400"
                    : "text-destructive"
                }`}
              >
                {stats.valid
                  ? `${stats.isIncrease ? "+" : ""}${stats.pct.toFixed(2)}%`
                  : "—"}
              </div>
            </div>
            <div>
              <div className="text-xs text-muted-foreground">Net Difference</div>
              <div className="mt-1 text-2xl font-bold text-foreground">
                {stats.diff >= 0 ? "+" : ""}
                {Number(stats.diff.toFixed(4))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="percentage-change"
        title="How to Calculate Percentage Increase or Decrease"
        steps={[
          "Enter your Previous Score / Value and New Score / Value.",
          "View the exact Percentage Increase (+) or Decrease (−) immediately.",
          "Check the Net Difference between both scores.",
        ]}
        faqs={[
          {
            question: "What is the formula for percentage change?",
            answer:
              "Percentage Change = ((New Value − Old Value) / |Old Value|) × 100.",
          },
          {
            question: "Can I use this for aptitude and profit/loss questions?",
            answer:
              "Yes, it works for mock test comparison, Maths aptitude, and financial growth.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/percentage-cgpa", label: "Percentage & CGPA Calc" },
          { href: "/tools/aptitude-calculator", label: "Aptitude Helper" },
          { href: "/tools/omr-grader", label: "MCQ OMR Checker" },
        ]}
      />
    </div>
  );
}
