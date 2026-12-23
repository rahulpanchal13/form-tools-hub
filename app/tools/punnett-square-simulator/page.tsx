"use client";

import { useMemo, useState } from "react";
import { Dna } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

function normalizePair(a: string, b: string): string {
  // Put uppercase allele first if same letter
  if (a.toLowerCase() === b.toLowerCase()) {
    return a < b ? `${a}${b}` : `${b}${a}`;
  }
  return `${a}${b}`;
}

export default function PunnettSquareSimulatorPage() {
  const [p1, setP1] = useState("Tt");
  const [p2, setP2] = useState("Tt");

  const cross = useMemo(() => {
    const a1 = (p1.trim() || "Tt").slice(0, 2).padEnd(2, p1.trim()[0] || "t").split("");
    const a2 = (p2.trim() || "Tt").slice(0, 2).padEnd(2, p2.trim()[0] || "t").split("");

    const grid: string[][] = [
      [normalizePair(a1[0], a2[0]), normalizePair(a1[0], a2[1])],
      [normalizePair(a1[1], a2[0]), normalizePair(a1[1], a2[1])],
    ];

    const counts: Record<string, number> = {};
    grid.flat().forEach((g) => {
      counts[g] = (counts[g] ?? 0) + 1;
    });

    const entries = Object.entries(counts).map(([geno, cnt]) => ({
      geno,
      cnt,
      pct: ((cnt / 4) * 100).toFixed(0),
      dominant: /[A-Z]/.test(geno),
    }));

    const domCount = grid.flat().filter((g) => /[A-Z]/.test(g)).length;
    const recCount = 4 - domCount;

    return { a1, a2, grid, entries, domCount, recCount };
  }, [p1, p2]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Punnett Square (Mendelian Cross) Simulator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Enter two-letter monohybrid parent genotypes (e.g. <span className="font-mono">Tt × Tt</span>) to compute offspring ratios.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Dna className="h-4 w-4 text-primary" />
              Parent Genotypes
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">Parent 1 (2 alleles)</label>
                <Input maxLength={2} value={p1} onChange={(e) => setP1(e.target.value)} />
              </div>
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">Parent 2 (2 alleles)</label>
                <Input maxLength={2} value={p2} onChange={(e) => setP2(e.target.value)} />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center font-mono text-sm">
              <div className="p-2 text-xs text-muted-foreground">P1 \ P2</div>
              <div className="rounded bg-muted/40 p-2 font-bold">{cross.a2[0]}</div>
              <div className="rounded bg-muted/40 p-2 font-bold">{cross.a2[1]}</div>

              <div className="rounded bg-muted/40 p-2 font-bold">{cross.a1[0]}</div>
              <div className="rounded border border-primary/40 bg-primary/10 p-2 font-bold text-primary">
                {cross.grid[0][0]}
              </div>
              <div className="rounded border border-primary/40 bg-primary/10 p-2 font-bold text-primary">
                {cross.grid[0][1]}
              </div>

              <div className="rounded bg-muted/40 p-2 font-bold">{cross.a1[1]}</div>
              <div className="rounded border border-primary/40 bg-primary/10 p-2 font-bold text-primary">
                {cross.grid[1][0]}
              </div>
              <div className="rounded border border-primary/40 bg-primary/10 p-2 font-bold text-primary">
                {cross.grid[1][1]}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Genotype &amp; Phenotype Ratios</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Phenotype Split (Dominant : Recessive)</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">
                {cross.domCount} : {cross.recCount} ({(cross.domCount * 25)}% : {(cross.recCount * 25)}%)
              </div>
            </div>
            <div className="space-y-2">
              {cross.entries.map((e) => (
                <div
                  key={e.geno}
                  className="flex items-center justify-between rounded-lg border border-border bg-muted/30 px-3 py-2 text-sm"
                >
                  <span className="font-mono font-bold">{e.geno}</span>
                  <span className="text-muted-foreground">
                    {e.cnt}/4 ({e.pct}%)
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="punnett-square-simulator"
        title="How to Read a Monohybrid Punnett Square"
        steps={[
          "Enter 2-letter genotypes for Parent 1 and Parent 2 (uppercase = dominant, lowercase = recessive).",
          "Check the 2×2 Punnett grid along with genotype percentages and dominant:recessive phenotype ratio.",
        ]}
        faqs={[
          {
            question: "What is the standard Tt × Tt ratio?",
            answer: "Genotype ratio is 1 TT : 2 Tt : 1 tt (1:2:1), and Phenotype ratio is 3 Tall : 1 Dwarf (3:1).",
          },
        ]}
        relatedLinks={[
          { href: "/tools/hardy-weinberg-calculator", label: "Hardy-Weinberg Equilibrium Calculator" },
          { href: "/tools/dna-primer-tm-calculator", label: "DNA Primer Tm & GC% Calculator" },
        ]}
      />
    </div>
  );
}
