"use client";

import { useMemo, useState } from "react";
import { Award, Plus, Trash2 } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

interface Criterion {
  id: string;
  name: string;
  scored: string;
  maxMarks: string;
}

const INITIAL_CRITERIA: Criterion[] = [
  { id: "c1", name: "Practical Performance / Code", scored: "18", maxMarks: "20" },
  { id: "c2", name: "Lab Journal / Project Report", scored: "9", maxMarks: "10" },
  { id: "c3", name: "Oral Viva / Q&A", scored: "8", maxMarks: "10" },
  { id: "c4", name: "Attendance & Regularity", scored: "9", maxMarks: "10" },
];

export default function RubricScoreCalculatorPage() {
  const [criteria, setCriteria] = useState<Criterion[]>(INITIAL_CRITERIA);

  const addCriterion = () => {
    setCriteria([
      ...criteria,
      { id: `c-${Date.now()}`, name: `Component ${criteria.length + 1}`, scored: "8", maxMarks: "10" },
    ]);
  };

  const updateCriterion = (id: string, patch: Partial<Criterion>) => {
    setCriteria(criteria.map((c) => (c.id === id ? { ...c, ...patch } : c)));
  };

  const removeCriterion = (id: string) => {
    if (criteria.length <= 1) return;
    setCriteria(criteria.filter((c) => c.id !== id));
  };

  const summary = useMemo(() => {
    let totalScored = 0;
    let totalMax = 0;
    for (const c of criteria) {
      totalScored += Math.max(0, parseFloat(c.scored) || 0);
      totalMax += Math.max(0, parseFloat(c.maxMarks) || 0);
    }
    const pct = totalMax > 0 ? (totalScored / totalMax) * 100 : 0;
    const grade =
      pct >= 90 ? "AA / O" : pct >= 80 ? "AB / A+" : pct >= 70 ? "BB / A" : pct >= 60 ? "BC / B+" : pct >= 40 ? "CC / Pass" : "Below Pass";
    return {
      totalScored: totalScored.toFixed(1),
      totalMax: totalMax.toFixed(1),
      pct: pct.toFixed(1),
      grade,
    };
  }, [criteria]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Project &amp; Viva Internal Marks Rubric Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Estimate your college practical, mini-project, or internal assessment total across Journal, Viva, Performance, and Attendance.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Award className="h-4 w-4 text-primary" />
            Assessment Components
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-12 gap-2 text-xs font-medium text-muted-foreground">
            <div className="col-span-6">Component</div>
            <div className="col-span-2">Scored</div>
            <div className="col-span-3">Out Of</div>
            <div className="col-span-1">Del</div>
          </div>

          <div className="space-y-2">
            {criteria.map((c) => (
              <div key={c.id} className="grid grid-cols-12 items-center gap-2">
                <Input
                  value={c.name}
                  onChange={(e) => updateCriterion(c.id, { name: e.target.value })}
                  className="col-span-6"
                />
                <Input
                  type="number"
                  min={0}
                  step="0.5"
                  value={c.scored}
                  onChange={(e) => updateCriterion(c.id, { scored: e.target.value })}
                  className="col-span-2"
                />
                <Input
                  type="number"
                  min={1}
                  step="0.5"
                  value={c.maxMarks}
                  onChange={(e) => updateCriterion(c.id, { maxMarks: e.target.value })}
                  className="col-span-3"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => removeCriterion(c.id)}
                  className="col-span-1"
                  aria-label={`Remove ${c.name}`}
                >
                  <Trash2 className="h-4 w-4 text-muted-foreground" />
                </Button>
              </div>
            ))}
          </div>

          <Button type="button" variant="outline" size="sm" onClick={addCriterion}>
            <Plus className="mr-1 h-4 w-4" />
            Add Component
          </Button>

          <div className="grid gap-3 pt-2 sm:grid-cols-3">
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Total Internal Marks</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">
                {summary.totalScored} / {summary.totalMax}
              </div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Percentage</div>
              <div className="mt-1 text-2xl font-extrabold text-foreground">{summary.pct}%</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Estimated Grade</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">{summary.grade}</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="rubric-score-calculator"
        title="How to Estimate Practical & Project Rubric Marks"
        steps={[
          "List your college's internal assessment components (Performance, Journal, Viva, Attendance).",
          "Enter your expected or scored marks out of the maximum marks for each component.",
          "View your combined score, percentage, and estimated grade instantly.",
        ]}
        faqs={[
          {
            question: "Can I add custom rubric rows like Presentation or Team Peer Review?",
            answer: "Yes, click Add Component to add as many rows as needed.",
          },
          {
            question: "Can I also check how many marks I need in the final theory exam?",
            answer: "Yes, use our Internal & Final Marks Calculator.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/internal-marks-calculator", label: "Internal & Final Marks Calc" },
          { href: "/tools/weighted-grade-calculator", label: "Weighted Grade Calculator" },
          { href: "/tools/atkt-credit-calculator", label: "Semester Credit & ATKT" },
        ]}
      />
    </div>
  );
}
