"use client";

import { useMemo, useState } from "react";
import { BookOpen } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

type Mode = "pages" | "words";

export default function ReadingTimeCalculatorPage() {
  const [mode, setMode] = useState<Mode>("pages");
  const [totalPages, setTotalPages] = useState("320");
  const [pagesPerHour, setPagesPerHour] = useState("15");
  const [totalWords, setTotalWords] = useState("25000");
  const [wpm, setWpm] = useState("180");
  const [hoursPerDay, setHoursPerDay] = useState("2");

  const result = useMemo(() => {
    const dailyHrs = Math.max(0.25, parseFloat(hoursPerDay) || 2);
    let totalHours = 0;

    if (mode === "pages") {
      const p = Math.max(0, parseFloat(totalPages) || 0);
      const speed = Math.max(1, parseFloat(pagesPerHour) || 15);
      totalHours = p / speed;
    } else {
      const w = Math.max(0, parseFloat(totalWords) || 0);
      const speedWpm = Math.max(20, parseFloat(wpm) || 180);
      totalHours = w / (speedWpm * 60);
    }

    const wholeHours = Math.floor(totalHours);
    const mins = Math.round((totalHours - wholeHours) * 60);
    const daysNeeded = Math.ceil(totalHours / dailyHrs);

    return {
      totalHours: totalHours.toFixed(1),
      formatted: `${wholeHours}h ${mins}m`,
      daysNeeded,
    };
  }, [mode, totalPages, pagesPerHour, totalWords, wpm, hoursPerDay]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Book &amp; Syllabus Reading Time Estimator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Estimate total study hours and calendar days required to complete a textbook, PDF module, or syllabus based on your reading pace.
        </p>
      </div>

      <div className="flex gap-2">
        <Button
          type="button"
          variant={mode === "pages" ? "default" : "outline"}
          onClick={() => setMode("pages")}
        >
          By Pages (Textbook / PDF)
        </Button>
        <Button
          type="button"
          variant={mode === "words" ? "default" : "outline"}
          onClick={() => setMode("words")}
        >
          By Word Count (Notes / Articles)
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <BookOpen className="h-4 w-4 text-primary" />
            Reading Parameters
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-3">
            {mode === "pages" ? (
              <>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-muted-foreground">
                    Total Pages Remaining
                  </label>
                  <Input
                    type="number"
                    min={1}
                    value={totalPages}
                    onChange={(e) => setTotalPages(e.target.value)}
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-muted-foreground">
                    Reading Speed (Pages / Hour)
                  </label>
                  <Input
                    type="number"
                    min={1}
                    value={pagesPerHour}
                    onChange={(e) => setPagesPerHour(e.target.value)}
                  />
                </div>
              </>
            ) : (
              <>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-muted-foreground">
                    Total Words
                  </label>
                  <Input
                    type="number"
                    min={1}
                    value={totalWords}
                    onChange={(e) => setTotalWords(e.target.value)}
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-muted-foreground">
                    Reading Speed (Words / Min)
                  </label>
                  <Input
                    type="number"
                    min={20}
                    value={wpm}
                    onChange={(e) => setWpm(e.target.value)}
                  />
                </div>
              </>
            )}

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">
                Daily Study Hours
              </label>
              <Input
                type="number"
                step="0.5"
                min={0.5}
                value={hoursPerDay}
                onChange={(e) => setHoursPerDay(e.target.value)}
              />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Total Reading Time</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">
                {result.formatted}
              </div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Total Hours</div>
              <div className="mt-1 text-2xl font-extrabold text-foreground">
                {result.totalHours} hrs
              </div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">
                Days Needed ({hoursPerDay || 2} hrs/day)
              </div>
              <div className="mt-1 text-2xl font-extrabold text-primary">
                {result.daysNeeded} Days
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="reading-time-calculator"
        title="How to Estimate Book & Syllabus Reading Time"
        steps={[
          "Select By Pages (for textbooks/PDFs) or By Word Count (for notes/articles).",
          "Enter your total pages or words and your realistic study pace (e.g. 12–18 pages/hour for technical subjects).",
          "Set your daily reading hours to see exact total hours and days needed.",
        ]}
        faqs={[
          {
            question: "What is an average textbook reading speed for students?",
            answer:
              "For dense Science, Engineering, or Law textbooks with note-taking, 10 to 18 pages per hour is realistic. For general reading, 25 to 35 pages per hour is common.",
          },
          {
            question: "What is a typical study reading speed in WPM?",
            answer:
              "Normal comprehension reading is 150 to 220 words per minute (WPM).",
          },
        ]}
        relatedLinks={[
          { href: "/tools/exam-countdown", label: "Exam Countdown & Syllabus" },
          { href: "/tools/study-planner", label: "Smart Study Planner" },
          { href: "/tools/word-counter", label: "Word & Character Counter" },
        ]}
      />
    </div>
  );
}
