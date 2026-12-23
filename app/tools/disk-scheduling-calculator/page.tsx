"use client";

import { useMemo, useState } from "react";
import { HardDrive } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

type DiskAlgo = "FCFS" | "SSTF" | "SCAN";

export default function DiskSchedulingCalculatorPage() {
  const [algo, setAlgo] = useState<DiskAlgo>("FCFS");
  const [queueText, setQueueText] = useState("98, 183, 37, 122, 14, 124, 65, 67");
  const [headText, setHeadText] = useState("53");
  const [maxTrackText, setMaxTrackText] = useState("199");

  const result = useMemo(() => {
    const reqs = queueText
      .split(/[\s,]+/)
      .map((s) => parseInt(s, 10))
      .filter((n) => !Number.isNaN(n) && n >= 0);
    const head = Math.max(0, parseInt(headText, 10) || 0);
    const maxTrack = Math.max(head, parseInt(maxTrackText, 10) || 199);

    const sequence: number[] = [head];
    let totalMovement = 0;

    if (algo === "FCFS") {
      let cur = head;
      for (const r of reqs) {
        totalMovement += Math.abs(r - cur);
        sequence.push(r);
        cur = r;
      }
    } else if (algo === "SSTF") {
      const rem = [...reqs];
      let cur = head;
      while (rem.length > 0) {
        let bestIdx = 0;
        let bestDist = Math.abs(rem[0] - cur);
        for (let i = 1; i < rem.length; i++) {
          const d = Math.abs(rem[i] - cur);
          if (d < bestDist) {
            bestDist = d;
            bestIdx = i;
          }
        }
        const next = rem.splice(bestIdx, 1)[0];
        totalMovement += bestDist;
        sequence.push(next);
        cur = next;
      }
    } else {
      // SCAN moving upwards toward maxTrack first
      const right = reqs.filter((r) => r >= head).sort((a, b) => a - b);
      const left = reqs.filter((r) => r < head).sort((a, b) => b - a);
      let cur = head;
      for (const r of right) {
        totalMovement += Math.abs(r - cur);
        sequence.push(r);
        cur = r;
      }
      if (left.length > 0 && cur !== maxTrack) {
        totalMovement += Math.abs(maxTrack - cur);
        sequence.push(maxTrack);
        cur = maxTrack;
      }
      for (const r of left) {
        totalMovement += Math.abs(r - cur);
        sequence.push(r);
        cur = r;
      }
    }

    return {
      sequence,
      totalMovement,
      avgSeek: reqs.length > 0 ? (totalMovement / reqs.length).toFixed(2) : "0",
    };
  }, [algo, queueText, headText, maxTrackText]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          OS Disk Scheduling (FCFS, SSTF, SCAN) Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Compute total disk head movement and seek sequence for Operating Systems exams.
        </p>
      </div>

      <Card>
        <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-2">
          <CardTitle className="flex items-center gap-2 text-base">
            <HardDrive className="h-4 w-4 text-primary" />
            Disk Queue &amp; Algorithm
          </CardTitle>
          <div className="flex gap-2">
            {(["FCFS", "SSTF", "SCAN"] as DiskAlgo[]).map((a) => (
              <Button
                key={a}
                size="sm"
                variant={algo === a ? "default" : "outline"}
                onClick={() => setAlgo(a)}
              >
                {a}
              </Button>
            ))}
          </div>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-4">
          <div className="space-y-1 sm:col-span-2">
            <label className="text-xs text-muted-foreground">Request Queue</label>
            <Input value={queueText} onChange={(e) => setQueueText(e.target.value)} />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Initial Head</label>
            <Input type="number" min={0} value={headText} onChange={(e) => setHeadText(e.target.value)} />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Max Track (SCAN)</label>
            <Input type="number" min={1} value={maxTrackText} onChange={(e) => setMaxTrackText(e.target.value)} />
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-border bg-primary/10 p-4">
          <div className="text-xs text-muted-foreground">Total Head Movement ({algo})</div>
          <div className="mt-1 text-2xl font-extrabold text-primary">{result.totalMovement} tracks</div>
        </div>
        <div className="rounded-xl border border-border bg-muted/30 p-4">
          <div className="text-xs text-muted-foreground">Average Seek per Request</div>
          <div className="mt-1 text-2xl font-extrabold text-foreground">{result.avgSeek} tracks</div>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Seek Order</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap items-center gap-2 text-sm font-mono">
          {result.sequence.map((track, idx) => (
            <span key={idx} className="flex items-center gap-2">
              <span className="rounded-md border border-border bg-muted/40 px-2.5 py-1 font-semibold">
                {track}
              </span>
              {idx < result.sequence.length - 1 && <span className="text-muted-foreground">→</span>}
            </span>
          ))}
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="disk-scheduling-calculator"
        title="How to Solve Disk Scheduling Problems"
        steps={[
          "Enter the disk track request queue, initial read/write head position, and max cylinder number.",
          "Switch between FCFS, SSTF (Shortest Seek Time First), and SCAN (Elevator) to compare total head movement.",
        ]}
        faqs={[
          {
            question: "Which algorithm usually gives lowest head movement?",
            answer: "SSTF and SCAN generally minimize seek movement compared to FCFS, though SSTF can cause starvation.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/cpu-scheduling-calculator", label: "OS CPU Scheduling (FCFS & SJF)" },
          { href: "/tools/page-replacement-calculator", label: "OS Page Replacement (FIFO & LRU)" },
        ]}
      />
    </div>
  );
}
