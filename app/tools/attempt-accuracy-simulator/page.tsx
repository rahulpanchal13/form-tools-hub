"use client";

import { useMemo, useState } from "react";
import { Target } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function AttemptAccuracySimulatorPage() {
  const [totalQ, setTotalQ] = useState("90");
  const [plusMarks, setPlusMarks] = useState("4");
  const [minusMarks, setMinusMarks] = useState("1");
  const [attemptPct, setAttemptPct] = useState("80");
  const [accuracyPct, setAccuracyPct] = useState("85");

  const sim = useMemo(() => {
    const tq = Math.max(1, parseInt(totalQ, 10) || 1);
    const plus = Math.max(0, parseFloat(plusMarks) || 4);
    const minus = Math.max(0, parseFloat(minusMarks) || 0);
    const att = Math.min(100, Math.max(0, parseFloat(attemptPct) || 0)) / 100;
    const acc = Math.min(100, Math.max(0, parseFloat(accuracyPct) || 0)) / 100;

    const attempted = Math.round(tq * att);
    const correct = Math.round(attempted * acc);
    const wrong = attempted - correct;
    const score = correct * plus - wrong * minus;
    const maxScore = tq * plus;
    const scorePct = maxScore > 0 ? (score / maxScore) * 100 : 0;

    return {
      attempted,
      correct,
      wrong,
      score: score.toFixed(1),
      maxScore,
      scorePct: scorePct.toFixed(1),
    };
  }, [totalQ, plusMarks, minusMarks, attemptPct, accuracyPct]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Attempt-Rate vs Accuracy Score Simulator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Test how Attempt % and Accuracy % affect your final score under negative marking.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Target className="h-4 w-4 text-primary" />
              Exam Scheme &amp; Strategy
            </CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">Total Questions</label>
              <Input type="number" min={1} value={totalQ} onChange={(e) => setTotalQ(e.target.value)} />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">+ Marks / Correct</label>
              <Input type="number" min={0} step="0.5" value={plusMarks} onChange={(e) => setPlusMarks(e.target.value)} />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">− Penalty / Wrong</label>
              <Input type="number" min={0} step="0.25" value={minusMarks} onChange={(e) => setMinusMarks(e.target.value)} />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">Attempt Rate (%)</label>
              <Input type="number" min={0} max={100} value={attemptPct} onChange={(e) => setAttemptPct(e.target.value)} />
            </div>
            <div className="col-span-2 space-y-1">
              <label className="text-xs text-muted-foreground">Accuracy (%)</label>
              <Input type="number" min={0} max={100} value={accuracyPct} onChange={(e) => setAccuracyPct(e.target.value)} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Simulated Score</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Expected Score</div>
              <div className="mt-1 text-3xl font-extrabold text-primary">
                {sim.score} / {sim.maxScore} <span className="text-sm font-medium">({sim.scorePct}%)</span>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2 text-center text-sm">
              <div className="rounded-lg border border-border bg-muted/30 p-3">
                <div className="text-[11px] text-muted-foreground">Attempted</div>
                <div className="font-bold text-foreground">{sim.attempted}</div>
              </div>
              <div className="rounded-lg border border-border bg-muted/30 p-3">
                <div className="text-[11px] text-muted-foreground">Correct</div>
                <div className="font-bold text-emerald-600 dark:text-emerald-400">{sim.correct}</div>
              </div>
              <div className="rounded-lg border border-border bg-muted/30 p-3">
                <div className="text-[11px] text-muted-foreground">Wrong</div>
                <div className="font-bold text-rose-600 dark:text-rose-400">{sim.wrong}</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="attempt-accuracy-simulator"
        title="How to Balance Speed and Accuracy in Negative-Marked Exams"
        steps={[
          "Enter total questions and your exam's +/− marking scheme.",
          "Adjust Attempt % and Accuracy % to find the sweet spot where net score peaks.",
        ]}
        faqs={[
          {
            question: "Should I guess blindly in +4 / −1 exams?",
            answer: "Random 4-option guessing yields 25% accuracy: +4(1) − 1(3) = +1 over 4 guesses, whereas 50-50 elimination yields much higher expected marks.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/mock-mistake-analyzer", label: "Mock Test Mistake Analyzer" },
          { href: "/tools/negative-marking-calculator", label: "Negative Marking Score Calculator" },
        ]}
      />
    </div>
  );
}
