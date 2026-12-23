"use client";

import { useEffect, useMemo, useState } from "react";
import { BookOpen, Plus, Trash2 } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

interface SubjectGoal {
  id: string;
  subject: string;
  targetHrs: number;
  doneHrs: number;
}

const STORAGE_KEY = "formseva_weekly_study_goals_v1";

const DEFAULT_GOALS: SubjectGoal[] = [
  { id: "1", subject: "Physics", targetHrs: 12, doneHrs: 7 },
  { id: "2", subject: "Chemistry", targetHrs: 10, doneHrs: 6 },
  { id: "3", subject: "Maths / Coding", targetHrs: 14, doneHrs: 9 },
];

export default function WeeklyStudyGoalTrackerPage() {
  const [goals, setGoals] = useState<SubjectGoal[]>(DEFAULT_GOALS);
  const [subject, setSubject] = useState("");
  const [targetHrs, setTargetHrs] = useState("10");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) setGoals(parsed);
      }
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(goals));
    } catch {
      // ignore
    }
  }, [goals]);

  const addGoal = () => {
    if (!subject.trim()) return;
    setGoals((prev) => [
      ...prev,
      {
        id: String(Date.now()),
        subject: subject.trim(),
        targetHrs: Math.max(1, parseFloat(targetHrs) || 10),
        doneHrs: 0,
      },
    ]);
    setSubject("");
  };

  const adjustDone = (id: string, delta: number) => {
    setGoals((prev) =>
      prev.map((g) =>
        g.id === id ? { ...g, doneHrs: Math.max(0, g.doneHrs + delta) } : g
      )
    );
  };

  const totals = useMemo(() => {
    const target = goals.reduce((s, g) => s + g.targetHrs, 0);
    const done = goals.reduce((s, g) => s + g.doneHrs, 0);
    const pct = target > 0 ? Math.min(100, Math.round((done / target) * 100)) : 0;
    return { target, done, pct };
  }, [goals]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Subject-Wise Weekly Study Goal Tracker
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Track weekly target vs completed study hours per subject. Saved offline in your browser.
        </p>
      </div>

      <div className="rounded-xl border border-border bg-primary/10 p-4">
        <div className="flex items-center justify-between text-sm">
          <span className="font-semibold text-foreground">Weekly Progress</span>
          <span className="font-bold text-primary">
            {totals.done} / {totals.target} hrs ({totals.pct}%)
          </span>
        </div>
        <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-muted">
          <div className="h-full bg-primary transition-all" style={{ width: `${totals.pct}%` }} />
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <BookOpen className="h-4 w-4 text-primary" />
            Add Subject Goal
          </CardTitle>
        </CardHeader>
        <CardContent className="grid gap-2 sm:grid-cols-12">
          <Input
            className="sm:col-span-7"
            placeholder="Subject Name"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
          />
          <Input
            className="sm:col-span-3"
            type="number"
            min={1}
            value={targetHrs}
            onChange={(e) => setTargetHrs(e.target.value)}
            placeholder="Target hrs"
          />
          <Button className="sm:col-span-2 gap-1" onClick={addGoal}>
            <Plus className="h-4 w-4" /> Add
          </Button>
        </CardContent>
      </Card>

      <div className="space-y-2">
        {goals.map((g) => {
          const pct = Math.min(100, Math.round((g.doneHrs / g.targetHrs) * 100));
          return (
            <div
              key={g.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-card p-3"
            >
              <div>
                <div className="font-semibold text-foreground">{g.subject}</div>
                <div className="text-xs text-muted-foreground">
                  {g.doneHrs} / {g.targetHrs} hrs ({pct}%)
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <Button size="sm" variant="outline" onClick={() => adjustDone(g.id, -0.5)}>
                  −0.5h
                </Button>
                <Button size="sm" variant="default" onClick={() => adjustDone(g.id, 1)}>
                  +1h
                </Button>
                <Button
                  size="icon"
                  variant="ghost"
                  className="text-destructive"
                  onClick={() => setGoals((prev) => prev.filter((x) => x.id !== g.id))}
                  aria-label="Delete subject"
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
        toolId="weekly-study-goal-tracker"
        title="How to Balance Weekly Subject Targets"
        steps={[
          "Add each exam subject with your target weekly hours.",
          "Tap +1h after each study block; your browser saves progress automatically.",
        ]}
        faqs={[
          {
            question: "Does it sync across devices?",
            answer: "No, it is 100% private and stored locally in your current browser.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/topic-confidence-tracker", label: "Topic Confidence Matrix" },
          { href: "/tools/study-timer", label: "Pomodoro Study Timer" },
        ]}
      />
    </div>
  );
}
