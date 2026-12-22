"use client";

import { useState } from "react";
import { Check, Copy, Link2 } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";

export default function UrlEncoderPage() {
  const [text, setText] = useState(
    "https://example.com/search?q=college exam notes 2026&lang=en"
  );
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  function encode() {
    setError(null);
    setText((prev) => encodeURIComponent(prev));
  }

  function decode() {
    try {
      setError(null);
      setText((prev) => decodeURIComponent(prev));
    } catch {
      setError("Invalid percent-encoded URL string.");
    }
  }

  function toSlug() {
    setError(null);
    setText((prev) =>
      prev
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9\s-]/g, "")
        .replace(/\s+/g, "-")
        .replace(/-+/g, "-")
    );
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
          URL Encoder / Decoder &amp; Slug Maker
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Encode or decode URL query parameters and convert titles into clean
          lowercase URL slugs locally in your browser.
        </p>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0">
          <CardTitle className="flex items-center gap-2 text-base">
            <Link2 className="h-4 w-4 text-primary" />
            URL / Text Input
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
            <Button type="button" size="sm" onClick={encode}>
              URL Encode
            </Button>
            <Button type="button" size="sm" variant="secondary" onClick={decode}>
              URL Decode
            </Button>
            <Button type="button" size="sm" variant="outline" onClick={toSlug}>
              Convert to URL Slug
            </Button>
          </div>

          {error && (
            <p className="rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-xs text-destructive">
              {error}
            </p>
          )}

          <Textarea
            rows={5}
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
        toolId="url-encoder"
        title="How to Encode, Decode & Create URL Slugs"
        steps={[
          "Paste a URL, query parameter, or article title.",
          "Click URL Encode (%20), URL Decode, or Convert to URL Slug.",
          "Click Copy to use the result in your web project or API.",
        ]}
        faqs={[
          {
            question: "What is URL encoding used for?",
            answer:
              "It replaces spaces and special characters with %XX sequences so URLs and API query strings work safely.",
          },
          {
            question: "What is a URL slug?",
            answer:
              "A clean, lowercase, hyphen-separated string (e.g. college-exam-notes-2026) used in web page URLs.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/qr-generator", label: "QR Code Generator" },
          { href: "/tools/json-formatter", label: "JSON Formatter" },
          { href: "/tools/regex-tester", label: "Regex Tester" },
        ]}
      />
    </div>
  );
}
