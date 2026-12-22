"use client";

import { useMemo, useState } from "react";
import { Hash } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

function gcd(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x;
}

function lcm(a: number, b: number): number {
  if (a === 0 || b === 0) return 0;
  return Math.abs(a * b) / gcd(a, b);
}

function primeFactors(n: number): string {
  if (n < 2) return String(n);
  let rem = n;
  const factors: number[] = [];
  for (let d = 2; d * d <= rem; d++) {
    while (rem % d === 0) {
      factors.push(d);
      rem /= d;
    }
  }
  if (rem > 1) factors.push(rem);
  return factors.join(" × ");
}

export default function LcmHcfCalculatorPage() {
  const [rawInput, setRawInput] = useState("12, 18, 24");

  const stats = useMemo(() => {
    const nums = rawInput
      .split(/[\s,;]+/)
      .map((s) => Math.floor(Math.abs(Number(s.trim()))))
      .filter((n) => !Number.isNaN(n) && n > 0)
      .slice(0, 10);

    if (nums.length === 0) return null;

    let hcfVal = nums[0];
    let lcmVal = nums[0];
    for (let i = 1; i < nums.length; i++) {
      hcfVal = gcd(hcfVal, nums[i]);
      lcmVal = lcm(lcmVal, nums[i]);
    }

    return {
      nums,
      hcfVal,
      lcmVal,
      factors: nums.map((n) => ({ n, f: primeFactors(n) })),
    };
  }, [rawInput]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          LCM, HCF / GCD &amp; Prime Factorization Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Enter two or more positive integers to find their LCM, HCF (GCD), and
          prime factorization instantly.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Hash className="h-4 w-4 text-primary" />
            Enter Numbers
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="lcm-input">
              Positive Integers (separated by comma or space)
            </Label>
            <Input
              id="lcm-input"
              value={rawInput}
              onChange={(e) => setRawInput(e.target.value)}
              placeholder="e.g. 12, 18, 24"
              className="font-mono"
            />
          </div>

          {stats && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3 rounded-xl border border-border bg-muted/40 p-4 text-center">
                <div>
                  <div className="text-xs text-muted-foreground">
                    LCM (Least Common Multiple)
                  </div>
                  <div className="mt-1 text-3xl font-extrabold text-primary">
                    {stats.lcmVal.toLocaleString()}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">
                    HCF / GCD (Highest Common Factor)
                  </div>
                  <div className="mt-1 text-3xl font-extrabold text-foreground">
                    {stats.hcfVal.toLocaleString()}
                  </div>
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="text-xs font-semibold text-muted-foreground">
                  Prime Factorization
                </div>
                <div className="grid gap-2 sm:grid-cols-2">
                  {stats.factors.map((item, idx) => (
                    <div
                      key={idx}
                      className="rounded-lg border border-border px-3 py-2 font-mono text-xs"
                    >
                      <span className="font-bold text-foreground">{item.n}</span> ={" "}
                      <span className="text-muted-foreground">{item.f}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="lcm-hcf-calculator"
        title="How to Find LCM, HCF & Prime Factors"
        steps={[
          "Enter 2 or more whole numbers separated by commas or spaces (e.g. 12, 18, 24).",
          "Instantly view their LCM and HCF / GCD.",
          "Check each number's Prime Factorization right below.",
        ]}
        faqs={[
          {
            question: "What is the relationship between LCM and HCF of 2 numbers?",
            answer:
              "For any two positive integers a and b: a × b = LCM(a, b) × HCF(a, b).",
          },
          {
            question: "How many numbers can I enter at once?",
            answer:
              "You can enter up to 10 positive integers at once.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/aptitude-calculator", label: "Aptitude Helper" },
          { href: "/tools/equation-solver", label: "Equation Solver" },
          { href: "/tools/base-converter", label: "Binary / Hex Converter" },
        ]}
      />
    </div>
  );
}
