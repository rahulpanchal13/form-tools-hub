"use client";

import { useMemo, useState } from "react";
import { TestTube2 } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

type BufferType = "acidic" | "basic";

export default function BufferPhCalculatorPage() {
  const [bufferType, setBufferType] = useState<BufferType>("acidic");
  const [pKaOrPkb, setPKaOrPkb] = useState("4.76"); // Acetic acid
  const [saltConc, setSaltConc] = useState("0.20");
  const [acidOrBaseConc, setAcidOrBaseConc] = useState("0.10");

  const result = useMemo(() => {
    const pk = parseFloat(pKaOrPkb) || 0;
    const salt = Math.max(1e-9, parseFloat(saltConc) || 0.1);
    const acid = Math.max(1e-9, parseFloat(acidOrBaseConc) || 0.1);

    const logRatio = Math.log10(salt / acid);
    const kVal = Math.pow(10, -pk);

    if (bufferType === "acidic") {
      const ph = pk + logRatio;
      const poh = 14 - ph;
      return {
        ph: ph.toFixed(3),
        poh: poh.toFixed(3),
        kVal: kVal.toExponential(3),
        ratio: (salt / acid).toFixed(3),
      };
    }

    const poh = pk + logRatio;
    const ph = 14 - poh;
    return {
      ph: ph.toFixed(3),
      poh: poh.toFixed(3),
      kVal: kVal.toExponential(3),
      ratio: (salt / acid).toFixed(3),
    };
  }, [bufferType, pKaOrPkb, saltConc, acidOrBaseConc]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Buffer Solution &amp; Henderson-Hasselbalch pH Calc
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Compute Acidic or Basic Buffer <span className="font-mono">pH</span>, <span className="font-mono">pOH</span>, and <span className="font-mono">Ka / Kb</span> for Class 11–12 Ionic Equilibrium, NEET, and Pharmacy labs.
        </p>
      </div>

      <div className="flex gap-2">
        <Button type="button" variant={bufferType === "acidic" ? "default" : "outline"} onClick={() => setBufferType("acidic")}>
          Acidic Buffer (pKa + log [Salt]/[Acid])
        </Button>
        <Button type="button" variant={bufferType === "basic" ? "default" : "outline"} onClick={() => setBufferType("basic")}>
          Basic Buffer (pKb + log [Salt]/[Base])
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <TestTube2 className="h-4 w-4 text-primary" />
            Buffer Concentration Inputs
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">
                {bufferType === "acidic" ? "pKa of Weak Acid" : "pKb of Weak Base"}
              </label>
              <Input type="number" step="any" value={pKaOrPkb} onChange={(e) => setPKaOrPkb(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">[Salt] Concentration (M)</label>
              <Input type="number" step="any" min={0.0001} value={saltConc} onChange={(e) => setSaltConc(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">
                {bufferType === "acidic" ? "[Acid] Concentration (M)" : "[Base] Concentration (M)"}
              </label>
              <Input type="number" step="any" min={0.0001} value={acidOrBaseConc} onChange={(e) => setAcidOrBaseConc(e.target.value)} />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-4">
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Solution pH (298 K)</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">{result.ph}</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Solution pOH</div>
              <div className="mt-1 text-2xl font-extrabold text-foreground">{result.poh}</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">
                {bufferType === "acidic" ? "Ka Value" : "Kb Value"}
              </div>
              <div className="mt-1 text-xl font-extrabold text-foreground">{result.kVal}</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">[Salt] / [{bufferType === "acidic" ? "Acid" : "Base"}]</div>
              <div className="mt-1 text-2xl font-extrabold text-foreground">{result.ratio}</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="buffer-ph-calculator"
        title="How to Calculate Buffer pH with Henderson-Hasselbalch"
        steps={[
          "Choose Acidic Buffer (weak acid + conjugate salt) or Basic Buffer (weak base + conjugate salt).",
          "Enter pKa (or pKb) and molar concentrations of Salt and Acid/Base.",
          "Read exact pH, pOH, and Ka/Kb value immediately.",
        ]}
        faqs={[
          {
            question: "When does a buffer have maximum buffer capacity?",
            answer:
              "Maximum buffer capacity occurs when [Salt] equals [Acid] (or [Base]), so pH = pKa (or pOH = pKb).",
          },
          {
            question: "What is the pKa of Acetic Acid (CH₃COOH)?",
            answer: "Acetic acid has pKa ≈ 4.76 (Ka ≈ 1.74 × 10⁻⁵) at 25°C.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/chemistry-calculator", label: "Chemistry Molarity & pH" },
          { href: "/tools/electrochemistry-calculator", label: "Nernst & Cell EMF Calc" },
          { href: "/tools/periodic-lookup", label: "Periodic Table Lookup (1–36)" },
        ]}
      />
    </div>
  );
}
