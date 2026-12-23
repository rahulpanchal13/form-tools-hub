"use client";

import { useEffect, useState } from "react";
import { CalendarClock, Plus, Trash2 } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

interface ExamItem {
  id: string;
  name: string;
  date: string;
  doneChapters: number;
  totalChapters: number;
}

const STORAGE_KEY = "formseva_exam_countdown_v1";

const DEFAULT_EXAMS: ExamItem[] = [
  {
    id: "ex-1",
    name: "Semester End Theory Exams",
    date: "2027-04-15",
    doneChapters: 14,
    totalChapters: 25,
  },
  {
    id: "ex-2",
    name: "Competitive Prelims Mock Target",
    date: "2027-06-10",
    doneChapters: 9,
    totalChapters: 30,
  },
];

function getDaysLeft(dateStr: string, nowMs: number) {
  const target = new Date(`${dateStr}T09:00:00`).getTime();
  if (Number.isNaN(target)) return null;
  const diffMs = target - nowMs;
  const days = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
  const hours = Math.max(0, Math.floor((diffMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)));
  return { days, hours, isPast: diffMs <= 0 };
}

export default function ExamCountdownPage() {
  const [exams, setExams] = useState<ExamItem[]>(DEFAULT_EXAMS);
  const [nowMs, setNowMs] = useState<number>(() => Date.now());
  const [name, setName] = useState("");
  const [date, setDate] = useState("2027-05-01");
  const [totalChapters, setTotalChapters] = useState("20");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setExams(parsed);
        }
      }
    } catch {
      // ignore storage errors
    }
    const timer = setInterval(() => setNowMs(Date.now()), 60000);
    return () => clearInterval(timer);
  }, []);

  const persist = (next: ExamItem[]) => {
    setExams(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const addExam = () => {
    const trimmed = name.trim();
    const total = Math.max(1, parseInt(totalChapters, 10) || 1);
    if (!trimmed || !date) return;
    persist([
      ...exams,
      {
        id: `ex-${Date.now()}`,
        name: trimmed,
        date,
        doneChapters: 0,
        totalChapters: total,
      },
    ]);
    setName("");
  };

  const updateDone = (id: string, delta: number) => {
    persist(
      exams.map((ex) => {
        if (ex.id !== id) return ex;
        const nextDone = Math.min(ex.totalChapters, Math.max(0, ex.doneChapters + delta));
        return { ...ex, doneChapters: nextDone };
      })
    );
  };

  const removeExam = (id: string) => {
    persist(exams.filter((ex) => ex.id !== id));
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Exam Countdown &amp; Syllabus Tracker
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Track exact days left for your upcoming exams along with chapter-wise syllabus completion and required daily study pace. Saved locally in your browser.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <CalendarClock className="h-4 w-4 text-primary" />
            Add New Exam Target
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 sm:grid-cols-4">
            <Input
              placeholder="Exam Name (e.g. GATE CS)"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="sm:col-span-2"
            />
            <Input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
            <div className="flex gap-2">
              <Input
                type="number"
                min={1}
                placeholder="Chapters"
                value={totalChapters}
                onChange={(e) => setTotalChapters(e.target.value)}
              />
              <Button type="button" onClick={addExam} className="shrink-0">
                <Plus className="mr-1 h-4 w-4" />
                Add
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 sm:grid-cols-2">
        {exams.map((ex) => {
          const countdown = getDaysLeft(ex.date, nowMs);
          const pct = Math.round((ex.doneChapters / Math.max(1, ex.totalChapters)) * 100);
          const remaining = Math.max(0, ex.totalChapters - ex.doneChapters);
          const pace =
            countdown && !countdown.isPast && countdown.days > 0
              ? (remaining / countdown.days).toFixed(2)
              : null;

          return (
            <Card key={ex.id}>
              <CardContent className="space-y-4 pt-6">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h2 className="font-bold text-foreground">{ex.name}</h2>
                    <p className="text-xs text-muted-foreground">Target Date: {ex.date}</p>
                  </div>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => removeExam(ex.id)}
                    aria-label={`Remove ${ex.name}`}
                  >
                    <Trash2 className="h-4 w-4 text-muted-foreground" />
                  </Button>
                </div>

                <div className="rounded-xl bg-primary/10 px-4 py-3 text-center">
                  {countdown ? (
                    countdown.isPast ? (
                      <div className="text-sm font-bold text-destructive">Exam Date Reached</div>
                    ) : (
                      <>
                        <div className="text-3xl font-extrabold text-primary">
                          {countdown.days} Days
                        </div>
                        <div className="text-xs text-muted-foreground">
                          + {countdown.hours} hrs remaining
                        </div>
                      </>
                    )
                  ) : (
                    <div className="text-sm text-muted-foreground">Invalid date</div>
                  )}
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-medium">
                    <span>
                      Syllabus: {ex.doneChapters} / {ex.totalChapters} chapters
                    </span>
                    <span className="font-bold text-primary">{pct}%</span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-primary transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between pt-1">
                    <span className="text-xs text-muted-foreground">
                      {pace !== null
                        ? `Pace needed: ${pace} ch/day`
                        : `${remaining} chapters left`}
                    </span>
                    <div className="flex gap-1.5">
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => updateDone(ex.id, -1)}
                      >
                        -1
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => updateDone(ex.id, 1)}
                      >
                        +1 Ch
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="exam-countdown"
        title="How to Use the Exam Countdown & Syllabus Tracker"
        steps={[
          "Enter your upcoming Exam Name, Target Date, and Total Syllabus Chapters.",
          "Click Add to pin the exam card with a live days-left countdown.",
          "Tap +1 Ch whenever you finish a chapter to update your completion percentage and required daily pace.",
        ]}
        faqs={[
          {
            question: "Is my exam schedule saved if I close the browser?",
            answer:
              "Yes, all your exam targets and chapter counts are automatically saved in your browser's localStorage without any login or server upload.",
          },
          {
            question: "How is the daily study pace calculated?",
            answer:
              "Remaining Chapters divided by Days Left gives the exact average chapters per day needed to finish before exam day.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/study-planner", label: "Smart Study Planner" },
          { href: "/tools/study-timer", label: "Pomodoro Study Timer" },
          { href: "/tools/attendance-calculator", label: "75% Attendance Tracker" },
        ]}
      />
    </div>
  );
}
