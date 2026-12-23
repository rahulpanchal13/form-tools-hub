"use client";

import { useMemo, useState } from "react";
import { Binary } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function GrayBcdConverterPage() {
  const [decimalInput, setDecimalInput] = useState("13");

  const result = useMemo(() => {
    const num = Math.max(0, Math.min(65535, parseInt(decimalInput, 10) || 0));
    const bin = num.toString(2);
    const grayNum = num ^ (num >> 1);
    const gray = grayNum.toString(2).padStart(bin.length, "0");

    const digits = String(num).split("");
    const bcd = digits.map((d) => parseInt(d, 10).toString(2).padStart(4, "0")).join(" ");
    const excess3 = digits
      .map((d) => (parseInt(d, 10) + 3).toString(2).padStart(4, "0"))
      .join(" ");

    return { num, bin, gray, bcd, excess3 };
  }, [decimalInput]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Gray Code, BCD &amp; Excess-3 Converter
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Convert any non-negative integer into Binary, Reflected Gray Code, 8421 BCD, and Excess-3 code.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Binary className="h-4 w-4 text-primary" />
            Decimal Input (0 – 65535)
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Input
            type="number"
            min={0}
            max={65535}
            value={decimalInput}
            onChange={(e) => setDecimalInput(e.target.value)}
          />
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Binary</div>
              <div className="mt-1 font-mono text-xl font-extrabold text-primary">{result.bin}</div>
            </div>
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Reflected Gray Code</div>
              <div className="mt-1 font-mono text-xl font-extrabold text-primary">{result.gray}</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">8421 BCD (per digit)</div>
              <div className="mt-1 font-mono text-lg font-bold text-foreground">{result.bcd}</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Excess-3 (XS-3)</div>
              <div className="mt-1 font-mono text-lg font-bold text-foreground">{result.excess3}</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="gray-bcd-converter"
        title="How Binary, Gray Code, BCD & Excess-3 Differ"
        steps={[
          "Enter any decimal integer (e.g., 13) to see its Binary, Gray, 8421 BCD, and Excess-3 encodings.",
          "Gray Code changes only 1 bit between consecutive numbers, making it ideal for K-maps and encoders.",
        ]}
        faqs={[
          {
            question: "Why is Excess-3 called a self-complementing code?",
            answer: "Taking the 1's complement of an Excess-3 digit gives the 9's complement of the decimal digit.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/twos-complement-calculator", label: "2's Complement (8/16-bit) Converter" },
          { href: "/tools/minterm-helper", label: "SOP / POS Minterm Helper" },
        ]}
      />
    </div>
  );
}
