"use client";

import { useState } from "react";
import { ArrowLeftRight } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const ROMAN_MAP: [number, string][] = [
  [1000, "M"],
  [900, "CM"],
  [500, "D"],
  [400, "CD"],
  [100, "C"],
  [90, "XC"],
  [50, "L"],
  [40, "XL"],
  [10, "X"],
  [9, "IX"],
  [5, "V"],
  [4, "IV"],
  [1, "I"],
];

function toRoman(num: number): string {
  if (num < 1 || num > 3999) return "";
  let rem = Math.floor(num);
  let out = "";
  for (const [val, sym] of ROMAN_MAP) {
    while (rem >= val) {
      out += sym;
      rem -= val;
    }
  }
  return out;
}

function fromRoman(str: string): number | null {
  const s = str.toUpperCase().trim();
  if (!s) return null;
  if (!/^M{0,3}(CM|CD|D?C{0,3})(XC|XL|L?X{0,3})(IX|IV|V?I{0,3})$/.test(s)) {
    return null;
  }
  const map: Record<string, number> = {
    I: 1,
    V: 5,
    X: 10,
    L: 50,
    C: 100,
    D: 500,
    M: 1000,
  };
  let total = 0;
  for (let i = 0; i < s.length; i++) {
    const cur = map[s[i]];
    const next = map[s[i + 1]] || 0;
    total += cur < next ? -cur : cur;
  }
  return total;
}

export default function RomanNumeralsPage() {
  const [numStr, setNumStr] = useState("2026");
  const [romanStr, setRomanStr] = useState("MMXXVI");
  const [error, setError] = useState<string | null>(null);

  function handleNumChange(val: string) {
    setNumStr(val);
    setError(null);
    if (!val.trim()) {
      setRomanStr("");
      return;
    }
    const n = Math.floor(Number(val));
    if (Number.isNaN(n) || n < 1 || n > 3999) {
      setRomanStr("");
      setError("Enter a whole number between 1 and 3999.");
      return;
    }
    setRomanStr(toRoman(n));
  }

  function handleRomanChange(val: string) {
    const upper = val.toUpperCase();
    setRomanStr(upper);
    setError(null);
    if (!upper.trim()) {
      setNumStr("");
      return;
    }
    const n = fromRoman(upper);
    if (n === null) {
      setNumStr("");
      setError("Invalid Roman numeral (valid symbols: I, V, X, L, C, D, M).");
      return;
    }
    setNumStr(String(n));
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Roman Numerals Converter (Number ↔ Roman)
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Convert integers (1 to 3999) to Roman Numerals and Roman Numerals back
          to numbers live.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <ArrowLeftRight className="h-4 w-4 text-primary" />
            Live Converter
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="rom-num">Number (1 – 3999)</Label>
              <Input
                id="rom-num"
                type="number"
                min={1}
                max={3999}
                value={numStr}
                onChange={(e) => handleNumChange(e.target.value)}
                className="font-mono text-lg font-bold"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="rom-str">Roman Numeral</Label>
              <Input
                id="rom-str"
                value={romanStr}
                onChange={(e) => handleRomanChange(e.target.value)}
                className="font-mono text-lg font-bold uppercase"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {[14, 49, 100, 500, 1947, 2026].map((preset) => (
              <Button
                key={preset}
                type="button"
                size="sm"
                variant="outline"
                onClick={() => handleNumChange(String(preset))}
              >
                {preset} → {toRoman(preset)}
              </Button>
            ))}
          </div>

          {error && (
            <p className="rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">
              {error}
            </p>
          )}
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="roman-numerals"
        title="How to Convert Numbers to Roman Numerals"
        steps={[
          "Enter any whole number between 1 and 3999 in the Number box.",
          "Or type a Roman Numeral (like MCMXLVII or MMXXVI) to decode it back to a number.",
          "Use quick preset buttons to check common years and values.",
        ]}
        faqs={[
          {
            question: "What are the 7 basic Roman numeral symbols?",
            answer: "I = 1, V = 5, X = 10, L = 50, C = 100, D = 500, and M = 1000.",
          },
          {
            question: "Why is the standard range 1 to 3999?",
            answer:
              "Standard Roman numerals represent up to 3999 (MMMCMXCIX) without needing overline bars.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/base-converter", label: "Binary / Hex Converter" },
          { href: "/tools/number-to-words", label: "Number to Words" },
          { href: "/tools/lcm-hcf-calculator", label: "LCM & HCF Calc" },
        ]}
      />
    </div>
  );
}
