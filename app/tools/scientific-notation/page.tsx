"use client";

import { useMemo, useState } from "react";
import { Atom } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function ScientificNotationPage() {
  const [input, setInput] = useState("0.000456");

  const stats = useMemo(() => {
    const num = Number(input.trim());
    if (input.trim() === "" || Number.isNaN(num)) return null;

    if (num === 0) {
      return {
        scientific: "0 × 10⁰",
        eNotation: "0e+0",
        decimal: "0",
        exponent: 0,
      };
    }

    const expStr = num.toExponential();
    const [mantissaStr, expPart] = expStr.split("e");
    const exponent = Number(expPart);
    const mantissa = Number(Number(mantissaStr).toPrecision(10));

    return {
      scientific: `${mantissa} × 10^(${exponent})`,
      eNotation: expStr,
      decimal: num.toString(),
      exponent,
    };
  }, [input]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Scientific Notation &amp; E-Notation Converter
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Convert very large or very small numbers (like 6.022e23 or 0.000456)
          between Standard Decimal, Scientific Notation, and E-Notation.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Atom className="h-4 w-4 text-primary" />
            Enter Number or E-Notation
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="max-w-sm space-y-1.5">
            <Label htmlFor="sn-in">Number (e.g. 0.000456 or 6.022e23)</Label>
            <Input
              id="sn-in"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="font-mono text-base"
            />
          </div>

          {!stats ? (
            <p className="text-sm text-destructive">
              Enter a valid number (e.g. 125000 or 3.14e-5).
            </p>
          ) : (
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-border bg-muted/40 p-4">
                <div className="text-xs text-muted-foreground">
                  Scientific Notation
                </div>
                <div className="mt-1 font-mono text-base font-extrabold text-primary">
                  {stats.scientific}
                </div>
              </div>
              <div className="rounded-xl border border-border bg-muted/40 p-4">
                <div className="text-xs text-muted-foreground">E-Notation</div>
                <div className="mt-1 font-mono text-base font-bold text-foreground">
                  {stats.eNotation}
                </div>
              </div>
              <div className="rounded-xl border border-border bg-muted/40 p-4">
                <div className="text-xs text-muted-foreground">Power of 10</div>
                <div className="mt-1 font-mono text-base font-bold text-foreground">
                  10^({stats.exponent})
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="scientific-notation"
        title="How to Convert Decimal to Scientific Notation"
        steps={[
          "Type any decimal (e.g. 0.000456) or E-notation (e.g. 6.022e23).",
          "View Scientific Notation (a × 10ⁿ), E-Notation, and Power of 10 instantly.",
          "Use it for Physics, Chemistry constants, and JEE/NEET numericals.",
        ]}
        faqs={[
          {
            question: "What is E-notation?",
            answer:
              "E-notation writes × 10^n using the letter 'e', such as 4.56e-4 for 4.56 × 10⁻⁴.",
          },
          {
            question: "Can I enter Avogadro's number like 6.022e23?",
            answer: "Yes, both standard decimals and e-notation are accepted.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/chemistry-calculator", label: "Chemistry Molarity & pH" },
          { href: "/tools/unit-converter", label: "Science Unit Converter" },
          { href: "/tools/scientific-calculator", label: "Scientific Calculator" },
        ]}
      />
    </div>
  );
}
