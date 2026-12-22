"use client";

import { useMemo, useState } from "react";
import { Award, Plus, Trash2 } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

interface SubjectMark {
  name: string;
  scored: number;
  max: number;
  isCore: boolean;
}

export default function BestOfFivePage() {
  const [subjects, setSubjects] = useState<SubjectMark[]>([
    { name: "English", scored: 86, max: 100, isCore: false },
    { name: "Physics", scored: 82, max: 100, isCore: true },
    { name: "Chemistry", scored: 79, max: 100, isCore: true },
    { name: "Mathematics / Biology", scored: 88, max: 100, isCore: true },
    { name: "Computer / Elective", scored: 92, max: 100, isCore: false },
    { name: "Additional Subject", scored: 74, max: 100, isCore: false },
  ]);

  const stats = useMemo(() => {
    const pctList = subjects.map((s) => {
      const m = Math.max(1, Number(s.max) || 100);
      const sc = Math.min(m, Math.max(0, Number(s.scored) || 0));
      return {
        ...s,
        sc,
        m,
        pct: (sc / m) * 100,
      };
    });

    const totalScored = pctList.reduce((acc, s) => acc + s.sc, 0);
    const totalMax = pctList.reduce((acc, s) => acc + s.m, 0);
    const overallPct = totalMax > 0 ? (totalScored / totalMax) * 100 : 0;

    const topFive = [...pctList].sort((a, b) => b.pct - a.pct).slice(0, 5);
    const topFiveScored = topFive.reduce((acc, s) => acc + s.sc, 0);
    const topFiveMax = topFive.reduce((acc, s) => acc + s.m, 0);
    const bestOfFivePct = topFiveMax > 0 ? (topFiveScored / topFiveMax) * 100 : 0;

    const coreList = pctList.filter((s) => s.isCore);
    const coreScored = coreList.reduce((acc, s) => acc + s.sc, 0);
    const coreMax = coreList.reduce((acc, s) => acc + s.m, 0);
    const corePct = coreMax > 0 ? (coreScored / coreMax) * 100 : 0;

    return {
      overallPct,
      bestOfFivePct,
      corePct,
      coreCount: coreList.length,
    };
  }, [subjects]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Best of 5 &amp; PCM/PCB Percentage Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Enter your 10th or 12th Board subject marks to calculate Overall %, Best of
          5 Subjects %, and Core (PCM/PCB) %.
        </p>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0">
          <CardTitle className="flex items-center gap-2 text-base">
            <Award className="h-4 w-4 text-primary" />
            Subject Marks
          </CardTitle>
          <Button
            type="button"
            size="sm"
            variant="secondary"
            onClick={() =>
              setSubjects((prev) => [
                ...prev,
                {
                  name: `Subject ${prev.length + 1}`,
                  scored: 75,
                  max: 100,
                  isCore: false,
                },
              ])
            }
          >
            <Plus className="h-3.5 w-3.5" />
            Add Subject
          </Button>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-12 gap-2 px-1 text-xs font-semibold text-muted-foreground">
            <span className="col-span-5">Subject</span>
            <span className="col-span-2">Scored</span>
            <span className="col-span-2">Max</span>
            <span className="col-span-2 text-center">PCM/PCB</span>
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
                value={sub.scored}
                onChange={(e) => {
                  const copy = [...subjects];
                  copy[idx].scored = Math.max(0, Number(e.target.value) || 0);
                  setSubjects(copy);
                }}
                className="col-span-2 h-9 text-sm"
              />
              <Input
                type="number"
                min={1}
                value={sub.max}
                onChange={(e) => {
                  const copy = [...subjects];
                  copy[idx].max = Math.max(1, Number(e.target.value) || 100);
                  setSubjects(copy);
                }}
                className="col-span-2 h-9 text-sm"
              />
              <div className="col-span-2 flex justify-center">
                <Button
                  type="button"
                  size="sm"
                  variant={sub.isCore ? "default" : "outline"}
                  onClick={() => {
                    const copy = [...subjects];
                    copy[idx].isCore = !copy[idx].isCore;
                    setSubjects(copy);
                  }}
                >
                  {sub.isCore ? "Core" : "Other"}
                </Button>
              </div>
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

          <div className="grid gap-3 rounded-xl border border-border bg-muted/40 p-4 text-center sm:grid-cols-3">
            <div>
              <div className="text-xs text-muted-foreground">Best of 5 Subjects %</div>
              <div className="mt-1 text-3xl font-extrabold text-primary">
                {stats.bestOfFivePct.toFixed(2)}%
              </div>
            </div>
            <div>
              <div className="text-xs text-muted-foreground">Overall % (All)</div>
              <div className="mt-1 text-2xl font-bold text-foreground">
                {stats.overallPct.toFixed(2)}%
              </div>
            </div>
            <div>
              <div className="text-xs text-muted-foreground">
                Core PCM/PCB % ({stats.coreCount})
              </div>
              <div className="mt-1 text-2xl font-bold text-foreground">
                {stats.coreCount > 0 ? `${stats.corePct.toFixed(2)}%` : "—"}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="best-of-five"
        title="How to Calculate Best of 5 & PCM/PCB Percentage"
        steps={[
          "Enter all your 10th or 12th Board subjects, scored marks, and max marks.",
          "Mark Physics, Chemistry, and Maths/Biology as Core to get your PCM/PCB percentage.",
          "Instantly view your Best of 5 %, Overall %, and Core % together.",
        ]}
        faqs={[
          {
            question: "How does Best of 5 work?",
            answer:
              "It automatically picks your top 5 highest-scoring subjects out of 6 or 7 subjects and calculates their combined percentage.",
          },
          {
            question: "Can I use this for CBSE, GSEB, and ICSE?",
            answer:
              "Yes, it works for all Indian school boards regardless of whether you have 5, 6, or 7 subjects.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/percentage-cgpa", label: "Percentage & CGPA Calc" },
          { href: "/tools/merit-calculator", label: "Board + Entrance Merit" },
          { href: "/tools/sgpa-calculator", label: "SGPA to CGPA Calc" },
        ]}
      />
    </div>
  );
}
