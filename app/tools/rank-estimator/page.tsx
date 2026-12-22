"use client";

import { useMemo, useState } from "react";
import { TrendingUp } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function RankEstimatorPage() {
  const [percentile, setPercentile] = useState("96.5");
  const [totalCandidates, setTotalCandidates] = useState("1200000");

  const stats = useMemo(() => {
    const pct = Math.min(100, Math.max(0, Number(percentile) || 0));
    const total = Math.max(1, Math.floor(Number(totalCandidates) || 1));

    const exactRank = ((100 - pct) / 100) * total + 1;
    const estimatedRank = Math.min(total, Math.max(1, Math.round(exactRank)));
    const aheadCount = Math.max(0, estimatedRank - 1);

    return {
      pct,
      total,
      estimatedRank,
      aheadCount,
    };
  }, [percentile, totalCandidates]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Percentile to Expected Rank Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Estimate your approximate All-India or State Rank from your exam
          percentile and total appeared candidates.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <TrendingUp className="h-4 w-4 text-primary" />
              Enter Percentile &amp; Candidates
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="rank-pct">Your Percentile (0 – 100)</Label>
              <Input
                id="rank-pct"
                type="number"
                step="0.01"
                min={0}
                max={100}
                value={percentile}
                onChange={(e) => setPercentile(e.target.value)}
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="rank-total">Total Appeared Candidates</Label>
              <Input
                id="rank-total"
                type="number"
                min={1}
                value={totalCandidates}
                onChange={(e) => setTotalCandidates(e.target.value)}
              />
              <div className="flex flex-wrap gap-1.5 pt-1">
                {[
                  { label: "GUJCET (~1.35L)", val: "135000" },
                  { label: "CAT (~3.3L)", val: "330000" },
                  { label: "JEE Main (~12L)", val: "1200000" },
                ].map((p) => (
                  <Button
                    key={p.label}
                    type="button"
                    size="sm"
                    variant={totalCandidates === p.val ? "secondary" : "outline"}
                    onClick={() => setTotalCandidates(p.val)}
                  >
                    {p.label}
                  </Button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="flex flex-col justify-between">
          <CardHeader>
            <CardTitle className="text-base">Estimated Rank</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-xl border border-border bg-muted/40 p-5 text-center">
              <div className="text-xs font-medium text-muted-foreground">
                Expected Rank
              </div>
              <div className="mt-1 text-4xl font-extrabold tracking-tight text-primary">
                #{stats.estimatedRank.toLocaleString("en-IN")}
              </div>
              <div className="mt-1 text-xs text-muted-foreground">
                Out of {stats.total.toLocaleString("en-IN")} candidates
              </div>
            </div>

            <div className="rounded-lg border border-border p-3 text-sm">
              Approx. candidates ahead of you:{" "}
              <span className="font-bold text-foreground">
                {stats.aheadCount.toLocaleString("en-IN")}
              </span>
            </div>
          </CardContent>
        </Card>
      </div>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="rank-estimator"
        title="How to Estimate Rank from Percentile"
        steps={[
          "Enter your exam Percentile (e.g. 96.50).",
          "Enter the Total Appeared Candidates or pick a quick preset (GUJCET, CAT, JEE Main).",
          "Instantly see your approximate rank using the standard percentile formula.",
        ]}
        faqs={[
          {
            question: "What formula is used to estimate rank from percentile?",
            answer:
              "Expected Rank = ((100 - Percentile) / 100) × Total Candidates + 1.",
          },
          {
            question: "Is this the exact official rank?",
            answer:
              "It gives a close mathematical estimate; official ranks also depend on tie-breaking rules and multi-session normalization.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/merit-calculator", label: "Board + Entrance Merit" },
          { href: "/tools/omr-grader", label: "MCQ OMR Checker" },
          { href: "/tools/best-of-five", label: "Best of 5 % Calc" },
        ]}
      />
    </div>
  );
}
