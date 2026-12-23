"use client";

import { useMemo, useState } from "react";
import { Beaker } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const R_ATM_L = 0.082057;

export default function ColligativeCalculatorPage() {
  const [vantHoffI, setVantHoffI] = useState("1"); // Glucose = 1, NaCl = 2
  const [molality, setMolality] = useState("0.5");
  const [molarity, setMolarity] = useState("0.5");
  const [kb, setKb] = useState("0.52"); // Water
  const [kf, setKf] = useState("1.86"); // Water
  const [tempK, setTempK] = useState("298.15");

  const result = useMemo(() => {
    const i = Math.max(0.01, parseFloat(vantHoffI) || 1);
    const m = Math.max(0, parseFloat(molality) || 0);
    const M = Math.max(0, parseFloat(molarity) || 0);
    const kbVal = Math.max(0, parseFloat(kb) || 0.52);
    const kfVal = Math.max(0, parseFloat(kf) || 1.86);
    const t = Math.max(0, parseFloat(tempK) || 298.15);

    const deltaTb = i * kbVal * m;
    const deltaTf = i * kfVal * m;
    const osmoticAtm = i * M * R_ATM_L * t;

    return {
      deltaTb: deltaTb.toFixed(4),
      newBp: (100 + deltaTb).toFixed(3),
      deltaTf: deltaTf.toFixed(4),
      newFp: (0 - deltaTf).toFixed(3),
      osmoticAtm: osmoticAtm.toFixed(3),
    };
  }, [vantHoffI, molality, molarity, kb, kf, tempK]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Colligative Properties (<span className="font-mono">ΔT_b, ΔT_f, π</span>) Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Solve Boiling Point Elevation (<span className="font-mono">i·Kb·m</span>), Freezing Point Depression (<span className="font-mono">i·Kf·m</span>), and Osmotic Pressure (<span className="font-mono">π = iMRT</span>) for Chemistry.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Beaker className="h-4 w-4 text-primary" />
            Solution Inputs (Water Defaults: Kb = 0.52, Kf = 1.86)
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">van&apos;t Hoff Factor (i)</label>
              <Input type="number" step="any" min={0.1} value={vantHoffI} onChange={(e) => setVantHoffI(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Molality m (mol/kg)</label>
              <Input type="number" step="any" min={0} value={molality} onChange={(e) => setMolality(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Molarity M (mol/L)</label>
              <Input type="number" step="any" min={0} value={molarity} onChange={(e) => setMolarity(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Kb (K·kg/mol)</label>
              <Input type="number" step="any" min={0} value={kb} onChange={(e) => setKb(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Kf (K·kg/mol)</label>
              <Input type="number" step="any" min={0} value={kf} onChange={(e) => setKf(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Temperature T (Kelvin)</label>
              <Input type="number" step="any" min={0} value={tempK} onChange={(e) => setTempK(e.target.value)} />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Boiling Elevation (ΔT_b)</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">+{result.deltaTb} K</div>
              <div className="text-xs text-muted-foreground">Aqueous BP = {result.newBp} °C</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Freezing Depression (ΔT_f)</div>
              <div className="mt-1 text-2xl font-extrabold text-foreground">−{result.deltaTf} K</div>
              <div className="text-xs text-muted-foreground">Aqueous FP = {result.newFp} °C</div>
            </div>
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Osmotic Pressure (π)</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">{result.osmoticAtm} atm</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="colligative-calculator"
        title="How to Use the Colligative Properties Calculator"
        steps={[
          "Enter the van't Hoff factor i (1 for Urea/Glucose, 2 for NaCl, 3 for CaCl₂).",
          "Enter Molality m (mol/kg) for ΔT_b / ΔT_f and Molarity M (mol/L) for Osmotic Pressure π.",
          "Adjust Kb, Kf, and Temperature T if using a non-aqueous solvent.",
        ]}
        faqs={[
          {
            question: "Why does NaCl have i ≈ 2 while Glucose has i = 1?",
            answer:
              "NaCl dissociates completely into Na⁺ and Cl⁻ (2 particles per formula unit), whereas Glucose does not dissociate.",
          },
          {
            question: "What are Kb and Kf for pure water?",
            answer: "For water, Kb = 0.52 K·kg/mol and Kf = 1.86 K·kg/mol.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/chemistry-calculator", label: "Chemistry Molarity & pH" },
          { href: "/tools/buffer-ph-calculator", label: "Buffer Solution pH Calc" },
          { href: "/tools/ideal-gas-calculator", label: "Ideal Gas Law (PV = nRT)" },
        ]}
      />
    </div>
  );
}
