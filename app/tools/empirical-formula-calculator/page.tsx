"use client";

import { useMemo, useState } from "react";
import { Atom } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function EmpiricalFormulaCalculatorPage() {
  const [pctC, setPctC] = useState("40.0"); // Glucose: C=40%, H=6.7%, O=53.3%
  const [pctH, setPctH] = useState("6.7");
  const [pctN, setPctN] = useState("0");
  const [pctO, setPctO] = useState("53.3");
  const [molarMass, setMolarMass] = useState("180.16");

  const result = useMemo(() => {
    const items = [
      { sym: "C", mass: 12.011, pct: Math.max(0, parseFloat(pctC) || 0) },
      { sym: "H", mass: 1.008, pct: Math.max(0, parseFloat(pctH) || 0) },
      { sym: "N", mass: 14.007, pct: Math.max(0, parseFloat(pctN) || 0) },
      { sym: "O", mass: 15.999, pct: Math.max(0, parseFloat(pctO) || 0) },
    ].filter((x) => x.pct > 0);

    if (items.length === 0) return null;

    const moles = items.map((x) => ({ ...x, mol: x.pct / x.mass }));
    const minMol = Math.min(...moles.map((x) => x.mol));
    if (minMol <= 0) return null;

    const ratios = moles.map((x) => ({ ...x, r: x.mol / minMol }));
    let mult = 1;
    for (let k = 1; k <= 6; k++) {
      if (ratios.every((x) => Math.abs(x.r * k - Math.round(x.r * k)) < 0.12)) {
        mult = k;
        break;
      }
    }

    const empCounts = ratios.map((x) => ({ sym: x.sym, count: Math.max(1, Math.round(x.r * mult)), mass: x.mass }));
    const empFormula = empCounts.map((x) => `${x.sym}${x.count > 1 ? x.count : ""}`).join("");
    const empMass = empCounts.reduce((s, x) => s + x.count * x.mass, 0);

    const targetMass = Math.max(0, parseFloat(molarMass) || 0);
    const nFactor = empMass > 0 && targetMass > 0 ? Math.max(1, Math.round(targetMass / empMass)) : 1;
    const molFormula = empCounts
      .map((x) => `${x.sym}${x.count * nFactor > 1 ? x.count * nFactor : ""}`)
      .join("");

    return {
      empFormula,
      empMass: empMass.toFixed(2),
      nFactor,
      molFormula,
    };
  }, [pctC, pctH, pctN, pctO, molarMass]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Empirical &amp; Molecular Formula Finder
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Find Empirical Formula and Molecular Formula from % mass composition of C, H, N, O and Molar Mass.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Atom className="h-4 w-4 text-primary" />
            Element % Composition &amp; Molar Mass
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-3 md:grid-cols-5">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">% Carbon (C)</label>
              <Input type="number" step="any" min={0} value={pctC} onChange={(e) => setPctC(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">% Hydrogen (H)</label>
              <Input type="number" step="any" min={0} value={pctH} onChange={(e) => setPctH(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">% Nitrogen (N)</label>
              <Input type="number" step="any" min={0} value={pctN} onChange={(e) => setPctN(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">% Oxygen (O)</label>
              <Input type="number" step="any" min={0} value={pctO} onChange={(e) => setPctO(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Molar Mass (g/mol)</label>
              <Input type="number" step="any" min={0} value={molarMass} onChange={(e) => setMolarMass(e.target.value)} />
            </div>
          </div>

          {result && (
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-border bg-primary/10 p-4">
                <div className="text-xs text-muted-foreground">Empirical Formula</div>
                <div className="mt-1 font-mono text-2xl font-extrabold text-primary">{result.empFormula}</div>
                <div className="text-xs text-muted-foreground">Emp. Mass = {result.empMass} g/mol</div>
              </div>
              <div className="rounded-xl border border-border bg-muted/30 p-4">
                <div className="text-xs text-muted-foreground">Multiplier (n = M / Emp)</div>
                <div className="mt-1 text-2xl font-extrabold text-foreground">{result.nFactor}</div>
              </div>
              <div className="rounded-xl border border-border bg-primary/10 p-4">
                <div className="text-xs text-muted-foreground">Molecular Formula</div>
                <div className="mt-1 font-mono text-2xl font-extrabold text-primary">{result.molFormula}</div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="empirical-formula-calculator"
        title="How to Find Empirical & Molecular Formula"
        steps={[
          "Enter % composition of C, H, N, and O (leave 0 for absent elements).",
          "Enter Compound Molar Mass (g/mol).",
          "Read Empirical Formula, integer multiplier n, and Molecular Formula.",
        ]}
        faqs={[
          { question: "Example: Glucose (40% C, 6.7% H, 53.3% O, M = 180)?", answer: "Empirical formula is CH2O (30 g/mol), n = 6, Molecular formula is C6H12O6." },
        ]}
        relatedLinks={[
          { href: "/tools/periodic-lookup", label: "Periodic Table Lookup (1–36)" },
          { href: "/tools/chemistry-calculator", label: "Chemistry Molarity & pH" },
        ]}
      />
    </div>
  );
}
