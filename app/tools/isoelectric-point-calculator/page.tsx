"use client";

import { useMemo, useState } from "react";
import { Dna } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function IsoelectricPointCalculatorPage() {
  const [pka1, setPka1] = useState("2.34"); // Glycine α-COOH
  const [pka2, setPka2] = useState("9.60"); // Glycine α-NH3+
  const [solPh, setSolPh] = useState("7.0");

  const res = useMemo(() => {
    const k1 = parseFloat(pka1) || 2.34;
    const k2 = parseFloat(pka2) || 9.6;
    const ph = parseFloat(solPh) || 7.0;

    const pi = (k1 + k2) / 2;
    let state = "Zwitterion (Net Charge ≈ 0)";
    if (ph < k1) state = "Cationic (+1, migrates to Cathode)";
    else if (ph > k2) state = "Anionic (−1, migrates to Anode)";
    else if (ph < pi - 0.5) state = "Slightly Positive (+)";
    else if (ph > pi + 0.5) state = "Slightly Negative (−)";

    return {
      pi: pi.toFixed(2),
      state,
    };
  }, [pka1, pka2, solPh]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Amino Acid Isoelectric Point (pI) Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Compute Isoelectric Point (<span className="font-mono">pI</span>) and predominant ionic form at any solution pH.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Dna className="h-4 w-4 text-primary" />
            pKₐ &amp; Solution pH
          </CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-3">
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">pKₐ₁ (α-COOH)</label>
            <Input type="number" step="0.1" value={pka1} onChange={(e) => setPka1(e.target.value)} />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">pKₐ₂ (α-NH₃⁺)</label>
            <Input type="number" step="0.1" value={pka2} onChange={(e) => setPka2(e.target.value)} />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Solution pH</label>
            <Input type="number" step="0.5" min={0} max={14} value={solPh} onChange={(e) => setSolPh(e.target.value)} />
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-border bg-primary/10 p-4">
          <div className="text-xs text-muted-foreground">Isoelectric Point (pI)</div>
          <div className="text-2xl font-extrabold text-primary">{res.pi}</div>
        </div>
        <div className="rounded-xl border border-border bg-muted/30 p-4">
          <div className="text-xs text-muted-foreground">Predominant Charge at pH {solPh}</div>
          <div className="text-lg font-extrabold text-foreground">{res.state}</div>
        </div>
      </div>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="isoelectric-point-calculator"
        title="How Isoelectric Point & Electrophoresis Work"
        steps={[
          "Enter the two buffering pKₐ values around the neutral zwitterion.",
          "At pH < pI the amino acid is net positive; at pH > pI it is net negative.",
        ]}
        faqs={[
          {
            question: "What happens at pH = pI?",
            answer: "Net electric charge is zero (zwitterion), so the amino acid does not move in an electric field.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/buffer-ph-calculator", label: "Buffer pH (Henderson-Hasselbalch)" },
          { href: "/tools/enzyme-kinetics-calculator", label: "Enzyme Kinetics (Vmax / Km)" },
        ]}
      />
    </div>
  );
}
