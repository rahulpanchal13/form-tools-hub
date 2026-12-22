"use client";

import { useState } from "react";
import { Type, Copy, Check, Trash2 } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";

export default function TextFormatterPage() {
  const [text, setText] = useState(
    "paste your copied pdf\nnotes or assignment\n  text   here to clean\nline breaks and formatting."
  );
  const [copied, setCopied] = useState(false);

  function cleanPdfBreaks() {
    setText((prev) =>
      prev
        .replace(/\r\n/g, "\n")
        .replace(/([^\n])\n([^\n])/g, "$1 $2")
        .replace(/[ \t]+/g, " ")
        .trim()
    );
  }

  function removeExtraSpaces() {
    setText((prev) => prev.replace(/[ \t]+/g, " ").replace(/\n{3,}/g, "\n\n").trim());
  }

  function toTitleCase() {
    setText((prev) =>
      prev.toLowerCase().replace(/\b\w/g, (ch) => ch.toUpperCase())
    );
  }

  function toSentenceCase() {
    setText((prev) =>
      prev
        .toLowerCase()
        .replace(/(^\s*\w|[.!?]\s+\w)/g, (ch) => ch.toUpperCase())
    );
  }

  async function copyResult() {
    if (!text) return;
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          PDF Copy-Paste Text Cleaner &amp; Case Formatter
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Fix broken line breaks from PDF copy-paste, remove extra spaces, or convert
          assignment text to Title Case, Sentence case, UPPERCASE, or lowercase.
        </p>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0">
          <CardTitle className="flex items-center gap-2 text-base">
            <Type className="h-4 w-4 text-primary" />
            Format &amp; Clean Text
          </CardTitle>
          <div className="flex gap-2">
            <Button type="button" size="sm" onClick={copyResult} disabled={!text}>
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Copy Text
                </>
              )}
            </Button>
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() => setText("")}
              disabled={!text}
            >
              <Trash2 className="h-3.5 w-3.5" />
              Clear
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap gap-2">
            <Button type="button" size="sm" onClick={cleanPdfBreaks}>
              Clean PDF Line Breaks
            </Button>
            <Button
              type="button"
              size="sm"
              variant="secondary"
              onClick={removeExtraSpaces}
            >
              Remove Extra Spaces
            </Button>
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() => setText((t) => t.toUpperCase())}
            >
              UPPERCASE
            </Button>
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() => setText((t) => t.toLowerCase())}
            >
              lowercase
            </Button>
            <Button type="button" size="sm" variant="outline" onClick={toTitleCase}>
              Title Case
            </Button>
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={toSentenceCase}
            >
              Sentence case
            </Button>
          </div>

          <Textarea
            rows={10}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Paste your text here..."
            className="text-sm leading-relaxed"
          />
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="text-formatter"
        title="How to Clean Copied PDF Text & Format Case"
        steps={[
          "Paste text copied from a PDF, website, or notes into the editor.",
          "Click Clean PDF Line Breaks to join broken lines into smooth paragraphs.",
          "Apply Title Case, Sentence case, UPPERCASE, or lowercase, then click Copy Text.",
        ]}
        faqs={[
          {
            question: "Why does text copied from PDF have broken lines?",
            answer:
              "PDF files store lines at fixed coordinates, so copying adds a newline at the end of every visual line. Clean PDF Line Breaks fixes this in 1 click.",
          },
          {
            question: "Is my assignment text uploaded anywhere?",
            answer:
              "No, all formatting runs locally inside your browser.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/pdf-to-text", label: "PDF to Text Extractor" },
          { href: "/tools/word-counter", label: "Word & Essay Counter" },
          { href: "/tools/citation-generator", label: "Citation Generator" },
        ]}
      />
    </div>
  );
}
