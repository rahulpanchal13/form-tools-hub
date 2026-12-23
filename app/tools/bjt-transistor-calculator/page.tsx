"use client";

import { useMemo, useState } from "react";
import { Cpu } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function BjtTransistorCalculatorPage() {
  const [beta, setBeta] = useState("100");
  const [ibMicroA, setIbMicroA] = useState("50");

  const result = useMemo(() => {
    const b = Math.max(0.1, parseFloat(beta) || 100);
    const ibMa = Math.max(0, (parseFloat(ibMicroA) || 0) / 1000);
    const icMa = b * ibMa;
    const ieMa = icMa + ibMa;
    const alpha = b / (b + 1);

    return {
      alpha: alpha.toFixed(4),
      icMa: icMa.toFixed(3),
      ieMa: ieMa.toFixed(3),
    };
  }, [beta, ibMicroA]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          BJT Transistor Gain (<span className="font-mono">β, α, I_c, I_e</span>) Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Calculate Common-Base Gain (<span className="font-mono">α = β/(β+1)</span>), Collector Current (<span className="font-mono">I_c = β·I_b</span>), and Emitter Current (<span className="font-mono">I_e = I_c + I_b</span>).
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Cpu className="h-4 w-4 text-primary" />
            BJT Inputs
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Current Gain β (h_FE)</label>
              <Input type="number" step="any" min={0.1} value={beta} onChange={(e) => setBeta(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Base Current I_b (µA)</label>
              <Input type="number" step="any" min={0} value={ibMicroA} onChange={(e) => setIbMicroA(e.target.value)} />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Collector Current (I_c)</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">{result.icMa} mA</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Emitter Current (I_e)</div>
              <div className="mt-1 text-2xl font-extrabold text-foreground">{result.ieMa} mA</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Common-Base Gain (α)</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">{result.alpha}</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="bjt-transistor-calculator"
        title="How to Use the BJT Transistor Calculator"
        steps={[
          "Enter Current Gain β (typically 50–300 for small-signal transistors like BC547).",
          "Enter Base Current I_b in microamperes (µA).",
          "Read Collector Current I_c, Emitter Current I_e, and Common-Base Gain α.",
        ]}
        faqs={[
          { question: "How are α and β related?", answer: "α = β / (β + 1), and β = α / (1 − α)." },
        ]}
        relatedLinks={[
          { href: "/tools/opamp-gain-calculator", label: "Op-Amp Gain Calculator" },
          { href: "/tools/voltage-divider-calculator", label: "Voltage & Current Divider" },
        ]}
      />
    </div>
  );
}
