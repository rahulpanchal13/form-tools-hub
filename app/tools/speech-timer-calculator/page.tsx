"use client";

import { useMemo, useState } from "react";
import { Mic } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";

function formatDur(minutesFloat: number): string {
  const totalSec = Math.round(minutesFloat * 60);
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  return `${m}m ${String(s).padStart(2, "0")}s`;
}

export default function SpeechTimerCalculatorPage() {
  const [script, setScript] = useState(
    "Good morning respected teachers and fellow students. Today I am presenting our final year project on Student Document Automation. Our goal was to make form preparation fast, private, and completely browser-based without uploading any sensitive files to external servers."
  );

  const stats = useMemo(() => {
    const words = script.trim() ? script.trim().split(/\s+/).length : 0;
    return {
      words,
      slow: formatDur(words / 110),
      normal: formatDur(words / 135),
      fast: formatDur(words / 160),
      slides: Math.max(1, Math.ceil(words / 90)),
    };
  }, [script]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Seminar &amp; Viva Speech Time Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Paste your presentation or speech script to know your exact speaking
          duration at Slow, Normal, and Fast pace.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Mic className="h-4 w-4 text-primary" />
            Paste Your Speech / Script ({stats.words} words)
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Textarea
            rows={7}
            value={script}
            onChange={(e) => setScript(e.target.value)}
            placeholder="Paste your seminar or speech script here..."
          />

          <div className="grid gap-3 sm:grid-cols-4">
            <div className="rounded-lg border border-border bg-muted/40 p-3 text-center">
              <div className="text-xs text-muted-foreground">Normal (135 WPM)</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">
                {stats.normal}
              </div>
            </div>
            <div className="rounded-lg border border-border bg-muted/40 p-3 text-center">
              <div className="text-xs text-muted-foreground">Slow (110 WPM)</div>
              <div className="mt-1 text-xl font-bold text-foreground">
                {stats.slow}
              </div>
            </div>
            <div className="rounded-lg border border-border bg-muted/40 p-3 text-center">
              <div className="text-xs text-muted-foreground">Fast (160 WPM)</div>
              <div className="mt-1 text-xl font-bold text-foreground">
                {stats.fast}
              </div>
            </div>
            <div className="rounded-lg border border-border bg-muted/40 p-3 text-center">
              <div className="text-xs text-muted-foreground">Est. PPT Slides</div>
              <div className="mt-1 text-xl font-bold text-foreground">
                ~{stats.slides} slides
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="speech-timer-calculator"
        title="How to Estimate Seminar & Speech Duration"
        steps={[
          "Paste your presentation, viva, or elocution script into the text box.",
          "Check your speaking time at Slow (110 WPM), Normal (135 WPM), and Fast (160 WPM) speeds.",
          "Use the Estimated PPT Slides count to plan your deck pacing.",
        ]}
        faqs={[
          {
            question: "What is the ideal speaking speed for college seminars?",
            answer:
              "Around 125 to 140 words per minute (Normal) is clear and easy for examiners to follow.",
          },
          {
            question: "Is my script saved or uploaded anywhere?",
            answer: "No, all word counting runs locally inside your browser.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/word-counter", label: "Word & Essay Counter" },
          { href: "/tools/readability-checker", label: "Essay Readability" },
          { href: "/tools/mock-stopwatch", label: "Mock Lap Stopwatch" },
        ]}
      />
    </div>
  );
}
