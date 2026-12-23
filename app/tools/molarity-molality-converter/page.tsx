"use client";

import { useMemo, useState } from "react";
import { Beaker } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function MolarityMolalityConverterPage() {
  const [massPct, setMassPct] = useState("98"); // % w/w (e.g. H2SO4)
  const [density, setDensity] = useState("1.84"); // g/mL
  const [molarMass, setMolarMass] = useState("98.08"); // g/mol
  const [nFactor, setNFactor] = useState("2");

  const res = useMemo(() => {
    const pct = Math.min(100, Math.max(0, parseFloat(massPct) || 0));
    const d = Math.max(0.01, parseFloat(density) || 1);
    const mw = Math.max(0.1, parseFloat(molarMass) || 1);
    const nf = Math.max(1, parseFloat(nFactor) || 1);

    // M = (10 * d * %w/w) / Mw
    const molarity = (10 * d * pct) / mw;
    const normality = molarity * nf;
    // m = (1000 * %w/w) / (Mw * (100 - %w/w))
    const denom = 100 - pct;
    const molality = denom > 0 ? (1000 * pct) / (mw * denom) : Infinity;

    return {
      molarity: molarity.toFixed(3),
      normality: normality.toFixed(3),
      molality: Number.isFinite(molality) ? molality.toFixed(3) : "∞",
    };
  }, [massPct, density, molarMass, nFactor]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Molarity, Molality &amp; Normality Converter
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Compute Molarity (<span className="font-mono">M</span>), Molality (<span className="font-mono">m</span>), and Normality (<span className="font-mono">N</span>) from % w/w and Density.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Beaker className="h-4 w-4 text-primary" />
            Solution Properties
          </CardTitle>
        </CardHeader>
        <CardContent className="grid gap-3 sm:grid-cols-4">
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Mass % (% w/w)</label>
            <Input type="number" min={0} max={100} value={massPct} onChange={(e) => setMassPct(e.target.value)} />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Density (g/mL)</label>
            <Input type="number" min={0.1} step="0.01" value={density} onChange={(e) => setDensity(e.target.value)} />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Molar Mass (g/mol)</label>
            <Input type="number" min={1} step="0.1" value={molarMass} onChange={(e) => setMolarMass(e.target.value)} />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Valency / n-Factor</label>
            <Input type="number" min={1} value={nFactor} onChange={(e) => setNFactor(e.target.value)} />
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-border bg-primary/10 p-4">
          <div className="text-xs text-muted-foreground">Molarity (M)</div>
          <div className="text-2xl font-extrabold text-primary">{res.molarity} mol/L</div>
        </div>
        <div className="rounded-xl border border-border bg-muted/30 p-4">
          <div className="text-xs text-muted-foreground">Normality (N)</div>
          <div className="text-2xl font-extrabold text-foreground">{res.normality} eq/L</div>
        </div>
        <div className="rounded-xl border border-border bg-muted/30 p-4">
          <div className="text-xs text-muted-foreground">Molality (m)</div>
          <div className="text-2xl font-extrabold text-foreground">{res.molality} mol/kg</div>
        </div>
      </div>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="molarity-molality-converter"
        title="How M, m, and N Relate to % w/w & Density"
        steps={[
          "Enter Mass %, Density (g/mL), Solute Molar Mass, and n-factor.",
          "M = (10 × d × %w/w) / M_w, and Normality N = n × M.",
        ]}
        faqs={[
          {
            question: "Which concentration unit is temperature-independent?",
            answer: "Molality (m) depends only on mass of solvent, not volume, so it does not vary with temperature.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/titration-calculator", label: "Acid-Base Titration Calculator" },
          { href: "/tools/colligative-calculator", label: "Colligative Properties Calculator" },
        ]}
      />
    </div>
  );
}
