"use client";

import { useMemo, useState } from "react";
import { Briefcase } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function StipendCalculatorPage() {
  const [monthlyStipend, setMonthlyStipend] = useState("15000");
  const [workingDaysPerMonth, setWorkingDaysPerMonth] = useState("22");
  const [hoursPerDay, setHoursPerDay] = useState("8");
  const [durationMonths, setDurationMonths] = useState("6");

  const stats = useMemo(() => {
    const monthly = Math.max(0, Number(monthlyStipend) || 0);
    const days = Math.max(1, Number(workingDaysPerMonth) || 22);
    const hrs = Math.max(1, Number(hoursPerDay) || 8);
    const months = Math.max(1, Number(durationMonths) || 6);

    const dailyRate = monthly / days;
    const hourlyRate = dailyRate / hrs;
    const totalEarnings = monthly * months;

    return { dailyRate, hourlyRate, totalEarnings, months };
  }, [monthlyStipend, workingDaysPerMonth, hoursPerDay, durationMonths]);

  const fmt = (v: number) => "₹" + Math.round(v).toLocaleString("en-IN");

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Internship Stipend &amp; Part-Time Pay Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Calculate your daily rate, hourly pay, and total 3/6/12-month earnings
          from your internship stipend.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Briefcase className="h-4 w-4 text-primary" />
            Stipend &amp; Schedule
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-1.5">
              <Label>Monthly Stipend (₹)</Label>
              <Input
                type="number"
                min={0}
                step={500}
                value={monthlyStipend}
                onChange={(e) => setMonthlyStipend(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label>Working Days / Month</Label>
              <Input
                type="number"
                min={1}
                max={31}
                value={workingDaysPerMonth}
                onChange={(e) => setWorkingDaysPerMonth(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label>Hours / Day</Label>
              <Input
                type="number"
                min={1}
                max={16}
                value={hoursPerDay}
                onChange={(e) => setHoursPerDay(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label>Duration (Months)</Label>
              <Input
                type="number"
                min={1}
                max={24}
                value={durationMonths}
                onChange={(e) => setDurationMonths(e.target.value)}
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {["3", "6", "12"].map((m) => (
              <Button
                key={m}
                type="button"
                size="sm"
                variant={durationMonths === m ? "secondary" : "outline"}
                onClick={() => setDurationMonths(m)}
              >
                {m} Months
              </Button>
            ))}
          </div>

          <div className="grid gap-3 rounded-xl border border-border bg-muted/40 p-4 text-center sm:grid-cols-3">
            <div>
              <div className="text-xs text-muted-foreground">
                Total ({stats.months} Months)
              </div>
              <div className="mt-1 text-3xl font-extrabold text-primary">
                {fmt(stats.totalEarnings)}
              </div>
            </div>
            <div>
              <div className="text-xs text-muted-foreground">Daily Rate</div>
              <div className="mt-1 text-2xl font-bold text-foreground">
                {fmt(stats.dailyRate)} / day
              </div>
            </div>
            <div>
              <div className="text-xs text-muted-foreground">Hourly Rate</div>
              <div className="mt-1 text-2xl font-bold text-foreground">
                {fmt(stats.hourlyRate)} / hr
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="stipend-calculator"
        title="How to Calculate Internship Stipend & Hourly Rate"
        steps={[
          "Enter your Monthly Stipend (₹), Working Days per month, and Hours per day.",
          "Select the internship duration (3, 6, or 12 months).",
          "View your Total Earnings, Daily Rate, and Hourly Rate immediately.",
        ]}
        faqs={[
          {
            question: "Is internship stipend taxable in India?",
            answer:
              "Generally, stipends treated as scholarship for education are exempt, while salary-like stipends are taxed only if total annual income exceeds the basic exemption limit.",
          },
          {
            question: "How many working days are in a typical 5-day week?",
            answer: "Around 21 to 22 working days per month.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/salary-calculator", label: "In-Hand Salary Calc" },
          { href: "/tools/sip-calculator", label: "Student SIP Calc" },
          { href: "/tools/resume-builder", label: "Student Resume Builder" },
        ]}
      />
    </div>
  );
}
