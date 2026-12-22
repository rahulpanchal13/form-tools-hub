"use client";

import { useMemo, useState } from "react";
import { Calculator, CheckCircle2, AlertTriangle } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface PatternPreset {
  label: string;
  intMax: number;
  extMax: number;
  overallPassPct: number;
  extMinPct: number;
}

const PRESETS: PatternPreset[] = [
  { label: "GTU (30 + 70)", intMax: 30, extMax: 70, overallPassPct: 40, extMinPct: 33 },
  { label: "Univ (30 + 70 / 35%)", intMax: 30, extMax: 70, overallPassPct: 35, extMinPct: 35 },
  { label: "Pattern (20 + 80)", intMax: 20, extMax: 80, overallPassPct: 40, extMinPct: 35 },
  { label: "50 + 50 Pattern", intMax: 50, extMax: 50, overallPassPct: 40, extMinPct: 40 },
];

export default function InternalMarksCalculatorPage() {
  const [intObtained, setIntObtained] = useState("18");
  const [intMax, setIntMax] = useState("30");
  const [extMax, setExtMax] = useState("70");
  const [overallPassPct, setOverallPassPct] = useState("40");
  const [extMinPct, setExtMinPct] = useState("33");

  const stats = useMemo(() => {
    const iMax = Math.max(0, Number(intMax) || 0);
    const iObt = Math.min(iMax, Math.max(0, Number(intObtained) || 0));
    const eMax = Math.max(1, Number(extMax) || 70);
    const totalMax = iMax + eMax;
    const oPassPct = Math.min(100, Math.max(1, Number(overallPassPct) || 40));
    const ePassPct = Math.min(100, Math.max(0, Number(extMinPct) || 0));

    const minTotalMarks = Math.ceil((oPassPct / 100) * totalMax);
    const minExtByOverall = Math.max(0, minTotalMarks - iObt);
    const minExtByRule = Math.ceil((ePassPct / 100) * eMax);
    const requiredExt = Math.max(minExtByOverall, minExtByRule);
    const possible = requiredExt <= eMax;

    const targets = [
      { label: "85% (AA / O)", pct: 85 },
      { label: "75% (AB / A+)", pct: 75 },
      { label: "65% (BB / A)", pct: 65 },
      { label: "55% (BC / B)", pct: 55 },
      { label: "45% (CC / C)", pct: 45 },
    ].map((t) => {
      const neededTotal = Math.ceil((t.pct / 100) * totalMax);
      const neededExt = Math.max(minExtByRule, neededTotal - iObt);
      return {
        ...t,
        neededExt,
        achievable: neededExt <= eMax,
      };
    });

    return {
      iObt,
      iMax,
      eMax,
      totalMax,
      requiredExt,
      possible,
      targets,
    };
  }, [intObtained, intMax, extMax, overallPassPct, extMinPct]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          College Passing &amp; Internal / External Marks Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Check how many marks you need in your final External theory exam to pass or
          score top grades based on your Internal / Mid-Sem marks.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {PRESETS.map((p) => (
          <Button
            key={p.label}
            type="button"
            size="sm"
            variant="outline"
            onClick={() => {
              setIntMax(String(p.intMax));
              setExtMax(String(p.extMax));
              setOverallPassPct(String(p.overallPassPct));
              setExtMinPct(String(p.extMinPct));
            }}
          >
            {p.label}
          </Button>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calculator className="h-5 w-5 text-primary" />
              Exam Pattern &amp; Internal Marks
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="int-obt">Internal Marks Scored</Label>
                <Input
                  id="int-obt"
                  type="number"
                  min={0}
                  value={intObtained}
                  onChange={(e) => setIntObtained(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="int-max">Internal Max Marks</Label>
                <Input
                  id="int-max"
                  type="number"
                  min={0}
                  value={intMax}
                  onChange={(e) => setIntMax(e.target.value)}
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="ext-max">External Max</Label>
                <Input
                  id="ext-max"
                  type="number"
                  min={1}
                  value={extMax}
                  onChange={(e) => setExtMax(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="overall-pct">Overall Pass %</Label>
                <Input
                  id="overall-pct"
                  type="number"
                  min={1}
                  max={100}
                  value={overallPassPct}
                  onChange={(e) => setOverallPassPct(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="ext-pct">Ext Min Pass %</Label>
                <Input
                  id="ext-pct"
                  type="number"
                  min={0}
                  max={100}
                  value={extMinPct}
                  onChange={(e) => setExtMinPct(e.target.value)}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="flex flex-col justify-between">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Minimum External Marks Needed</CardTitle>
              <Badge variant={stats.possible ? "default" : "destructive"}>
                {stats.possible ? "Passable" : "Shortage"}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-xl border border-border bg-muted/40 p-4 text-center">
              <div className="text-xs font-medium text-muted-foreground">
                Minimum Needed Out of {stats.eMax}
              </div>
              <div className="mt-1 text-4xl font-extrabold tracking-tight text-foreground">
                {stats.requiredExt} / {stats.eMax}
              </div>
              <div className="mt-1 text-xs text-muted-foreground">
                Total Subject Marks: {stats.totalMax} ({stats.iObt} Internal +{" "}
                {stats.requiredExt} External)
              </div>
            </div>

            {stats.possible ? (
              <div className="flex items-start gap-2.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3 text-sm text-emerald-700 dark:text-emerald-300">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                <div>
                  Score at least <span className="font-bold">{stats.requiredExt}</span>{" "}
                  marks out of {stats.eMax} in your external exam to pass this
                  subject safely.
                </div>
              </div>
            ) : (
              <div className="flex items-start gap-2.5 rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                <div>
                  Required external marks ({stats.requiredExt}) exceed {stats.eMax}.
                  Check if your college gives grace marks or internal reassessment.
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">
            External Marks Required for Target Grades
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
            {stats.targets.map((t) => (
              <div
                key={t.label}
                className="rounded-lg border border-border bg-card p-3 text-center"
              >
                <div className="text-xs font-semibold text-muted-foreground">
                  {t.label}
                </div>
                <div className="mt-1 text-xl font-bold text-foreground">
                  {t.achievable ? `${t.neededExt} / ${stats.eMax}` : "Not Possible"}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="internal-marks-calculator"
        title="How to Calculate Minimum External Exam Marks to Pass"
        steps={[
          "Choose your university pattern preset (e.g. GTU 30 + 70) or enter custom Internal & External max marks.",
          "Enter the Internal / Mid-Sem marks you already scored.",
          "View the exact minimum External marks required to pass and the score needed for AA, AB, BB, and BC grades.",
        ]}
        faqs={[
          {
            question: "Does this check both overall passing % and external minimum %?",
            answer:
              "Yes, it enforces both rules simultaneously so you never fall short on either overall marks or external theory marks.",
          },
          {
            question: "What is GTU's passing rule for 30+70 subjects?",
            answer:
              "In GTU 70-mark external + 30-mark internal subjects, students generally need at least 23/70 (33%) in external and 40/100 overall.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/sgpa-calculator", label: "SGPA to CGPA Calc" },
          { href: "/tools/target-cgpa-calculator", label: "Target CGPA Predictor" },
          { href: "/tools/attendance-calculator", label: "75% Attendance Calc" },
        ]}
      />
    </div>
  );
}
