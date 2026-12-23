"use client";

import { useMemo, useState } from "react";
import { GraduationCap } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function MultiSemGpaForecasterPage() {
  const [currentCgpa, setCurrentCgpa] = useState("7.8");
  const [completedCredits, setCompletedCredits] = useState("90");
  const [remainingCredits, setRemainingCredits] = useState("70");
  const [targetCgpa, setTargetCgpa] = useState("8.3");

  const result = useMemo(() => {
    const cgpa = Math.max(0, Math.min(10, parseFloat(currentCgpa) || 0));
    const doneCr = Math.max(0, parseFloat(completedCredits) || 0);
    const remCr = Math.max(1, parseFloat(remainingCredits) || 1);
    const target = Math.max(0, Math.min(10, parseFloat(targetCgpa) || 0));

    const totalCr = doneCr + remCr;
    const reqPoints = target * totalCr - cgpa * doneCr;
    const reqSgpa = reqPoints / remCr;

    let status = "Achievable with consistent effort";
    if (reqSgpa > 10) status = "Not mathematically possible (> 10.0 SGPA)";
    else if (reqSgpa <= cgpa) status = "Comfortably achievable";

    return {
      totalCr,
      reqSgpa: reqSgpa.toFixed(2),
      feasible: reqSgpa <= 10 && reqSgpa >= 0,
      status,
    };
  }, [currentCgpa, completedCredits, remainingCredits, targetCgpa]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Multi-Sem GPA &amp; Credit Forecaster
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Find the exact credit-weighted average SGPA required in remaining semesters to hit your graduation CGPA goal.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <GraduationCap className="h-4 w-4 text-primary" />
              Credit &amp; CGPA Inputs
            </CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">Current CGPA</label>
              <Input type="number" step="0.05" min={0} max={10} value={currentCgpa} onChange={(e) => setCurrentCgpa(e.target.value)} />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">Completed Credits</label>
              <Input type="number" min={0} value={completedCredits} onChange={(e) => setCompletedCredits(e.target.value)} />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">Remaining Credits</label>
              <Input type="number" min={1} value={remainingCredits} onChange={(e) => setRemainingCredits(e.target.value)} />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">Target Final CGPA</label>
              <Input type="number" step="0.05" min={0} max={10} value={targetCgpa} onChange={(e) => setTargetCgpa(e.target.value)} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Required Future Performance</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Required Avg SGPA (Next {remainingCredits} Credits)</div>
              <div
                className={`mt-1 text-3xl font-extrabold ${
                  result.feasible ? "text-primary" : "text-rose-600 dark:text-rose-400"
                }`}
              >
                {result.reqSgpa}
              </div>
              <div className="mt-1 text-xs text-muted-foreground">{result.status}</div>
            </div>
            <div className="rounded-lg border border-border bg-muted/30 p-3 text-sm">
              Total Degree Credits: <span className="font-bold">{result.totalCr}</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="multi-sem-gpa-forecaster"
        title="How Credit-Weighted CGPA Forecasting Works"
        steps={[
          "Enter your current CGPA, total credits completed so far, and remaining degree credits.",
          "Set your target graduation CGPA to see the exact average SGPA needed across remaining credits.",
        ]}
        faqs={[
          {
            question: "Why use credits instead of semester count?",
            answer: "Different semesters carry different credit loads (e.g., 22 vs 16 credits), so credit-weighting is exact.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/target-cgpa-calculator", label: "Target CGPA Calculator" },
          { href: "/tools/atkt-credit-calculator", label: "ATKT & Credit Backlog Checker" },
        ]}
      />
    </div>
  );
}
