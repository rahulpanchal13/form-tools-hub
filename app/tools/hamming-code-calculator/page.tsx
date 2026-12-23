"use client";

import { useMemo, useState } from "react";
import { ShieldCheck } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function HammingCodeCalculatorPage() {
  const [data4, setData4] = useState("1011"); // d1 d2 d3 d4
  const [rx7, setRx7] = useState("0110011"); // 7-bit received word

  const encoded = useMemo(() => {
    const bits = data4.replace(/[^01]/g, "").padEnd(4, "0").slice(0, 4).split("").map(Number);
    const [d3, d5, d6, d7] = bits; // positions 3, 5, 6, 7
    const p1 = d3 ^ d5 ^ d7;
    const p2 = d3 ^ d6 ^ d7;
    const p4 = d5 ^ d6 ^ d7;
    const code = `${p1}${p2}${d3}${p4}${d5}${d6}${d7}`;
    return { p1, p2, p4, code };
  }, [data4]);

  const syndrome = useMemo(() => {
    const b = rx7.replace(/[^01]/g, "").padEnd(7, "0").slice(0, 7).split("").map(Number);
    const [b1, b2, b3, b4, b5, b6, b7] = b;
    const s1 = b1 ^ b3 ^ b5 ^ b7;
    const s2 = b2 ^ b3 ^ b6 ^ b7;
    const s4 = b4 ^ b5 ^ b6 ^ b7;
    const pos = s4 * 4 + s2 * 2 + s1;
    let corrected = [...b];
    if (pos >= 1 && pos <= 7) {
      corrected[pos - 1] = corrected[pos - 1] ^ 1;
    }
    return {
      sBits: `${s4}${s2}${s1}`,
      pos,
      corrected: corrected.join(""),
    };
  }, [rx7]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Hamming (7,4) Error-Correction Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Encode 4 data bits into a 7-bit even-parity Hamming codeword and locate single-bit errors via syndrome bits.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <ShieldCheck className="h-4 w-4 text-primary" />
              1. Encode 4 Data Bits
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input maxLength={4} className="font-mono" value={data4} onChange={(e) => setData4(e.target.value)} />
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">7-Bit Hamming Codeword (P₁P₂D₃P₄D₅D₆D₇)</div>
              <div className="mt-1 font-mono text-2xl font-extrabold text-primary">{encoded.code}</div>
              <div className="text-xs text-muted-foreground">
                Parity: P₁={encoded.p1}, P₂={encoded.p2}, P₄={encoded.p4}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">2. Detect &amp; Correct 7-Bit Word</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input maxLength={7} className="font-mono" value={rx7} onChange={(e) => setRx7(e.target.value)} />
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">
                Syndrome (S₄S₂S₁ = {syndrome.sBits})
              </div>
              <div className="mt-1 text-lg font-extrabold text-foreground">
                {syndrome.pos === 0 ? "No Error Detected" : `Error at Bit Position ${syndrome.pos}`}
              </div>
              <div className="mt-1 font-mono text-xs text-primary">
                Corrected: {syndrome.corrected}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="hamming-code-calculator"
        title="How Hamming (7,4) Single-Bit Error Correction Works"
        steps={[
          "Parity bits sit at powers of 2 (positions 1, 2, 4) and data bits at 3, 5, 6, 7.",
          "At the receiver, non-zero syndrome (S₄S₂S₁) directly gives the 1-indexed bit position to flip.",
        ]}
        faqs={[
          {
            question: "How many errors can Hamming (7,4) correct?",
            answer: "Up to 1 bit error per 7-bit block (and detect 2-bit errors with an extra parity bit).",
          },
        ]}
        relatedLinks={[
          { href: "/tools/parity-checksum-calculator", label: "Parity & Hamming Distance Calc" },
          { href: "/tools/crc-frame-calculator", label: "CRC Frame & Remainder Calc" },
        ]}
      />
    </div>
  );
}
