"use client";

import { useMemo, useState } from "react";
import { Binary } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const VARS = ["A", "B", "C", "D"];

export default function MintermHelperPage() {
  const [numVars, setNumVars] = useState<2 | 3 | 4>(3);
  const [mintermsRaw, setMintermsRaw] = useState("1, 3, 5, 7");

  const result = useMemo(() => {
    const maxIdx = (1 << numVars) - 1;
    const indices = Array.from(
      new Set(
        mintermsRaw
          .split(/[\s,]+/)
          .map((s) => parseInt(s, 10))
          .filter((n) => !Number.isNaN(n) && n >= 0 && n <= maxIdx)
      )
    ).sort((a, b) => a - b);

    const rows = indices.map((idx) => {
      const bin = idx.toString(2).padStart(numVars, "0");
      const term = bin
        .split("")
        .map((bit, i) => (bit === "1" ? VARS[i] : `${VARS[i]}'`))
        .join("");
      return { idx, bin, term };
    });

    return {
      rows,
      sop: rows.length > 0 ? rows.map((r) => r.term).join(" + ") : "0",
    };
  }, [numVars, mintermsRaw]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Digital Logic Minterm (<span className="font-mono">Σm</span>) to Boolean SOP Helper
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Convert 2, 3, or 4-variable Minterms (<span className="font-mono">Σm</span>) into exact binary rows and Canonical Sum-of-Products (SOP) terms for Digital Logic Design.
        </p>
      </div>

      <div className="flex gap-2">
        {([2, 3, 4] as const).map((v) => (
          <Button key={v} type="button" size="sm" variant={numVars === v ? "default" : "outline"} onClick={() => setNumVars(v)}>
            {v} Variables ({VARS.slice(0, v).join(", ")})
          </Button>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Binary className="h-4 w-4 text-primary" />
            Enter Minterm Indices (0 to {(1 << numVars) - 1})
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Input
            value={mintermsRaw}
            onChange={(e) => setMintermsRaw(e.target.value)}
            placeholder="e.g. 0, 2, 5, 7"
            className="max-w-md"
          />

          <div className="rounded-xl border border-border bg-primary/10 p-4">
            <div className="text-xs text-muted-foreground">Canonical SOP Expression</div>
            <div className="mt-1 font-mono text-lg font-extrabold text-primary">{result.sop}</div>
          </div>

          <div className="grid gap-2 sm:grid-cols-4">
            {result.rows.map((r) => (
              <div key={r.idx} className="rounded-lg border border-border bg-muted/30 px-3 py-2 font-mono text-xs">
                m{r.idx} ({r.bin}) = <span className="font-bold text-primary">{r.term}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="minterm-helper"
        title="How to Convert Minterms to SOP"
        steps={[
          "Select 2, 3, or 4 variables (A, B, C, D).",
          "Enter comma-separated Minterm numbers (e.g. 1, 3, 5, 7).",
          "Read each minterm's binary representation and the full Canonical SOP expression.",
        ]}
        faqs={[
          {
            question: "How is a binary 0 vs 1 written in SOP?",
            answer: "In Sum-of-Products (SOP), 1 represents the uncomplemented variable (A) and 0 represents the complemented variable (A').",
          },
          {
            question: "Can I also generate Truth Tables?",
            answer: "Yes, use our Boolean Truth Table Generator tool.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/truth-table", label: "Boolean Truth Table" },
          { href: "/tools/base-converter", label: "Binary / Hex Base Converter" },
          { href: "/tools/bitwise-calculator", label: "Bitwise Calculator" },
        ]}
      />
    </div>
  );
}
