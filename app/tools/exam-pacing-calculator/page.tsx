"use client";

import { useMemo, useState } from "react";
import { Clock3 } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function ExamPacingCalculatorPage() {
  const [totalMinutes, setTotalMinutes] = useState("180");
  const [totalQuestions, setTotalQuestions] = useState("180");
  const [bufferMinutes, setBufferMinutes] = useState("20");

  const applyPreset = (mins: string, qs: string, buf: string) => {
    setTotalMinutes(mins);
    setTotalQuestions(qs);
    setBufferMinutes(buf);
  };

  const result = useMemo(() => {
    const mins = Math.max(1, parseInt(totalMinutes, 10) || 180);
    const qs = Math.max(1, parseInt(totalQuestions, 10) || 180);
    const buf = Math.min(mins - 1, Math.max(0, parseInt(bufferMinutes, 10) || 0));

    const solvingMins = mins - buf;
    const secsPerQ = (solvingMins * 60) / qs;
    const minsPerQ = solvingMins / qs;
    const qPer30Min = (30 / minsPerQ).toFixed(1);

    const wholeMin = Math.floor(secsPerQ / 60);
    const remSec = Math.round(secsPerQ % 60);

    return {
      solvingMins,
      formattedPerQ: wholeMin > 0 ? `${wholeMin}m ${remSec}s` : `${remSec}s`,
      qPer30Min,
      halfwayMin: Math.round(solvingMins / 2),
    };
  }, [totalMinutes, totalQuestions, bufferMinutes]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Exam Hall Time-Per-Question Pacing Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Calculate exact seconds per question, 30-minute checkpoint targets, and OMR/revision buffer so you finish every paper on time.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        <Button type="button" variant="outline" size="sm" onClick={() => applyPreset("180", "180", "20")}>
          NEET (180m / 180Q)
        </Button>
        <Button type="button" variant="outline" size="sm" onClick={() => applyPreset("180", "75", "15")}>
          JEE Main (180m / 75Q)
        </Button>
        <Button type="button" variant="outline" size="sm" onClick={() => applyPreset("60", "100", "5")}>
          SSC / Bank (60m / 100Q)
        </Button>
        <Button type="button" variant="outline" size="sm" onClick={() => applyPreset("150", "5", "15")}>
          College Descriptive (150m / 5Q)
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Clock3 className="h-4 w-4 text-primary" />
            Exam Duration &amp; Buffer
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Total Exam Duration (Minutes)</label>
              <Input type="number" min={1} value={totalMinutes} onChange={(e) => setTotalMinutes(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Total Questions</label>
              <Input type="number" min={1} value={totalQuestions} onChange={(e) => setTotalQuestions(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">OMR / Revision Buffer (Min)</label>
              <Input type="number" min={0} value={bufferMinutes} onChange={(e) => setBufferMinutes(e.target.value)} />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-4">
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Time / Question</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">{result.formattedPerQ}</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Active Solving Time</div>
              <div className="mt-1 text-2xl font-extrabold text-foreground">{result.solvingMins} min</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Target / 30 Mins</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">{result.qPer30Min} Qs</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">50% Paper Checkpoint</div>
              <div className="mt-1 text-2xl font-extrabold text-foreground">{result.halfwayMin} min</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="exam-pacing-calculator"
        title="How to Plan Your Exam Hall Pacing"
        steps={[
          "Select a preset (NEET, JEE Main, SSC, College Descriptive) or enter custom Total Minutes and Questions.",
          "Reserve 10–20 minutes as an OMR bubbling & final review buffer.",
          "Use the Target / 30 Mins metric as your watch checkpoint during the exam.",
        ]}
        faqs={[
          {
            question: "Why keep a revision & OMR buffer?",
            answer:
              "Bubble-filling and verifying roll number/skipped questions takes 10–15 minutes; without a buffer, last-minute panic causes silly errors.",
          },
          {
            question: "Can I practice with a live stopwatch?",
            answer: "Yes, use our Mock Test Stopwatch tool.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/mock-stopwatch", label: "Mock Test Stopwatch" },
          { href: "/tools/negative-marking-calculator", label: "Negative Marking Calc" },
          { href: "/tools/exam-countdown", label: "Exam Countdown & Syllabus" },
        ]}
      />
    </div>
  );
}
