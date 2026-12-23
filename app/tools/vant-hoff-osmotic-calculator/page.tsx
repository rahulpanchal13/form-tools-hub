"use client";

import { useMemo, useState } from "react";
import { Atom } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function VantHoffOsmoticCalculatorPage() {
  const [ionsN, setIonsN] = useState("2"); // NaCl = 2, CaCl2 = 3
  const [alpha, setAlpha] = useState("0.9"); // 0 to 1
  const [molarity, setMolarity] = useState("0.1"); // mol/L
  const [tempK, setTempK] = useState("298"); // Kelvin

  const res = useMemo(() => {
    const n = Math.max(1, parseInt(ionsN, 10) || 1);
    const a = Math.min(1, Math.max(0, parseFloat(alpha) || 0));
    const m = Math.max(0, parseFloat(molarity) || 0);
    const t = Math.max(1, parseFloat(tempK) || 298);

    const i = 1 + a * (n - 1);
    const piAtm = i * m * 0.0821 * t;
    const piKpa = piAtm * 101.325;

    return {
      i: i.toFixed(3),
      piAtm: piAtm.toFixed(3),
      piKpa: piKpa.toFixed(1),
    };
  }, [ionsN, alpha, molarity, tempK]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Van &apos;t Hoff Factor &amp; Osmotic Pressure Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Compute Van &apos;t Hoff factor <span className="font-mono">i = 1 + α(n − 1)</span> and Osmotic Pressure <span className="font-mono">π = iMRT</span>.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Atom className="h-4 w-4 text-primary" />
            Electrolyte &amp; Solution Inputs
          </CardTitle>
        </CardHeader>
        <CardContent className="grid gap-3 sm:grid-cols-4">
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Ions per Formula (n)</label>
            <Input type="number" min={1} value={ionsN} onChange={(e) => setIonsN(e.target.value)} />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Dissociation α (0–1)</label>
            <Input type="number" min={0} max={1} step="0.05" value={alpha} onChange={(e) => setAlpha(e.target.value)} />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Molarity M (mol/L)</label>
            <Input type="number" min={0} step="0.05" value={molarity} onChange={(e) => setMolarity(e.target.value)} />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Temp T (K)</label>
            <Input type="number" min={1} value={tempK} onChange={(e) => setTempK(e.target.value)} />
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-border bg-primary/10 p-4">
          <div className="text-xs text-muted-foreground">Van &apos;t Hoff Factor (i)</div>
          <div className="text-2xl font-extrabold text-primary">{res.i}</div>
        </div>
        <div className="rounded-xl border border-border bg-muted/30 p-4">
          <div className="text-xs text-muted-foreground">Osmotic Pressure (atm)</div>
          <div className="text-2xl font-extrabold text-foreground">{res.piAtm} atm</div>
        </div>
        <div className="rounded-xl border border-border bg-muted/30 p-4">
          <div className="text-xs text-muted-foreground">Osmotic Pressure (kPa)</div>
          <div className="text-2xl font-extrabold text-foreground">{res.piKpa} kPa</div>
        </div>
      </div>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="vant-hoff-osmotic-calculator"
        title="How Dissociation Affects Osmotic Pressure"
        steps={[
          "Enter the number of ions n produced per formula unit (e.g., 2 for NaCl, 3 for BaCl₂) and degree of dissociation α.",
          "Enter Molarity M and Kelvin temperature T to compute π = iMRT.",
        ]}
        faqs={[
          {
            question: "What is i for a non-electrolyte like glucose?",
            answer: "For non-electrolytes, α = 0 so i = 1.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/colligative-calculator", label: "Boiling & Freezing Point Shift" },
          { href: "/tools/molarity-molality-converter", label: "Molarity, Molality & Normality" },
        ]}
      />
    </div>
  );
}
