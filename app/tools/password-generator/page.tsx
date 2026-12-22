"use client";

import { useEffect, useState } from "react";
import { Check, Copy, KeyRound, RefreshCw } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";

function createPassword(
  length: number,
  useUpper: boolean,
  useLower: boolean,
  useNums: boolean,
  useSymbols: boolean
): string {
  const upper = "ABCDEFGHJKLMNPQRSTUVWXYZ";
  const lower = "abcdefghijkmnopqrstuvwxyz";
  const nums = "23456789";
  const symbols = "@#&$*!";

  let pool = "";
  const required: string[] = [];
  if (useUpper) {
    pool += upper;
    required.push(upper[Math.floor(Math.random() * upper.length)]);
  }
  if (useLower) {
    pool += lower;
    required.push(lower[Math.floor(Math.random() * lower.length)]);
  }
  if (useNums) {
    pool += nums;
    required.push(nums[Math.floor(Math.random() * nums.length)]);
  }
  if (useSymbols) {
    pool += symbols;
    required.push(symbols[Math.floor(Math.random() * symbols.length)]);
  }

  if (!pool) return "";

  const arr = new Uint32Array(length);
  if (typeof window !== "undefined" && window.crypto) {
    window.crypto.getRandomValues(arr);
  } else {
    for (let i = 0; i < length; i++) arr[i] = Math.floor(Math.random() * 100000);
  }

  const chars: string[] = [];
  for (let i = 0; i < length; i++) {
    chars.push(pool[arr[i] % pool.length]);
  }
  for (let i = 0; i < Math.min(required.length, length); i++) {
    chars[i] = required[i];
  }
  // Shuffle
  for (let i = chars.length - 1; i > 0; i--) {
    const j = arr[i] % (i + 1);
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }
  return chars.join("");
}

export default function PasswordGeneratorPage() {
  const [length, setLength] = useState(12);
  const [useUpper, setUseUpper] = useState(true);
  const [useLower, setUseLower] = useState(true);
  const [useNums, setUseNums] = useState(true);
  const [useSymbols, setUseSymbols] = useState(true);
  const [password, setPassword] = useState("");
  const [copied, setCopied] = useState(false);

  function regenerate() {
    setPassword(createPassword(length, useUpper, useLower, useNums, useSymbols));
    setCopied(false);
  }

  useEffect(() => {
    regenerate();
  }, [length, useUpper, useLower, useNums, useSymbols]);

  async function copyPassword() {
    if (!password) return;
    await navigator.clipboard.writeText(password);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Exam Portal Strong Password Generator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Generate secure passwords meeting OJAS, SSC, UPSC, NTA, and university
          portal rules (Uppercase, Lowercase, Digits &amp; Symbols) locally in your
          browser.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <KeyRound className="h-4 w-4 text-primary" />
            Generated Password
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="flex flex-col gap-3 rounded-xl border border-border bg-muted/40 p-4 sm:flex-row sm:items-center sm:justify-between">
            <span className="break-all font-mono text-xl font-extrabold tracking-wider text-foreground">
              {password || "Select at least one character type"}
            </span>
            <div className="flex shrink-0 gap-2">
              <Button type="button" size="sm" variant="outline" onClick={regenerate}>
                <RefreshCw className="h-3.5 w-3.5" />
                New
              </Button>
              <Button
                type="button"
                size="sm"
                onClick={copyPassword}
                disabled={!password}
              >
                {copied ? (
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
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between text-xs">
              <Label htmlFor="pw-len">Password Length</Label>
              <span className="font-bold text-foreground">{length} characters</span>
            </div>
            <input
              id="pw-len"
              type="range"
              min={8}
              max={24}
              value={length}
              onChange={(e) => setLength(Number(e.target.value))}
              className="w-full accent-primary"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              { label: "A–Z Uppercase", active: useUpper, toggle: () => setUseUpper((v) => !v) },
              { label: "a–z Lowercase", active: useLower, toggle: () => setUseLower((v) => !v) },
              { label: "0–9 Numbers", active: useNums, toggle: () => setUseNums((v) => !v) },
              { label: "@#&$*! Symbols", active: useSymbols, toggle: () => setUseSymbols((v) => !v) },
            ].map((opt) => (
              <Button
                key={opt.label}
                type="button"
                size="sm"
                variant={opt.active ? "default" : "outline"}
                onClick={opt.toggle}
              >
                {opt.active ? "✓ " : ""}
                {opt.label}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="password-generator"
        title="How to Generate a Strong Password for Exam Portals"
        steps={[
          "Adjust Password Length (8–16 characters is ideal for OJAS, SSC, UPSC, and NTA).",
          "Keep Uppercase, Lowercase, Numbers, and Symbols enabled for portal compliance.",
          "Click New to regenerate or Copy to paste into your registration form.",
        ]}
        faqs={[
          {
            question: "Are generated passwords sent or logged anywhere?",
            answer:
              "No, passwords are generated 100% locally in your browser using window.crypto.getRandomValues().",
          },
          {
            question: "Why are similar characters like 0/O and 1/l avoided?",
            answer:
              "Excluding ambiguous characters prevents typos when you write down or type your exam portal password.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/application-tracker", label: "Application Tracker" },
          { href: "/tools/qr-generator", label: "QR Code Generator" },
          { href: "/tools/dv-checklist", label: "DV Checklist" },
        ]}
      />
    </div>
  );
}
