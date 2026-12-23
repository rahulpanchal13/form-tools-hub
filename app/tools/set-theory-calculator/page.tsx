"use client";

import { useMemo, useState } from "react";
import { Layers } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function SetTheoryCalculatorPage() {
  const [setARaw, setSetARaw] = useState("1, 2, 3, 4, 5");
  const [setBRaw, setSetBRaw] = useState("4, 5, 6, 7");

  const result = useMemo(() => {
    const parseSet = (raw: string) =>
      Array.from(
        new Set(
          raw
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean)
        )
      );

    const a = parseSet(setARaw);
    const b = parseSet(setBRaw);
    const setB = new Set(b);
    const setA = new Set(a);

    const union = Array.from(new Set([...a, ...b]));
    const intersection = a.filter((x) => setB.has(x));
    const aMinusB = a.filter((x) => !setB.has(x));
    const bMinusA = b.filter((x) => !setA.has(x));
    const symDiff = [...aMinusB, ...bMinusA];

    return {
      fmt: (arr: string[]) => (arr.length > 0 ? `{ ${arr.join(", ")} }` : "∅"),
      union,
      intersection,
      aMinusB,
      bMinusA,
      symDiff,
      cartesianSize: a.length * b.length,
      powerSetA: Math.pow(2, Math.min(30, a.length)),
    };
  }, [setARaw, setBRaw]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Discrete Maths Set Operations (<span className="font-mono">A ∪ B, A ∩ B</span>)
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Compute Union, Intersection, Set Difference, Symmetric Difference, Cartesian Product size, and Power Set size for Discrete Mathematics.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Layers className="h-4 w-4 text-primary" />
            Enter Set Elements (Comma-Separated)
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Set A</label>
              <Input value={setARaw} onChange={(e) => setSetARaw(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Set B</label>
              <Input value={setBRaw} onChange={(e) => setSetBRaw(e.target.value)} />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Union (A ∪ B)</div>
              <div className="mt-1 font-mono text-sm font-bold text-primary">{result.fmt(result.union)}</div>
            </div>
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Intersection (A ∩ B)</div>
              <div className="mt-1 font-mono text-sm font-bold text-primary">{result.fmt(result.intersection)}</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Difference (A − B)</div>
              <div className="mt-1 font-mono text-sm font-bold">{result.fmt(result.aMinusB)}</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Symmetric Diff (A Δ B)</div>
              <div className="mt-1 font-mono text-sm font-bold">{result.fmt(result.symDiff)}</div>
            </div>
          </div>

          <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
            <span>|A × B| = <strong>{result.cartesianSize}</strong></span>
            <span>|P(A)| = 2^|A| = <strong>{result.powerSetA}</strong></span>
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="set-theory-calculator"
        title="How to Use the Set Operations Calculator"
        steps={[
          "Enter elements for Set A and Set B separated by commas (numbers or words).",
          "Duplicate elements are automatically deduplicated.",
          "Read Union, Intersection, Difference, Symmetric Difference, and Power Set size.",
        ]}
        faqs={[
          {
            question: "What is Symmetric Difference (A Δ B)?",
            answer: "Elements that belong to A or B, but NOT both: (A − B) ∪ (B − A).",
          },
          {
            question: "How many subsets are in a Power Set?",
            answer: "A set with n elements has 2ⁿ subsets.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/truth-table", label: "Boolean Truth Table" },
          { href: "/tools/permutation-combination", label: "nPr & nCr Calculator" },
          { href: "/tools/minterm-helper", label: "DLD Minterm (Σm) Helper" },
        ]}
      />
    </div>
  );
}
