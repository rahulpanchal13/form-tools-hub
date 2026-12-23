"use client";

import { useMemo, useState } from "react";
import { ShieldCheck } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

function parseVec(line: string): number[] {
  return line
    .trim()
    .split(/[\s,]+/)
    .map((s) => parseInt(s, 10))
    .filter((n) => !Number.isNaN(n));
}

export default function BankersAlgorithmCheckerPage() {
  const [availText, setAvailText] = useState("3 3 2");
  const [allocText, setAllocText] = useState("0 1 0\n2 0 0\n3 0 2\n2 1 1\n0 0 2");
  const [maxText, setMaxText] = useState("7 5 3\n3 2 2\n9 0 2\n2 2 2\n4 3 3");

  const result = useMemo(() => {
    const avail = parseVec(availText);
    const allocRows = allocText.trim().split(/\r?\n/).map(parseVec).filter((r) => r.length > 0);
    const maxRows = maxText.trim().split(/\r?\n/).map(parseVec).filter((r) => r.length > 0);

    const n = Math.min(allocRows.length, maxRows.length);
    const m = avail.length;
    if (n === 0 || m === 0) {
      return { valid: false, safe: false, need: [] as number[][], sequence: [] as string[] };
    }

    const need: number[][] = Array.from({ length: n }, (_, i) =>
      Array.from({ length: m }, (_, j) => Math.max(0, (maxRows[i][j] ?? 0) - (allocRows[i][j] ?? 0)))
    );

    const work = [...avail];
    const finish = Array(n).fill(false);
    const sequence: string[] = [];

    let progress = true;
    while (progress && sequence.length < n) {
      progress = false;
      for (let i = 0; i < n; i++) {
        if (finish[i]) continue;
        const canRun = need[i].every((req, j) => req <= work[j]);
        if (canRun) {
          for (let j = 0; j < m; j++) work[j] += allocRows[i][j] ?? 0;
          finish[i] = true;
          sequence.push(`P${i}`);
          progress = true;
        }
      }
    }

    return {
      valid: true,
      safe: sequence.length === n,
      need,
      sequence,
    };
  }, [availText, allocText, maxText]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Banker&apos;s Algorithm Deadlock Safety Checker
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Enter Allocation, Max, and Available vectors to compute the Need Matrix (<span className="font-mono">Max − Alloc</span>) and Safe Sequence.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <ShieldCheck className="h-4 w-4 text-primary" />
            Resource Matrices
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Available Resources Vector (space-separated)</label>
            <Input value={availText} onChange={(e) => setAvailText(e.target.value)} />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">Allocation Matrix (one process per line)</label>
              <textarea
                rows={5}
                value={allocText}
                onChange={(e) => setAllocText(e.target.value)}
                className="w-full rounded-lg border border-border bg-background p-2.5 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">Max Demand Matrix (one process per line)</label>
              <textarea
                rows={5}
                value={maxText}
                onChange={(e) => setMaxText(e.target.value)}
                className="w-full rounded-lg border border-border bg-background p-2.5 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Safety Result</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div
              className={`rounded-xl border p-4 ${
                result.safe
                  ? "border-emerald-500/40 bg-emerald-500/10"
                  : "border-rose-500/40 bg-rose-500/10"
              }`}
            >
              <div className="text-xs text-muted-foreground">System State</div>
              <div className="mt-1 text-xl font-extrabold">
                {result.safe ? "SAFE STATE (No Deadlock)" : "UNSAFE STATE (Deadlock Risk)"}
              </div>
              {result.sequence.length > 0 && (
                <div className="mt-2 font-mono text-sm font-semibold text-primary">
                  Sequence: {result.sequence.join(" → ")}
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Need Matrix (Max − Allocation)</CardTitle>
          </CardHeader>
          <CardContent className="space-y-1 font-mono text-sm">
            {result.need.map((row, idx) => (
              <div key={idx} className="flex items-center justify-between rounded bg-muted/30 px-3 py-1">
                <span className="text-xs text-muted-foreground">P{idx}</span>
                <span>{row.join("  ")}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="bankers-algorithm-checker"
        title="How Banker's Algorithm Prevents Deadlock"
        steps={[
          "Enter the Available resource vector and one row per process for Allocation and Max matrices.",
          "The checker computes Need = Max − Allocation and searches for a Safe Sequence.",
        ]}
        faqs={[
          {
            question: "Does an unsafe state always mean immediate deadlock?",
            answer: "No, an unsafe state means the OS cannot guarantee deadlock avoidance if all processes request their Max simultaneously.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/cpu-scheduling-calculator", label: "OS CPU Scheduling (FCFS & SJF)" },
          { href: "/tools/disk-scheduling-calculator", label: "OS Disk Scheduling (FCFS/SSTF/SCAN)" },
        ]}
      />
    </div>
  );
}
