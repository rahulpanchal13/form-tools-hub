"use client";

import { useMemo, useState } from "react";
import { Banknote, Check, Copy } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const ONES = [
  "",
  "One",
  "Two",
  "Three",
  "Four",
  "Five",
  "Six",
  "Seven",
  "Eight",
  "Nine",
  "Ten",
  "Eleven",
  "Twelve",
  "Thirteen",
  "Fourteen",
  "Fifteen",
  "Sixteen",
  "Seventeen",
  "Eighteen",
  "Nineteen",
];
const TENS = [
  "",
  "",
  "Twenty",
  "Thirty",
  "Forty",
  "Fifty",
  "Sixty",
  "Seventy",
  "Eighty",
  "Ninety",
];

function twoDigits(n: number): string {
  if (n < 20) return ONES[n];
  return (TENS[Math.floor(n / 10)] + (n % 10 ? " " + ONES[n % 10] : "")).trim();
}

function threeDigits(n: number): string {
  if (n === 0) return "";
  if (n < 100) return twoDigits(n);
  const rem = n % 100;
  return (ONES[Math.floor(n / 100)] + " Hundred" + (rem ? " " + twoDigits(rem) : "")).trim();
}

function toIndianWords(num: number): string {
  if (num === 0) return "Zero";
  if (num > 999999999) return "Number too large (max 99,99,99,999)";
  const parts: string[] = [];
  const crore = Math.floor(num / 10000000);
  num %= 10000000;
  const lakh = Math.floor(num / 100000);
  num %= 100000;
  const thousand = Math.floor(num / 1000);
  num %= 1000;
  if (crore) parts.push(twoDigits(crore) + " Crore");
  if (lakh) parts.push(twoDigits(lakh) + " Lakh");
  if (thousand) parts.push(twoDigits(thousand) + " Thousand");
  if (num) parts.push(threeDigits(num));
  return parts.join(" ");
}

function toInternationalWords(num: number): string {
  if (num === 0) return "Zero";
  if (num > 999999999999) return "Number too large";
  const parts: string[] = [];
  const billion = Math.floor(num / 1000000000);
  num %= 1000000000;
  const million = Math.floor(num / 1000000);
  num %= 1000000;
  const thousand = Math.floor(num / 1000);
  num %= 1000;
  if (billion) parts.push(threeDigits(billion) + " Billion");
  if (million) parts.push(threeDigits(million) + " Million");
  if (thousand) parts.push(threeDigits(thousand) + " Thousand");
  if (num) parts.push(threeDigits(num));
  return parts.join(" ");
}

export default function NumberToWordsPage() {
  const [amount, setAmount] = useState("45680");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const result = useMemo(() => {
    const clean = Math.floor(Math.abs(Number(amount) || 0));
    return {
      indian: toIndianWords(clean),
      rupees: `Rupees ${toIndianWords(clean)} Only`,
      international: toInternationalWords(clean),
    };
  }, [amount]);

  async function copyText(key: string, text: string) {
    await navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1500);
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Number to Words Converter (Fee Challan &amp; DD Helper)
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Convert any amount into clean English words in Indian (Lakhs/Crores) and
          International (Million/Billion) formats for college fee challans and cheques.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Banknote className="h-5 w-5 text-primary" />
            Enter Number / Amount
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="num-input">Amount / Number</Label>
            <Input
              id="num-input"
              type="number"
              min={0}
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="text-lg font-semibold"
            />
          </div>

          <div className="space-y-3">
            {[
              { key: "rupees", label: "For Cheque / Fee Challan (INR)", text: result.rupees },
              { key: "indian", label: "Indian Numbering (Lakhs / Crores)", text: result.indian },
              {
                key: "intl",
                label: "International Numbering (Million / Billion)",
                text: result.international,
              },
            ].map((item) => (
              <div
                key={item.key}
                className="flex flex-col justify-between gap-2 rounded-lg border border-border bg-muted/30 p-3 sm:flex-row sm:items-center"
              >
                <div>
                  <div className="text-xs font-semibold text-muted-foreground">
                    {item.label}
                  </div>
                  <div className="mt-0.5 text-sm font-bold text-foreground">
                    {item.text}
                  </div>
                </div>
                <Button
                  type="button"
                  size="sm"
                  variant="secondary"
                  className="shrink-0"
                  onClick={() => copyText(item.key, item.text)}
                >
                  {copiedKey === item.key ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="number-to-words"
        title="How to Convert Numbers to Words for Fee Challan or Cheque"
        steps={[
          "Enter the numeric amount (e.g. 45680 or 125000).",
          "View both Indian (Lakhs/Crores) and International (Million/Billion) formats instantly.",
          "Click Copy next to the Rupees format to paste or write cleanly on your form.",
        ]}
        faqs={[
          {
            question: "Which format is used on Indian bank cheques and college challans?",
            answer:
              "Indian bank slips and college fee challans use the Indian Rupees format with Lakhs and Crores.",
          },
          {
            question: "What is the maximum number supported?",
            answer:
              "It converts up to 99,99,99,999 in Indian format and up to 999 Billion in International format.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/education-loan-emi", label: "Education Loan EMI" },
          { href: "/tools/rent-receipt", label: "Rent Receipt PDF" },
          { href: "/tools/salary-calculator", label: "In-Hand Salary Calc" },
        ]}
      />
    </div>
  );
}
