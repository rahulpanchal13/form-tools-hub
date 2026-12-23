"use client";

import { useMemo, useState } from "react";
import { Scale } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function OfferCompareCalculatorPage() {
  const [baseA, setBaseA] = useState("700000");
  const [bonusA, setBonusA] = useState("50000");
  const [costA, setCostA] = useState("15000"); // monthly rent+commute

  const [baseB, setBaseB] = useState("850000");
  const [bonusB, setBonusB] = useState("30000");
  const [costB, setCostB] = useState("28000"); // higher metro rent

  const result = useMemo(() => {
    const netA = (parseFloat(baseA) || 0) + (parseFloat(bonusA) || 0) - (parseFloat(costA) || 0) * 12;
    const netB = (parseFloat(baseB) || 0) + (parseFloat(bonusB) || 0) - (parseFloat(costB) || 0) * 12;
    const diff = Math.abs(netA - netB);
    const winner = netA > netB ? "Offer A saves more" : netB > netA ? "Offer B saves more" : "Both Equal";

    return {
      netA: netA.toFixed(0),
      netB: netB.toFixed(0),
      diff: diff.toFixed(0),
      winner,
    };
  }, [baseA, bonusA, costA, baseB, bonusB, costB]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Placement Job Offer A vs B Comparator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Compare two job or internship offers side-by-side after subtracting city living/commute expenses to see real annual savings.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Scale className="h-4 w-4 text-primary" />
              Offer A (e.g. Home City / Hybrid)
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">Annual Base Pay (₹)</label>
              <Input type="number" min={0} value={baseA} onChange={(e) => setBaseA(e.target.value)} />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">Annual / Joining Bonus (₹)</label>
              <Input type="number" min={0} value={bonusA} onChange={(e) => setBonusA(e.target.value)} />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">Monthly Rent &amp; Commute (₹/mo)</label>
              <Input type="number" min={0} value={costA} onChange={(e) => setCostA(e.target.value)} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Scale className="h-4 w-4 text-primary" />
              Offer B (e.g. Metro Onsite)
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">Annual Base Pay (₹)</label>
              <Input type="number" min={0} value={baseB} onChange={(e) => setBaseB(e.target.value)} />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">Annual / Joining Bonus (₹)</label>
              <Input type="number" min={0} value={bonusB} onChange={(e) => setBonusB(e.target.value)} />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">Monthly Rent &amp; Commute (₹/mo)</label>
              <Input type="number" min={0} value={costB} onChange={(e) => setCostB(e.target.value)} />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-border bg-muted/30 p-4">
          <div className="text-xs text-muted-foreground">Offer A Net (after living)</div>
          <div className="mt-1 text-2xl font-extrabold text-foreground">₹{result.netA}</div>
        </div>
        <div className="rounded-xl border border-border bg-muted/30 p-4">
          <div className="text-xs text-muted-foreground">Offer B Net (after living)</div>
          <div className="mt-1 text-2xl font-extrabold text-foreground">₹{result.netB}</div>
        </div>
        <div className="rounded-xl border border-border bg-primary/10 p-4">
          <div className="text-xs text-muted-foreground">Comparison Verdict</div>
          <div className="mt-1 text-lg font-extrabold text-primary">{result.winner}</div>
          <div className="text-xs text-muted-foreground">Difference: ₹{result.diff}/yr</div>
        </div>
      </div>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="offer-compare-calculator"
        title="How to Compare Two Placement Offers"
        steps={[
          "Enter Annual Base Pay, Joining/Annual Bonus, and Monthly Rent + Commute for Offer A and Offer B.",
          "Compare Net Annual Disposable Value side-by-side.",
          "Helps freshers decide between a higher-CTC metro offer vs lower-cost hometown/WFH offer.",
        ]}
        faqs={[
          {
            question: "Should I compare CTC or Base + Living Cost?",
            answer:
              "Comparing Base + Bonus minus City Rent/Commute gives a far more realistic picture than headline CTC.",
          },
          {
            question: "Want to check monthly in-hand after PF and tax?",
            answer: "Use our Salary & In-Hand Calculator tool.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/salary-calculator", label: "Salary & In-Hand Calculator" },
          { href: "/tools/stipend-calculator", label: "Internship Stipend Calc" },
          { href: "/tools/cover-letter-maker", label: "Internship Cover Letter" },
        ]}
      />
    </div>
  );
}
