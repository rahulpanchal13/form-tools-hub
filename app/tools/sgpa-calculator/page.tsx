"use client";

import { useMemo, useState } from "react";
import { GraduationCap, Plus, Trash2 } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface SemRow {
  name: string;
  sgpa: number;
  credits: number;
}

type FormulaType = "gtu" | "times10" | "times95";

export default function SgpaCalculatorPage() {
  const [semesters, setSemesters] = useState<SemRow[]>([
    { name: "Sem 1", sgpa: 8.1, credits: 20 },
    { name: "Sem 2", sgpa: 8.4, credits: 20 },
    { name: "Sem 3", sgpa: 8.6, credits: 22 },
    { name: "Sem 4", sgpa: 8.8, credits: 22 },
  ]);
  const [formula, setFormula] = useState<FormulaType>("gtu");

  const stats = useMemo(() => {
    let weightedSum = 0;
    let totalCredits = 0;
    for (const s of semesters) {
      const cr = Math.max(0, Number(s.credits) || 0);
      const sg = Math.min(10, Math.max(0, Number(s.sgpa) || 0));
      weightedSum += sg * cr;
      totalCredits += cr;
    }
    const cgpa = totalCredits > 0 ? weightedSum / totalCredits : 0;

    let percent = 0;
    if (formula === "gtu") {
      percent = cgpa > 0.5 ? (cgpa - 0.5) * 10 : 0;
    } else if (formula === "times10") {
      percent = cgpa * 10;
    } else {
      percent = cgpa * 9.5;
    }

    return {
      cgpa,
      totalCredits,
      percent: Math.min(100, Math.max(0, percent)),
    };
  }, [semesters, formula]);

  function addSemester() {
    setSemesters((prev) => [
      ...prev,
      { name: `Sem ${prev.length + 1}`, sgpa: 8.0, credits: 20 },
    ]);
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Semester SGPA to CGPA &amp; Percentage Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Enter Sem 1 to Sem 8 SGPA/SPI and credits to calculate your overall CGPA/CPI
          and university percentage.
        </p>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0">
          <CardTitle>Enter Semester SGPA / SPI</CardTitle>
          <Button type="button" size="sm" variant="secondary" onClick={addSemester}>
            <Plus className="h-3.5 w-3.5" />
            Add Semester
          </Button>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="space-y-2">
            <div className="grid grid-cols-12 gap-2 px-1 text-xs font-semibold text-muted-foreground">
              <span className="col-span-4">Semester</span>
              <span className="col-span-4">SGPA / SPI (0–10)</span>
              <span className="col-span-3">Credits</span>
              <span className="col-span-1" />
            </div>
            {semesters.map((sem, idx) => (
              <div key={idx} className="grid grid-cols-12 items-center gap-2">
                <Input
                  value={sem.name}
                  onChange={(e) => {
                    const copy = [...semesters];
                    copy[idx].name = e.target.value;
                    setSemesters(copy);
                  }}
                  className="col-span-4 h-9 text-sm"
                />
                <Input
                  type="number"
                  step="0.01"
                  min={0}
                  max={10}
                  value={sem.sgpa}
                  onChange={(e) => {
                    const copy = [...semesters];
                    copy[idx].sgpa = Number(e.target.value);
                    setSemesters(copy);
                  }}
                  className="col-span-4 h-9 text-sm"
                />
                <Input
                  type="number"
                  min={1}
                  value={sem.credits}
                  onChange={(e) => {
                    const copy = [...semesters];
                    copy[idx].credits = Number(e.target.value);
                    setSemesters(copy);
                  }}
                  className="col-span-3 h-9 text-sm"
                />
                <Button
                  type="button"
                  size="icon"
                  variant="ghost"
                  onClick={() =>
                    setSemesters((prev) =>
                      prev.length > 1 ? prev.filter((_, i) => i !== idx) : prev
                    )
                  }
                  disabled={semesters.length <= 1}
                  className="col-span-1 h-9 w-9 text-destructive hover:text-destructive"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>

          <div className="space-y-1.5">
            <Label>Percentage Conversion Formula</Label>
            <div className="grid gap-2 sm:grid-cols-3">
              <Button
                type="button"
                size="sm"
                variant={formula === "gtu" ? "default" : "outline"}
                onClick={() => setFormula("gtu")}
              >
                GTU: (CGPA − 0.5) × 10
              </Button>
              <Button
                type="button"
                size="sm"
                variant={formula === "times10" ? "default" : "outline"}
                onClick={() => setFormula("times10")}
              >
                Direct: CGPA × 10
              </Button>
              <Button
                type="button"
                size="sm"
                variant={formula === "times95" ? "default" : "outline"}
                onClick={() => setFormula("times95")}
              >
                UGC / CBSE: CGPA × 9.5
              </Button>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-primary/30 bg-primary/10 p-4 text-center">
              <p className="flex items-center justify-center gap-1 text-xs font-bold uppercase text-primary">
                <GraduationCap className="h-4 w-4" />
                Overall CGPA / CPI
              </p>
              <p className="mt-1 text-3xl font-bold text-foreground">
                {stats.cgpa.toFixed(2)}
              </p>
            </div>
            <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-center">
              <p className="text-xs font-bold uppercase text-emerald-700 dark:text-emerald-400">
                Equivalent %
              </p>
              <p className="mt-1 text-3xl font-bold text-foreground">
                {stats.percent.toFixed(2)}%
              </p>
            </div>
            <div className="rounded-xl border border-border bg-muted/40 p-4 text-center">
              <p className="text-xs font-bold uppercase text-muted-foreground">
                Total Credits
              </p>
              <p className="mt-1 text-3xl font-bold text-foreground">
                {stats.totalCredits}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />

      <SeoContentSection
        toolId="sgpa-calculator"
        title="How to Calculate Overall CGPA from Semester SGPAs"
        steps={[
          "Enter your SGPA / SPI and Credits for each completed semester (click Add Semester for Sem 5–8).",
          "Select your university's percentage conversion rule (GTU, Direct ×10, or UGC ×9.5).",
          "Instantly view your credit-weighted Overall CGPA / CPI and Final Percentage.",
        ]}
        faqs={[
          {
            question: "What if all my semesters have equal credits?",
            answer:
              "Leave the Credits column at the same number (e.g. 20) for every semester and it will calculate the exact average CGPA.",
          },
          {
            question: "How does GTU convert CPI/CGPA to percentage?",
            answer:
              "GTU uses the standard formula: Percentage = (CPI / CGPA - 0.5) × 10.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/percentage-cgpa", label: "Percentage & CGPA Calc" },
          { href: "/tools/biodata-maker", label: "Biodata PDF Maker" },
          { href: "/tools/age-calculator", label: "Exam Age Calculator" },
        ]}
      />
    </div>
  );
}
