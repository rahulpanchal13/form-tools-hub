"use client";

import { useEffect, useState } from "react";
import { CalendarClock, Plus, Trash2 } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

interface DeadlineItem {
  id: string;
  subject: string;
  title: string;
  dueDate: string; // YYYY-MM-DD
}

const STORAGE_KEY = "formseva_assignment_deadlines_v1";

function daysUntil(dateStr: string): number {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(`${dateStr}T00:00:00`);
  return Math.round((target.getTime() - today.getTime()) / 86400000);
}

export default function AssignmentDeadlineTrackerPage() {
  const [items, setItems] = useState<DeadlineItem[]>([
    { id: "1", subject: "DBMS", title: "ER Diagram & Normalization File", dueDate: "2026-12-30" },
    { id: "2", subject: "Physics Lab", title: "Vernier Calipers Viva Journal", dueDate: "2026-12-27" },
  ]);
  const [subject, setSubject] = useState("");
  const [title, setTitle] = useState("");
  const [dueDate, setDueDate] = useState("2026-12-31");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setItems(parsed);
      }
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignore
    }
  }, [items]);

  const addDeadline = () => {
    if (!title.trim() || !dueDate) return;
    setItems((prev) => [
      ...prev,
      {
        id: String(Date.now()),
        subject: subject.trim() || "General",
        title: title.trim(),
        dueDate,
      },
    ]);
    setTitle("");
  };

  const sorted = [...items].sort((a, b) => a.dueDate.localeCompare(b.dueDate));

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Assignment &amp; Lab Deadline Countdown Tracker
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Keep track of college assignments and practical submissions offline in your browser.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <CalendarClock className="h-4 w-4 text-primary" />
            Add Submission Deadline
          </CardTitle>
        </CardHeader>
        <CardContent className="grid gap-2 sm:grid-cols-12">
          <Input
            className="sm:col-span-3"
            placeholder="Subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
          />
          <Input
            className="sm:col-span-5"
            placeholder="Assignment / Lab Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <Input
            className="sm:col-span-2"
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />
          <Button className="sm:col-span-2 gap-1" onClick={addDeadline}>
            <Plus className="h-4 w-4" /> Add
          </Button>
        </CardContent>
      </Card>

      <div className="space-y-2">
        {sorted.map((it) => {
          const d = daysUntil(it.dueDate);
          const badge =
            d < 0
              ? `Overdue (${Math.abs(d)}d)`
              : d === 0
              ? "Due Today"
              : `${d} days left`;
          return (
            <div
              key={it.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-card p-3"
            >
              <div>
                <div className="text-xs font-medium text-muted-foreground">
                  {it.subject} • Due {it.dueDate}
                </div>
                <div className="font-semibold text-foreground">{it.title}</div>
              </div>
              <div className="flex items-center gap-2">
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                    d < 0
                      ? "bg-rose-500/15 text-rose-700 dark:text-rose-300"
                      : d <= 2
                      ? "bg-amber-500/15 text-amber-700 dark:text-amber-300"
                      : "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                  }`}
                >
                  {badge}
                </span>
                <Button
                  size="icon"
                  variant="ghost"
                  className="text-destructive"
                  onClick={() => setItems((prev) => prev.filter((x) => x.id !== it.id))}
                  aria-label="Delete deadline"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          );
        })}
      </div>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="assignment-deadline-tracker"
        title="How to Never Miss a College Submission"
        steps={[
          "Add each assignment or lab file with its subject and due date.",
          "Items automatically sort by nearest deadline and save locally in your browser.",
        ]}
        faqs={[
          {
            question: "Are deadlines stored privately?",
            answer: "Yes, everything stays inside your browser's localStorage.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/front-page-maker", label: "Assignment & Practical Front Page Maker" },
          { href: "/tools/exam-countdown", label: "Exam Countdown Timer" },
        ]}
      />
    </div>
  );
}
