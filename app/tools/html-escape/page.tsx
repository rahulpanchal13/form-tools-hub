"use client";

import { useState } from "react";
import { Check, Code, Copy } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";

function escapeHtmlStr(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function unescapeHtmlStr(str: string): string {
  return str
    .replace(/&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&gt;/g, ">")
    .replace(/&lt;/g, "<")
    .replace(/&amp;/g, "&");
}

export default function HtmlEscapePage() {
  const [text, setText] = useState(
    '<div class="card">Hello "Student" & Welcome!</div>'
  );
  const [copied, setCopied] = useState(false);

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
          HTML &amp; XML Entity Escape / Unescape
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Safely escape or unescape HTML tags and special characters (&lt;,
          &gt;, &amp;, &quot;) locally in your browser.
        </p>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0">
          <CardTitle className="flex items-center gap-2 text-base">
            <Code className="h-4 w-4 text-primary" />
            HTML / Text Editor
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
            <Button
              type="button"
              size="sm"
              onClick={() => setText((t) => escapeHtmlStr(t))}
            >
              Escape HTML
            </Button>
            <Button
              type="button"
              size="sm"
              variant="secondary"
              onClick={() => setText((t) => unescapeHtmlStr(t))}
            >
              Unescape HTML
            </Button>
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() => setText("")}
            >
              Clear
            </Button>
          </div>

          <Textarea
            rows={7}
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="font-mono text-xs"
          />
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="html-escape"
        title="How to Escape & Unescape HTML Entities"
        steps={[
          "Paste your HTML snippet or escaped entities into the editor.",
          "Click Escape HTML to convert <, >, &, quotes into safe entities, or Unescape HTML to reverse it.",
          "Click Copy to paste directly into your HTML page or report.",
        ]}
        faqs={[
          {
            question: "Why do developers escape HTML characters?",
            answer:
              "Escaping prevents browsers from executing pasted HTML tags as live code and prevents XSS issues.",
          },
          {
            question: "Is any text sent to a server?",
            answer: "No, all conversions run locally in your browser.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/url-encoder", label: "URL Encoder & Slug" },
          { href: "/tools/base64-encoder", label: "Base64 Encoder" },
          { href: "/tools/json-formatter", label: "JSON Formatter" },
        ]}
      />
    </div>
  );
}
