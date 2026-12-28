"use client";

import { useMemo, useState } from "react";
import { Check, Copy, FileCode, Printer } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderMarkdownSafe(md: string): string {
  const lines = md.replace(/\r\n/g, "\n").split("\n");
  const out: string[] = [];
  let inList = false;

  const formatInline = (text: string) =>
    escapeHtml(text)
      .replace(/`([^`]+)`/g, '<code class="rounded bg-muted px-1 py-0.5 font-mono text-xs text-foreground print:bg-slate-100 print:text-slate-900">$1</code>')
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
      .replace(/\*([^*]+)\*/g, "<em>$1</em>");

  for (const raw of lines) {
    const line = raw.trimEnd();
    if (line.startsWith("- ") || line.startsWith("* ")) {
      if (!inList) {
        out.push('<ul class="my-2 list-disc space-y-1 pl-5">');
        inList = true;
      }
      out.push(`<li>${formatInline(line.slice(2))}</li>`);
      continue;
    }

    if (inList) {
      out.push("</ul>");
      inList = false;
    }

    if (line.startsWith("### ")) {
      out.push(`<h3 class="mt-4 mb-1 text-base font-bold">${formatInline(line.slice(4))}</h3>`);
    } else if (line.startsWith("## ")) {
      out.push(`<h2 class="mt-5 mb-1.5 text-lg font-bold border-b pb-1">${formatInline(line.slice(3))}</h2>`);
    } else if (line.startsWith("# ")) {
      out.push(`<div class="mb-2 text-2xl font-extrabold" role="heading" aria-level="1">${formatInline(line.slice(2))}</div>`);
    } else if (line.startsWith("> ")) {
      out.push(
        `<blockquote class="my-2 border-l-4 border-border pl-3 italic text-muted-foreground print:border-slate-400 print:text-slate-600">${formatInline(
          line.slice(2)
        )}</blockquote>`
      );
    } else if (line.trim() === "") {
      out.push('<div class="h-2"></div>');
    } else {
      out.push(`<p class="my-1 leading-relaxed">${formatInline(line)}</p>`);
    }
  }
  if (inList) out.push("</ul>");
  return out.join("\n");
}

export default function MarkdownNotesPage() {
  const [markdown, setMarkdown] = useState(
    `# Unit 1: Data Structures Notes\n\n## Key Topics\n- **Arrays & Linked Lists**: Dynamic vs contiguous memory\n- **Stacks & Queues**: *LIFO* and *FIFO* order\n- \`Binary Search\` runs in **O(log n)** time\n\n> Tip: Revise time complexities before viva!`
  );
  const [copied, setCopied] = useState(false);

  const htmlOutput = useMemo(() => renderMarkdownSafe(markdown), [markdown]);

  async function copyHtml() {
    await navigator.clipboard.writeText(htmlOutput);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-8">
      <div className="no-print flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Markdown Notes to Clean PDF &amp; HTML
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Write Markdown study notes or project READMEs with live preview — copy
            HTML or print cleanly as PDF.
          </p>
        </div>
        <div className="flex gap-2">
          <Button type="button" variant="outline" onClick={copyHtml}>
            {copied ? (
              <>
                <Check className="h-4 w-4" />
                Copied HTML
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                Copy HTML
              </>
            )}
          </Button>
          <Button type="button" onClick={() => window.print()}>
            <Printer className="h-4 w-4" />
            Print / Save as PDF
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="no-print">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <FileCode className="h-4 w-4 text-primary" />
              Markdown Editor
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Textarea
              rows={16}
              value={markdown}
              onChange={(e) => setMarkdown(e.target.value)}
              className="font-mono text-xs leading-relaxed"
            />
          </CardContent>
        </Card>

        <div className="rounded-xl border border-border bg-card p-6 text-foreground shadow-sm print:border-0 print:bg-white print:p-0 print:text-slate-900 print:shadow-none">
          <div
            className="text-sm"
            dangerouslySetInnerHTML={{ __html: htmlOutput }}
          />
        </div>
      </div>

      <div className="no-print space-y-6">
        <AdSlot variant="banner" />
        <SeoContentSection
          toolId="markdown-notes"
          title="How to Convert Markdown Notes to PDF or HTML"
          steps={[
            "Write or paste your Markdown notes (# Headings, **Bold**, *Italic*, - Lists, `Code`).",
            "See the formatted document live on the right.",
            "Click Print / Save as PDF for clean printable notes or Copy HTML.",
          ]}
          faqs={[
            {
              question: "Is my Markdown text uploaded to any server?",
              answer:
                "No, rendering happens 100% locally in your browser.",
            },
            {
              question: "Can I use this for GitHub README.md previews?",
              answer:
                "Yes, paste your README.md content to preview headings, lists, and code snippets.",
            },
          ]}
          relatedLinks={[
            { href: "/tools/text-formatter", label: "Text Case Formatter" },
            { href: "/tools/pdf-to-text", label: "PDF to Text Extractor" },
            { href: "/tools/front-page-maker", label: "Assignment Front Page" },
          ]}
        />
      </div>
    </div>
  );
}
