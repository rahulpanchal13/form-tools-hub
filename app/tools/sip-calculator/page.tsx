"use client";

import { useMemo, useState } from "react";
import { PiggyBank } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function SipCalculatorPage() {
  const [monthlySave, setMonthlySave] = useState("1500");
  const [annualReturn, setAnnualReturn] = useState("12");
  const [years, setYears] = useState("5");

  const stats = useMemo(() => {
    const p = Math.max(0, Number(monthlySave) || 0);
    const rAnnual = Math.max(0, Number(annualReturn) || 0);
    const y = Math.max(1, Number(years) || 1);
    const n = y * 12;
    const i = rAnnual / 12 / 100;

    const invested = p * n;
    let futureValue = invested;
    if (i > 0) {
      futureValue = p * ((Math.pow(1 + i, n) - 1) / i) * (1 + i);
    }
    const returns = Math.max(0, futureValue - invested);

    return {
      invested,
      returns,
      futureValue,
      months: n,
    };
  }, [monthlySave, annualReturn, years]);

  const fmt = (val: number) =>
    "₹" + Math.round(val).toLocaleString("en-IN");

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Student Pocket Money SIP &amp; Savings Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          See how small monthly savings from your pocket money or internship stipend
          grow over time with compounding.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <PiggyBank className="h-4 w-4 text-primary" />
              Monthly Savings Plan
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="sip-monthly">Monthly Saving / SIP (₹)</Label>
              <Input
                id="sip-monthly"
                type="number"
                min={0}
                step={100}
                value={monthlySave}
                onChange={(e) => setMonthlySave(e.target.value)}
              />
              <div className="flex flex-wrap gap-1.5 pt-1">
                {[500, 1000, 2000, 5000].map((amt) => (
                  <Button
                    key={amt}
                    type="button"
                    size="sm"
                    variant={Number(monthlySave) === amt ? "secondary" : "outline"}
                    onClick={() => setMonthlySave(String(amt))}
                  >
                    ₹{amt}
                  </Button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="sip-rate">Expected Return (% p.a.)</Label>
                <Input
                  id="sip-rate"
                  type="number"
                  step="0.5"
                  min={0}
                  max={40}
                  value={annualReturn}
                  onChange={(e) => setAnnualReturn(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="sip-years">Time Period (Years)</Label>
                <Input
                  id="sip-years"
                  type="number"
                  min={1}
                  max={40}
                  value={years}
                  onChange={(e) => setYears(e.target.value)}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="flex flex-col justify-between">
          <CardHeader>
            <CardTitle className="text-base">Estimated Maturity Value</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-xl border border-border bg-muted/40 p-4 text-center">
              <div className="text-xs font-medium text-muted-foreground">
                Total Value after {years} Years ({stats.months} months)
              </div>
              <div className="mt-1 text-4xl font-extrabold tracking-tight text-primary">
                {fmt(stats.futureValue)}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-lg border border-border p-3">
                <div className="text-xs text-muted-foreground">Total Invested</div>
                <div className="mt-0.5 font-bold text-foreground">
                  {fmt(stats.invested)}
                </div>
              </div>
              <div className="rounded-lg border border-border p-3">
                <div className="text-xs text-muted-foreground">Est. Returns</div>
                <div className="mt-0.5 font-bold text-emerald-600 dark:text-emerald-400">
                  +{fmt(stats.returns)}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="sip-calculator"
        title="How to Use the Student SIP & Savings Calculator"
        steps={[
          "Enter how much you can save every month (₹500, ₹1,000, ₹2,000, or custom).",
          "Set expected annual return % and number of years.",
          "Instantly compare your Total Invested amount vs Estimated Compounded Value.",
        ]}
        faqs={[
          {
            question: "Why start a small SIP during college?",
            answer:
              "Starting early gives your money more years to compound, even with small amounts like ₹500 or ₹1,000 per month.",
          },
          {
            question: "Is this an exact financial guarantee?",
            answer:
              "No, it is an educational projection tool using standard monthly compounding.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/hostel-budget", label: "Hostel Budget Tracker" },
          { href: "/tools/education-loan-emi", label: "Education Loan EMI" },
          { href: "/tools/salary-calculator", label: "In-Hand Salary Calc" },
        ]}
      />
    </div>
  );
}
