"use client";

import { useState } from "react";
import { Braces, Check, Copy } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";

export default function JsonFormatterPage() {
  const [input, setInput] = useState(
    '{"student":"XYZ","course":"Computer Science","semester":3,"subjects":["DSA","DBMS","OS"]}'
  );
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  function formatJson(indent: number | undefined) {
    try {
      const parsed = JSON.parse(input);
      setInput(JSON.stringify(parsed, null, indent));
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Invalid JSON syntax");
    }
  }

  async function copyJson() {
    if (!input) return;
    await navigator.clipboard.writeText(input);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          JSON Formatter &amp; Syntax Validator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Beautify, minify, and validate JSON data locally in your browser — 100%
          private for coding assignments and projects.
        </p>
      </div>

      <Card>
        <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-2 space-y-0">
          <CardTitle className="flex items-center gap-2 text-base">
            <Braces className="h-4 w-4 text-primary" />
            JSON Editor
          </CardTitle>
          <div className="flex items-center gap-2">
            <Badge variant={error ? "destructive" : "default"}>
              {error ? "Syntax Error" : "Valid / Ready"}
            </Badge>
            <Button type="button" size="sm" variant="outline" onClick={copyJson}>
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
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap gap-2">
            <Button type="button" size="sm" onClick={() => formatJson(2)}>
              Beautify (2 Spaces)
            </Button>
            <Button
              type="button"
              size="sm"
              variant="secondary"
              onClick={() => formatJson(undefined)}
            >
              Minify (1 Line)
            </Button>
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() => {
                setInput("");
                setError(null);
              }}
            >
              Clear
            </Button>
          </div>

          {error && (
            <p className="rounded-lg border border-destructive/30 bg-destructive/10 p-3 font-mono text-xs text-destructive">
              {error}
            </p>
          )}

          <Textarea
            rows={12}
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
              setError(null);
            }}
            placeholder="Paste JSON here..."
            className="font-mono text-xs leading-relaxed"
          />
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="json-formatter"
        title="How to Format & Validate JSON Online"
        steps={[
          "Paste your JSON object or array into the editor.",
          "Click Beautify (2 Spaces) to indent cleanly or Minify for compact output.",
          "If there is a missing comma or quote, the exact syntax error appears immediately.",
        ]}
        faqs={[
          {
            question: "Is my JSON data sent to any server?",
            answer:
              "No, JSON.parse and JSON.stringify run 100% locally in your browser.",
          },
          {
            question: "Can I validate API responses for college projects?",
            answer:
              "Yes, paste any REST API JSON response to format and inspect it cleanly.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/ascii-converter", label: "ASCII & Binary Text" },
          { href: "/tools/base-converter", label: "Binary / Hex Converter" },
          { href: "/tools/text-formatter", label: "Text Case Formatter" },
        ]}
      />
    </div>
  );
}
