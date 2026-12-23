"use client";

import { useMemo, useState } from "react";
import { FastForward } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

function formatMins(totalMins: number): string {
  const m = Math.round(totalMins);
  const h = Math.floor(m / 60);
  const rem = m % 60;
  return h > 0 ? `${h}h ${rem}m` : `${rem}m`;
}

export default function PlaybackSpeedCalculatorPage() {
  const [hours, setHours] = useState("2");
  const [minutes, setMinutes] = useState("30");

  const speeds = useMemo(() => {
    const total = Math.max(0, (parseFloat(hours) || 0) * 60 + (parseFloat(minutes) || 0));
    return [1.25, 1.5, 1.75, 2.0].map((sp) => {
      const watch = total / sp;
      const saved = total - watch;
      return {
        speed: `${sp}×`,
        watch: formatMins(watch),
        saved: formatMins(saved),
      };
    });
  }, [hours, minutes]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Lecture Video Playback Speed Time-Saver
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Find out how fast you can finish recorded lectures at 1.25×, 1.5×, 1.75×, or 2× speed.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <FastForward className="h-4 w-4 text-primary" />
            Original Lecture Duration
          </CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Hours</label>
            <Input type="number" min={0} value={hours} onChange={(e) => setHours(e.target.value)} />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Minutes</label>
            <Input type="number" min={0} max={59} value={minutes} onChange={(e) => setMinutes(e.target.value)} />
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {speeds.map((s) => (
          <div key={s.speed} className="rounded-xl border border-border bg-muted/30 p-4">
            <div className="text-xs font-bold text-primary">{s.speed} Speed</div>
            <div className="mt-1 text-xl font-extrabold text-foreground">{s.watch}</div>
            <div className="text-xs text-emerald-600 dark:text-emerald-400">Saves {s.saved}</div>
          </div>
        ))}
      </div>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="playback-speed-calculator"
        title="How to Plan Revision Lectures Efficiently"
        steps={[
          "Enter the total length of your lecture video or playlist in hours and minutes.",
          "Compare watch time and saved minutes across 1.25× to 2× playback speeds.",
        ]}
        faqs={[
          {
            question: "What playback speed is best for first-time learning?",
            answer: "1.25× to 1.5× keeps comprehension high while saving 20%–33% of your time.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/reading-time-calculator", label: "Reading Time & Study Pacing" },
          { href: "/tools/weekly-study-goal-tracker", label: "Weekly Study Goal Tracker" },
        ]}
      />
    </div>
  );
}
