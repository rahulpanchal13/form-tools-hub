"use client";

import { useEffect, useState } from "react";
import { CheckSquare, Plus, RotateCcw, Trash2 } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

interface HabitRow {
  id: string;
  name: string;
  days: boolean[]; // Mon..Sun (7)
}

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const STORAGE_KEY = "formseva_study_habits_v1";

const DEFAULT_HABITS: HabitRow[] = [
  { id: "h1", name: "25m Morning Formula Revision", days: [true, true, true, false, false, false, false] },
  { id: "h2", name: "Solve 20 Practice Numericals / MCQs", days: [true, true, false, false, false, false, false] },
  { id: "h3", name: "1 Hr Textbook / Lecture Review", days: [true, false, true, false, false, false, false] },
  { id: "h4", name: "Zero-Phone Deep Focus Block", days: [true, true, false, false, false, false, false] },
];

export default function StudyHabitTrackerPage() {
  const [habits, setHabits] = useState<HabitRow[]>(DEFAULT_HABITS);
  const [newHabit, setNewHabit] = useState("");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) setHabits(parsed);
      }
    } catch {
      // ignore
    }
  }, []);

  const persist = (next: HabitRow[]) => {
    setHabits(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const toggleDay = (id: string, dayIdx: number) => {
    persist(
      habits.map((h) => {
        if (h.id !== id) return h;
        const copy = [...h.days];
        copy[dayIdx] = !copy[dayIdx];
        return { ...h, days: copy };
      })
    );
  };

  const addHabit = () => {
    if (!newHabit.trim()) return;
    persist([
      ...habits,
      { id: `h-${Date.now()}`, name: newHabit.trim(), days: Array(7).fill(false) },
    ]);
    setNewHabit("");
  };

  const removeHabit = (id: string) => {
    persist(habits.filter((h) => h.id !== id));
  };

  const resetWeek = () => {
    persist(habits.map((h) => ({ ...h, days: Array(7).fill(false) })));
  };

  const totalCells = habits.length * 7;
  const checkedCells = habits.reduce((sum, h) => sum + h.days.filter(Boolean).length, 0);
  const consistency = totalCells > 0 ? Math.round((checkedCells / totalCells) * 100) : 0;

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Daily Study Habit &amp; Consistency Tracker
          </h1>
          <p className="mt-1.5 text-sm text-muted-foreground">
            Check off your daily study routines across Monday–Sunday and measure your weekly consistency score offline.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="rounded-xl border border-border bg-primary/10 px-4 py-2 text-right">
            <div className="text-[11px] text-muted-foreground">Weekly Consistency</div>
            <div className="text-xl font-extrabold text-primary">{consistency}%</div>
          </div>
          <Button type="button" variant="outline" size="sm" onClick={resetWeek}>
            <RotateCcw className="mr-1 h-4 w-4" />
            New Week
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <CheckSquare className="h-4 w-4 text-primary" />
            Weekly Study Grid
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Input
              placeholder="Add custom study habit (e.g. 30m English Vocab)..."
              value={newHabit}
              onChange={(e) => setNewHabit(e.target.value)}
              className="max-w-md"
            />
            <Button type="button" onClick={addHabit}>
              <Plus className="mr-1 h-4 w-4" />
              Add
            </Button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-border text-xs text-muted-foreground">
                  <th className="py-2 pr-3">Study Habit</th>
                  {DAYS.map((d) => (
                    <th key={d} className="px-2 py-2 text-center">
                      {d}
                    </th>
                  ))}
                  <th className="py-2 text-right">Remove</th>
                </tr>
              </thead>
              <tbody>
                {habits.map((h) => (
                  <tr key={h.id} className="border-b border-border/60">
                    <td className="py-2.5 pr-3 font-medium text-foreground">{h.name}</td>
                    {h.days.map((checked, idx) => (
                      <td key={idx} className="px-2 py-2.5 text-center">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleDay(h.id, idx)}
                          className="h-4 w-4 cursor-pointer accent-primary"
                          aria-label={`${h.name} on ${DAYS[idx]}`}
                        />
                      </td>
                    ))}
                    <td className="py-2.5 text-right">
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => removeHabit(h.id)}
                        aria-label={`Remove ${h.name}`}
                      >
                        <Trash2 className="h-4 w-4 text-muted-foreground" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="study-habit-tracker"
        title="How to Build Daily Study Consistency"
        steps={[
          "Add your 3–5 core daily study habits (revision, MCQs, reading, deep focus).",
          "Tick each day from Monday to Sunday as you complete your habit.",
          "Click New Week every Monday to reset checkboxes while keeping your habit list.",
        ]}
        faqs={[
          {
            question: "Is my habit checklist saved privately?",
            answer: "Yes, it is saved only in your browser's localStorage with zero server upload.",
          },
          {
            question: "What consistency score should I aim for?",
            answer: "Aiming for 80%+ weekly consistency beats irregular 12-hour cramming sessions.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/study-timer", label: "Pomodoro Study Timer" },
          { href: "/tools/exam-countdown", label: "Exam Countdown & Syllabus" },
          { href: "/tools/study-planner", label: "Smart Study Planner" },
        ]}
      />
    </div>
  );
}
