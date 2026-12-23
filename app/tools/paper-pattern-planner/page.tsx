"use client";

import { useMemo, useState } from "react";
import { FileSpreadsheet, Plus, Trash2 } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

interface SectionRow {
  id: string;
  title: string;
  maxMarks: string;
  targetMarks: string;
}

const GTU_DEFAULT: SectionRow[] = [
  { id: "q1", title: "Q1 (Short Questions / Definitions)", maxMarks: "14", targetMarks: "12" },
  { id: "q2", title: "Q2 (Unit 1–2 Long + Numerical)", maxMarks: "14", targetMarks: "11" },
  { id: "q3", title: "Q3 (Unit 3–4 Core Theory)", maxMarks: "14", targetMarks: "11" },
  { id: "q4", title: "Q4 (Unit 4–5 Application)", maxMarks: "14", targetMarks: "10" },
  { id: "q5", title: "Q5 (Case Study / Derivation)", maxMarks: "14", targetMarks: "10" },
];

export default function PaperPatternPlannerPage() {
  const [sections, setSections] = useState<SectionRow[]>(GTU_DEFAULT);

  const addSection = () => {
    setSections([
      ...sections,
      { id: `q-${Date.now()}`, title: `Q${sections.length + 1}`, maxMarks: "10", targetMarks: "8" },
    ]);
  };

  const updateSection = (id: string, patch: Partial<SectionRow>) => {
    setSections(sections.map((s) => (s.id === id ? { ...s, ...patch } : s)));
  };

  const removeSection = (id: string) => {
    if (sections.length <= 1) return;
    setSections(sections.filter((s) => s.id !== id));
  };

  const summary = useMemo(() => {
    let totalMax = 0;
    let totalTarget = 0;
    for (const s of sections) {
      const m = Math.max(0, parseFloat(s.maxMarks) || 0);
      const t = Math.min(m, Math.max(0, parseFloat(s.targetMarks) || 0));
      totalMax += m;
      totalTarget += t;
    }
    const pct = totalMax > 0 ? (totalTarget / totalMax) * 100 : 0;
    return {
      totalMax: totalMax.toFixed(0),
      totalTarget: totalTarget.toFixed(0),
      pct: pct.toFixed(1),
    };
  }, [sections]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Exam Question Paper Pattern &amp; Target Marks Planner
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Map your GTU (70 marks), Board, or University question paper section-by-section to plan realistic target marks before exam day.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <FileSpreadsheet className="h-4 w-4 text-primary" />
            Paper Sections (Q1–Q5)
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-12 gap-2 text-xs font-medium text-muted-foreground">
            <div className="col-span-6">Section / Question</div>
            <div className="col-span-2">Max</div>
            <div className="col-span-3">Target</div>
            <div className="col-span-1">Del</div>
          </div>

          <div className="space-y-2">
            {sections.map((s) => (
              <div key={s.id} className="grid grid-cols-12 items-center gap-2">
                <Input
                  value={s.title}
                  onChange={(e) => updateSection(s.id, { title: e.target.value })}
                  className="col-span-6"
                />
                <Input
                  type="number"
                  min={1}
                  value={s.maxMarks}
                  onChange={(e) => updateSection(s.id, { maxMarks: e.target.value })}
                  className="col-span-2"
                />
                <Input
                  type="number"
                  min={0}
                  value={s.targetMarks}
                  onChange={(e) => updateSection(s.id, { targetMarks: e.target.value })}
                  className="col-span-3"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => removeSection(s.id)}
                  className="col-span-1"
                  aria-label={`Remove ${s.title}`}
                >
                  <Trash2 className="h-4 w-4 text-muted-foreground" />
                </Button>
              </div>
            ))}
          </div>

          <Button type="button" variant="outline" size="sm" onClick={addSection}>
            <Plus className="mr-1 h-4 w-4" />
            Add Section
          </Button>

          <div className="grid gap-3 pt-2 sm:grid-cols-3">
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Planned Total Score</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">
                {summary.totalTarget} / {summary.totalMax}
              </div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Target Percentage</div>
              <div className="mt-1 text-2xl font-extrabold text-foreground">{summary.pct}%</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Sections Planned</div>
              <div className="mt-1 text-2xl font-extrabold text-foreground">{sections.length}</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="paper-pattern-planner"
        title="How to Plan Your Question Paper Target"
        steps={[
          "Customize sections Q1–Q5 to match your University or Board paper blueprint.",
          "Set realistic Target Marks per section based on your strongest units.",
          "Check your Planned Total Score and Target Percentage before revising.",
        ]}
        faqs={[
          {
            question: "Is the default template based on GTU 70-mark theory papers?",
            answer: "Yes, the 5-question × 14-mark layout matches standard GTU 70-mark theory papers, and you can edit any row.",
          },
          {
            question: "Can I also plan exam time per question?",
            answer: "Yes, use our Exam Hall Pacing Planner tool.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/exam-pacing-calculator", label: "Exam Hall Pacing Planner" },
          { href: "/tools/internal-marks-calculator", label: "Internal & Final Marks Calc" },
          { href: "/tools/exam-countdown", label: "Exam Countdown & Syllabus" },
        ]}
      />
    </div>
  );
}
