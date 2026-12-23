"use client";

import { useMemo, useState } from "react";
import { FlaskConical } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function SerialDilutionCalculatorPage() {
  const [c1, setC1] = useState("100"); // mg/mL or mM
  const [c2, setC2] = useState("20");
  const [v2Ml, setV2Ml] = useState("50");
  const [dilutionFactor, setDilutionFactor] = useState("10");

  const c1v1Result = useMemo(() => {
    const stock = Math.max(1e-9, parseFloat(c1) || 100);
    const target = Math.max(0, parseFloat(c2) || 20);
    const vol = Math.max(0, parseFloat(v2Ml) || 50);

    const v1 = (target * vol) / stock;
    const solvent = Math.max(0, vol - v1);

    return {
      v1: v1.toFixed(2),
      solvent: solvent.toFixed(2),
    };
  }, [c1, c2, v2Ml]);

  const serialRows = useMemo(() => {
    const start = Math.max(0, parseFloat(c1) || 100);
    const df = Math.max(1.1, parseFloat(dilutionFactor) || 10);
    return Array.from({ length: 5 }, (_, idx) => {
      const step = idx + 1;
      const conc = start / Math.pow(df, step);
      return {
        step,
        ratio: `1:${Math.pow(df, step)}`,
        conc: conc < 0.001 && conc > 0 ? conc.toExponential(3) : conc.toFixed(4),
      };
    });
  }, [c1, dilutionFactor]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Serial Dilution &amp; Lab Stock (<span className="font-mono">C₁V₁ = C₂V₂</span>)
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Calculate exact Stock &amp; Solvent volumes with <span className="font-mono">C₁V₁ = C₂V₂</span> and view a 5-tube Serial Dilution table.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <FlaskConical className="h-4 w-4 text-primary" />
            Stock &amp; Target Dilution Inputs
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-4">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Stock Conc C₁</label>
              <Input type="number" step="any" min={0.001} value={c1} onChange={(e) => setC1(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Target Conc C₂</label>
              <Input type="number" step="any" min={0} value={c2} onChange={(e) => setC2(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Final Volume V₂ (mL)</label>
              <Input type="number" step="any" min={0} value={v2Ml} onChange={(e) => setV2Ml(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Serial Factor (e.g. 10)</label>
              <Input type="number" step="any" min={1.1} value={dilutionFactor} onChange={(e) => setDilutionFactor(e.target.value)} />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Stock Volume Needed (V₁)</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">{c1v1Result.v1} mL</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Diluent / Solvent to Add</div>
              <div className="mt-1 text-2xl font-extrabold text-foreground">{c1v1Result.solvent} mL</div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-border text-xs text-muted-foreground">
                  <th className="py-2 pr-3">Tube #</th>
                  <th className="py-2 pr-3">Cumulative Dilution</th>
                  <th className="py-2">Resulting Concentration</th>
                </tr>
              </thead>
              <tbody>
                {serialRows.map((r) => (
                  <tr key={r.step} className="border-b border-border/60">
                    <td className="py-2 pr-3 font-bold">Tube {r.step}</td>
                    <td className="py-2 pr-3 font-mono text-xs">{r.ratio}</td>
                    <td className="py-2 font-mono font-semibold text-primary">{r.conc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="serial-dilution-calculator"
        title="How to Use the Serial Dilution Calculator"
        steps={[
          "Enter Stock Concentration C₁, desired Target Concentration C₂, and Final Volume V₂ (mL).",
          "Read Stock Volume V₁ and Diluent Volume needed.",
          "Check the 5-tube Serial Dilution table for Microbiology/Pharmacy assays.",
        ]}
        faqs={[
          {
            question: "What units must C₁ and C₂ share?",
            answer: "Any concentration unit works (M, mM, mg/mL, %) as long as C₁ and C₂ use the same unit.",
          },
          {
            question: "How is a 1:10 serial dilution prepared?",
            answer: "Mix 1 mL of previous tube into 9 mL of diluent in each step.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/chemistry-calculator", label: "Chemistry Molarity & pH" },
          { href: "/tools/beer-lambert-calculator", label: "Beer-Lambert & Absorbance" },
          { href: "/tools/buffer-ph-calculator", label: "Buffer Solution pH Calc" },
        ]}
      />
    </div>
  );
}
