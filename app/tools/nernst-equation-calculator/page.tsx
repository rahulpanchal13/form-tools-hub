"use client";

import { useMemo, useState } from "react";
import { BatteryCharging } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function NernstEquationCalculatorPage() {
  const [e0, setE0] = useState("1.10"); // Daniell cell
  const [nElectrons, setNElectrons] = useState("2");
  const [qRatio, setQRatio] = useState("0.1");

  const result = useMemo(() => {
    const eZero = parseFloat(e0) || 0;
    const n = Math.max(1, parseInt(nElectrons, 10) || 1);
    const q = Math.max(1e-12, parseFloat(qRatio) || 1);

    const eCell = eZero - (0.0591 / n) * Math.log10(q);
    const deltaGKj = (-n * 96.485 * eCell).toFixed(2);
    const logKeq = (n * eZero) / 0.0591;

    return {
      eCell: eCell.toFixed(4),
      deltaGKj,
      logKeq: logKeq.toFixed(2),
      spontaneous: eCell > 0 ? "Spontaneous (Galvanic)" : "Non-Spontaneous",
    };
  }, [e0, nElectrons, qRatio]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Nernst Equation (E_cell) Calculator (298 K)
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Compute non-standard electrode potential using <span className="font-mono">E = E° − (0.0591/n)·log₁₀(Q)</span>.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <BatteryCharging className="h-4 w-4 text-primary" />
              Cell Parameters (25°C)
            </CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-3 gap-3">
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">E°_cell (V)</label>
              <Input type="number" step="0.01" value={e0} onChange={(e) => setE0(e.target.value)} />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">Electrons (n)</label>
              <Input type="number" min={1} value={nElectrons} onChange={(e) => setNElectrons(e.target.value)} />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">Quotient (Q)</label>
              <Input type="number" step="0.01" min={0.000001} value={qRatio} onChange={(e) => setQRatio(e.target.value)} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Cell Potential &amp; Thermodynamics</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Cell Potential (E_cell)</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">{result.eCell} V</div>
              <div className="text-xs text-muted-foreground">{result.spontaneous}</div>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-lg border border-border bg-muted/30 p-3">
                <div className="text-xs text-muted-foreground">ΔG = −nFE (kJ/mol)</div>
                <div className="font-bold text-foreground">{result.deltaGKj}</div>
              </div>
              <div className="rounded-lg border border-border bg-muted/30 p-3">
                <div className="text-xs text-muted-foreground">log₁₀(K_eq)</div>
                <div className="font-bold text-foreground">{result.logKeq}</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="nernst-equation-calculator"
        title="How to Apply the Nernst Equation"
        steps={[
          "Enter Standard Cell Potential E°_cell (V), transferred electrons n, and Reaction Quotient Q.",
          "Inspect E_cell, Gibbs Free Energy ΔG, and equilibrium constant log₁₀(K_eq).",
        ]}
        faqs={[
          {
            question: "What happens when Q = K_eq?",
            answer: "The cell reaches equilibrium and E_cell becomes 0 V.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/electrochemistry-calculator", label: "Electrochemistry & Conductance Calc" },
          { href: "/tools/faraday-electrolysis-calculator", label: "Faraday's Electrolysis Calculator" },
        ]}
      />
    </div>
  );
}
