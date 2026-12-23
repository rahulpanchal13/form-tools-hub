"use client";

import { useMemo, useState } from "react";
import { Microscope } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function DnaPrimerTmCalculatorPage() {
  const [seq, setSeq] = useState("ATGGCTAGCGTACCGTAAGT");

  const stats = useMemo(() => {
    const clean = seq.toUpperCase().replace(/[^ATGC]/g, "");
    const a = (clean.match(/A/g) ?? []).length;
    const t = (clean.match(/T/g) ?? []).length;
    const g = (clean.match(/G/g) ?? []).length;
    const c = (clean.match(/C/g) ?? []).length;
    const len = clean.length;

    const gcPct = len > 0 ? ((g + c) / len) * 100 : 0;
    // Wallace Rule (<14 bp or quick estimate): Tm = 2(A+T) + 4(G+C)
    const tmWallace = len > 0 ? 2 * (a + t) + 4 * (g + c) : 0;
    // Basic Marmur / >13 bp formula: 64.9 + 41 * (G + C - 16.4) / len
    const tmLong = len > 0 ? 64.9 + (41 * (g + c - 16.4)) / len : 0;

    return {
      clean,
      len,
      a,
      t,
      g,
      c,
      gcPct: gcPct.toFixed(1),
      tmWallace: tmWallace.toFixed(1),
      tmLong: tmLong.toFixed(1),
    };
  }, [seq]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          DNA Primer Tₘ &amp; GC% Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Compute nucleotide counts, GC%, Wallace <span className="font-mono">Tₘ</span>, and PCR annealing estimate from a 5&apos;→3&apos; DNA sequence.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Microscope className="h-4 w-4 text-primary" />
            5&apos; → 3&apos; DNA Primer Sequence
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Input
            value={seq}
            onChange={(e) => setSeq(e.target.value)}
            placeholder="Enter A, T, G, C bases..."
            className="font-mono uppercase"
          />
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-xl border border-border bg-primary/10 p-3">
              <div className="text-xs text-muted-foreground">Length</div>
              <div className="text-xl font-extrabold text-primary">{stats.len} bp</div>
            </div>
            <div className="rounded-xl border border-border bg-primary/10 p-3">
              <div className="text-xs text-muted-foreground">GC Content</div>
              <div className="text-xl font-extrabold text-primary">{stats.gcPct}%</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-3">
              <div className="text-xs text-muted-foreground">Wallace Tₘ</div>
              <div className="text-xl font-extrabold text-foreground">{stats.tmWallace} °C</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-3">
              <div className="text-xs text-muted-foreground">Long-Primer Tₘ</div>
              <div className="text-xl font-extrabold text-foreground">{stats.tmLong} °C</div>
            </div>
          </div>
          <div className="rounded-lg border border-border bg-muted/20 p-3 font-mono text-xs text-muted-foreground">
            Base Counts → A: {stats.a} | T: {stats.t} | G: {stats.g} | C: {stats.c}
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="dna-primer-tm-calculator"
        title="How to Calculate Primer GC% & Melting Temperature"
        steps={[
          "Paste your 5'→3' DNA primer sequence (non-ATGC characters are automatically ignored).",
          "Check GC% (ideal 40–60%) and both Wallace and standard long-primer Tm values.",
        ]}
        faqs={[
          {
            question: "What is the Wallace Rule formula?",
            answer: "Tm = 2(A + T) + 4(G + C) °C, commonly used for short oligonucleotides.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/punnett-square-simulator", label: "Punnett Square Simulator" },
          { href: "/tools/serial-dilution-calculator", label: "Serial Dilution Calculator" },
        ]}
      />
    </div>
  );
}
