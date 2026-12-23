"use client";

import { useMemo, useState } from "react";
import { Binary } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function TwosComplementCalculatorPage() {
  const [bits, setBits] = useState<8 | 16>(8);
  const [numStr, setNumStr] = useState("-45");

  const result = useMemo(() => {
    const n = parseInt(numStr, 10);
    const minVal = -(1 << (bits - 1));
    const maxVal = (1 << (bits - 1)) - 1;
    if (Number.isNaN(n) || n < minVal || n > maxVal) {
      return { error: `Enter an integer between ${minVal} and ${maxVal}` };
    }

    const mask = (1 << bits) - 1;
    const twos = (n & mask) >>> 0;
    const twosBin = twos.toString(2).padStart(bits, "0");
    const hex = "0x" + twos.toString(16).toUpperCase().padStart(bits / 4, "0");
    const magBin = Math.abs(n).toString(2).padStart(bits, "0");
    const onesBin =
      n < 0
        ? magBin
            .split("")
            .map((b) => (b === "0" ? "1" : "0"))
            .join("")
        : magBin;

    return { onesBin, twosBin, hex, error: null };
  }, [bits, numStr]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          2&apos;s Complement (8-bit / 16-bit) Converter
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Convert signed decimal integers into 1&apos;s Complement, 2&apos;s Complement Binary, and Hexadecimal for COA &amp; Digital Logic.
        </p>
      </div>

      <div className="flex gap-2">
        <Button type="button" size="sm" variant={bits === 8 ? "default" : "outline"} onClick={() => setBits(8)}>
          8-bit (-128 to +127)
        </Button>
        <Button type="button" size="sm" variant={bits === 16 ? "default" : "outline"} onClick={() => setBits(16)}>
          16-bit (-32768 to +32767)
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Binary className="h-4 w-4 text-primary" />
            Signed Integer Input
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Input type="number" value={numStr} onChange={(e) => setNumStr(e.target.value)} className="max-w-xs" />

          {result.error ? (
            <p className="text-sm text-destructive">{result.error}</p>
          ) : (
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-border bg-primary/10 p-4">
                <div className="text-xs text-muted-foreground">2&apos;s Complement Binary</div>
                <div className="mt-1 break-all font-mono text-lg font-extrabold text-primary">{result.twosBin}</div>
              </div>
              <div className="rounded-xl border border-border bg-muted/30 p-4">
                <div className="text-xs text-muted-foreground">1&apos;s Complement Binary</div>
                <div className="mt-1 break-all font-mono text-lg font-extrabold text-foreground">{result.onesBin}</div>
              </div>
              <div className="rounded-xl border border-border bg-muted/30 p-4">
                <div className="text-xs text-muted-foreground">Hexadecimal</div>
                <div className="mt-1 font-mono text-2xl font-extrabold text-primary">{result.hex}</div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="twos-complement-calculator"
        title="How 2's Complement Works"
        steps={[
          "Choose 8-bit or 16-bit width and enter any signed integer.",
          "For negative numbers, 2's complement is formed by inverting all bits (1's complement) and adding 1.",
        ]}
        faqs={[
          { question: "Why do CPUs use 2's complement?", answer: "It provides a single representation for zero and lets addition/subtraction share the same hardware adder." },
        ]}
        relatedLinks={[
          { href: "/tools/ieee754-converter", label: "IEEE-754 Float Converter" },
          { href: "/tools/base-converter", label: "Binary / Hex Base Converter" },
        ]}
      />
    </div>
  );
}
