"use client";

import { useMemo, useState } from "react";
import { Shuffle } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

function factorialBig(n: number): bigint {
  let res = BigInt(1);
  for (let i = 2; i <= n; i++) res *= BigInt(i);
  return res;
}

export default function WordAnagramCircularPermPage() {
  const [word, setWord] = useState("MISSISSIPPI");
  const [circleN, setCircleN] = useState("6");

  const wordRes = useMemo(() => {
    const clean = word.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 20);
    if (!clean) return { len: 0, distinct: "0", breakdown: "" };
    const counts: Record<string, number> = {};
    for (const ch of clean) counts[ch] = (counts[ch] ?? 0) + 1;

    let num = factorialBig(clean.length);
    for (const c of Object.values(counts)) {
      num /= factorialBig(c);
    }

    const breakdown = Object.entries(counts)
      .map(([k, v]) => `${k}:${v}`)
      .join(", ");

    return {
      len: clean.length,
      distinct: num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      breakdown,
    };
  }, [word]);

  const circRes = useMemo(() => {
    const n = Math.min(20, Math.max(1, parseInt(circleN, 10) || 1));
    const linear = factorialBig(n - 1);
    const necklace = n > 2 ? linear / BigInt(2) : linear;
    return {
      linear: linear.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      necklace: necklace.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ","),
    };
  }, [circleN]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Word Anagram Permutations &amp; Circular Count
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Count distinct arrangements with repeated letters (<span className="font-mono">n! / Πkᵢ!</span>) and circular seating <span className="font-mono">(n − 1)!</span>.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Shuffle className="h-4 w-4 text-primary" />
              1. Word Anagrams (Max 20 chars)
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input maxLength={20} className="uppercase font-mono" value={word} onChange={(e) => setWord(e.target.value)} />
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Distinct Permutations (n = {wordRes.len})</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">{wordRes.distinct}</div>
              <div className="mt-1 text-xs text-muted-foreground">{wordRes.breakdown}</div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">2. Circular Arrangements (1–20)</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input type="number" min={1} max={20} value={circleN} onChange={(e) => setCircleN(e.target.value)} />
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-border bg-muted/30 p-3">
                <div className="text-xs text-muted-foreground">Round Table (n−1)!</div>
                <div className="text-lg font-extrabold text-primary">{circRes.linear}</div>
              </div>
              <div className="rounded-xl border border-border bg-muted/30 p-3">
                <div className="text-xs text-muted-foreground">Necklace (n−1)!/2</div>
                <div className="text-lg font-extrabold text-foreground">{circRes.necklace}</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="word-anagram-circular-perm"
        title="How Repeated-Letter & Circular Permutations Work"
        steps={[
          "Type any word (e.g. MISSISSIPPI) to divide n! by the factorials of repeated letter counts.",
          "For circular seating without fixed reference, distinct ways equal (n − 1)!.",
        ]}
        faqs={[
          {
            question: "Why divide by 2 for a necklace/garland?",
            answer: "Because clockwise and anticlockwise flips are identical when a necklace is turned over.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/permutation-combination", label: "nPr & nCr Calculator" },
          { href: "/tools/binomial-probability-calculator", label: "Binomial Probability Calculator" },
        ]}
      />
    </div>
  );
}
