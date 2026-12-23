"use client";

import { useMemo, useState } from "react";
import { Gauge } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function BigoTleEstimatorPage() {
  const [nText, setNText] = useState("100000");

  const rows = useMemo(() => {
    const n = Math.max(1, parseFloat(nText) || 1);
    const limit = 1e8; // ~10^8 simple ops per 1 second in C++/Java

    const specs = [
      { label: "O(log₂ n)", ops: Math.log2(n) },
      { label: "O(√n)", ops: Math.sqrt(n) },
      { label: "O(n)", ops: n },
      { label: "O(n log₂ n)", ops: n * Math.log2(n) },
      { label: "O(n√n)", ops: n * Math.sqrt(n) },
      { label: "O(n²)", ops: n * n },
      { label: "O(n³)", ops: n * n * n },
    ];

    return specs.map((s) => {
      const verdict =
        s.ops <= 1e7 ? "Safe (Fast)" : s.ops <= limit ? "Borderline (Tight)" : "Likely TLE";
      return {
        label: s.label,
        opsStr: s.ops < 1e6 ? Math.round(s.ops).toLocaleString() : s.ops.toExponential(2),
        verdict,
        ok: s.ops <= 1e7,
        warn: s.ops > 1e7 && s.ops <= limit,
      };
    });
  }, [nText]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Competitive Programming Big-O TLE Estimator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Estimate operation counts against a 1-second Time Limit (~<span className="font-mono">10⁸</span> ops/sec) for constraint <span className="font-mono">N</span>.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Gauge className="h-4 w-4 text-primary" />
            Input Constraint N
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Input
            type="number"
            min={1}
            value={nText}
            onChange={(e) => setNText(e.target.value)}
            placeholder="e.g. 100000"
          />
          <div className="grid gap-2 sm:grid-cols-2">
            {rows.map((r) => (
              <div
                key={r.label}
                className="flex items-center justify-between rounded-xl border border-border bg-muted/30 p-3 text-sm"
              >
                <div>
                  <div className="font-mono font-bold text-foreground">{r.label}</div>
                  <div className="text-xs text-muted-foreground">≈ {r.opsStr} ops</div>
                </div>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                    r.ok
                      ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                      : r.warn
                      ? "bg-amber-500/15 text-amber-700 dark:text-amber-300"
                      : "bg-rose-500/15 text-rose-700 dark:text-rose-300"
                  }`}
                >
                  {r.verdict}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="bigo-tle-estimator"
        title="How to Pick Time Complexity from Constraints"
        steps={[
          "Enter the maximum N from the problem statement (e.g. 100000 for 10⁵).",
          "Choose an algorithm whose operation count stays comfortably below 10⁸ per second.",
        ]}
        faqs={[
          {
            question: "What complexity works for N ≤ 10⁵?",
            answer: "O(n) or O(n log n) passes easily; O(n²) takes 10¹⁰ ops and causes TLE.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/dsa-complexity-guide", label: "DSA Time & Space Complexity Guide" },
          { href: "/tools/cpu-scheduling-calculator", label: "OS CPU Scheduling Calculator" },
        ]}
      />
    </div>
  );
}
