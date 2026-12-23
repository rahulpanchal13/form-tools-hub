"use client";

import { useMemo, useState } from "react";
import { Layers } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

interface StepState {
  page: number;
  frames: (number | null)[];
  hit: boolean;
}

export default function PageReplacementCalculatorPage() {
  const [algo, setAlgo] = useState<"FIFO" | "LRU">("FIFO");
  const [refString, setRefString] = useState("7 0 1 2 0 3 0 4 2 3 0 3 2");
  const [frameCount, setFrameCount] = useState("3");

  const sim = useMemo(() => {
    const pages = refString
      .split(/[\s,]+/)
      .map((s) => parseInt(s, 10))
      .filter((n) => !Number.isNaN(n));
    const capacity = Math.min(8, Math.max(1, parseInt(frameCount, 10) || 3));

    const frames: (number | null)[] = Array(capacity).fill(null);
    const steps: StepState[] = [];
    let fifoPtr = 0;
    const lastUsed = new Map<number, number>();
    let hits = 0;
    let faults = 0;

    pages.forEach((page, idx) => {
      const hitIdx = frames.indexOf(page);
      if (hitIdx !== -1) {
        hits += 1;
        lastUsed.set(page, idx);
        steps.push({ page, frames: [...frames], hit: true });
      } else {
        faults += 1;
        const emptyIdx = frames.indexOf(null);
        if (emptyIdx !== -1) {
          frames[emptyIdx] = page;
        } else if (algo === "FIFO") {
          frames[fifoPtr] = page;
          fifoPtr = (fifoPtr + 1) % capacity;
        } else {
          // LRU: find frame whose page has smallest lastUsed index
          let lruIdx = 0;
          let minTime = Infinity;
          frames.forEach((f, i) => {
            const t = f !== null ? (lastUsed.get(f) ?? -1) : -1;
            if (t < minTime) {
              minTime = t;
              lruIdx = i;
            }
          });
          frames[lruIdx] = page;
        }
        lastUsed.set(page, idx);
        steps.push({ page, frames: [...frames], hit: false });
      }
    });

    const total = pages.length || 1;
    return {
      steps,
      hits,
      faults,
      total: pages.length,
      hitRatio: ((hits / total) * 100).toFixed(1),
      faultRatio: ((faults / total) * 100).toFixed(1),
    };
  }, [refString, frameCount, algo]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          OS Page Replacement (FIFO &amp; LRU) Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Simulate Page Frames step-by-step and compute Page Faults, Hits, and Hit Ratio.
        </p>
      </div>

      <Card>
        <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-2">
          <CardTitle className="flex items-center gap-2 text-base">
            <Layers className="h-4 w-4 text-primary" />
            Reference String &amp; Frames
          </CardTitle>
          <div className="flex gap-2">
            <Button size="sm" variant={algo === "FIFO" ? "default" : "outline"} onClick={() => setAlgo("FIFO")}>
              FIFO
            </Button>
            <Button size="sm" variant={algo === "LRU" ? "default" : "outline"} onClick={() => setAlgo("LRU")}>
              LRU
            </Button>
          </div>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-4">
          <div className="space-y-1 sm:col-span-3">
            <label className="text-xs text-muted-foreground">Page Reference String (space or comma separated)</label>
            <Input value={refString} onChange={(e) => setRefString(e.target.value)} />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Frames (1–8)</label>
            <Input type="number" min={1} max={8} value={frameCount} onChange={(e) => setFrameCount(e.target.value)} />
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <div className="rounded-xl border border-border bg-primary/10 p-4">
          <div className="text-xs text-muted-foreground">Page Faults</div>
          <div className="text-2xl font-extrabold text-primary">{sim.faults}</div>
        </div>
        <div className="rounded-xl border border-border bg-muted/30 p-4">
          <div className="text-xs text-muted-foreground">Page Hits</div>
          <div className="text-2xl font-extrabold text-foreground">{sim.hits}</div>
        </div>
        <div className="rounded-xl border border-border bg-muted/30 p-4">
          <div className="text-xs text-muted-foreground">Hit Ratio</div>
          <div className="text-2xl font-extrabold text-foreground">{sim.hitRatio}%</div>
        </div>
        <div className="rounded-xl border border-border bg-muted/30 p-4">
          <div className="text-xs text-muted-foreground">Fault Ratio</div>
          <div className="text-2xl font-extrabold text-foreground">{sim.faultRatio}%</div>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Step-by-Step Frame Table ({algo})</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <div className="flex gap-2 pb-2">
            {sim.steps.map((s, idx) => (
              <div
                key={idx}
                className="min-w-[44px] rounded-lg border border-border bg-muted/20 p-2 text-center"
              >
                <div className="border-b border-border pb-1 text-xs font-bold">{s.page}</div>
                <div className="mt-1 space-y-1">
                  {s.frames.map((f, fIdx) => (
                    <div
                      key={fIdx}
                      className="rounded bg-background py-0.5 text-xs font-mono text-foreground"
                    >
                      {f !== null ? f : "—"}
                    </div>
                  ))}
                </div>
                <div
                  className={`mt-1.5 text-[10px] font-bold ${
                    s.hit ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400"
                  }`}
                >
                  {s.hit ? "HIT" : "MISS"}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="page-replacement-calculator"
        title="How to Count Page Faults in FIFO & LRU"
        steps={[
          "Enter the space-separated page reference string and number of physical memory frames.",
          "Toggle FIFO (First-In First-Out) or LRU (Least Recently Used) to inspect every hit and miss.",
        ]}
        faqs={[
          {
            question: "What is Belady's Anomaly?",
            answer: "In FIFO, increasing the number of frames can sometimes increase page faults; LRU does not suffer from Belady's Anomaly.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/cpu-scheduling-calculator", label: "OS CPU Scheduling (FCFS & SJF)" },
          { href: "/tools/network-delay-calculator", label: "Network Transmission & Propagation Delay" },
        ]}
      />
    </div>
  );
}
