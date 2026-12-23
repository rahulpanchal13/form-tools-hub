"use client";

import { useMemo, useState } from "react";
import { Cpu, Plus, Trash2 } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

interface ProcessRow {
  id: string;
  arrival: string;
  burst: string;
}

interface ScheduledProcess {
  id: string;
  arrival: number;
  burst: number;
  start: number;
  completion: number;
  tat: number;
  wt: number;
}

export default function CpuSchedulingCalculatorPage() {
  const [algo, setAlgo] = useState<"FCFS" | "SJF">("FCFS");
  const [rows, setRows] = useState<ProcessRow[]>([
    { id: "P1", arrival: "0", burst: "5" },
    { id: "P2", arrival: "1", burst: "3" },
    { id: "P3", arrival: "2", burst: "8" },
    { id: "P4", arrival: "3", burst: "6" },
  ]);

  const addRow = () => {
    setRows((prev) => [
      ...prev,
      { id: `P${prev.length + 1}`, arrival: "0", burst: "4" },
    ]);
  };

  const removeRow = (idx: number) => {
    if (rows.length <= 1) return;
    setRows((prev) => prev.filter((_, i) => i !== idx));
  };

  const schedule = useMemo(() => {
    const parsed = rows.map((r, i) => ({
      id: r.id.trim() || `P${i + 1}`,
      arrival: Math.max(0, parseInt(r.arrival, 10) || 0),
      burst: Math.max(1, parseInt(r.burst, 10) || 1),
      index: i,
    }));

    const remaining = [...parsed];
    const done: ScheduledProcess[] = [];
    let time = 0;

    while (remaining.length > 0) {
      const available = remaining.filter((p) => p.arrival <= time);
      if (available.length === 0) {
        const nextArrival = Math.min(...remaining.map((p) => p.arrival));
        time = nextArrival;
        continue;
      }

      available.sort((a, b) => {
        if (algo === "SJF") {
          if (a.burst !== b.burst) return a.burst - b.burst;
          if (a.arrival !== b.arrival) return a.arrival - b.arrival;
          return a.index - b.index;
        }
        if (a.arrival !== b.arrival) return a.arrival - b.arrival;
        return a.index - b.index;
      });

      const chosen = available[0];
      const remIdx = remaining.findIndex((p) => p.index === chosen.index);
      remaining.splice(remIdx, 1);

      const start = Math.max(time, chosen.arrival);
      const completion = start + chosen.burst;
      const tat = completion - chosen.arrival;
      const wt = tat - chosen.burst;
      time = completion;

      done.push({
        id: chosen.id,
        arrival: chosen.arrival,
        burst: chosen.burst,
        start,
        completion,
        tat,
        wt,
      });
    }

    const avgTat = done.reduce((s, p) => s + p.tat, 0) / done.length;
    const avgWt = done.reduce((s, p) => s + p.wt, 0) / done.length;

    return {
      gantt: done,
      avgTat: avgTat.toFixed(2),
      avgWt: avgWt.toFixed(2),
    };
  }, [rows, algo]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          OS CPU Scheduling (FCFS &amp; SJF) Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Compute Gantt execution order, Completion Time (CT), Turnaround Time (TAT), and Waiting Time (WT).
        </p>
      </div>

      <Card>
        <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-2">
          <CardTitle className="flex items-center gap-2 text-base">
            <Cpu className="h-4 w-4 text-primary" />
            Process Table
          </CardTitle>
          <div className="flex items-center gap-2">
            <Button
              size="sm"
              variant={algo === "FCFS" ? "default" : "outline"}
              onClick={() => setAlgo("FCFS")}
            >
              FCFS
            </Button>
            <Button
              size="sm"
              variant={algo === "SJF" ? "default" : "outline"}
              onClick={() => setAlgo("SJF")}
            >
              SJF (Non-Preemptive)
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            {rows.map((row, idx) => (
              <div key={idx} className="grid grid-cols-12 items-center gap-2">
                <Input
                  className="col-span-3"
                  value={row.id}
                  onChange={(e) =>
                    setRows((prev) =>
                      prev.map((r, i) => (i === idx ? { ...r, id: e.target.value } : r))
                    )
                  }
                  placeholder="PID"
                />
                <Input
                  className="col-span-4"
                  type="number"
                  min={0}
                  value={row.arrival}
                  onChange={(e) =>
                    setRows((prev) =>
                      prev.map((r, i) => (i === idx ? { ...r, arrival: e.target.value } : r))
                    )
                  }
                  placeholder="Arrival Time"
                />
                <Input
                  className="col-span-4"
                  type="number"
                  min={1}
                  value={row.burst}
                  onChange={(e) =>
                    setRows((prev) =>
                      prev.map((r, i) => (i === idx ? { ...r, burst: e.target.value } : r))
                    )
                  }
                  placeholder="Burst Time"
                />
                <Button
                  size="icon"
                  variant="ghost"
                  className="col-span-1 text-destructive"
                  onClick={() => removeRow(idx)}
                  aria-label="Remove process"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
          <Button size="sm" variant="outline" onClick={addRow} className="gap-1.5">
            <Plus className="h-4 w-4" /> Add Process
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Gantt Chart &amp; Metrics ({algo})</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {schedule.gantt.map((p, idx) => (
              <div
                key={idx}
                className="rounded-lg border border-primary/40 bg-primary/10 px-3 py-2 text-center"
              >
                <div className="text-xs font-bold text-primary">{p.id}</div>
                <div className="text-[11px] font-mono text-muted-foreground">
                  {p.start} → {p.completion}
                </div>
              </div>
            ))}
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-border text-xs text-muted-foreground">
                  <th className="py-2 pr-3">Process</th>
                  <th className="py-2 pr-3">AT</th>
                  <th className="py-2 pr-3">BT</th>
                  <th className="py-2 pr-3">CT</th>
                  <th className="py-2 pr-3">TAT (CT−AT)</th>
                  <th className="py-2">WT (TAT−BT)</th>
                </tr>
              </thead>
              <tbody>
                {schedule.gantt.map((p, idx) => (
                  <tr key={idx} className="border-b border-border/50">
                    <td className="py-2 pr-3 font-semibold">{p.id}</td>
                    <td className="py-2 pr-3">{p.arrival}</td>
                    <td className="py-2 pr-3">{p.burst}</td>
                    <td className="py-2 pr-3">{p.completion}</td>
                    <td className="py-2 pr-3 font-medium text-primary">{p.tat}</td>
                    <td className="py-2 font-medium text-primary">{p.wt}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-xl border border-border bg-muted/30 p-3">
              <div className="text-xs text-muted-foreground">Average Turnaround Time</div>
              <div className="text-xl font-bold text-primary">{schedule.avgTat} ms</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-3">
              <div className="text-xs text-muted-foreground">Average Waiting Time</div>
              <div className="text-xl font-bold text-primary">{schedule.avgWt} ms</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="cpu-scheduling-calculator"
        title="How to Solve FCFS & SJF CPU Scheduling"
        steps={[
          "Enter Process ID, Arrival Time (AT), and Burst Time (BT) for each process.",
          "Switch between FCFS and Non-Preemptive SJF to compare Average Waiting Time and Gantt order.",
        ]}
        faqs={[
          {
            question: "What are the formulas for TAT and WT?",
            answer: "Turnaround Time (TAT) = Completion Time − Arrival Time. Waiting Time (WT) = TAT − Burst Time.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/page-replacement-calculator", label: "OS Page Replacement (FIFO & LRU)" },
          { href: "/tools/number-base-converter", label: "Binary / Hex / Decimal Converter" },
        ]}
      />
    </div>
  );
}
