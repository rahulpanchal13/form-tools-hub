"use client";

import { useMemo, useState } from "react";
import { GraduationCap } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function CollegeFeePlannerPage() {
  const [currentFee, setCurrentFee] = useState("500000");
  const [yearsAway, setYearsAway] = useState("4");
  const [inflationPct, setInflationPct] = useState("8");
  const [returnPct, setReturnPct] = useState("10");

  const stats = useMemo(() => {
    const fee = Math.max(0, Number(currentFee) || 0);
    const y = Math.max(1, Number(yearsAway) || 1);
    const inf = Math.max(0, Number(inflationPct) || 0) / 100;
    const ret = Math.max(0, Number(returnPct) || 0) / 100;

    const futureFee = fee * Math.pow(1 + inf, y);
    const months = y * 12;
    const r = ret / 12;

    let monthlySaving = futureFee / months;
    if (r > 0) {
      monthlySaving =
        (futureFee * r) / ((Math.pow(1 + r, months) - 1) * (1 + r));
    }

    return { futureFee, monthlySaving, years: y };
  }, [currentFee, yearsAway, inflationPct, returnPct]);

  const fmt = (v: number) => "₹" + Math.round(v).toLocaleString("en-IN");

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Higher Education Inflation &amp; College Fee Planner
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Estimate what a degree will cost in 2–10 years with education inflation
          and how much monthly saving is required to reach that goal.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <GraduationCap className="h-4 w-4 text-primary" />
            Fee &amp; Timeline Inputs
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-1">
              <Label>Current Degree Fee (₹)</Label>
              <Input
                type="number"
                min={0}
                step={25000}
                value={currentFee}
                onChange={(e) => setCurrentFee(e.target.value)}
              />
            </div>
            <div className="space-y-1">
              <Label>Years Until Admission</Label>
              <Input
                type="number"
                min={1}
                max={25}
                value={yearsAway}
                onChange={(e) => setYearsAway(e.target.value)}
              />
            </div>
            <div className="space-y-1">
              <Label>Fee Inflation (% / yr)</Label>
              <Input
                type="number"
                step="0.5"
                min={0}
                max={25}
                value={inflationPct}
                onChange={(e) => setInflationPct(e.target.value)}
              />
            </div>
            <div className="space-y-1">
              <Label>Expected Return (% / yr)</Label>
              <Input
                type="number"
                step="0.5"
                min={0}
                max={30}
                value={returnPct}
                onChange={(e) => setReturnPct(e.target.value)}
              />
            </div>
          </div>

          <div className="grid gap-3 rounded-xl border border-border bg-muted/40 p-4 text-center sm:grid-cols-2">
            <div>
              <div className="text-xs text-muted-foreground">
                Future Fee after {stats.years} Years
              </div>
              <div className="mt-1 text-3xl font-extrabold text-foreground">
                {fmt(stats.futureFee)}
              </div>
            </div>
            <div>
              <div className="text-xs text-muted-foreground">
                Required Monthly Saving
              </div>
              <div className="mt-1 text-3xl font-extrabold text-primary">
                {fmt(stats.monthlySaving)} / mo
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="college-fee-planner"
        title="How to Plan Future College Fees with Education Inflation"
        steps={[
          "Enter the current cost of the degree (e.g. ₹5,00,000) and years remaining.",
          "Set education inflation (typically 8%–10% per year) and expected investment return.",
          "See the future fee amount and the monthly saving needed to achieve it.",
        ]}
        faqs={[
          {
            question: "Why is education inflation higher than normal inflation?",
            answer:
              "Tuition, hostel, and coaching fees in India typically rise 8% to 10% annually.",
          },
          {
            question: "Can I also compare with an Education Loan?",
            answer:
              "Yes, check our Education Loan EMI Calculator to compare loan repayments.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/education-loan-emi", label: "Education Loan EMI" },
          { href: "/tools/sip-calculator", label: "Student SIP Calc" },
          { href: "/tools/scholarship-eligibility", label: "Scholarship Eligibility" },
        ]}
      />
    </div>
  );
}
