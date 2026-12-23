"use client";

import { useMemo, useState } from "react";
import { Download, Plus, Printer, Table2, Trash2 } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

interface Row {
  id: string;
  x: string;
  y: string;
}

const INITIAL_ROWS: Row[] = [
  { id: "r1", x: "1.0", y: "0.21" },
  { id: "r2", x: "2.0", y: "0.40" },
  { id: "r3", x: "3.0", y: "0.62" },
  { id: "r4", x: "4.0", y: "0.79" },
  { id: "r5", x: "5.0", y: "1.01" },
];

export default function LabObservationTablePage() {
  const [title, setTitle] = useState("Ohm's Law Verification — Observation Table");
  const [xLabel, setXLabel] = useState("Voltage V (Volts)");
  const [yLabel, setYLabel] = useState("Current I (Ampere)");
  const [rows, setRows] = useState<Row[]>(INITIAL_ROWS);

  const addRow = () => {
    setRows([...rows, { id: `r-${Date.now()}`, x: "", y: "" }]);
  };

  const updateRow = (id: string, field: "x" | "y", val: string) => {
    setRows(rows.map((r) => (r.id === id ? { ...r, [field]: val } : r)));
  };

  const removeRow = (id: string) => {
    if (rows.length <= 2) return;
    setRows(rows.filter((r) => r.id !== id));
  };

  const stats = useMemo(() => {
    const pts = rows
      .map((r) => ({ x: parseFloat(r.x), y: parseFloat(r.y) }))
      .filter((p) => !Number.isNaN(p.x) && !Number.isNaN(p.y));
    const n = pts.length;
    if (n < 2) return null;

    const sumX = pts.reduce((a, p) => a + p.x, 0);
    const sumY = pts.reduce((a, p) => a + p.y, 0);
    const meanX = sumX / n;
    const meanY = sumY / n;

    let num = 0;
    let den = 0;
    for (const p of pts) {
      num += (p.x - meanX) * (p.y - meanY);
      den += (p.x - meanX) * (p.x - meanX);
    }

    if (Math.abs(den) < 1e-12) return null;
    const slope = num / den;
    const intercept = meanY - slope * meanX;
    const invSlope = Math.abs(slope) > 1e-12 ? 1 / slope : null;

    return {
      n,
      slope: slope.toFixed(4),
      invSlope: invSlope !== null ? invSlope.toFixed(4) : "N/A",
      intercept: intercept.toFixed(4),
    };
  }, [rows]);

  const exportCsv = () => {
    const lines = [
      `${xLabel},${yLabel},Ratio (y/x)`,
      ...rows.map((r) => {
        const xv = parseFloat(r.x);
        const yv = parseFloat(r.y);
        const ratio = !Number.isNaN(xv) && !Number.isNaN(yv) && xv !== 0 ? (yv / xv).toFixed(4) : "";
        return `${r.x},${r.y},${ratio}`;
      }),
    ];
    const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "lab-observation-table.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Lab Observation Table &amp; Slope Calculator
          </h1>
          <p className="mt-1.5 text-sm text-muted-foreground">
            Record X-Y practical readings, compute Best-Fit Linear Slope (<span className="font-mono">dy/dx</span>) and inverse slope (<span className="font-mono">dx/dy</span>), and export CSV or Print PDF.
          </p>
        </div>
        <div className="flex gap-2">
          <Button type="button" variant="outline" onClick={exportCsv}>
            <Download className="mr-2 h-4 w-4" />
            Export CSV
          </Button>
          <Button type="button" onClick={() => window.print()}>
            <Printer className="mr-2 h-4 w-4" />
            Print PDF
          </Button>
        </div>
      </div>

      <Card className="print:border-none print:shadow-none">
        <CardHeader className="print:hidden">
          <CardTitle className="flex items-center gap-2 text-base">
            <Table2 className="h-4 w-4 text-primary" />
            Experiment &amp; Readings
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-3 print:hidden">
            <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Experiment Title" />
            <Input value={xLabel} onChange={(e) => setXLabel(e.target.value)} placeholder="X Axis Label" />
            <Input value={yLabel} onChange={(e) => setYLabel(e.target.value)} placeholder="Y Axis Label" />
          </div>

          <div className="hidden print:block border-b-2 border-slate-800 pb-2">
            <h2 className="text-lg font-bold">{title}</h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-border text-xs text-muted-foreground">
                  <th className="py-2 pr-3">#</th>
                  <th className="py-2 pr-3">{xLabel || "X"}</th>
                  <th className="py-2 pr-3">{yLabel || "Y"}</th>
                  <th className="py-2 pr-3">Ratio (Y/X)</th>
                  <th className="py-2 print:hidden">Action</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r, i) => {
                  const xv = parseFloat(r.x);
                  const yv = parseFloat(r.y);
                  const ratio =
                    !Number.isNaN(xv) && !Number.isNaN(yv) && xv !== 0
                      ? (yv / xv).toFixed(4)
                      : "—";
                  return (
                    <tr key={r.id} className="border-b border-border/60">
                      <td className="py-2 pr-3 font-mono text-xs text-muted-foreground">{i + 1}</td>
                      <td className="py-2 pr-3">
                        <Input
                          type="number"
                          step="any"
                          value={r.x}
                          onChange={(e) => updateRow(r.id, "x", e.target.value)}
                          className="h-8 max-w-[130px] print:border-none print:p-0"
                        />
                      </td>
                      <td className="py-2 pr-3">
                        <Input
                          type="number"
                          step="any"
                          value={r.y}
                          onChange={(e) => updateRow(r.id, "y", e.target.value)}
                          className="h-8 max-w-[130px] print:border-none print:p-0"
                        />
                      </td>
                      <td className="py-2 pr-3 font-mono text-xs font-semibold">{ratio}</td>
                      <td className="py-2 print:hidden">
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          onClick={() => removeRow(r.id)}
                          aria-label="Remove row"
                        >
                          <Trash2 className="h-4 w-4 text-muted-foreground" />
                        </Button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="print:hidden">
            <Button type="button" variant="outline" size="sm" onClick={addRow}>
              <Plus className="mr-1 h-4 w-4" />
              Add Reading Row
            </Button>
          </div>

          {stats && (
            <div className="grid gap-3 pt-2 sm:grid-cols-3">
              <div className="rounded-xl border border-border bg-primary/10 p-4">
                <div className="text-xs text-muted-foreground">Best-Fit Slope (dy/dx)</div>
                <div className="mt-1 text-2xl font-extrabold text-primary">{stats.slope}</div>
              </div>
              <div className="rounded-xl border border-border bg-muted/30 p-4">
                <div className="text-xs text-muted-foreground">Inverse Slope (dx/dy)</div>
                <div className="mt-1 text-2xl font-extrabold text-foreground">{stats.invSlope}</div>
              </div>
              <div className="rounded-xl border border-border bg-muted/30 p-4">
                <div className="text-xs text-muted-foreground">Y-Intercept (c)</div>
                <div className="mt-1 text-2xl font-extrabold text-foreground">{stats.intercept}</div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <div className="print:hidden space-y-6">
        <AdSlot variant="banner" />
        <SeoContentSection
          toolId="lab-observation-table"
          title="How to Calculate Best-Fit Slope from Lab Readings"
          steps={[
            "Enter your Experiment Title and X/Y axis labels (e.g. Voltage V and Current I).",
            "Type your observed X and Y values in the table; add rows as needed.",
            "Read the Least-Squares Best-Fit Slope (dy/dx), Inverse Slope (dx/dy), and Export CSV or Print PDF.",
          ]}
          faqs={[
            {
              question: "How is Best-Fit Slope calculated?",
              answer:
                "It uses Ordinary Least Squares linear regression: m = Σ((x - x̄)(y - ȳ)) / Σ((x - x̄)²).",
            },
            {
              question: "Why is Inverse Slope (dx/dy) also shown?",
              answer:
                "In experiments like Ohm's Law (I on Y-axis, V on X-axis), Resistance R = dV/dI = 1 / Slope.",
            },
          ]}
          relatedLinks={[
            { href: "/tools/lab-error-calculator", label: "Lab Error & Sig-Fig Calc" },
            { href: "/tools/statistics-calculator", label: "Mean & Std Dev Calculator" },
            { href: "/tools/front-page-maker", label: "Assignment Front Page Maker" },
          ]}
        />
      </div>
    </div>
  );
}
