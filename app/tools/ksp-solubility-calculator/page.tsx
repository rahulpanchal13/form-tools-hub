"use client";

import { useMemo, useState } from "react";
import { Beaker } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

type SaltType = "AB" | "AB2" | "AB3";

export default function KspSolubilityCalculatorPage() {
  const [saltType, setSaltType] = useState<SaltType>("AB");
  const [kspStr, setKspStr] = useState("1.8e-10"); // AgCl

  const result = useMemo(() => {
    const ksp = Math.max(1e-35, parseFloat(kspStr) || 1.8e-10);
    let s = 0;
    let formula = "";
    if (saltType === "AB") {
      s = Math.sqrt(ksp);
      formula = "K_sp = s²";
    } else if (saltType === "AB2") {
      s = Math.cbrt(ksp / 4);
      formula = "K_sp = 4s³";
    } else {
      s = Math.pow(ksp / 27, 0.25);
      formula = "K_sp = 27s⁴";
    }
    return {
      sSci: s.toExponential(3),
      formula,
    };
  }, [saltType, kspStr]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Solubility Product (<span className="font-mono">K_sp</span>) &amp; Molar Solubility Calc
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Find Molar Solubility (<span className="font-mono">s</span> in mol/L) from <span className="font-mono">K_sp</span> for AB, AB₂/A₂B, and AB₃ salts in Ionic Equilibrium.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        <Button type="button" size="sm" variant={saltType === "AB" ? "default" : "outline"} onClick={() => setSaltType("AB")}>
          AB Type (AgCl, BaSO₄)
        </Button>
        <Button type="button" size="sm" variant={saltType === "AB2" ? "default" : "outline"} onClick={() => setSaltType("AB2")}>
          AB₂ / A₂B (CaF₂, Ag₂CrO₄)
        </Button>
        <Button type="button" size="sm" variant={saltType === "AB3" ? "default" : "outline"} onClick={() => setSaltType("AB3")}>
          AB₃ (Fe(OH)₃, Al(OH)₃)
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Beaker className="h-4 w-4 text-primary" />
            K_sp Input
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <Input value={kspStr} onChange={(e) => setKspStr(e.target.value)} className="max-w-xs" placeholder="e.g. 1.8e-10" />

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Molar Solubility (s)</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">{result.sSci} mol/L</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Equilibrium Expression</div>
              <div className="mt-1 font-mono text-2xl font-extrabold text-foreground">{result.formula}</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="ksp-solubility-calculator"
        title="How to Calculate Molar Solubility from K_sp"
        steps={[
          "Select the Salt Type (AB, AB₂/A₂B, or AB₃).",
          "Enter K_sp in scientific notation (e.g. 1.8e-10) to read Molar Solubility s (M).",
        ]}
        faqs={[
          { question: "Why does AB₂ use 4s³?", answer: "AB₂(s) ⇌ A²⁺(s) + 2B⁻(2s), so K_sp = (s)(2s)² = 4s³." },
        ]}
        relatedLinks={[
          { href: "/tools/buffer-ph-calculator", label: "Buffer Solution pH Calc" },
          { href: "/tools/chemistry-calculator", label: "Chemistry Molarity & pH" },
        ]}
      />
    </div>
  );
}
