"use client";

import { useMemo, useState } from "react";
import { IndianRupee } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function IncomeTaxEstimatorPage() {
  const [grossIncome, setGrossIncome] = useState("1350000");
  const [isSalaried, setIsSalaried] = useState(true);

  const tax = useMemo(() => {
    const gross = Math.max(0, parseFloat(grossIncome) || 0);
    const stdDed = isSalaried ? Math.min(gross, 75000) : 0;
    const taxable = Math.max(0, gross - stdDed);

    // FY 2025-26 New Regime slabs (0-4L: 0%, 4-8L: 5%, 8-12L: 10%, 12-16L: 15%, 16-20L: 20%, 20-24L: 25%, >24L: 30%)
    const slabs: [number, number][] = [
      [400000, 0],
      [400000, 0.05],
      [400000, 0.1],
      [400000, 0.15],
      [400000, 0.2],
      [400000, 0.25],
      [Infinity, 0.3],
    ];

    let rem = taxable;
    let slabTax = 0;
    for (const [limit, rate] of slabs) {
      if (rem <= 0) break;
      const chunk = Math.min(rem, limit);
      slabTax += chunk * rate;
      rem -= chunk;
    }

    // Sec 87A rebate up to ₹12,00,000 taxable income (with marginal relief up to slight excess)
    let rebate = 0;
    if (taxable <= 1200000) {
      rebate = slabTax;
    } else if (taxable - 1200000 < slabTax) {
      // Marginal relief
      slabTax = taxable - 1200000;
    }

    const taxAfterRebate = Math.max(0, slabTax - rebate);
    const cess = taxAfterRebate * 0.04;
    const totalTax = taxAfterRebate + cess;
    const effectiveRate = gross > 0 ? (totalTax / gross) * 100 : 0;

    return {
      gross: gross.toLocaleString("en-IN"),
      stdDed: stdDed.toLocaleString("en-IN"),
      taxable: taxable.toLocaleString("en-IN"),
      slabTax: Math.round(taxAfterRebate).toLocaleString("en-IN"),
      cess: Math.round(cess).toLocaleString("en-IN"),
      totalTax: Math.round(totalTax).toLocaleString("en-IN"),
      effectiveRate: effectiveRate.toFixed(2),
    };
  }, [grossIncome, isSalaried]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          India New-Regime Income Tax Estimator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Estimate FY 2025–26 New Tax Regime liability with ₹75,000 Standard Deduction, Section 87A Rebate, and 4% Cess.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <IndianRupee className="h-4 w-4 text-primary" />
              Annual Income Input
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">Gross Annual Income (₹)</label>
              <Input type="number" min={0} step="10000" value={grossIncome} onChange={(e) => setGrossIncome(e.target.value)} />
            </div>
            <label className="flex cursor-pointer items-center gap-2 text-sm text-foreground">
              <input
                type="checkbox"
                checked={isSalaried}
                onChange={(e) => setIsSalaried(e.target.checked)}
                className="h-4 w-4 rounded border-border accent-primary"
              />
              Apply ₹75,000 Standard Deduction (Salaried)
            </label>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Estimated Tax Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Total Payable Tax (incl. 4% Cess)</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">
                ₹{tax.totalTax} <span className="text-sm font-medium">({tax.effectiveRate}%)</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-lg border border-border bg-muted/30 p-3">
                <div className="text-xs text-muted-foreground">Taxable Income</div>
                <div className="font-bold text-foreground">₹{tax.taxable}</div>
              </div>
              <div className="rounded-lg border border-border bg-muted/30 p-3">
                <div className="text-xs text-muted-foreground">Standard Deduction</div>
                <div className="font-bold text-foreground">₹{tax.stdDed}</div>
              </div>
              <div className="rounded-lg border border-border bg-muted/30 p-3">
                <div className="text-xs text-muted-foreground">Slab Tax (post 87A)</div>
                <div className="font-bold text-foreground">₹{tax.slabTax}</div>
              </div>
              <div className="rounded-lg border border-border bg-muted/30 p-3">
                <div className="text-xs text-muted-foreground">4% Health &amp; Edu Cess</div>
                <div className="font-bold text-foreground">₹{tax.cess}</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="income-tax-estimator"
        title="How New-Regime Income Tax is Estimated"
        steps={[
          "Enter your annual gross income in INR and toggle Standard Deduction if salaried.",
          "The estimator applies FY 2025–26 slabs, Section 87A rebate up to ₹12L taxable income, marginal relief, and 4% cess.",
        ]}
        faqs={[
          {
            question: "Is this an official tax filing tool?",
            answer: "No, it is an educational & quick estimation calculator for commerce students and individuals.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/working-capital-calculator", label: "Working Capital & CCC Calculator" },
          { href: "/tools/sip-emi-gst-calculator", label: "SIP, EMI & GST Calculator" },
        ]}
      />
    </div>
  );
}
