"use client";

import { useMemo, useState } from "react";
import { Zap } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function TransformerCalculatorPage() {
  const [v1, setV1] = useState("230");
  const [n1, setN1] = useState("1000");
  const [n2, setN2] = useState("100");
  const [i1, setI1] = useState("2");
  const [efficiencyPct, setEfficiencyPct] = useState("95");

  const result = useMemo(() => {
    const vp = Math.max(0, parseFloat(v1) || 0);
    const np = Math.max(1, parseFloat(n1) || 1);
    const ns = Math.max(1, parseFloat(n2) || 1);
    const ip = Math.max(0, parseFloat(i1) || 0);
    const eff = Math.min(100, Math.max(1, parseFloat(efficiencyPct) || 100)) / 100;

    const ratio = ns / np;
    const vs = vp * ratio;
    const pIn = vp * ip;
    const pOut = pIn * eff;
    const is = vs > 0 ? pOut / vs : 0;
    const type = ratio > 1 ? "Step-Up Transformer" : ratio < 1 ? "Step-Down Transformer" : "Isolation (1:1)";

    return {
      vs: vs.toFixed(2),
      is: is.toFixed(3),
      pIn: pIn.toFixed(1),
      pOut: pOut.toFixed(1),
      type,
    };
  }, [v1, n1, n2, i1, efficiencyPct]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Transformer Turns Ratio &amp; Efficiency Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Calculate Secondary Voltage (<span className="font-mono">V₂ = V₁·N₂/N₁</span>), Secondary Current (<span className="font-mono">I₂</span>), Output Power, and Step-Up/Step-Down type.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Zap className="h-4 w-4 text-primary" />
            Transformer Parameters
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-3 md:grid-cols-5">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Primary V₁ (V)</label>
              <Input type="number" min={0} value={v1} onChange={(e) => setV1(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Primary Turns N₁</label>
              <Input type="number" min={1} value={n1} onChange={(e) => setN1(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Secondary Turns N₂</label>
              <Input type="number" min={1} value={n2} onChange={(e) => setN2(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Primary Current I₁ (A)</label>
              <Input type="number" step="any" min={0} value={i1} onChange={(e) => setI1(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Efficiency (%)</label>
              <Input type="number" min={1} max={100} value={efficiencyPct} onChange={(e) => setEfficiencyPct(e.target.value)} />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-4">
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Secondary Voltage (V₂)</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">{result.vs} V</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Secondary Current (I₂)</div>
              <div className="mt-1 text-2xl font-extrabold text-foreground">{result.is} A</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Output / Input Power</div>
              <div className="mt-1 text-lg font-extrabold text-foreground">
                {result.pOut} / {result.pIn} W
              </div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Transformer Type</div>
              <div className="mt-1 text-sm font-bold text-primary">{result.type}</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="transformer-calculator"
        title="How to Use the Transformer Turns Ratio Calculator"
        steps={[
          "Enter Primary Voltage V₁, Primary Turns N₁, and Secondary Turns N₂.",
          "Enter Primary Current I₁ and Efficiency % (100% for an ideal transformer).",
          "Read Secondary Voltage V₂, Current I₂, and Power output immediately.",
        ]}
        faqs={[
          {
            question: "Does a transformer work on DC supply?",
            answer:
              "No, transformers require alternating current (AC) to produce changing magnetic flux and mutual induction.",
          },
          {
            question: "What is a Step-Down transformer?",
            answer: "When N₂ < N₁, Secondary Voltage V₂ is lower than V₁ and Secondary Current I₂ is higher.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/ac-circuit-calculator", label: "AC Circuit & RLC Resonance" },
          { href: "/tools/voltage-divider-calculator", label: "Voltage & Current Divider" },
          { href: "/tools/resistor-ohms-calculator", label: "Resistor & Ohm's Law" },
        ]}
      />
    </div>
  );
}
