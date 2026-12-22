"use client";

import { useMemo, useState } from "react";
import { GraduationCap, Plus, Trash2 } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const GRADE_POINTS: { label: string; points: number }[] = [
  { label: "AA / O (10)", points: 10 },
  { label: "AB / A+ (9)", points: 9 },
  { label: "BB / A (8)", points: 8 },
  { label: "BC / B+ (7)", points: 7 },
  { label: "CC / B (6)", points: 6 },
  { label: "CD / C (5)", points: 5 },
  { label: "DD / P (4)", points: 4 },
  { label: "FF / F (0)", points: 0 },
];

interface SubjectRow {
  name: string;
  credits: number;
  points: number;
}

export default function SubjectSgpaCalculatorPage() {
  const [subjects, setSubjects] = useState<SubjectRow[]>([
    { name: "Subject 1 (Maths)", credits: 4, points: 9 },
    { name: "Subject 2 (Core Theory)", credits: 4, points: 8 },
    { name: "Subject 3 (Programming)", credits: 4, points: 10 },
    { name: "Subject 4 (Lab / Practical)", credits: 2, points: 9 },
    { name: "Subject 5 (Elective)", credits: 3, points: 8 },
  ]);

  const stats = useMemo(() => {
    let totalCredits = 0;
    let totalPoints = 0;
    for (const s of subjects) {
      const cr = Math.max(0, Number(s.credits) || 0);
      totalCredits += cr;
      totalPoints += cr * s.points;
    }
    const sgpa = totalCredits > 0 ? totalPoints / totalCredits : 0;
    return { totalCredits, totalPoints, sgpa };
  }, [subjects]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Subject-Wise Semester SGPA / SPI Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Enter each subject&apos;s credits and expected grade (AA/AB/BB or O/A+/A) to
          calculate your exact semester SGPA / SPI.
        </p>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0">
          <CardTitle className="flex items-center gap-2 text-base">
            <GraduationCap className="h-4 w-4 text-primary" />
            Semester Subjects
          </CardTitle>
          <Button
            type="button"
            size="sm"
            variant="secondary"
            onClick={() =>
              setSubjects((prev) => [
                ...prev,
                { name: `Subject ${prev.length + 1}`, credits: 3, points: 8 },
              ])
            }
          >
            <Plus className="h-3.5 w-3.5" />
            Add Subject
          </Button>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-12 gap-2 px-1 text-xs font-semibold text-muted-foreground">
            <span className="col-span-5">Subject Name</span>
            <span className="col-span-2">Credits</span>
            <span className="col-span-4">Grade</span>
            <span className="col-span-1" />
          </div>

          {subjects.map((sub, idx) => (
            <div key={idx} className="grid grid-cols-12 items-center gap-2">
              <Input
                value={sub.name}
                onChange={(e) => {
                  const copy = [...subjects];
                  copy[idx].name = e.target.value;
                  setSubjects(copy);
                }}
                className="col-span-5 h-9 text-sm"
              />
              <Input
                type="number"
                min={0}
                max={10}
                value={sub.credits}
                onChange={(e) => {
                  const copy = [...subjects];
                  copy[idx].credits = Math.max(0, Number(e.target.value) || 0);
                  setSubjects(copy);
                }}
                className="col-span-2 h-9 text-sm"
              />
              <select
                value={sub.points}
                onChange={(e) => {
                  const copy = [...subjects];
                  copy[idx].points = Number(e.target.value);
                  setSubjects(copy);
                }}
                className="col-span-4 h-9 rounded-md border border-input bg-background px-2 text-xs text-foreground"
              >
                {GRADE_POINTS.map((g) => (
                  <option key={g.points} value={g.points}>
                    {g.label}
                  </option>
                ))}
              </select>
              <Button
                type="button"
                size="icon"
                variant="ghost"
                disabled={subjects.length <= 1}
                onClick={() =>
                  setSubjects((prev) => prev.filter((_, i) => i !== idx))
                }
                className="col-span-1 h-8 w-8 text-muted-foreground hover:text-destructive"
                aria-label="Remove subject"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </Button>
            </div>
          ))}

          <div className="grid grid-cols-2 gap-3 rounded-xl border border-border bg-muted/40 p-4 text-center sm:grid-cols-3">
            <div>
              <div className="text-xs text-muted-foreground">Semester SGPA / SPI</div>
              <div className="mt-1 text-3xl font-extrabold text-foreground">
                {stats.sgpa.toFixed(2)}
              </div>
            </div>
            <div>
              <div className="text-xs text-muted-foreground">Total Credits</div>
              <div className="mt-1 text-2xl font-bold text-foreground">
                {stats.totalCredits}
              </div>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <div className="text-xs text-muted-foreground">Total Grade Points</div>
              <div className="mt-1 text-2xl font-bold text-foreground">
                {stats.totalPoints}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="subject-sgpa-calculator"
        title="How to Calculate Semester SGPA / SPI from Subjects"
        steps={[
          "Enter your Subject names and Credits for the current semester.",
          "Select the letter grade (AA/AB/BB or O/A+/A) for each subject.",
          "View your exact credit-weighted SGPA / SPI immediately.",
        ]}
        faqs={[
          {
            question: "What is the formula for SGPA / SPI?",
            answer:
              "SGPA = Sum of (Subject Credits × Grade Points) divided by Total Semester Credits.",
          },
          {
            question: "Can I use this for both GTU and UGC 10-point grading?",
            answer:
              "Yes, both GTU (AA=10, AB=9, BB=8...) and UGC (O=10, A+=9, A=8...) use the exact same 10-point scale.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/sgpa-calculator", label: "Overall CGPA Calc" },
          { href: "/tools/target-cgpa-calculator", label: "Target CGPA Predictor" },
          { href: "/tools/internal-marks-calculator", label: "Passing Marks Calc" },
        ]}
      />
    </div>
  );
}
