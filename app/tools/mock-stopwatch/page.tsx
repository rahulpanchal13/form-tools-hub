"use client";

import { useEffect, useState } from "react";
import { Flag, Pause, Play, RotateCcw, Timer } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface LapEntry {
  lapNumber: number;
  splitMs: number;
  totalMs: number;
}

function formatTime(ms: number) {
  const totalSec = Math.floor(ms / 1000);
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  const tenths = Math.floor((ms % 1000) / 100);
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}.${tenths}`;
}

export default function MockStopwatchPage() {
  const [elapsedMs, setElapsedMs] = useState(0);
  const [running, setRunning] = useState(false);
  const [laps, setLaps] = useState<LapEntry[]>([]);

  useEffect(() => {
    if (!running) return;
    const startAt = Date.now() - elapsedMs;
    const id = setInterval(() => {
      setElapsedMs(Date.now() - startAt);
    }, 100);
    return () => clearInterval(id);
  }, [running]);

  function recordLap() {
    const prevTotal = laps.length > 0 ? laps[0].totalMs : 0;
    const splitMs = Math.max(0, elapsedMs - prevTotal);
    setLaps((prev) => [
      {
        lapNumber: prev.length + 1,
        splitMs,
        totalMs: elapsedMs,
      },
      ...prev,
    ]);
  }

  function resetAll() {
    setRunning(false);
    setElapsedMs(0);
    setLaps([]);
  }

  const avgLapMs =
    laps.length > 0 ? laps[0].totalMs / laps.length : 0;

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Mock Test Section &amp; Lap Stopwatch
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Measure your exact speed per question or exam section while practicing
          Maths, Reasoning, or Coding problems.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Timer className="h-4 w-4 text-primary" />
            Stopwatch &amp; Question Laps
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="rounded-2xl border border-border bg-muted/40 py-8 text-center">
            <div className="font-mono text-5xl font-extrabold tracking-tight text-foreground sm:text-6xl">
              {formatTime(elapsedMs)}
            </div>
            {laps.length > 0 && (
              <div className="mt-2 text-xs text-muted-foreground">
                Laps: {laps.length} • Avg Time / Question:{" "}
                <span className="font-semibold text-foreground">
                  {(avgLapMs / 1000).toFixed(1)}s
                </span>
              </div>
            )}
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            <Button
              type="button"
              size="lg"
              onClick={() => setRunning((r) => !r)}
            >
              {running ? (
                <>
                  <Pause className="h-4 w-4" />
                  Pause
                </>
              ) : (
                <>
                  <Play className="h-4 w-4" />
                  Start
                </>
              )}
            </Button>
            <Button
              type="button"
              size="lg"
              variant="secondary"
              disabled={!running && elapsedMs === 0}
              onClick={recordLap}
            >
              <Flag className="h-4 w-4" />
              Lap (Next Q)
            </Button>
            <Button
              type="button"
              size="lg"
              variant="outline"
              onClick={resetAll}
            >
              <RotateCcw className="h-4 w-4" />
              Reset
            </Button>
          </div>

          {laps.length > 0 && (
            <div className="space-y-2 border-t border-border pt-4">
              <div className="grid grid-cols-3 px-3 text-xs font-semibold text-muted-foreground">
                <span>Question / Lap</span>
                <span className="text-center">Time Taken</span>
                <span className="text-right">Total Elapsed</span>
              </div>
              <div className="max-h-64 space-y-1.5 overflow-y-auto">
                {laps.map((lap) => (
                  <div
                    key={lap.lapNumber}
                    className="grid grid-cols-3 rounded-lg border border-border px-3 py-2 font-mono text-xs"
                  >
                    <span className="font-semibold">Q / Lap #{lap.lapNumber}</span>
                    <span className="text-center font-bold text-primary">
                      +{(lap.splitMs / 1000).toFixed(1)}s
                    </span>
                    <span className="text-right text-muted-foreground">
                      {formatTime(lap.totalMs)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="mock-stopwatch"
        title="How to Use the Mock Test Lap Stopwatch"
        steps={[
          "Click Start when you begin solving your practice questions or mock test section.",
          "Tap Lap (Next Q) after finishing each question to record exact seconds spent.",
          "Review your Average Time per Question to improve your exam speed.",
        ]}
        faqs={[
          {
            question: "How is this different from the Study Timer?",
            answer:
              "Study Timer is a 25/50-minute Pomodoro countdown, while Mock Stopwatch counts up with per-question Lap splits and average speed.",
          },
          {
            question: "Does it work offline?",
            answer:
              "Yes, it runs 100% in your browser with zero internet required once loaded.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/study-timer", label: "Study Timer" },
          { href: "/tools/omr-grader", label: "MCQ OMR Checker" },
          { href: "/tools/typing-test", label: "Typing Speed Test" },
        ]}
      />
    </div>
  );
}
