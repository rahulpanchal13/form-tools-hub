"use client";

import { useMemo, useState } from "react";
import { GraduationCap, Plus, Trash2 } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

interface SubjectRow {
  id: string;
  name: string;
  credits: string;
  passed: boolean;
}

const INITIAL_SUBJECTS: SubjectRow[] = [
  { id: "s1", name: "Data Structures", credits: "5", passed: true },
  { id: "s2", name: "Database Management Systems", credits: "4", passed: true },
  { id: "s3", name: "Discrete Mathematics", credits: "4", passed: false },
  { id: "s4", name: "Digital Fundamentals", credits: "4", passed: true },
  { id: "s5", name: "Effective Technical Communication", credits: "3", passed: true },
];

export default function AtktCreditCalculatorPage() {
  const [subjects, setSubjects] = useState<SubjectRow[]>(INITIAL_SUBJECTS);
  const [minPassPct, setMinPassPct] = useState("50");
  const [maxBacklogs, setMaxBacklogs] = useState("4");

  const addSubject = () => {
    setSubjects([
      ...subjects,
      { id: `s-${Date.now()}`, name: `Subject ${subjects.length + 1}`, credits: "4", passed: true },
    ]);
  };

  const updateSubject = (id: string, patch: Partial<SubjectRow>) => {
    setSubjects(subjects.map((s) => (s.id === id ? { ...s, ...patch } : s)));
  };

  const removeSubject = (id: string) => {
    if (subjects.length <= 1) return;
    setSubjects(subjects.filter((s) => s.id !== id));
  };

  const summary = useMemo(() => {
    let totalCredits = 0;
    let earnedCredits = 0;
    let backlogCredits = 0;
    let backlogCount = 0;

    for (const s of subjects) {
      const c = Math.max(0, parseFloat(s.credits) || 0);
      totalCredits += c;
      if (s.passed) {
        earnedCredits += c;
      } else {
        backlogCredits += c;
        backlogCount += 1;
      }
    }

    const earnedPct = totalCredits > 0 ? (earnedCredits / totalCredits) * 100 : 0;
    const reqPct = Math.min(100, Math.max(0, parseFloat(minPassPct) || 50));
    const maxBk = Math.max(0, parseInt(maxBacklogs, 10) || 4);
    const eligible = earnedPct >= reqPct && backlogCount <= maxBk;

    return {
      totalCredits: totalCredits.toFixed(1),
      earnedCredits: earnedCredits.toFixed(1),
      backlogCredits: backlogCredits.toFixed(1),
      backlogCount,
      earnedPct: earnedPct.toFixed(1),
      eligible,
    };
  }, [subjects, minPassPct, maxBacklogs]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Semester Credit &amp; Backlog / ATKT Checker
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Check your earned credits, active backlog/ATKT count, and promotion eligibility against your university&apos;s credit threshold.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <GraduationCap className="h-4 w-4 text-primary" />
            University Rules &amp; Subject Credits
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">
                Minimum Earned Credits % Required
              </label>
              <Input type="number" min={0} max={100} value={minPassPct} onChange={(e) => setMinPassPct(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">
                Max Allowed Backlogs / ATKT
              </label>
              <Input type="number" min={0} value={maxBacklogs} onChange={(e) => setMaxBacklogs(e.target.value)} />
            </div>
          </div>

          <div className="space-y-2 pt-2">
            {subjects.map((s) => (
              <div key={s.id} className="grid grid-cols-12 items-center gap-2">
                <Input
                  value={s.name}
                  onChange={(e) => updateSubject(s.id, { name: e.target.value })}
                  className="col-span-6"
                  placeholder="Subject Name"
                />
                <Input
                  type="number"
                  min={0}
                  step="0.5"
                  value={s.credits}
                  onChange={(e) => updateSubject(s.id, { credits: e.target.value })}
                  className="col-span-2"
                  placeholder="Credits"
                />
                <Button
                  type="button"
                  size="sm"
                  variant={s.passed ? "default" : "destructive"}
                  onClick={() => updateSubject(s.id, { passed: !s.passed })}
                  className="col-span-3"
                >
                  {s.passed ? "Passed" : "Backlog / FF"}
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => removeSubject(s.id)}
                  className="col-span-1"
                  aria-label={`Remove ${s.name}`}
                >
                  <Trash2 className="h-4 w-4 text-muted-foreground" />
                </Button>
              </div>
            ))}
          </div>

          <Button type="button" variant="outline" size="sm" onClick={addSubject}>
            <Plus className="mr-1 h-4 w-4" />
            Add Subject
          </Button>

          <div className="grid gap-3 pt-2 sm:grid-cols-4">
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Earned Credits</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">
                {summary.earnedCredits} / {summary.totalCredits}
              </div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Credit %</div>
              <div className="mt-1 text-2xl font-extrabold text-foreground">{summary.earnedPct}%</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Backlogs ({summary.backlogCount})</div>
              <div className="mt-1 text-2xl font-extrabold text-destructive">{summary.backlogCredits} cr</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Promotion Status</div>
              <div
                className={`mt-1 text-sm font-extrabold ${
                  summary.eligible ? "text-emerald-600 dark:text-emerald-400" : "text-destructive"
                }`}
              >
                {summary.eligible ? "Eligible / Promoted" : "Detention Risk"}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="atkt-credit-calculator"
        title="How to Check Semester Credit & ATKT Eligibility"
        steps={[
          "Set your university's Minimum Earned Credit % and Max Allowed Backlogs.",
          "Enter your subjects and credits, and toggle any failed subject to Backlog / FF.",
          "Check your Earned Credits, Credit %, and Promotion Status immediately.",
        ]}
        faqs={[
          {
            question: "Does this replace official university detention rules?",
            answer:
              "No, it is a quick planner—always verify the latest academic circular from your university (e.g. GTU, Mumbai University, SPPU).",
          },
          {
            question: "Can I also calculate my SGPA or CGPA?",
            answer: "Yes, use our Subject-wise SGPA and Target CGPA calculators.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/subject-sgpa-calculator", label: "Subject-wise SGPA Calc" },
          { href: "/tools/target-cgpa-calculator", label: "Target CGPA Calculator" },
          { href: "/tools/attendance-calculator", label: "75% Attendance Tracker" },
        ]}
      />
    </div>
  );
}
