"use client";

import { useState } from "react";
import { Binary, Check, Copy } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type BaseType = 2 | 8 | 10 | 16;

const BASE_PATTERNS: Record<BaseType, RegExp> = {
  2: /^[01]*$/,
  8: /^[0-7]*$/,
  10: /^[0-9]*$/,
  16: /^[0-9a-fA-F]*$/,
};

export default function BaseConverterPage() {
  const [decValue, setDecValue] = useState<number | null>(42);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  function updateFrom(base: BaseType, raw: string) {
    const clean = raw.trim();
    if (clean === "") {
      setDecValue(null);
      return;
    }
    if (!BASE_PATTERNS[base].test(clean)) return;
    const parsed = parseInt(clean, base);
    if (!Number.isNaN(parsed) && Number.isSafeInteger(parsed)) {
      setDecValue(parsed);
    }
  }

  const fields: { base: BaseType; label: string; placeholder: string; value: string }[] =
    [
      {
        base: 10,
        label: "Decimal (Base 10)",
        placeholder: "e.g. 42",
        value: decValue === null ? "" : decValue.toString(10),
      },
      {
        base: 2,
        label: "Binary (Base 2)",
        placeholder: "e.g. 101010",
        value: decValue === null ? "" : decValue.toString(2),
      },
      {
        base: 8,
        label: "Octal (Base 8)",
        placeholder: "e.g. 52",
        value: decValue === null ? "" : decValue.toString(8),
      },
      {
        base: 16,
        label: "Hexadecimal (Base 16)",
        placeholder: "e.g. 2A",
        value: decValue === null ? "" : decValue.toString(16).toUpperCase(),
      },
    ];

  async function copyVal(key: string, val: string) {
    if (!val) return;
    await navigator.clipboard.writeText(val);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1500);
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Binary / Decimal / Octal / Hex Converter
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Type in any number system (Base 2, 8, 10, or 16) to convert all four bases
          instantly — ideal for Digital Electronics and Computer Science exams.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Binary className="h-5 w-5 text-primary" />
            Number System Converter
          </CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          {fields.map((f) => (
            <div key={f.base} className="space-y-1.5">
              <Label htmlFor={`base-${f.base}`}>{f.label}</Label>
              <div className="flex gap-2">
                <Input
                  id={`base-${f.base}`}
                  value={f.value}
                  placeholder={f.placeholder}
                  onChange={(e) => updateFrom(f.base, e.target.value)}
                  className="font-mono"
                />
                <Button
                  type="button"
                  size="icon"
                  variant="outline"
                  disabled={!f.value}
                  onClick={() => copyVal(String(f.base), f.value)}
                  aria-label={`Copy ${f.label}`}
                >
                  {copiedKey === String(f.base) ? (
                    <Check className="h-4 w-4 text-emerald-600" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </Button>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="base-converter"
        title="How to Convert Binary, Decimal, Octal, and Hexadecimal"
        steps={[
          "Type your number into any box (Decimal, Binary, Octal, or Hexadecimal).",
          "All other three bases update live as you type.",
          "Click the Copy button next to any base to copy the converted value.",
        ]}
        faqs={[
          {
            question: "Which digits are valid in Hexadecimal (Base 16)?",
            answer:
              "Hexadecimal uses digits 0–9 and letters A–F (representing 10 to 15).",
          },
          {
            question: "Can I type directly in Binary to get Hex?",
            answer:
              "Yes, type 0s and 1s into the Binary field and Decimal, Octal, and Hexadecimal will update automatically.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/unit-converter", label: "Science Unit Converter" },
          { href: "/tools/equation-solver", label: "Equation Solver" },
          { href: "/tools/sgpa-calculator", label: "SGPA to CGPA Calc" },
        ]}
      />
    </div>
  );
}
