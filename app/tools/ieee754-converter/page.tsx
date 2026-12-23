"use client";

import { useMemo, useState } from "react";
import { Binary } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function Ieee754ConverterPage() {
  const [decimalInput, setDecimalInput] = useState("-13.25");

  const result = useMemo(() => {
    const num = parseFloat(decimalInput);
    if (Number.isNaN(num)) return null;

    const buf = new ArrayBuffer(4);
    const view = new DataView(buf);
    view.setFloat32(0, num, false);
    const uint32 = view.getUint32(0, false);

    const bin32 = uint32.toString(2).padStart(32, "0");
    const hex = "0x" + uint32.toString(16).toUpperCase().padStart(8, "0");
    const sign = bin32[0];
    const exponent = bin32.slice(1, 9);
    const mantissa = bin32.slice(9);
    const expDecimal = parseInt(exponent, 2);

    return {
      sign,
      exponent,
      expDecimal,
      unbiasedExp: expDecimal - 127,
      mantissa,
      hex,
      bin32,
    };
  }, [decimalInput]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          IEEE-754 (32-bit Float) Binary &amp; Hex Converter
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Inspect the exact 32-bit Single-Precision IEEE-754 representation (Sign, 8-bit Biased Exponent, 23-bit Mantissa, Hex) for Computer Architecture.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Binary className="h-4 w-4 text-primary" />
            Decimal Input
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <Input
            type="number"
            step="any"
            value={decimalInput}
            onChange={(e) => setDecimalInput(e.target.value)}
            className="max-w-xs"
            placeholder="e.g. -13.25"
          />

          {result && (
            <div className="space-y-4">
              <div className="grid gap-3 sm:grid-cols-4">
                <div className="rounded-xl border border-border bg-muted/30 p-4">
                  <div className="text-xs text-muted-foreground">Sign Bit (1 bit)</div>
                  <div className="mt-1 font-mono text-2xl font-extrabold text-primary">{result.sign}</div>
                  <div className="text-xs text-muted-foreground">{result.sign === "1" ? "Negative (−)" : "Positive (+)"}</div>
                </div>
                <div className="rounded-xl border border-border bg-muted/30 p-4">
                  <div className="text-xs text-muted-foreground">Exponent (8 bits)</div>
                  <div className="mt-1 font-mono text-lg font-extrabold text-foreground">{result.exponent}</div>
                  <div className="text-xs text-muted-foreground">
                    {result.expDecimal} (bias 127 → 2^{result.unbiasedExp})
                  </div>
                </div>
                <div className="rounded-xl border border-border bg-muted/30 p-4 sm:col-span-2">
                  <div className="text-xs text-muted-foreground">Mantissa / Fraction (23 bits)</div>
                  <div className="mt-1 break-all font-mono text-sm font-bold text-foreground">{result.mantissa}</div>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-border bg-primary/10 p-4">
                  <div className="text-xs text-muted-foreground">32-bit Hexadecimal</div>
                  <div className="mt-1 font-mono text-xl font-extrabold text-primary">{result.hex}</div>
                </div>
                <div className="rounded-xl border border-border bg-muted/30 p-4">
                  <div className="text-xs text-muted-foreground">Full 32-bit Binary</div>
                  <div className="mt-1 break-all font-mono text-xs font-bold text-foreground">{result.bin32}</div>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="ieee754-converter"
        title="How IEEE-754 Single Precision Works"
        steps={[
          "Enter any positive or negative decimal number (e.g. -13.25 or 0.15625).",
          "Inspect the 1-bit Sign, 8-bit Exponent (bias = 127), and 23-bit Mantissa.",
          "Copy the 32-bit Hexadecimal or full Binary output for COA assignments.",
        ]}
        faqs={[
          {
            question: "What is the bias in 32-bit IEEE-754?",
            answer: "Single-precision (32-bit) uses an exponent bias of 127.",
          },
          {
            question: "Can I also convert Binary, Octal, and Hex integers?",
            answer: "Yes, use our Binary / Hex Base Converter.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/base-converter", label: "Binary / Hex Base Converter" },
          { href: "/tools/bitwise-calculator", label: "Bitwise Calculator" },
          { href: "/tools/minterm-helper", label: "Minterm (Σm) Helper" },
        ]}
      />
    </div>
  );
}
