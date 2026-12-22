"use client";

import { useState } from "react";
import { Binary, Check, Copy } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";

function utf8ToBase64(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let bin = "";
  bytes.forEach((b) => {
    bin += String.fromCharCode(b);
  });
  return btoa(bin);
}

function base64ToUtf8(b64: string): string {
  const bin = atob(b64.trim());
  const bytes = Uint8Array.from(bin, (ch) => ch.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

export default function Base64EncoderPage() {
  const [text, setText] = useState("FormSeva Hub Student Lab 2026");
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  function handleEncode() {
    try {
      setError(null);
      setText((prev) => utf8ToBase64(prev));
    } catch {
      setError("Could not encode text.");
    }
  }

  function handleDecode() {
    try {
      setError(null);
      setText((prev) => base64ToUtf8(prev));
    } catch {
      setError("Invalid Base64 string.");
    }
  }

  async function copyVal() {
    if (!text) return;
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Base64 Encoder &amp; Decoder
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Encode plain UTF-8 text to Base64 or decode Base64 strings back to text
          locally in your browser.
        </p>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0">
          <CardTitle className="flex items-center gap-2 text-base">
            <Binary className="h-4 w-4 text-primary" />
            Text / Base64 Editor
          </CardTitle>
          <Button type="button" size="sm" variant="outline" onClick={copyVal}>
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
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap gap-2">
            <Button type="button" size="sm" onClick={handleEncode}>
              Encode to Base64
            </Button>
            <Button
              type="button"
              size="sm"
              variant="secondary"
              onClick={handleDecode}
            >
              Decode from Base64
            </Button>
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() => {
                setText("");
                setError(null);
              }}
            >
              Clear
            </Button>
          </div>

          {error && (
            <p className="rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-xs text-destructive">
              {error}
            </p>
          )}

          <Textarea
            rows={6}
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              setError(null);
            }}
            className="font-mono text-xs"
          />
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="base64-encoder"
        title="How to Encode & Decode Base64 Strings"
        steps={[
          "Paste plain text or a Base64-encoded string into the editor.",
          "Click Encode to Base64 or Decode from Base64.",
          "Click Copy to paste the result into your code or API request.",
        ]}
        faqs={[
          {
            question: "Does this support Unicode / Gujarati / Hindi text?",
            answer:
              "Yes, it uses UTF-8 TextEncoder and TextDecoder so all Unicode characters encode and decode safely.",
          },
          {
            question: "Is my data sent anywhere?",
            answer:
              "No, encoding and decoding run 100% locally in your browser.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/url-encoder", label: "URL Encoder & Slug" },
          { href: "/tools/ascii-converter", label: "ASCII & Binary Text" },
          { href: "/tools/json-formatter", label: "JSON Formatter" },
        ]}
      />
    </div>
  );
}
