"use client";

import { useMemo, useState } from "react";
import { Award } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const SCORE_PRESETS = [
  { label: "GPSC / OJAS (+1 / -0.33)", totalQ: 200, rightM: 1, wrongM: 0.33 },
  { label: "SSC CGL (+2 / -0.50)", totalQ: 100, rightM: 2, wrongM: 0.5 },
  { label: "UPSC Prelims (+2 / -0.66)", totalQ: 100, rightM: 2, wrongM: 0.66 },
  { label: "NEET (+4 / -1)", totalQ: 180, rightM: 4, wrongM: 1 },
  { label: "Police / Clerk (+1 / -0.25)", totalQ: 100, rightM: 1, wrongM: 0.25 },
];

export default function ExamScorePage() {
  const [totalQ, setTotalQ] = useState(100);
  const [rightQ, setRightQ] = useState(72);
  const [wrongQ, setWrongQ] = useState(18);
  const [marksRight, setMarksRight] = useState(1);
  const [marksWrong, setMarksWrong] = useState(0.25);

  const stats = useMemo(() => {
    const attempted = Math.min(totalQ, rightQ + wrongQ);
    const unattempted = Math.max(0, totalQ - rightQ - wrongQ);
    const positive = rightQ * marksRight;
    const negative = wrongQ * marksWrong;
    const netScore = positive - negative;
    const maxScore = totalQ * marksRight;
    const percentage = maxScore > 0 ? (netScore / maxScore) * 100 : 0;
    const accuracy = attempted > 0 ? (rightQ / attempted) * 100 : 0;
    return {
      attempted,
      unattempted,
      positive,
      negative,
      netScore,
      maxScore,
      percentage,
      accuracy,
    };
  }, [totalQ, rightQ, wrongQ, marksRight, marksWrong]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Exam Negative Marking &amp; Score Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Calculate your exact net score after negative marking from your answer key for
          GPSC, SSC, UPSC, NEET, and Police Bharti.
        </p>
      </div>

      <Card>
        <CardContent className="space-y-5 p-6">
          <div className="space-y-2">
            <Label>Quick Exam Marking Presets</Label>
            <div className="flex flex-wrap gap-2">
              {SCORE_PRESETS.map((p) => (
                <Button
                  key={p.label}
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    setTotalQ(p.totalQ);
                    setMarksRight(p.rightM);
                    setMarksWrong(p.wrongM);
                  }}
                >
                  {p.label}
                </Button>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-1.5">
              <Label>Total Questions</Label>
              <Input
                type="number"
                min={1}
                value={totalQ}
                onChange={(e) => setTotalQ(Math.max(1, Number(e.target.value) || 1))}
              />
            </div>
            <div className="space-y-1.5">
              <Label>Right Answers</Label>
              <Input
                type="number"
                min={0}
                value={rightQ}
                onChange={(e) => setRightQ(Math.max(0, Number(e.target.value) || 0))}
              />
            </div>
            <div className="space-y-1.5">
              <Label>Wrong Answers</Label>
              <Input
                type="number"
                min={0}
                value={wrongQ}
                onChange={(e) => setWrongQ(Math.max(0, Number(e.target.value) || 0))}
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label>Marks per Right Answer (+)</Label>
              <Input
                type="number"
                step="0.25"
                min={0}
                value={marksRight}
                onChange={(e) => setMarksRight(Math.max(0, Number(e.target.value) || 0))}
              />
            </div>
            <div className="space-y-1.5">
              <Label>Negative Marks per Wrong Answer (-)</Label>
              <Input
                type="number"
                step="0.01"
                min={0}
                value={marksWrong}
                onChange={(e) => setMarksWrong(Math.max(0, Number(e.target.value) || 0))}
              />
            </div>
          </div>

          <div className="rounded-xl border border-primary/30 bg-primary/10 p-5 text-center">
            <div className="flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">
              <Award className="h-4 w-4" />
              Final Net Score
            </div>
            <p className="mt-2 text-3xl font-bold text-foreground">
              {stats.netScore.toFixed(2)} / {stats.maxScore.toFixed(0)}
            </p>
            <p className="mt-1 text-xs font-medium text-muted-foreground">
              Percentage: {stats.percentage.toFixed(2)}% • Accuracy:{" "}
              {stats.accuracy.toFixed(1)}%
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-lg border border-border bg-muted/40 p-3 text-center">
              <p className="text-[11px] font-semibold uppercase text-muted-foreground">
                Positive Marks
              </p>
              <p className="mt-0.5 text-lg font-bold text-emerald-600 dark:text-emerald-400">
                +{stats.positive.toFixed(2)}
              </p>
            </div>
            <div className="rounded-lg border border-border bg-muted/40 p-3 text-center">
              <p className="text-[11px] font-semibold uppercase text-muted-foreground">
                Negative Deducted
              </p>
              <p className="mt-0.5 text-lg font-bold text-destructive dark:text-red-400">
                -{stats.negative.toFixed(2)}
              </p>
            </div>
            <div className="rounded-lg border border-border bg-muted/40 p-3 text-center">
              <p className="text-[11px] font-semibold uppercase text-muted-foreground">
                Attempted
              </p>
              <p className="mt-0.5 text-lg font-bold text-foreground">{stats.attempted}</p>
            </div>
            <div className="rounded-lg border border-border bg-muted/40 p-3 text-center">
              <p className="text-[11px] font-semibold uppercase text-muted-foreground">
                Unattempted
              </p>
              <p className="mt-0.5 text-lg font-bold text-muted-foreground">
                {stats.unattempted}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />

      <SeoContentSection
        toolId="exam-score"
        title="How to Calculate Exam Score with Negative Marking"
        steps={[
          "Select an exam preset (GPSC, SSC, UPSC, NEET, Police/Clerk) or enter custom marking rules.",
          "Enter Total Questions, Right Answers, and Wrong Answers from your answer key.",
          "Instantly see Positive Marks, Negative Deduction, Net Score, and Accuracy %.",
        ]}
        faqs={[
          {
            question: "How is 1/3rd negative marking calculated?",
            answer:
              "For a 1-mark question, 1/3rd negative marking deducts 0.33 marks per wrong answer. For a 2-mark question (like UPSC), it deducts 0.66 marks.",
          },
          {
            question: "Do unattempted questions reduce my score?",
            answer:
              "No. Unattempted questions carry 0 negative marking.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/age-calculator", label: "Exam Age Calculator" },
          { href: "/tools/percentage-cgpa", label: "Percentage & CGPA Calc" },
          { href: "/tools/dv-checklist", label: "DV Checklist" },
        ]}
      />
    </div>
  );
}
