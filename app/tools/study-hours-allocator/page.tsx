"use client";

import { useMemo, useState } from "react";
import { Clock, Plus, Trash2 } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type Difficulty = "Easy" | "Medium" | "Hard";

const WEIGHTS: Record<Difficulty, number> = {
  Easy: 1,
  Medium: 2,
  Hard: 3,
};

interface SubjectItem {
  name: string;
  difficulty: Difficulty;
}

export default function StudyHoursAllocatorPage() {
  const [dailyHours, setDailyHours] = useState("6");
  const [subjects, setSubjects] = useState<SubjectItem[]>([
    { name: "Mathematics", difficulty: "Hard" },
    { name: "Physics / Core", difficulty: "Hard" },
    { name: "Chemistry / Theory", difficulty: "Medium" },
    { name: "English / Elective", difficulty: "Easy" },
  ]);

  const plan = useMemo(() => {
    const totalHrs = Math.max(0.5, Number(dailyHours) || 0);
    const totalWeight = subjects.reduce((acc, s) => acc + WEIGHTS[s.difficulty], 0);

    return subjects.map((s) => {
      const w = WEIGHTS[s.difficulty];
      const hrs = totalWeight > 0 ? (totalHrs * w) / totalWeight : 0;
      const mins = Math.round(hrs * 60);
      const hPart = Math.floor(mins / 60);
      const mPart = mins % 60;
      return {
        ...s,
        hrs,
        label: hPart > 0 ? `${hPart}h ${mPart}m` : `${mPart}m`,
        pct: totalWeight > 0 ? Math.round((w / totalWeight) * 100) : 0,
      };
    });
  }, [dailyHours, subjects]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Smart Study Hours Allocator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Enter your daily study hours and mark each subject as Easy, Medium, or
          Hard — get an optimal daily time split automatically.
        </p>
      </div>

      <Card>
        <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-2 space-y-0">
          <CardTitle className="flex items-center gap-2 text-base">
            <Clock className="h-4 w-4 text-primary" />
            Daily Study Budget &amp; Subjects
          </CardTitle>
          <Button
            type="button"
            size="sm"
            variant="secondary"
            onClick={() =>
              setSubjects((prev) => [
                ...prev,
                { name: `Subject ${prev.length + 1}`, difficulty: "Medium" },
              ])
            }
          >
            <Plus className="h-3.5 w-3.5" />
            Add Subject
          </Button>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="max-w-xs space-y-1.5">
            <Label htmlFor="sha-hrs">Total Daily Study Hours</Label>
            <Input
              id="sha-hrs"
              type="number"
              min={0.5}
              max={18}
              step="0.5"
              value={dailyHours}
              onChange={(e) => setDailyHours(e.target.value)}
            />
          </div>

          <div className="space-y-2.5">
            {subjects.map((sub, idx) => (
              <div
                key={idx}
                className="flex flex-wrap items-center gap-2 rounded-lg border border-border p-2.5"
              >
                <Input
                  value={sub.name}
                  onChange={(e) => {
                    const copy = [...subjects];
                    copy[idx].name = e.target.value;
                    setSubjects(copy);
                  }}
                  className="h-9 min-w-[160px] flex-1 text-sm"
                />
                <div className="flex gap-1">
                  {(["Easy", "Medium", "Hard"] as Difficulty[]).map((d) => (
                    <Button
                      key={d}
                      type="button"
                      size="sm"
                      variant={sub.difficulty === d ? "default" : "outline"}
                      onClick={() => {
                        const copy = [...subjects];
                        copy[idx].difficulty = d;
                        setSubjects(copy);
                      }}
                    >
                      {d}
                    </Button>
                  ))}
                </div>
                <div className="min-w-[85px] text-right text-sm font-extrabold text-primary">
                  {plan[idx]?.label}
                </div>
                <Button
                  type="button"
                  size="icon"
                  variant="ghost"
                  disabled={subjects.length <= 1}
                  onClick={() =>
                    setSubjects((prev) => prev.filter((_, i) => i !== idx))
                  }
                  className="h-8 w-8 text-muted-foreground hover:text-destructive"
                  aria-label="Remove subject"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="study-hours-allocator"
        title="How to Allocate Daily Study Hours by Subject Difficulty"
        steps={[
          "Enter how many hours per day you can study (e.g. 6 hours).",
          "Add your subjects and mark each as Easy (1×), Medium (2×), or Hard (3×).",
          "Follow the automatically calculated daily time split for balanced preparation.",
        ]}
        faqs={[
          {
            question: "How are weights assigned to Easy, Medium, and Hard?",
            answer:
              "Easy gets weight 1, Medium gets weight 2, and Hard gets weight 3, so tougher subjects receive 3× more time than easy ones.",
          },
          {
            question: "Can I use this with the Pomodoro Study Timer?",
            answer:
              "Yes, allocate your hours here and run focused sessions with our Study Timer.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/study-timer", label: "Study Timer" },
          { href: "/tools/study-planner", label: "Syllabus Tracker" },
          { href: "/tools/timetable-maker", label: "Timetable Maker" },
        ]}
      />
    </div>
  );
}
