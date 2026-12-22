"use client";

import { useMemo, useState } from "react";
import { Percent, Plus, Trash2 } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

interface ComponentRow {
  name: string;
  score: number;
  weight: number;
}

export default function WeightedGradeCalculatorPage() {
  const [rows, setRows] = useState<ComponentRow[]>([
    { name: "Assignments", score: 88, weight: 15 },
    { name: "Lab / Practicals", score: 92, weight: 20 },
    { name: "Mid-Sem Exam", score: 78, weight: 25 },
    { name: "Final Exam", score: 80, weight: 40 },
  ]);

  const stats = useMemo(() => {
    let totalWeight = 0;
    let weightedSum = 0;
    for (const r of rows) {
      const w = Math.max(0, Number(r.weight) || 0);
      const s = Math.min(100, Math.max(0, Number(r.score) || 0));
      totalWeight += w;
      weightedSum += (s * w) / 100;
    }
    const normalized = totalWeight > 0 ? (weightedSum / totalWeight) * 100 : 0;
    return { totalWeight, weightedSum, normalized };
  }, [rows]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Weighted Course Grade Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Enter your Assignment, Lab, Mid-Sem, and Final Exam scores with their
          respective syllabus weights (%) to calculate your final course grade.
        </p>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0">
          <CardTitle className="flex items-center gap-2 text-base">
            <Percent className="h-4 w-4 text-primary" />
            Course Components
          </CardTitle>
          <Button
            type="button"
            size="sm"
            variant="secondary"
            onClick={() =>
              setRows((prev) => [
                ...prev,
                { name: `Component ${prev.length + 1}`, score: 80, weight: 10 },
              ])
            }
          >
            <Plus className="h-3.5 w-3.5" />
            Add Row
          </Button>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-12 gap-2 px-1 text-xs font-semibold text-muted-foreground">
            <span className="col-span-5">Component</span>
            <span className="col-span-3">Score (%)</span>
            <span className="col-span-3">Weight (%)</span>
            <span className="col-span-1" />
          </div>

          {rows.map((r, idx) => (
            <div key={idx} className="grid grid-cols-12 items-center gap-2">
              <Input
                value={r.name}
                onChange={(e) => {
                  const copy = [...rows];
                  copy[idx].name = e.target.value;
                  setRows(copy);
                }}
                className="col-span-5 h-9 text-sm"
              />
              <Input
                type="number"
                min={0}
                max={100}
                value={r.score}
                onChange={(e) => {
                  const copy = [...rows];
                  copy[idx].score = Math.max(0, Number(e.target.value) || 0);
                  setRows(copy);
                }}
                className="col-span-3 h-9 text-sm"
              />
              <Input
                type="number"
                min={0}
                max={100}
                value={r.weight}
                onChange={(e) => {
                  const copy = [...rows];
                  copy[idx].weight = Math.max(0, Number(e.target.value) || 0);
                  setRows(copy);
                }}
                className="col-span-3 h-9 text-sm"
              />
              <Button
                type="button"
                size="icon"
                variant="ghost"
                disabled={rows.length <= 1}
                onClick={() => setRows((prev) => prev.filter((_, i) => i !== idx))}
                className="col-span-1 h-8 w-8 text-muted-foreground hover:text-destructive"
                aria-label="Remove row"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </Button>
            </div>
          ))}

          <div className="grid grid-cols-2 gap-3 rounded-xl border border-border bg-muted/40 p-4 text-center">
            <div>
              <div className="text-xs text-muted-foreground">
                Weighted Course Grade
              </div>
              <div className="mt-1 text-3xl font-extrabold text-primary">
                {stats.normalized.toFixed(2)}%
              </div>
            </div>
            <div>
              <div className="text-xs text-muted-foreground">Total Weight</div>
              <div className="mt-1 text-2xl font-bold text-foreground">
                {stats.totalWeight}%
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="weighted-grade-calculator"
        title="How to Calculate Weighted Course Grades"
        steps={[
          "Enter each grading component (Assignments, Labs, Mid-Sem, Final Exam).",
          "Enter your percentage score and the syllabus weight (%) for each.",
          "Instantly view your normalized weighted course percentage.",
        ]}
        faqs={[
          {
            question: "What if my weights don't add up to 100% yet?",
            answer:
              "The calculator normalizes by your Total Weight so you can see your current standing mid-semester.",
          },
          {
            question: "Can I add extra quizzes or attendance marks?",
            answer: "Yes, click Add Row to include any number of components.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/subject-sgpa-calculator", label: "Subject SGPA Calc" },
          { href: "/tools/internal-marks-calculator", label: "Passing Marks Calc" },
          { href: "/tools/sgpa-calculator", label: "SGPA to CGPA Calc" },
        ]}
      />
    </div>
  );
}
