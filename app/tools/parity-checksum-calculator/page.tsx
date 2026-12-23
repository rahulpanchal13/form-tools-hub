"use client";

import { useMemo, useState } from "react";
import { ShieldCheck } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function ParityChecksumCalculatorPage() {
  const [binA, setBinA] = useState("1011001");
  const [binB, setBinB] = useState("1001011");

  const result = useMemo(() => {
    const clean = (s: string) => s.replace(/[^01]/g, "");
    const a = clean(binA);
    const b = clean(binB);

    const onesA = a.split("").filter((c) => c === "1").length;
    const evenParityBit = onesA % 2 === 0 ? "0" : "1";
    const oddParityBit = onesA % 2 === 0 ? "1" : "0";

    const maxLen = Math.max(a.length, b.length);
    const pa = a.padStart(maxLen, "0");
    const pb = b.padStart(maxLen, "0");
    let hamming = 0;
    for (let i = 0; i < maxLen; i++) {
      if (pa[i] !== pb[i]) hamming++;
    }

    return {
      a,
      onesA,
      evenParityBit,
      oddParityBit,
      hamming,
    };
  }, [binA, binB]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Parity Bit &amp; Hamming Distance Checker
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Compute Even/Odd Parity bits for error detection and Hamming Distance between two binary codewords for Computer Networks.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <ShieldCheck className="h-4 w-4 text-primary" />
            Binary Word Inputs
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Binary Dataword A</label>
              <Input value={binA} onChange={(e) => setBinA(e.target.value)} className="font-mono" />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Binary Codeword B (for Hamming)</label>
              <Input value={binB} onChange={(e) => setBinB(e.target.value)} className="font-mono" />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Even Parity Bit (for A)</div>
              <div className="mt-1 font-mono text-2xl font-extrabold text-primary">{result.evenParityBit}</div>
              <div className="text-xs text-muted-foreground">With bit: {result.a}{result.evenParityBit}</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Odd Parity Bit (for A)</div>
              <div className="mt-1 font-mono text-2xl font-extrabold text-foreground">{result.oddParityBit}</div>
              <div className="text-xs text-muted-foreground">With bit: {result.a}{result.oddParityBit}</div>
            </div>
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Hamming Distance d(A, B)</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">{result.hamming} bits</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="parity-checksum-calculator"
        title="How Parity & Hamming Distance Work"
        steps={[
          "Enter Binary Dataword A to see its Even and Odd Parity bits.",
          "Enter Binary Codeword B to compute the Hamming Distance (number of differing bit positions).",
        ]}
        faqs={[
          { question: "What does Hamming Distance measure?", answer: "It counts the number of bit positions where two equal-length binary strings differ." },
        ]}
        relatedLinks={[
          { href: "/tools/channel-capacity-calculator", label: "Shannon & Nyquist Bitrate" },
          { href: "/tools/bitwise-calculator", label: "Bitwise Calculator" },
        ]}
      />
    </div>
  );
}
