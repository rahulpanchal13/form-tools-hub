"use client";

import { useMemo, useState } from "react";
import { CheckSquare, RotateCcw } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type Option = "A" | "B" | "C" | "D" | "";

export default function OmrGraderPage() {
  const [questionCount, setQuestionCount] = useState(20);
  const [plusMarks, setPlusMarks] = useState("4");
  const [minusMarks, setMinusMarks] = useState("1");
  const [responses, setResponses] = useState<Option[]>(Array(20).fill(""));
  const [answerKey, setAnswerKey] = useState<Option[]>(Array(20).fill(""));

  function updateCount(nextCount: number) {
    const safe = Math.min(100, Math.max(5, nextCount));
    setQuestionCount(safe);
    setResponses((prev) => {
      const next = Array<Option>(safe).fill("");
      for (let i = 0; i < Math.min(prev.length, safe); i++) next[i] = prev[i];
      return next;
    });
    setAnswerKey((prev) => {
      const next = Array<Option>(safe).fill("");
      for (let i = 0; i < Math.min(prev.length, safe); i++) next[i] = prev[i];
      return next;
    });
  }

  const stats = useMemo(() => {
    const pos = Math.max(0, Number(plusMarks) || 0);
    const neg = Math.max(0, Number(minusMarks) || 0);
    let correct = 0;
    let wrong = 0;
    let unattempted = 0;
    let keyedCount = 0;

    for (let i = 0; i < questionCount; i++) {
      const r = responses[i];
      const k = answerKey[i];
      if (k) keyedCount++;
      if (!r) {
        unattempted++;
      } else if (k && r === k) {
        correct++;
      } else if (k && r !== k) {
        wrong++;
      }
    }

    const score = correct * pos - wrong * neg;
    const maxScore = keyedCount * pos;
    const attempted = correct + wrong;
    const accuracy = attempted > 0 ? (correct / attempted) * 100 : 0;

    return {
      correct,
      wrong,
      unattempted,
      keyedCount,
      score,
      maxScore,
      accuracy,
    };
  }, [questionCount, plusMarks, minusMarks, responses, answerKey]);

  return (
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          MCQ Mock Test &amp; OMR Sheet Checker
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Mark your A/B/C/D responses, enter the Answer Key, and get instant score,
          negative marking deduction, and accuracy %.
        </p>
      </div>

      <Card>
        <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-2 space-y-0">
          <CardTitle className="flex items-center gap-2 text-base">
            <CheckSquare className="h-4 w-4 text-primary" />
            Exam Pattern &amp; Marking Scheme
          </CardTitle>
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={() => {
              setResponses(Array(questionCount).fill(""));
              setAnswerKey(Array(questionCount).fill(""));
            }}
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Clear All
          </Button>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {[
              { label: "NEET / JEE (+4 / -1)", plus: "4", minus: "1" },
              { label: "SSC (+2 / -0.5)", plus: "2", minus: "0.5" },
              { label: "GPSC / Bank (+1 / -0.25)", plus: "1", minus: "0.25" },
              { label: "No Negative (+1 / 0)", plus: "1", minus: "0" },
            ].map((p) => (
              <Button
                key={p.label}
                type="button"
                size="sm"
                variant="secondary"
                onClick={() => {
                  setPlusMarks(p.plus);
                  setMinusMarks(p.minus);
                }}
              >
                {p.label}
              </Button>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="space-y-1">
              <Label htmlFor="omr-qcount">Questions (5–100)</Label>
              <Input
                id="omr-qcount"
                type="number"
                min={5}
                max={100}
                value={questionCount}
                onChange={(e) => updateCount(Number(e.target.value) || 20)}
              />
            </div>
            <div className="space-y-1">
              <Label htmlFor="omr-plus">Correct (+)</Label>
              <Input
                id="omr-plus"
                type="number"
                step="0.25"
                min={0}
                value={plusMarks}
                onChange={(e) => setPlusMarks(e.target.value)}
              />
            </div>
            <div className="space-y-1">
              <Label htmlFor="omr-minus">Wrong (-)</Label>
              <Input
                id="omr-minus"
                type="number"
                step="0.25"
                min={0}
                value={minusMarks}
                onChange={(e) => setMinusMarks(e.target.value)}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 rounded-xl border border-border bg-muted/40 p-4 sm:grid-cols-4">
            <div>
              <div className="text-xs text-muted-foreground">Final Score</div>
              <div className="text-2xl font-extrabold text-foreground">
                {stats.score.toFixed(2)}
                <span className="text-sm font-normal text-muted-foreground">
                  {" "}
                  / {stats.maxScore}
                </span>
              </div>
            </div>
            <div>
              <div className="text-xs text-muted-foreground">Correct / Wrong</div>
              <div className="text-lg font-bold text-foreground">
                <span className="text-emerald-600 dark:text-emerald-400">
                  {stats.correct}
                </span>{" "}
                /{" "}
                <span className="text-destructive">{stats.wrong}</span>
              </div>
            </div>
            <div>
              <div className="text-xs text-muted-foreground">Unattempted</div>
              <div className="text-lg font-bold text-foreground">
                {stats.unattempted}
              </div>
            </div>
            <div>
              <div className="text-xs text-muted-foreground">Accuracy</div>
              <div className="text-lg font-bold text-foreground">
                {stats.accuracy.toFixed(1)}%
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">
            OMR Bubble Sheet &amp; Answer Key ({questionCount} Questions)
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-2 sm:grid-cols-2">
            {Array.from({ length: questionCount }).map((_, idx) => {
              const r = responses[idx];
              const k = answerKey[idx];
              const isCorrect = Boolean(r && k && r === k);
              const isWrong = Boolean(r && k && r !== k);

              return (
                <div
                  key={idx}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border px-3 py-2 text-xs"
                >
                  <div className="flex items-center gap-1.5">
                    <span className="w-7 font-bold text-muted-foreground">
                      Q{idx + 1}
                    </span>
                    <div className="flex gap-1">
                      {(["A", "B", "C", "D"] as const).map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => {
                            const copy = [...responses];
                            copy[idx] = copy[idx] === opt ? "" : opt;
                            setResponses(copy);
                          }}
                          className={`h-7 w-7 rounded-full border text-xs font-bold transition ${
                            r === opt
                              ? "border-primary bg-primary text-primary-foreground"
                              : "border-border bg-background text-foreground hover:bg-muted"
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <span className="text-[11px] text-muted-foreground">Key:</span>
                    <div className="flex gap-1">
                      {(["A", "B", "C", "D"] as const).map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => {
                            const copy = [...answerKey];
                            copy[idx] = copy[idx] === opt ? "" : opt;
                            setAnswerKey(copy);
                          }}
                          className={`h-6 w-6 rounded border text-[11px] font-semibold transition ${
                            k === opt
                              ? "border-emerald-600 bg-emerald-600 text-white"
                              : "border-border bg-muted/40 text-muted-foreground hover:bg-muted"
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                    {isCorrect && <Badge variant="default">✓</Badge>}
                    {isWrong && <Badge variant="destructive">✗</Badge>}
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="omr-grader"
        title="How to Use the Online MCQ OMR Sheet Checker"
        steps={[
          "Select your exam marking scheme (NEET +4/-1, SSC +2/-0.5, GPSC +1/-0.25) and set total questions.",
          "Tap A/B/C/D circles for your marked answers and select the official Answer Key on the right.",
          "Instantly view your Final Score, Correct/Wrong count, and Accuracy %.",
        ]}
        faqs={[
          {
            question: "Does it support negative marking?",
            answer:
              "Yes, you can choose presets or enter any custom positive and negative marking values.",
          },
          {
            question: "Can I unmark a bubble if I clicked by mistake?",
            answer:
              "Yes, simply tap the selected A/B/C/D circle again to clear your response.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/exam-score", label: "Exam Score Calc" },
          { href: "/tools/study-timer", label: "Study Timer" },
          { href: "/tools/flashcards", label: "Study Flashcards" },
        ]}
      />
    </div>
  );
}
