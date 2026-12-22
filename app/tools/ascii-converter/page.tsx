"use client";

import { useMemo, useState } from "react";
import { Code2, Check, Copy } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function AsciiConverterPage() {
  const [text, setText] = useState("Hello CS!");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const encoded = useMemo(() => {
    const chars = Array.from(text);
    const decimal = chars.map((c) => c.charCodeAt(0)).join(" ");
    const hex = chars
      .map((c) => c.charCodeAt(0).toString(16).toUpperCase().padStart(2, "0"))
      .join(" ");
    const binary = chars
      .map((c) => c.charCodeAt(0).toString(2).padStart(8, "0"))
      .join(" ");
    return { decimal, hex, binary };
  }, [text]);

  async function copyVal(key: string, val: string) {
    if (!val) return;
    await navigator.clipboard.writeText(val);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1500);
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Text ↔ ASCII &amp; Binary Translator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Convert any text string into ASCII Decimal codes, Hexadecimal, and 8-bit
          Binary bytes instantly for CS &amp; Networking labs.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Code2 className="h-4 w-4 text-primary" />
            Enter Text
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="asc-text">Plain Text</Label>
            <Textarea
              id="asc-text"
              rows={3}
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Type text e.g. Hello World"
            />
          </div>

          {[
            { key: "bin", label: "8-Bit Binary", val: encoded.binary },
            { key: "dec", label: "ASCII Decimal", val: encoded.decimal },
            { key: "hex", label: "ASCII Hexadecimal", val: encoded.hex },
          ].map((item) => (
            <div
              key={item.key}
              className="space-y-1.5 rounded-lg border border-border bg-muted/30 p-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-muted-foreground">
                  {item.label}
                </span>
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  disabled={!item.val}
                  onClick={() => copyVal(item.key, item.val)}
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
              <p className="break-all font-mono text-xs text-foreground">
                {item.val || "—"}
              </p>
            </div>
          ))}
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="ascii-converter"
        title="How to Convert Text to ASCII and Binary"
        steps={[
          "Type or paste your text into the Plain Text box.",
          "Instantly view 8-bit Binary, ASCII Decimal, and Hexadecimal representations.",
          "Click Copy next to any format to use in your assignment or lab report.",
        ]}
        faqs={[
          {
            question: "What is the ASCII code for uppercase 'A' and lowercase 'a'?",
            answer:
              "Uppercase 'A' is 65 (01000001 in binary) and lowercase 'a' is 97 (01100001 in binary).",
          },
          {
            question: "Are spaces and punctuation included?",
            answer:
              "Yes, every character including space (ASCII 32) is encoded.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/base-converter", label: "Binary / Hex Converter" },
          { href: "/tools/truth-table", label: "Truth Table Generator" },
          { href: "/tools/text-formatter", label: "Text Case Formatter" },
        ]}
      />
    </div>
  );
}
