"use client";

import { useMemo, useState } from "react";
import { Moon } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

function formatMins(totalMins: number): string {
  const m = ((totalMins % 1440) + 1440) % 1440;
  const h24 = Math.floor(m / 60);
  const mm = m % 60;
  const ampm = h24 >= 12 ? "PM" : "AM";
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${String(h12).padStart(2, "0")}:${String(mm).padStart(2, "0")} ${ampm}`;
}

export default function SleepCycleCalculatorPage() {
  const [wakeTime, setWakeTime] = useState("06:30");

  const suggestions = useMemo(() => {
    const [hh, mm] = wakeTime.split(":").map((x) => parseInt(x, 10) || 0);
    const wakeMins = hh * 60 + mm;
    const fallAsleepBuffer = 15; // 15 mins to fall asleep

    return [6, 5, 4].map((cycles) => {
      const sleepMins = cycles * 90;
      const bedMins = wakeMins - sleepMins - fallAsleepBuffer;
      return {
        cycles,
        hours: (sleepMins / 60).toFixed(1),
        bedtime: formatMins(bedMins),
        tag: cycles === 5 ? "Recommended (7.5h)" : cycles === 6 ? "Full Rest (9h)" : "Minimum (6h)",
      };
    });
  }, [wakeTime]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Student Sleep Cycle (90-min REM) Planner
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Enter your target wake-up time to find the best bedtimes aligned with 90-minute sleep cycles (+ 15 min fall-asleep buffer).
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Moon className="h-4 w-4 text-primary" />
            Target Wake-Up Time
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="max-w-xs space-y-1.5">
            <label className="text-xs font-medium text-muted-foreground">I need to wake up at:</label>
            <Input type="time" value={wakeTime} onChange={(e) => setWakeTime(e.target.value)} />
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            {suggestions.map((s) => (
              <div
                key={s.cycles}
                className={`rounded-xl border border-border p-4 ${
                  s.cycles === 5 ? "bg-primary/10" : "bg-muted/30"
                }`}
              >
                <div className="text-xs text-muted-foreground">{s.tag}</div>
                <div className="mt-1 text-2xl font-extrabold text-primary">{s.bedtime}</div>
                <div className="text-xs text-muted-foreground">
                  {s.cycles} cycles ({s.hours} hrs sleep)
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="sleep-cycle-calculator"
        title="How 90-Minute Sleep Cycles Work"
        steps={[
          "Set the time you need to wake up for college or an exam.",
          "Pick one of the suggested bedtimes (7.5 hours = 5 full cycles is ideal).",
          "Waking up at the end of a cycle reduces morning grogginess.",
        ]}
        faqs={[
          {
            question: "Why does it add 15 minutes before the first cycle?",
            answer: "Most people take 10–15 minutes to fall asleep after getting into bed.",
          },
          {
            question: "How many cycles do college students need?",
            answer: "5 cycles (7.5 hours) is optimal for memory consolidation before exams.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/study-timer", label: "Pomodoro Study Timer" },
          { href: "/tools/study-habit-tracker", label: "Study Habit Consistency" },
          { href: "/tools/timetable-maker", label: "Weekly Timetable Maker" },
        ]}
      />
    </div>
  );
}
