"use client";

import { useMemo, useState } from "react";
import { Regex } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function RegexTesterPage() {
  const [pattern, setPattern] = useState("\\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}\\b");
  const [flags, setFlags] = useState("gi");
  const [testText, setTestText] = useState(
    "Contact xyz@example.com or support@university.edu for exam updates. Invalid: test@abc"
  );

  const result = useMemo(() => {
    if (!pattern) return { matches: [] as string[], error: null };
    try {
      const safeFlags = flags.includes("g") ? flags : flags + "g";
      const re = new RegExp(pattern, safeFlags);
      const matches: string[] = [];
      let m: RegExpExecArray | null;
      let guard = 0;
      while ((m = re.exec(testText)) !== null && guard < 100) {
        matches.push(m[0]);
        if (m[0].length === 0) re.lastIndex++;
        guard++;
      }
      return { matches, error: null };
    } catch (err) {
      return {
        matches: [],
        error: err instanceof Error ? err.message : "Invalid Regex",
      };
    }
  }, [pattern, flags, testText]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Regex Tester &amp; Live Pattern Matcher
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Test Regular Expressions live with instant match extraction and common
          validation presets for CS labs and placement coding.
        </p>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0">
          <CardTitle className="flex items-center gap-2 text-base">
            <Regex className="h-4 w-4 text-primary" />
            Pattern &amp; Test String
          </CardTitle>
          <Badge variant={result.error ? "destructive" : "default"}>
            {result.error ? "Invalid Regex" : `${result.matches.length} Matches`}
          </Badge>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap gap-1.5">
            {[
              {
                label: "Email",
                pat: "\\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}\\b",
              },
              { label: "10-Digit Mobile", pat: "\\b[6-9]\\d{9}\\b" },
              { label: "Date (DD-MM-YYYY)", pat: "\\b\\d{2}-\\d{2}-\\d{4}\\b" },
              { label: "Numbers Only", pat: "\\d+" },
            ].map((p) => (
              <Button
                key={p.label}
                type="button"
                size="sm"
                variant="outline"
                onClick={() => setPattern(p.pat)}
              >
                {p.label}
              </Button>
            ))}
          </div>

          <div className="grid gap-3 sm:grid-cols-4">
            <div className="space-y-1.5 sm:col-span-3">
              <Label htmlFor="rx-pat">Regex Pattern</Label>
              <Input
                id="rx-pat"
                value={pattern}
                onChange={(e) => setPattern(e.target.value)}
                className="font-mono text-sm"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="rx-flags">Flags (g, i, m)</Label>
              <Input
                id="rx-flags"
                value={flags}
                onChange={(e) => setFlags(e.target.value)}
                className="font-mono text-sm"
              />
            </div>
          </div>

          {result.error && (
            <p className="rounded-lg border border-destructive/30 bg-destructive/10 p-3 font-mono text-xs text-destructive">
              {result.error}
            </p>
          )}

          <div className="space-y-1.5">
            <Label htmlFor="rx-text">Test Text</Label>
            <Textarea
              id="rx-text"
              rows={5}
              value={testText}
              onChange={(e) => setTestText(e.target.value)}
              className="font-mono text-xs"
            />
          </div>

          {result.matches.length > 0 && (
            <div className="space-y-1.5">
              <Label>Matched Results</Label>
              <div className="flex flex-wrap gap-2">
                {result.matches.map((m, i) => (
                  <span
                    key={i}
                    className="rounded-md border border-primary/30 bg-primary/10 px-2.5 py-1 font-mono text-xs font-semibold text-foreground"
                  >
                    {m}
                  </span>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="regex-tester"
        title="How to Test Regular Expressions Online"
        steps={[
          "Enter your Regex pattern or pick a quick preset (Email, Mobile, Date, Numbers).",
          "Set flags like g (global), i (case-insensitive), or m (multiline).",
          "Paste your sample text and view all matched substrings immediately.",
        ]}
        faqs={[
          {
            question: "Which Regex engine does this use?",
            answer:
              "It uses the standard JavaScript RegExp engine built into your browser.",
          },
          {
            question: "Is my test data sent anywhere?",
            answer:
              "No, all matching happens locally in your browser.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/json-formatter", label: "JSON Formatter" },
          { href: "/tools/ascii-converter", label: "ASCII & Binary Text" },
          { href: "/tools/text-formatter", label: "Text Case Formatter" },
        ]}
      />
    </div>
  );
}
