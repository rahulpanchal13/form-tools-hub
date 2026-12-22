"use client";

import { useMemo, useState } from "react";
import { Sigma } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

function bigFactorial(n: number): bigint {
  let res = BigInt(1);
  for (let i = 2; i <= n; i++) {
    res *= BigInt(i);
  }
  return res;
}

function formatBig(val: bigint): string {
  const s = val.toString();
  if (s.length <= 18) return Number(s).toLocaleString();
  return `${s.slice(0, 6)}... (${s.length} digits)`;
}

export default function PermutationCombinationPage() {
  const [nVal, setNVal] = useState("10");
  const [rVal, setRVal] = useState("3");

  const stats = useMemo(() => {
    const n = Math.min(100, Math.max(0, Math.floor(Number(nVal) || 0)));
    const r = Math.min(100, Math.max(0, Math.floor(Number(rVal) || 0)));

    if (r > n) {
      return {
        valid: false,
        n,
        r,
        nFact: formatBig(bigFactorial(n)),
        npr: "0",
        ncr: "0",
      };
    }

    const nFactBig = bigFactorial(n);
    const rFactBig = bigFactorial(r);
    const nrFactBig = bigFactorial(n - r);

    const nprBig = nFactBig / nrFactBig;
    const ncrBig = nprBig / rFactBig;

    return {
      valid: true,
      n,
      r,
      nFact: formatBig(nFactBig),
      npr: formatBig(nprBig),
      ncr: formatBig(ncrBig),
    };
  }, [nVal, rVal]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Permutation &amp; Combination Calculator (nPr, nCr, n!)
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Calculate exact Permutation (nPr), Combination (nCr), and Factorial (n!)
          for Maths, JEE, CAT, and placement aptitude questions.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Sigma className="h-4 w-4 text-primary" />
            Enter n and r (0 ≤ r ≤ n ≤ 100)
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="pc-n">Total Items (n)</Label>
              <Input
                id="pc-n"
                type="number"
                min={0}
                max={100}
                value={nVal}
                onChange={(e) => setNVal(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="pc-r">Selected Items (r)</Label>
              <Input
                id="pc-r"
                type="number"
                min={0}
                max={100}
                value={rVal}
                onChange={(e) => setRVal(e.target.value)}
              />
            </div>
          </div>

          {!stats.valid && (
            <p className="rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">
              r ({stats.r}) cannot be greater than n ({stats.n}).
            </p>
          )}

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-border bg-muted/40 p-4 text-center">
              <div className="text-xs text-muted-foreground">
                Combination ({stats.n}C{stats.r})
              </div>
              <div className="mt-1 text-2xl font-extrabold text-primary">
                {stats.ncr}
              </div>
              <div className="mt-0.5 text-[11px] text-muted-foreground">
                Order does not matter
              </div>
            </div>

            <div className="rounded-xl border border-border bg-muted/40 p-4 text-center">
              <div className="text-xs text-muted-foreground">
                Permutation ({stats.n}P{stats.r})
              </div>
              <div className="mt-1 text-2xl font-extrabold text-foreground">
                {stats.npr}
              </div>
              <div className="mt-0.5 text-[11px] text-muted-foreground">
                Order matters
              </div>
            </div>

            <div className="rounded-xl border border-border bg-muted/40 p-4 text-center">
              <div className="text-xs text-muted-foreground">
                Factorial ({stats.n}!)
              </div>
              <div className="mt-1 text-2xl font-extrabold text-foreground">
                {stats.nFact}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="permutation-combination"
        title="How to Calculate nPr, nCr & Factorial"
        steps={[
          "Enter total number of items (n) and items chosen (r).",
          "Instantly view Combination (nCr), Permutation (nPr), and Factorial (n!).",
          "Supports large values up to n = 100 using exact BigInt arithmetic.",
        ]}
        faqs={[
          {
            question: "When should I use nPr vs nCr?",
            answer:
              "Use Permutation (nPr) when order matters (like passwords or rankings), and Combination (nCr) when order does not matter (like choosing a team).",
          },
          {
            question: "What are the formulas for nPr and nCr?",
            answer: "nPr = n! / (n - r)! and nCr = n! / (r! × (n - r)!).",
          },
        ]}
        relatedLinks={[
          { href: "/tools/aptitude-calculator", label: "Aptitude Helper" },
          { href: "/tools/lcm-hcf-calculator", label: "LCM & HCF Calc" },
          { href: "/tools/scientific-calculator", label: "Scientific Calculator" },
        ]}
      />
    </div>
  );
}
