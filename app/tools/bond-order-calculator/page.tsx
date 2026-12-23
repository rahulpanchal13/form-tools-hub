"use client";

import { useMemo, useState } from "react";
import { Atom } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function BondOrderCalculatorPage() {
  const [nb, setNb] = useState("10"); // N2: Nb=10, Na=4 => BO=3
  const [na, setNa] = useState("4");

  // Formal Charge: FC = V - N - B/2
  const [valenceE, setValenceE] = useState("6"); // Oxygen
  const [nonBondingE, setNonBondingE] = useState("4");
  const [bondingE, setBondingE] = useState("4");

  const boResult = useMemo(() => {
    const b = Math.max(0, parseFloat(nb) || 0);
    const a = Math.max(0, parseFloat(na) || 0);
    const bo = (b - a) / 2;
    return {
      bo: bo.toFixed(1),
      stable: bo > 0 ? "Stable Molecule / Ion" : "Unstable (BO ≤ 0)",
    };
  }, [nb, na]);

  const fcResult = useMemo(() => {
    const v = parseFloat(valenceE) || 0;
    const n = parseFloat(nonBondingE) || 0;
    const b = parseFloat(bondingE) || 0;
    return (v - n - b / 2).toFixed(1);
  }, [valenceE, nonBondingE, bondingE]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          MOT Bond Order &amp; Formal Charge Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Calculate Molecular Orbital Bond Order (<span className="font-mono">(N_b − N_a)/2</span>) and Lewis Formal Charge (<span className="font-mono">V − N − B/2</span>).
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Atom className="h-4 w-4 text-primary" />
              1. MOT Bond Order
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">Bonding Electrons (N_b)</label>
                <Input type="number" min={0} value={nb} onChange={(e) => setNb(e.target.value)} />
              </div>
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">Antibonding (N_a)</label>
                <Input type="number" min={0} value={na} onChange={(e) => setNa(e.target.value)} />
              </div>
            </div>
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Bond Order = (N_b − N_a) / 2</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">{boResult.bo}</div>
              <div className="text-xs text-muted-foreground">{boResult.stable}</div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">2. Lewis Formal Charge (V − N − B/2)</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-3 gap-2">
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">Valence (V)</label>
                <Input type="number" min={0} value={valenceE} onChange={(e) => setValenceE(e.target.value)} />
              </div>
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">Lone e⁻ (N)</label>
                <Input type="number" min={0} value={nonBondingE} onChange={(e) => setNonBondingE(e.target.value)} />
              </div>
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">Bond e⁻ (B)</label>
                <Input type="number" min={0} value={bondingE} onChange={(e) => setBondingE(e.target.value)} />
              </div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Formal Charge</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">{fcResult}</div>
            </div>
          </CardContent>
        </Card>
      </div>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="bond-order-calculator"
        title="How to Calculate Bond Order & Formal Charge"
        steps={[
          "Enter Bonding (N_b) and Antibonding (N_a) electrons to find MOT Bond Order.",
          "Enter Valence, Lone-Pair, and Bonding electrons for Lewis Formal Charge.",
        ]}
        faqs={[
          { question: "What is the Bond Order of N₂ and O₂?", answer: "N₂ has Bond Order 3.0; O₂ has Bond Order 2.0 (paramagnetic)." },
        ]}
        relatedLinks={[
          { href: "/tools/periodic-lookup", label: "Periodic Table Lookup (1–36)" },
          { href: "/tools/organic-reactions-guide", label: "Organic Reactions & IUPAC" },
        ]}
      />
    </div>
  );
}
