"use client";

import { useMemo, useState } from "react";
import { Binary } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function ShannonEntropyCalculatorPage() {
  const [probsText, setProbsText] = useState("0.5, 0.25, 0.125, 0.125");

  const result = useMemo(() => {
    const raw = probsText
      .split(/[\s,]+/)
      .map(Number)
      .filter((v) => !Number.isNaN(v) && v > 0);
    const sum = raw.reduce((a, b) => a + b, 0);
    if (raw.length === 0 || sum <= 0) {
      return { count: 0, sum: "0", entropy: "0.0000", maxEntropy: "0.0000", eff: "0.0" };
    }
    const norm = raw.map((p) => p / sum);
    const h = -norm.reduce((acc, p) => acc + p * Math.log2(p), 0);
    const hMax = Math.log2(norm.length);
    const eff = hMax > 0 ? (h / hMax) * 100 : 100;

    return {
      count: norm.length,
      sum: sum.toFixed(4),
      entropy: h.toFixed(4),
      maxEntropy: hMax.toFixed(4),
      eff: eff.toFixed(1),
    };
  }, [probsText]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Shannon Entropy H(X) Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Compute Information Entropy <span className="font-mono">H(X) = −Σ pᵢ log₂(pᵢ)</span> in bits/symbol (auto-normalizes if needed).
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Binary className="h-4 w-4 text-primary" />
            Symbol Probabilities / Frequencies
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Input value={probsText} onChange={(e) => setProbsText(e.target.value)} />
          <div className="text-xs text-muted-foreground">
            Symbols: {result.count} | Raw Sum: {result.sum}
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Entropy H(X)</div>
              <div className="text-2xl font-extrabold text-primary">{result.entropy} bits</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Max Entropy log₂(N)</div>
              <div className="text-2xl font-extrabold text-foreground">{result.maxEntropy} bits</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Source Efficiency</div>
              <div className="text-2xl font-extrabold text-foreground">{result.eff}%</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="shannon-entropy-calculator"
        title="How Shannon Entropy Measures Information"
        steps={[
          "Enter symbol probabilities (e.g. 0.5, 0.25, 0.125, 0.125) or raw counts.",
          "H(X) gives the theoretical lower bound on average bits per symbol for lossless compression.",
        ]}
        faqs={[
          {
            question: "When is Entropy maximum?",
            answer: "When all N symbols are equally likely (p = 1/N), giving H(X) = log₂(N).",
          },
        ]}
        relatedLinks={[
          { href: "/tools/channel-capacity-calculator", label: "Shannon-Hartley Channel Capacity" },
          { href: "/tools/crc-frame-calculator", label: "CRC Frame & Remainder Calc" },
        ]}
      />
    </div>
  );
}
