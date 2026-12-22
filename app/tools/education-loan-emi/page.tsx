"use client";

import { useMemo, useState } from "react";
import { Landmark } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function EducationLoanEmiPage() {
  const [principal, setPrincipal] = useState("600000");
  const [annualRate, setAnnualRate] = useState("9.5");
  const [tenureYears, setTenureYears] = useState("7");

  const stats = useMemo(() => {
    const p = Math.max(0, Number(principal) || 0);
    const rAnnual = Math.max(0, Number(annualRate) || 0);
    const years = Math.max(1, Number(tenureYears) || 1);
    const n = years * 12;
    const r = rAnnual / 12 / 100;

    let emi = 0;
    if (p > 0) {
      if (r === 0) {
        emi = p / n;
      } else {
        const pow = Math.pow(1 + r, n);
        emi = (p * r * pow) / (pow - 1);
      }
    }

    const totalPayment = emi * n;
    const totalInterest = Math.max(0, totalPayment - p);

    return {
      p,
      emi,
      totalPayment,
      totalInterest,
      months: n,
    };
  }, [principal, annualRate, tenureYears]);

  const fmt = (val: number) =>
    "₹" + Math.round(val).toLocaleString("en-IN");

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Education Loan EMI Calculator (Higher Studies)
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Estimate your monthly EMI, total interest, and repayment amount for B.Tech,
          MBBS, MBA, or overseas education loans.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Landmark className="h-5 w-5 text-primary" />
              Loan Details
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="loan-amount">Loan Amount (₹)</Label>
              <Input
                id="loan-amount"
                type="number"
                min={0}
                step={10000}
                value={principal}
                onChange={(e) => setPrincipal(e.target.value)}
              />
              <div className="flex flex-wrap gap-1.5 pt-1">
                {[400000, 750000, 1500000, 2500000].map((amt) => (
                  <Button
                    key={amt}
                    type="button"
                    size="sm"
                    variant={Number(principal) === amt ? "secondary" : "outline"}
                    onClick={() => setPrincipal(String(amt))}
                  >
                    ₹{(amt / 100000).toFixed(1)}L
                  </Button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="loan-rate">Interest Rate (% p.a.)</Label>
                <Input
                  id="loan-rate"
                  type="number"
                  step="0.1"
                  min={0}
                  max={30}
                  value={annualRate}
                  onChange={(e) => setAnnualRate(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="loan-years">Repayment Tenure (Years)</Label>
                <Input
                  id="loan-years"
                  type="number"
                  min={1}
                  max={20}
                  value={tenureYears}
                  onChange={(e) => setTenureYears(e.target.value)}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="flex flex-col justify-between">
          <CardHeader>
            <CardTitle>Repayment Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-xl border border-border bg-muted/40 p-4 text-center">
              <div className="text-xs font-medium text-muted-foreground">
                Estimated Monthly EMI ({stats.months} months)
              </div>
              <div className="mt-1 text-4xl font-extrabold tracking-tight text-foreground">
                {fmt(stats.emi)}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-lg border border-border p-3">
                <div className="text-xs text-muted-foreground">Principal Loan</div>
                <div className="mt-0.5 font-bold text-foreground">{fmt(stats.p)}</div>
              </div>
              <div className="rounded-lg border border-border p-3">
                <div className="text-xs text-muted-foreground">Total Interest</div>
                <div className="mt-0.5 font-bold text-foreground">
                  {fmt(stats.totalInterest)}
                </div>
              </div>
            </div>

            <div className="rounded-lg border border-primary/25 bg-primary/5 p-3 text-sm">
              Total Amount Payable:{" "}
              <span className="font-bold text-foreground">
                {fmt(stats.totalPayment)}
              </span>
            </div>
          </CardContent>
        </Card>
      </div>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="education-loan-emi"
        title="How to Calculate Your Education Loan EMI"
        steps={[
          "Enter your required Education Loan Amount (or tap quick presets like ₹4L, ₹7.5L, ₹15L, ₹25L).",
          "Enter the bank's annual interest rate (% p.a.) and repayment tenure in years.",
          "Instantly check your monthly EMI, total interest, and total repayment amount.",
        ]}
        faqs={[
          {
            question: "Does Indian education loan interest qualify for tax deduction?",
            answer:
              "Yes, under Section 80E of the Income Tax Act, the entire interest paid on a recognized education loan is tax-deductible for up to 8 years.",
          },
          {
            question: "What is the typical tenure for student loans in India?",
            answer:
              "Most Indian banks offer 5 to 15 years of repayment tenure after the course + moratorium period.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/salary-calculator", label: "In-Hand Salary Calc" },
          { href: "/tools/sgpa-calculator", label: "SGPA to CGPA Calc" },
          { href: "/tools/target-cgpa-calculator", label: "Target CGPA Predictor" },
        ]}
      />
    </div>
  );
}
