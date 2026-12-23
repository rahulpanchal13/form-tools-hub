"use client";

import { useMemo, useState } from "react";
import { BatteryCharging } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const FARADAY = 96485; // C/mol

export default function ElectrochemistryCalculatorPage() {
  const [eCathode, setECathode] = useState("0.34"); // Cu2+/Cu
  const [eAnode, setEAnode] = useState("-0.76"); // Zn2+/Zn
  const [electrons, setElectrons] = useState("2");
  const [reactionQ, setReactionQ] = useState("0.1");

  const result = useMemo(() => {
    const ec = parseFloat(eCathode) || 0;
    const ea = parseFloat(eAnode) || 0;
    const n = Math.max(1, parseInt(electrons, 10) || 1);
    const q = Math.max(1e-15, parseFloat(reactionQ) || 1);

    const eStd = ec - ea;
    const eCell = eStd - (0.0591 / n) * Math.log10(q);
    const deltaGKj = (-n * FARADAY * eStd) / 1000;

    return {
      eStd: eStd.toFixed(4),
      eCell: eCell.toFixed(4),
      deltaGKj: deltaGKj.toFixed(2),
      spontaneous: eCell > 0 ? "Spontaneous (Galvanic)" : "Non-spontaneous (ΔG > 0)",
    };
  }, [eCathode, eAnode, electrons, reactionQ]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Electrochemistry &amp; Nernst Equation Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Compute Standard Cell EMF (<span className="font-mono">E° = E°_c − E°_a</span>), Nernst Potential at 298 K (<span className="font-mono">E = E° − (0.0591/n)logQ</span>), and <span className="font-mono">ΔG°</span>.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <BatteryCharging className="h-4 w-4 text-primary" />
            Cell &amp; Concentration Inputs (298 K)
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">E° Cathode (V)</label>
              <Input type="number" step="any" value={eCathode} onChange={(e) => setECathode(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">E° Anode (V)</label>
              <Input type="number" step="any" value={eAnode} onChange={(e) => setEAnode(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Electrons Transferred (n)</label>
              <Input type="number" min={1} value={electrons} onChange={(e) => setElectrons(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Reaction Quotient (Q)</label>
              <Input type="number" step="any" min={0.000001} value={reactionQ} onChange={(e) => setReactionQ(e.target.value)} />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-4">
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Standard EMF (E°_cell)</div>
              <div className="mt-1 text-2xl font-extrabold text-foreground">{result.eStd} V</div>
            </div>
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Nernst EMF (E_cell)</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">{result.eCell} V</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Standard ΔG° (−nFE°)</div>
              <div className="mt-1 text-xl font-extrabold text-foreground">{result.deltaGKj} kJ/mol</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Cell Feasibility</div>
              <div className="mt-1 text-sm font-bold text-foreground">{result.spontaneous}</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="electrochemistry-calculator"
        title="How to Use the Nernst Equation Calculator"
        steps={[
          "Enter the Standard Reduction Potentials E° of Cathode and Anode in Volts (e.g. +0.34 V for Cu and -0.76 V for Zn).",
          "Enter the number of electrons transferred (n) and Reaction Quotient (Q = [Products]/[Reactants]).",
          "Read Standard EMF, Nernst Cell Potential at 298K, and Standard Gibbs Free Energy ΔG°.",
        ]}
        faqs={[
          {
            question: "What is the sign of ΔG° for a working galvanic cell?",
            answer:
              "For a spontaneous galvanic cell, E°_cell is positive (> 0) and ΔG° is negative (< 0).",
          },
          {
            question: "Why is 0.0591 used in the Nernst equation?",
            answer: "At 298 K (25°C), (2.303 × R × T) / F equals approximately 0.0591 Volts.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/chemistry-calculator", label: "Chemistry Molarity & pH" },
          { href: "/tools/half-life-calculator", label: "Half-Life & Kinetics Calc" },
          { href: "/tools/periodic-lookup", label: "Periodic Table Lookup (1–36)" },
        ]}
      />
    </div>
  );
}
