"use client";

import { useMemo, useState } from "react";
import { Target, Sparkles, AlertCircle } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type ModeType = "semesters" | "credits";

export default function TargetCgpaCalculatorPage() {
  const [mode, setMode] = useState<ModeType>("semesters");
  const [currentCgpa, setCurrentCgpa] = useState<string>("7.4");
  const [targetCgpa, setTargetCgpa] = useState<string>("8.0");
  const [completedUnits, setCompletedUnits] = useState<string>("4");
  const [remainingUnits, setRemainingUnits] = useState<string>("2");

  const result = useMemo(() => {
    const curr = Math.min(10, Math.max(0, Number(currentCgpa) || 0));
    const target = Math.min(10, Math.max(0, Number(targetCgpa) || 0));
    const comp = Math.max(0, Number(completedUnits) || 0);
    const rem = Math.max(0, Number(remainingUnits) || 0);

    if (rem <= 0) {
      return { requiredSgpa: 0, valid: false, status: "invalid" as const };
    }

    const total = comp + rem;
    const requiredSgpa = (target * total - curr * comp) / rem;

    let status: "easy" | "achievable" | "impossible" | "already" = "achievable";
    if (requiredSgpa <= 0) {
      status = "already";
    } else if (requiredSgpa > 10) {
      status = "impossible";
    } else if (requiredSgpa <= curr) {
      status = "easy";
    }

    return {
      requiredSgpa,
      valid: true,
      status,
    };
  }, [currentCgpa, targetCgpa, completedUnits, remainingUnits]);

  function switchMode(nextMode: ModeType) {
    setMode(nextMode);
    if (nextMode === "credits") {
      setCompletedUnits("80");
      setRemainingUnits("40");
    } else {
      setCompletedUnits("4");
      setRemainingUnits("2");
    }
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Target CGPA Predictor (Required SGPA Calculator)
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Find the exact SGPA / SPI you need in your remaining semesters or credits to
          reach your dream CGPA for placements, scholarships, or higher studies.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5 text-primary" />
                Academic Details
              </CardTitle>
              <div className="flex gap-1.5">
                <Button
                  type="button"
                  size="sm"
                  variant={mode === "semesters" ? "default" : "outline"}
                  onClick={() => switchMode("semesters")}
                >
                  By Semesters
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant={mode === "credits" ? "default" : "outline"}
                  onClick={() => switchMode("credits")}
                >
                  By Credits
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="curr-cgpa">Current CGPA / CPI</Label>
                <Input
                  id="curr-cgpa"
                  type="number"
                  step="0.01"
                  min={0}
                  max={10}
                  value={currentCgpa}
                  onChange={(e) => setCurrentCgpa(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="target-cgpa">Target CGPA / CPI</Label>
                <Input
                  id="target-cgpa"
                  type="number"
                  step="0.01"
                  min={0}
                  max={10}
                  value={targetCgpa}
                  onChange={(e) => setTargetCgpa(e.target.value)}
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {[7.0, 7.5, 8.0, 8.5, 9.0].map((preset) => (
                <Button
                  key={preset}
                  type="button"
                  size="sm"
                  variant={Number(targetCgpa) === preset ? "secondary" : "outline"}
                  onClick={() => setTargetCgpa(preset.toFixed(1))}
                >
                  Target {preset.toFixed(1)}
                </Button>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="completed-units">
                  {mode === "semesters" ? "Completed Semesters" : "Completed Credits"}
                </Label>
                <Input
                  id="completed-units"
                  type="number"
                  min={0}
                  value={completedUnits}
                  onChange={(e) => setCompletedUnits(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="remaining-units">
                  {mode === "semesters" ? "Remaining Semesters" : "Remaining Credits"}
                </Label>
                <Input
                  id="remaining-units"
                  type="number"
                  min={1}
                  value={remainingUnits}
                  onChange={(e) => setRemainingUnits(e.target.value)}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="flex flex-col justify-between">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Required SGPA / SPI</CardTitle>
              {result.valid && (
                <Badge
                  variant={
                    result.status === "impossible" ? "destructive" : "default"
                  }
                >
                  {result.status === "impossible"
                    ? "Not Possible (>10)"
                    : result.status === "already"
                    ? "Already Achieved"
                    : result.status === "easy"
                    ? "Very Achievable"
                    : "Challenging"}
                </Badge>
              )}
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-xl border border-border bg-muted/40 p-5 text-center">
              <div className="text-xs font-medium text-muted-foreground">
                Average SGPA Needed in Remaining{" "}
                {mode === "semesters" ? "Semesters" : "Credits"}
              </div>
              <div className="mt-1 text-4xl font-extrabold tracking-tight text-foreground">
                {result.valid ? Math.max(0, result.requiredSgpa).toFixed(2) : "—"}
              </div>
              <div className="mt-1 text-xs text-muted-foreground">
                Out of 10.00 scale
              </div>
            </div>

            {result.valid && result.status === "impossible" && (
              <div className="flex items-start gap-2.5 rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <div>
                  Reaching <span className="font-semibold">{targetCgpa}</span> in{" "}
                  {remainingUnits} {mode} requires{" "}
                  <span className="font-bold">{result.requiredSgpa.toFixed(2)}</span>{" "}
                  SGPA, which exceeds 10.00. Try lowering your target slightly or
                  including more semesters.
                </div>
              </div>
            )}

            {result.valid && result.status !== "impossible" && (
              <div className="flex items-start gap-2.5 rounded-lg border border-primary/25 bg-primary/5 p-3 text-sm text-foreground">
                <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <div>
                  Score an average of{" "}
                  <span className="font-bold">
                    {Math.max(0, result.requiredSgpa).toFixed(2)}
                  </span>{" "}
                  SGPA across your remaining {remainingUnits} {mode} to finish with{" "}
                  <span className="font-semibold">{targetCgpa}</span> CGPA.
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="target-cgpa-calculator"
        title="How to Predict Required SGPA for Your Target CGPA"
        steps={[
          "Choose By Semesters (equal credits) or By Credits (credit-weighted).",
          "Enter your Current CGPA/CPI, Target CGPA, Completed semesters/credits, and Remaining semesters/credits.",
          "See the exact average SGPA needed in your upcoming semesters.",
        ]}
        faqs={[
          {
            question: "What if the required SGPA is above 10.00?",
            answer:
              "That means the target CGPA cannot be reached within the remaining semesters; try adjusting your target slightly.",
          },
          {
            question: "Does this work for GTU CPI and university CGPA?",
            answer:
              "Yes, it works for all 10-point CGPA/CPI grading systems including GTU, Gujarat University, and CBSE/UGC colleges.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/sgpa-calculator", label: "SGPA to CGPA Calc" },
          { href: "/tools/percentage-cgpa", label: "Percentage & CGPA Calc" },
          { href: "/tools/attendance-calculator", label: "75% Attendance Calc" },
        ]}
      />
    </div>
  );
}
