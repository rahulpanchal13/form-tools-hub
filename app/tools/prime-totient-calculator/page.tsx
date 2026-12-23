"use client";

import { useMemo, useState } from "react";
import { Hash } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function PrimeTotientCalculatorPage() {
  const [numText, setNumText] = useState("360");

  const res = useMemo(() => {
    let n = Math.min(1000000000, Math.max(2, parseInt(numText, 10) || 2));
    const orig = n;
    const factors: [number, number][] = [];

    for (let p = 2; p * p <= n; p++) {
      if (n % p === 0) {
        let exp = 0;
        while (n % p === 0) {
          n = Math.floor(n / p);
          exp += 1;
        }
        factors.push([p, exp]);
      }
    }
    if (n > 1) factors.push([n, 1]);

    const factorStr = factors
      .map(([p, e]) => (e === 1 ? `${p}` : `${p}^${e}`))
      .join(" × ");

    let phi = orig;
    let tau = 1;
    for (const [p, e] of factors) {
      phi = Math.floor(phi / p) * (p - 1);
      tau *= e + 1;
    }

    return {
      orig,
      isPrime: factors.length === 1 && factors[0][1] === 1,
      factorStr,
      phi,
      tau,
    };
  }, [numText]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Prime Factorization &amp; Euler Totient φ(n)
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Compute Prime Power Factorization, Divisor Count <span className="font-mono">τ(n)</span>, and Euler&apos;s Totient <span className="font-mono">φ(n)</span>.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Hash className="h-4 w-4 text-primary" />
            Integer Input (2 – 10⁹)
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Input type="number" min={2} max={1000000000} value={numText} onChange={(e) => setNumText(e.target.value)} />
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Prime Factorization</div>
              <div className="mt-1 font-mono text-lg font-extrabold text-primary">{res.factorStr}</div>
              <div className="text-xs text-muted-foreground">{res.isPrime ? "Prime Number" : "Composite"}</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Euler Totient φ({res.orig})</div>
              <div className="mt-1 text-2xl font-extrabold text-foreground">{res.phi.toLocaleString()}</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Total Divisors τ({res.orig})</div>
              <div className="mt-1 text-2xl font-extrabold text-foreground">{res.tau}</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="prime-totient-calculator"
        title="How Euler's Totient φ(n) Is Used in Cryptography"
        steps={[
          "Enter any integer n ≥ 2 to decompose it into prime powers.",
          "φ(n) counts integers from 1 to n that are coprime to n (used in RSA & modular arithmetic).",
        ]}
        faqs={[
          {
            question: "What is φ(p) for a prime p?",
            answer: "φ(p) = p − 1 because every integer from 1 to p−1 is coprime to p.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/lcm-hcf-calculator", label: "LCM & HCF Calculator" },
          { href: "/tools/number-properties", label: "Number Properties Checker" },
        ]}
      />
    </div>
  );
}
