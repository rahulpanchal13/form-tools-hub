"use client";

import { useMemo, useState } from "react";
import { Activity, CheckCircle2, AlertTriangle } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type ExamKey = "gujarat-police" | "ssc-gd" | "agniveer";
type Gender = "male" | "female";

const STANDARDS: Record<
  ExamKey,
  {
    label: string;
    male: { minHeight: number; minWeight: number; minChest: number };
    female: { minHeight: number; minWeight: number; minChest: number };
  }
> = {
  "gujarat-police": {
    label: "Gujarat Police / PSI (Gen)",
    male: { minHeight: 165, minWeight: 50, minChest: 79 },
    female: { minHeight: 155, minWeight: 40, minChest: 0 },
  },
  "ssc-gd": {
    label: "SSC GD Constable (Gen)",
    male: { minHeight: 170, minWeight: 50, minChest: 80 },
    female: { minHeight: 157, minWeight: 45, minChest: 0 },
  },
  agniveer: {
    label: "Army Agniveer GD (Gen)",
    male: { minHeight: 169, minWeight: 50, minChest: 77 },
    female: { minHeight: 162, minWeight: 48, minChest: 0 },
  },
};

export default function PhysicalEligibilityPage() {
  const [exam, setExam] = useState<ExamKey>("gujarat-police");
  const [gender, setGender] = useState<Gender>("male");
  const [heightCm, setHeightCm] = useState("170");
  const [weightKg, setWeightKg] = useState("62");
  const [chestCm, setChestCm] = useState("82");

  const stats = useMemo(() => {
    const h = Math.max(50, Number(heightCm) || 0);
    const w = Math.max(10, Number(weightKg) || 0);
    const c = Math.max(0, Number(chestCm) || 0);

    const hMeters = h / 100;
    const bmi = w / (hMeters * hMeters);
    let bmiCategory = "Normal";
    if (bmi < 18.5) bmiCategory = "Underweight";
    else if (bmi >= 25 && bmi < 30) bmiCategory = "Overweight";
    else if (bmi >= 30) bmiCategory = "Obese";

    const req = STANDARDS[exam][gender];
    const heightOk = h >= req.minHeight;
    const weightOk = w >= req.minWeight;
    const chestOk = req.minChest === 0 || c >= req.minChest;
    const allOk = heightOk && weightOk && chestOk;

    return {
      bmi,
      bmiCategory,
      req,
      heightOk,
      weightOk,
      chestOk,
      allOk,
    };
  }, [exam, gender, heightCm, weightKg, chestCm]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Police, Army &amp; SSC GD Physical &amp; BMI Checker
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Check your BMI, Height, Weight, and Chest measurements against common
          Gujarat Police, PSI, SSC GD, and Agniveer Physical Standard Test (PST)
          norms.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {(Object.entries(STANDARDS) as [ExamKey, (typeof STANDARDS)[ExamKey]][]).map(
          ([key, item]) => (
            <Button
              key={key}
              type="button"
              size="sm"
              variant={exam === key ? "default" : "outline"}
              onClick={() => setExam(key)}
            >
              {item.label}
            </Button>
          )
        )}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2 text-base">
                <Activity className="h-4 w-4 text-primary" />
                Your Measurements
              </CardTitle>
              <div className="flex gap-1.5">
                <Button
                  type="button"
                  size="sm"
                  variant={gender === "male" ? "secondary" : "outline"}
                  onClick={() => setGender("male")}
                >
                  Male
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant={gender === "female" ? "secondary" : "outline"}
                  onClick={() => setGender("female")}
                >
                  Female
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="pst-h">Height (cm)</Label>
                <Input
                  id="pst-h"
                  type="number"
                  min={100}
                  value={heightCm}
                  onChange={(e) => setHeightCm(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="pst-w">Weight (kg)</Label>
                <Input
                  id="pst-w"
                  type="number"
                  min={20}
                  value={weightKg}
                  onChange={(e) => setWeightKg(e.target.value)}
                />
              </div>
            </div>

            {gender === "male" && (
              <div className="space-y-1.5">
                <Label htmlFor="pst-c">Unexpanded Chest (cm)</Label>
                <Input
                  id="pst-c"
                  type="number"
                  min={40}
                  value={chestCm}
                  onChange={(e) => setChestCm(e.target.value)}
                />
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="flex flex-col justify-between">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">Eligibility &amp; BMI</CardTitle>
              <Badge variant={stats.allOk ? "default" : "destructive"}>
                {stats.allOk ? "Meets General Norms" : "Below General Standard"}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-xl border border-border bg-muted/40 p-4 text-center">
              <div className="text-xs text-muted-foreground">Body Mass Index (BMI)</div>
              <div className="mt-1 text-3xl font-extrabold text-primary">
                {stats.bmi.toFixed(1)} kg/m²
              </div>
              <div className="mt-0.5 text-xs font-semibold text-foreground">
                {stats.bmiCategory} (Ideal: 18.5 – 24.9)
              </div>
            </div>

            <div className="space-y-2 text-sm">
              <div className="flex items-center justify-between rounded-lg border border-border px-3 py-2">
                <span>Height (Min {stats.req.minHeight} cm)</span>
                {stats.heightOk ? (
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                ) : (
                  <AlertTriangle className="h-4 w-4 text-destructive" />
                )}
              </div>
              <div className="flex items-center justify-between rounded-lg border border-border px-3 py-2">
                <span>Weight (Min {stats.req.minWeight} kg)</span>
                {stats.weightOk ? (
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                ) : (
                  <AlertTriangle className="h-4 w-4 text-destructive" />
                )}
              </div>
              {stats.req.minChest > 0 && (
                <div className="flex items-center justify-between rounded-lg border border-border px-3 py-2">
                  <span>Chest (Min {stats.req.minChest} cm + 5 cm exp.)</span>
                  {stats.chestOk ? (
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  ) : (
                    <AlertTriangle className="h-4 w-4 text-destructive" />
                  )}
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="physical-eligibility"
        title="How to Check Police, SSC GD & Army Physical Eligibility"
        steps={[
          "Select your target force (Gujarat Police / PSI, SSC GD, or Army Agniveer) and Gender.",
          "Enter your Height (cm), Weight (kg), and Chest (cm).",
          "View your BMI category and instant General PST eligibility check.",
        ]}
        faqs={[
          {
            question: "Are there relaxations for reserved categories or hill areas?",
            answer:
              "Yes, SC/ST and notified regions often receive height/chest relaxations as per official recruitment notifications.",
          },
          {
            question: "What is a healthy BMI for physical medical tests?",
            answer:
              "A BMI between 18.5 and 24.9 kg/m² is generally considered ideal for defence and police medical exams.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/age-calculator", label: "Exam Age Calculator" },
          { href: "/tools/dv-checklist", label: "DV Document Checklist" },
          { href: "/tools/omr-grader", label: "MCQ OMR Checker" },
        ]}
      />
    </div>
  );
}
