"use client";

import { useMemo, useState } from "react";
import { Binary } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

function toBin(n: number): string {
  return (n >>> 0).toString(2).padStart(8, "0");
}

export default function BitwiseCalculatorPage() {
  const [aStr, setAStr] = useState("12");
  const [bStr, setBStr] = useState("10");
  const [shiftStr, setShiftStr] = useState("2");

  const stats = useMemo(() => {
    const a = Math.trunc(Number(aStr) || 0);
    const b = Math.trunc(Number(bStr) || 0);
    const sh = Math.min(16, Math.max(0, Math.trunc(Number(shiftStr) || 0)));

    return {
      aBin: toBin(a),
      bBin: toBin(b),
      rows: [
        { label: "A & B (AND)", dec: a & b, bin: toBin(a & b) },
        { label: "A | B (OR)", dec: a | b, bin: toBin(a | b) },
        { label: "A ^ B (XOR)", dec: a ^ b, bin: toBin(a ^ b) },
        { label: `A << ${sh} (Left Shift)`, dec: a << sh, bin: toBin(a << sh) },
        { label: `A >> ${sh} (Right Shift)`, dec: a >> sh, bin: toBin(a >> sh) },
      ],
    };
  }, [aStr, bStr, shiftStr]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Bitwise Operator Calculator (&amp;, |, ^, &lt;&lt;, &gt;&gt;)
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Compute Bitwise AND, OR, XOR, Left Shift, and Right Shift in both
          Decimal and Binary for C, C++, and Java coding exams.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Binary className="h-4 w-4 text-primary" />
            Integer Inputs
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="space-y-1.5">
              <Label htmlFor="bw-a">Number A (Binary: {stats.aBin})</Label>
              <Input
                id="bw-a"
                type="number"
                value={aStr}
                onChange={(e) => setAStr(e.target.value)}
                className="font-mono"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="bw-b">Number B (Binary: {stats.bBin})</Label>
              <Input
                id="bw-b"
                type="number"
                value={bStr}
                onChange={(e) => setBStr(e.target.value)}
                className="font-mono"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="bw-sh">Shift Bits (0–16)</Label>
              <Input
                id="bw-sh"
                type="number"
                min={0}
                max={16}
                value={shiftStr}
                onChange={(e) => setShiftStr(e.target.value)}
                className="font-mono"
              />
            </div>
          </div>

          <div className="space-y-2">
            {stats.rows.map((r) => (
              <div
                key={r.label}
                className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border bg-muted/30 px-3.5 py-2.5 font-mono text-xs"
              >
                <span className="font-bold text-foreground">{r.label}</span>
                <div className="flex items-center gap-4">
                  <span className="text-muted-foreground">Bin: {r.bin}</span>
                  <span className="font-extrabold text-primary">Dec: {r.dec}</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="bitwise-calculator"
        title="How to Use the Bitwise Operator Calculator"
        steps={[
          "Enter two integers A and B, plus the bit shift count.",
          "Inspect the Binary representations of A and B.",
          "View AND, OR, XOR, Left Shift, and Right Shift results in both Binary and Decimal.",
        ]}
        faqs={[
          {
            question: "What does Left Shift (<< 1) do?",
            answer:
              "Shifting left by 1 bit multiplies an integer by 2 (e.g. 5 << 1 = 10).",
          },
          {
            question: "What is the difference between & and ^ (XOR)?",
            answer:
              "AND (&) gives 1 only when both bits are 1; XOR (^) gives 1 when the two bits are different.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/base-converter", label: "Binary / Hex Converter" },
          { href: "/tools/truth-table", label: "Truth Table Generator" },
          { href: "/tools/ascii-converter", label: "ASCII & Binary Text" },
        ]}
      />
    </div>
  );
}
