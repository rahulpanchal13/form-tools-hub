"use client";

import { useEffect, useMemo, useState } from "react";
import { ListChecks, Plus, Trash2 } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

type Status = "pending" | "revised" | "mastered";

interface ChapterItem {
  id: string;
  subject: string;
  chapter: string;
  status: Status;
}

const DEFAULT_CHAPTERS: ChapterItem[] = [
  { id: "1", subject: "Maths", chapter: "Unit 1: Differential Equations", status: "mastered" },
  { id: "2", subject: "Maths", chapter: "Unit 2: Laplace Transforms", status: "revised" },
  { id: "3", subject: "Core Subject", chapter: "Unit 3: Algorithms & Trees", status: "pending" },
];

const STORAGE_KEY = "formseva_study_planner_v1";

export default function StudyPlannerPage() {
  const [items, setItems] = useState<ChapterItem[]>(DEFAULT_CHAPTERS);
  const [subject, setSubject] = useState("");
  const [chapter, setChapter] = useState("");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as ChapterItem[];
        if (Array.isArray(parsed) && parsed.length > 0) setItems(parsed);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignore storage errors
    }
  }, [items]);

  const progress = useMemo(() => {
    if (items.length === 0) return { mastered: 0, revised: 0, pct: 0 };
    const mastered = items.filter((i) => i.status === "mastered").length;
    const revised = items.filter((i) => i.status === "revised").length;
    const score = mastered + revised * 0.5;
    return {
      mastered,
      revised,
      pct: Math.round((score / items.length) * 100),
    };
  }, [items]);

  function addItem(e: React.FormEvent) {
    e.preventDefault();
    if (!chapter.trim()) return;
    setItems((prev) => [
      ...prev,
      {
        id: String(Date.now()),
        subject: subject.trim() || "General",
        chapter: chapter.trim(),
        status: "pending",
      },
    ]);
    setChapter("");
  }

  function cycleStatus(id: string) {
    setItems((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const next: Status =
          item.status === "pending"
            ? "revised"
            : item.status === "revised"
            ? "mastered"
            : "pending";
        return { ...item, status: next };
      })
    );
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Exam Syllabus &amp; Chapter Revision Tracker
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Add your exam chapters and tap status to cycle between Pending, Revised, and
          Mastered. Everything saves automatically in your browser.
        </p>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0">
          <CardTitle className="flex items-center gap-2 text-base">
            <ListChecks className="h-4 w-4 text-primary" />
            Overall Syllabus Progress
          </CardTitle>
          <Badge variant="default">{progress.pct}% Ready</Badge>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="h-3 w-full overflow-hidden rounded-full bg-muted">
            <div
              className="h-full bg-primary transition-all duration-300"
              style={{ width: `${progress.pct}%` }}
            />
          </div>
          <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
            <span>Total Chapters: {items.length}</span>
            <span>Mastered: {progress.mastered}</span>
            <span>Revised Once: {progress.revised}</span>
          </div>

          <form onSubmit={addItem} className="grid gap-2 sm:grid-cols-12">
            <Input
              placeholder="Subject (e.g. Physics)"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="sm:col-span-4"
            />
            <Input
              placeholder="Chapter / Topic Name"
              value={chapter}
              onChange={(e) => setChapter(e.target.value)}
              className="sm:col-span-6"
            />
            <Button
              type="submit"
              disabled={!chapter.trim()}
              className="sm:col-span-2"
            >
              <Plus className="h-4 w-4" />
              Add
            </Button>
          </form>

          <div className="space-y-2 pt-2">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border px-3 py-2.5 text-sm"
              >
                <div className="min-w-0 flex-1">
                  <span className="mr-2 rounded bg-muted px-2 py-0.5 text-[11px] font-semibold text-muted-foreground">
                    {item.subject}
                  </span>
                  <span className="font-medium text-foreground">{item.chapter}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    type="button"
                    size="sm"
                    variant={
                      item.status === "mastered"
                        ? "default"
                        : item.status === "revised"
                        ? "secondary"
                        : "outline"
                    }
                    onClick={() => cycleStatus(item.id)}
                  >
                    {item.status === "mastered"
                      ? "✓ Mastered"
                      : item.status === "revised"
                      ? "↻ Revised"
                      : "Pending"}
                  </Button>
                  <Button
                    type="button"
                    size="icon"
                    variant="ghost"
                    className="h-8 w-8 text-muted-foreground hover:text-destructive"
                    onClick={() =>
                      setItems((prev) => prev.filter((x) => x.id !== item.id))
                    }
                    aria-label="Remove chapter"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="study-planner"
        title="How to Track Exam Syllabus & Revision Progress"
        steps={[
          "Add each Subject and Chapter or Unit from your exam syllabus.",
          "Tap the status button to mark chapters as Revised or Mastered.",
          "Monitor your overall readiness progress bar — all data stays saved in your browser.",
        ]}
        faqs={[
          {
            question: "Will my syllabus list disappear if I close the browser?",
            answer:
              "No, your chapters and revision status are stored locally in your browser's localStorage.",
          },
          {
            question: "Can I use this for GPSC, UPSC, Board, or College exams?",
            answer:
              "Yes, you can add any subject and chapter names for any competitive or university exam.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/study-timer", label: "Study Timer" },
          { href: "/tools/flashcards", label: "Study Flashcards" },
          { href: "/tools/omr-grader", label: "MCQ OMR Checker" },
        ]}
      />
    </div>
  );
}
