"use client";

import { useMemo, useState } from "react";
import { Award } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function MeritCalculatorPage() {
  const [boardScored, setBoardScored] = useState("240");
  const [boardTotal, setBoardTotal] = useState("300");
  const [entranceScored, setEntranceScored] = useState("85");
  const [entranceTotal, setEntranceTotal] = useState("120");
  const [boardWeight, setBoardWeight] = useState(50);

  const stats = useMemo(() => {
    const bMax = Math.max(1, Number(boardTotal) || 300);
    const bObt = Math.min(bMax, Math.max(0, Number(boardScored) || 0));
    const eMax = Math.max(1, Number(entranceTotal) || 120);
    const eObt = Math.min(eMax, Math.max(0, Number(entranceScored) || 0));

    const boardPct = (bObt / bMax) * 100;
    const entrancePct = (eObt / eMax) * 100;
    const entranceWeight = 100 - boardWeight;

    const meritScore =
      (boardPct * boardWeight) / 100 + (entrancePct * entranceWeight) / 100;

    return {
      boardPct,
      entrancePct,
      entranceWeight,
      meritScore,
    };
  }, [boardScored, boardTotal, entranceScored, entranceTotal, boardWeight]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Admission Merit Score Calculator (Board + Entrance)
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Calculate your combined college admission merit percentage from 12th Board
          (PCM/PCB) and Entrance Exam (GUJCET / CET) marks.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="h-5 w-5 text-primary" />
              Marks &amp; Weightage
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="b-scored">Board Theory Scored</Label>
                <Input
                  id="b-scored"
                  type="number"
                  min={0}
                  value={boardScored}
                  onChange={(e) => setBoardScored(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="b-total">Board Total (e.g. 300)</Label>
                <Input
                  id="b-total"
                  type="number"
                  min={1}
                  value={boardTotal}
                  onChange={(e) => setBoardTotal(e.target.value)}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="e-scored">Entrance Exam Scored</Label>
                <Input
                  id="e-scored"
                  type="number"
                  min={0}
                  value={entranceScored}
                  onChange={(e) => setEntranceScored(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="e-total">Entrance Total (e.g. 120)</Label>
                <Input
                  id="e-total"
                  type="number"
                  min={1}
                  value={entranceTotal}
                  onChange={(e) => setEntranceTotal(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label>Weightage Split (Board : Entrance)</Label>
              <div className="flex flex-wrap gap-2">
                {[50, 60, 40].map((w) => (
                  <Button
                    key={w}
                    type="button"
                    size="sm"
                    variant={boardWeight === w ? "default" : "outline"}
                    onClick={() => setBoardWeight(w)}
                  >
                    {w}% : {100 - w}%
                  </Button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="flex flex-col justify-between">
          <CardHeader>
            <CardTitle>Combined Merit Result</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-xl border border-border bg-muted/40 p-5 text-center">
              <div className="text-xs font-medium text-muted-foreground">
                Final Merit Score (Out of 100)
              </div>
              <div className="mt-1 text-4xl font-extrabold tracking-tight text-foreground">
                {stats.meritScore.toFixed(2)}%
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-lg border border-border p-3">
                <div className="text-xs text-muted-foreground">
                  Board ({boardWeight}% weight)
                </div>
                <div className="mt-0.5 font-bold text-foreground">
                  {stats.boardPct.toFixed(2)}%
                </div>
              </div>
              <div className="rounded-lg border border-border p-3">
                <div className="text-xs text-muted-foreground">
                  Entrance ({stats.entranceWeight}% weight)
                </div>
                <div className="mt-0.5 font-bold text-foreground">
                  {stats.entrancePct.toFixed(2)}%
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="merit-calculator"
        title="How to Calculate Combined Board + Entrance Merit Score"
        steps={[
          "Enter your 12th Board theory marks (e.g. PCM/PCB out of 300) and total marks.",
          "Enter your Entrance Exam score (e.g. GUJCET out of 120) and total marks.",
          "Pick the weightage ratio (50% : 50% or 60% : 40%) to view your combined merit score.",
        ]}
        faqs={[
          {
            question: "What weightage does ACPC Gujarat use for GUJCET + Board?",
            answer:
              "ACPC commonly uses a 50% Board Theory + 50% GUJCET percentile/marks weightage formula (check the latest official brochure for your year).",
          },
          {
            question: "Can I use this for other state CET exams?",
            answer:
              "Yes, you can enter any Board total and Entrance total with 50:50, 60:40, or 40:60 weightage.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/percentage-cgpa", label: "Percentage & CGPA Calc" },
          { href: "/tools/internal-marks-calculator", label: "Passing Marks Calc" },
          { href: "/tools/education-loan-emi", label: "Education Loan EMI" },
        ]}
      />
    </div>
  );
}
