"use client";

import { useMemo, useState } from "react";
import { IndianRupee } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const PAY_LEVELS = [
  { label: "Level 2 (Clerk / Constable: ₹19,900)", basic: 19900, ta: 1350 },
  { label: "Level 4 (Sr. Clerk: ₹25,500)", basic: 25500, ta: 1800 },
  { label: "Level 6 (PSI / ASO: ₹35,400)", basic: 35400, ta: 3600 },
  { label: "Level 9 (Class-2: ₹53,100)", basic: 53100, ta: 3600 },
  { label: "Level 10 (Class-1 / UPSC: ₹56,100)", basic: 56100, ta: 7200 },
];

export default function SalaryCalculatorPage() {
  const [basicPay, setBasicPay] = useState<number>(35400);
  const [daPercent, setDaPercent] = useState<number>(53);
  const [hraPercent, setHraPercent] = useState<number>(18);
  const [taAndMedical, setTaAndMedical] = useState<number>(3600);
  const [includeNps, setIncludeNps] = useState<boolean>(true);
  const [profTax, setProfTax] = useState<number>(200);

  const calc = useMemo(() => {
    const da = Math.round((basicPay * daPercent) / 100);
    const hra = Math.round((basicPay * hraPercent) / 100);
    const gross = basicPay + da + hra + taAndMedical;
    const nps = includeNps ? Math.round(((basicPay + da) * 10) / 100) : 0;
    const deductions = nps + profTax;
    const inHand = Math.max(0, gross - deductions);
    return { da, hra, gross, nps, deductions, inHand };
  }, [basicPay, daPercent, hraPercent, taAndMedical, includeNps, profTax]);

  const fmt = (n: number) => `₹${n.toLocaleString("en-IN")}`;

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Govt Job Salary Calculator (7th Pay)
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Estimate your monthly Gross and In-Hand salary for GPSC, SSC, UPSC, Clerk,
          PSI, and Police posts with DA, HRA, TA, and NPS.
        </p>
      </div>

      <Card>
        <CardContent className="space-y-5 p-6">
          <div className="space-y-2">
            <Label>Quick 7th Pay Matrix Presets</Label>
            <div className="flex flex-wrap gap-2">
              {PAY_LEVELS.map((lvl) => (
                <Button
                  key={lvl.label}
                  type="button"
                  size="sm"
                  variant={basicPay === lvl.basic ? "default" : "outline"}
                  onClick={() => {
                    setBasicPay(lvl.basic);
                    setTaAndMedical(lvl.ta);
                  }}
                >
                  {lvl.label}
                </Button>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-1.5">
              <Label>Basic Pay (₹)</Label>
              <Input
                type="number"
                min={0}
                value={basicPay}
                onChange={(e) => setBasicPay(Math.max(0, Number(e.target.value) || 0))}
              />
            </div>
            <div className="space-y-1.5">
              <Label>DA (%)</Label>
              <Input
                type="number"
                min={0}
                max={200}
                value={daPercent}
                onChange={(e) => setDaPercent(Math.max(0, Number(e.target.value) || 0))}
              />
            </div>
            <div className="space-y-1.5">
              <Label>HRA (% — 9 / 18 / 27)</Label>
              <div className="grid grid-cols-3 gap-1.5">
                {[9, 18, 27].map((h) => (
                  <Button
                    key={h}
                    type="button"
                    size="sm"
                    variant={hraPercent === h ? "default" : "outline"}
                    onClick={() => setHraPercent(h)}
                  >
                    {h}%
                  </Button>
                ))}
              </div>
            </div>
            <div className="space-y-1.5">
              <Label>TA + Medical (₹)</Label>
              <Input
                type="number"
                min={0}
                value={taAndMedical}
                onChange={(e) =>
                  setTaAndMedical(Math.max(0, Number(e.target.value) || 0))
                }
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex items-center justify-between rounded-lg border border-border bg-muted/40 px-3 py-2">
              <Label htmlFor="nps-toggle" className="cursor-pointer">
                Deduct NPS (10% of Basic + DA)
              </Label>
              <input
                id="nps-toggle"
                type="checkbox"
                checked={includeNps}
                onChange={(e) => setIncludeNps(e.target.checked)}
                className="h-4 w-4 cursor-pointer accent-primary"
              />
            </div>
            <div className="flex items-center gap-3">
              <Label className="shrink-0">Prof. Tax (₹)</Label>
              <Input
                type="number"
                min={0}
                value={profTax}
                onChange={(e) => setProfTax(Math.max(0, Number(e.target.value) || 0))}
              />
            </div>
          </div>

          <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-5 text-center">
            <div className="flex items-center justify-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
              <IndianRupee className="h-4 w-4" />
              Estimated Monthly In-Hand Salary
            </div>
            <p className="mt-2 text-3xl font-bold text-foreground">{fmt(calc.inHand)}</p>
            <p className="mt-1 text-xs font-medium text-muted-foreground">
              Gross Salary: {fmt(calc.gross)} • Deductions: {fmt(calc.deductions)}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-lg border border-border bg-muted/40 p-3 text-center">
              <p className="text-[11px] font-semibold uppercase text-muted-foreground">
                Basic + TA
              </p>
              <p className="mt-0.5 text-base font-bold text-foreground">
                {fmt(basicPay + taAndMedical)}
              </p>
            </div>
            <div className="rounded-lg border border-border bg-muted/40 p-3 text-center">
              <p className="text-[11px] font-semibold uppercase text-muted-foreground">
                DA ({daPercent}%)
              </p>
              <p className="mt-0.5 text-base font-bold text-foreground">{fmt(calc.da)}</p>
            </div>
            <div className="rounded-lg border border-border bg-muted/40 p-3 text-center">
              <p className="text-[11px] font-semibold uppercase text-muted-foreground">
                HRA ({hraPercent}%)
              </p>
              <p className="mt-0.5 text-base font-bold text-foreground">{fmt(calc.hra)}</p>
            </div>
            <div className="rounded-lg border border-border bg-muted/40 p-3 text-center">
              <p className="text-[11px] font-semibold uppercase text-muted-foreground">
                NPS (10%)
              </p>
              <p className="mt-0.5 text-base font-bold text-destructive dark:text-red-400">
                -{fmt(calc.nps)}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />

      <SeoContentSection
        toolId="salary-calculator"
        title="How to Calculate 7th Pay Govt Job In-Hand Salary"
        steps={[
          "Select a 7th Pay Matrix Level preset (Level 2 to Level 10) or enter your Basic Pay.",
          "Adjust DA% (Dearness Allowance), HRA% (9% X/Z, 18% Y, 27% Metro), and TA/Medical.",
          "Toggle NPS (10% of Basic + DA) and Professional Tax.",
          "Instantly view Gross Salary, Deductions, and Monthly In-Hand Salary.",
        ]}
        faqs={[
          {
            question: "What is HRA percentage in Gujarat / Central Govt cities?",
            answer:
              "Generally 27% in X-class metro cities (like Ahmedabad/Delhi), 18% in Y-class cities (like Surat/Vadodara/Rajkot), and 9% in Z-class towns.",
          },
          {
            question: "How is NPS employee contribution calculated?",
            answer:
              "Employee NPS contribution is 10% of (Basic Pay + Dearness Allowance).",
          },
        ]}
        relatedLinks={[
          { href: "/tools/exam-score", label: "Negative Marking Calc" },
          { href: "/tools/age-calculator", label: "Exam Age Calculator" },
          { href: "/tools/dv-checklist", label: "DV Checklist" },
        ]}
      />
    </div>
  );
}
