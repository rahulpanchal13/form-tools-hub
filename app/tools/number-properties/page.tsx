"use client";

import { useMemo, useState } from "react";
import { Hash } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

function isPrimeNum(n: number): boolean {
  if (n < 2) return false;
  if (n === 2) return true;
  if (n % 2 === 0) return false;
  for (let i = 3; i * i <= n; i += 2) {
    if (n % i === 0) return false;
  }
  return true;
}

export default function NumberPropertiesPage() {
  const [input, setInput] = useState("153");

  const props = useMemo(() => {
    const n = Math.min(1_000_000, Math.max(0, Math.floor(Number(input) || 0)));
    const str = String(n);
    const digits = Array.from(str).map(Number);
    const digitSum = digits.reduce((a, b) => a + b, 0);
    const isEven = n % 2 === 0;
    const prime = isPrimeNum(n);
    const sqrt = Math.sqrt(n);
    const isPerfectSquare = Number.isInteger(sqrt);
    const isPalindrome = str === str.split("").reverse().join("");

    const power = digits.length;
    const armstrongSum = digits.reduce((acc, d) => acc + Math.pow(d, power), 0);
    const isArmstrong = armstrongSum === n;

    const divisors: number[] = [];
    for (let i = 1; i * i <= n; i++) {
      if (n % i === 0) {
        divisors.push(i);
        if (i !== n / i) divisors.push(n / i);
      }
    }
    divisors.sort((a, b) => a - b);

    return {
      n,
      isEven,
      prime,
      isPerfectSquare,
      isPalindrome,
      isArmstrong,
      digitSum,
      divisors,
    };
  }, [input]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Number Properties &amp; Prime Checker
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Enter any integer (up to 1,000,000) to check Prime, Perfect Square,
          Palindrome, Armstrong, Sum of Digits, and all Divisors.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Hash className="h-4 w-4 text-primary" />
            Inspect Integer
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="max-w-xs space-y-1.5">
            <Label htmlFor="np-num">Whole Number (0 – 1,000,000)</Label>
            <Input
              id="np-num"
              type="number"
              min={0}
              max={1000000}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="font-mono text-lg font-bold"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <Badge variant={props.isEven ? "secondary" : "outline"}>
              {props.isEven ? "Even" : "Odd"}
            </Badge>
            <Badge variant={props.prime ? "default" : "outline"}>
              {props.prime ? "Prime Number" : props.n < 2 ? "Neither Prime nor Composite" : "Composite"}
            </Badge>
            <Badge variant={props.isPerfectSquare ? "default" : "outline"}>
              {props.isPerfectSquare ? "Perfect Square ✓" : "Not Perfect Square"}
            </Badge>
            <Badge variant={props.isPalindrome ? "default" : "outline"}>
              {props.isPalindrome ? "Palindrome ✓" : "Not Palindrome"}
            </Badge>
            <Badge variant={props.isArmstrong ? "default" : "outline"}>
              {props.isArmstrong ? "Armstrong Number ✓" : "Not Armstrong"}
            </Badge>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg border border-border bg-muted/30 p-3">
              <div className="text-xs text-muted-foreground">Sum of Digits</div>
              <div className="mt-1 text-xl font-bold text-foreground">
                {props.digitSum}
              </div>
            </div>
            <div className="rounded-lg border border-border bg-muted/30 p-3">
              <div className="text-xs text-muted-foreground">
                Total Divisors ({props.divisors.length})
              </div>
              <div className="mt-1 font-mono text-xs font-semibold text-foreground">
                {props.divisors.join(", ") || "—"}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="number-properties"
        title="How to Check Prime, Armstrong, Palindrome & Divisors"
        steps={[
          "Enter any whole number between 0 and 1,000,000.",
          "Instantly see Prime/Composite, Even/Odd, Perfect Square, Palindrome, and Armstrong badges.",
          "View Sum of Digits and the complete list of Divisors.",
        ]}
        faqs={[
          {
            question: "What is an Armstrong number?",
            answer:
              "A number equal to the sum of its own digits raised to the power of the number of digits (e.g. 153 = 1³ + 5³ + 3³).",
          },
          {
            question: "Is 1 a prime number?",
            answer: "No, 1 is neither prime nor composite; 2 is the smallest prime.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/lcm-hcf-calculator", label: "LCM & HCF Calc" },
          { href: "/tools/base-converter", label: "Binary / Hex Converter" },
          { href: "/tools/permutation-combination", label: "nPr & nCr Calc" },
        ]}
      />
    </div>
  );
}
