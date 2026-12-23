"use client";

import { useMemo, useState } from "react";
import { HeartPulse } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function StudentBmrProteinCalculatorPage() {
  const [weightKg, setWeightKg] = useState("65");
  const [heightCm, setHeightCm] = useState("172");
  const [age, setAge] = useState("20");
  const [gender, setGender] = useState<"male" | "female">("male");
  const [activity, setActivity] = useState("1.55");

  const res = useMemo(() => {
    const w = Math.max(20, parseFloat(weightKg) || 65);
    const h = Math.max(100, parseFloat(heightCm) || 170);
    const a = Math.max(10, parseFloat(age) || 20);
    const mult = parseFloat(activity) || 1.55;

    const bmi = w / Math.pow(h / 100, 2);
    const bmr = 10 * w + 6.25 * h - 5 * a + (gender === "male" ? 5 : -161);
    const tdee = bmr * mult;
    const proteinMin = Math.round(w * 0.8);
    const proteinActive = Math.round(w * 1.4);

    return {
      bmi: bmi.toFixed(1),
      bmr: Math.round(bmr),
      tdee: Math.round(tdee),
      proteinRange: `${proteinMin} – ${proteinActive} g/day`,
    };
  }, [weightKg, heightCm, age, gender, activity]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Student BMI, BMR &amp; Daily Protein Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Estimate BMI, Mifflin-St Jeor BMR, daily maintenance calories, and daily protein range.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <HeartPulse className="h-4 w-4 text-primary" />
            Body &amp; Activity Inputs
          </CardTitle>
        </CardHeader>
        <CardContent className="grid gap-3 sm:grid-cols-5">
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Weight (kg)</label>
            <Input type="number" min={20} value={weightKg} onChange={(e) => setWeightKg(e.target.value)} />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Height (cm)</label>
            <Input type="number" min={100} value={heightCm} onChange={(e) => setHeightCm(e.target.value)} />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Age (yrs)</label>
            <Input type="number" min={10} value={age} onChange={(e) => setAge(e.target.value)} />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Gender</label>
            <select
              value={gender}
              onChange={(e) => setGender(e.target.value as "male" | "female")}
              className="w-full rounded-md border border-border bg-background px-2 py-2 text-sm"
            >
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>
          </div>
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Activity</label>
            <select
              value={activity}
              onChange={(e) => setActivity(e.target.value)}
              className="w-full rounded-md border border-border bg-background px-2 py-2 text-sm"
            >
              <option value="1.2">Sedentary (1.2)</option>
              <option value="1.375">Light (1.375)</option>
              <option value="1.55">Moderate (1.55)</option>
              <option value="1.725">Active (1.725)</option>
            </select>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-xl border border-border bg-primary/10 p-4">
          <div className="text-xs text-muted-foreground">Maintenance (TDEE)</div>
          <div className="text-2xl font-extrabold text-primary">{res.tdee} kcal</div>
        </div>
        <div className="rounded-xl border border-border bg-muted/30 p-4">
          <div className="text-xs text-muted-foreground">BMR</div>
          <div className="text-2xl font-extrabold text-foreground">{res.bmr} kcal</div>
        </div>
        <div className="rounded-xl border border-border bg-muted/30 p-4">
          <div className="text-xs text-muted-foreground">BMI</div>
          <div className="text-2xl font-extrabold text-foreground">{res.bmi}</div>
        </div>
        <div className="rounded-xl border border-border bg-muted/30 p-4">
          <div className="text-xs text-muted-foreground">Protein Target</div>
          <div className="text-lg font-extrabold text-foreground">{res.proteinRange}</div>
        </div>
      </div>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="student-bmr-protein-calculator"
        title="How Student Calorie & Protein Targets Are Estimated"
        steps={[
          "Enter weight, height, age, gender, and weekly activity level.",
          "Protein range spans sedentary baseline (0.8 g/kg) to active/fitness (1.4 g/kg).",
        ]}
        faqs={[
          {
            question: "What is normal BMI range?",
            answer: "18.5 to 24.9 kg/m² for general adults.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/sleep-cycle-calculator", label: "Sleep Cycle & Wake-Up Calculator" },
          { href: "/tools/running-pace-calculator", label: "Running Pace & Physical Test Calc" },
        ]}
      />
    </div>
  );
}
