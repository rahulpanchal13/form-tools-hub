"use client";

import { useMemo, useState } from "react";
import { GitCompare } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface DiffLine {
  type: "same" | "added" | "removed";
  text: string;
}

export default function TextDiffPage() {
  const [original, setOriginal] = useState(
    "Line 1: Introduction to DBMS\nLine 2: SQL uses tables\nLine 3: Primary key is unique"
  );
  const [modified, setModified] = useState(
    "Line 1: Introduction to DBMS\nLine 2: SQL uses relational tables\nLine 3: Primary key is unique\nLine 4: Foreign key links tables"
  );

  const diff = useMemo(() => {
    const a = original.replace(/\r\n/g, "\n").split("\n");
    const b = modified.replace(/\r\n/g, "\n").split("\n");
    const maxLen = Math.max(a.length, b.length);
    const lines: DiffLine[] = [];
    let added = 0;
    let removed = 0;
    let same = 0;

    for (let i = 0; i < maxLen; i++) {
      const la = a[i];
      const lb = b[i];
      if (la === lb && la !== undefined) {
        lines.push({ type: "same", text: la });
        same++;
      } else {
        if (la !== undefined) {
          lines.push({ type: "removed", text: la });
          removed++;
        }
        if (lb !== undefined) {
          lines.push({ type: "added", text: lb });
          added++;
        }
      }
    }

    return { lines, added, removed, same };
  }, [original, modified]);

  return (
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Text &amp; Code Compare (Diff Checker)
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Compare two versions of an assignment, essay, or code snippet side by
          side to spot added, removed, and matching lines instantly.
        </p>
      </div>

      <Card>
        <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-2 space-y-0">
          <CardTitle className="flex items-center gap-2 text-base">
            <GitCompare className="h-4 w-4 text-primary" />
            Compare Inputs
          </CardTitle>
          <div className="flex gap-2">
            <Badge variant="secondary">Same: {diff.same}</Badge>
            <Badge variant="default">+{diff.added} Added</Badge>
            <Badge variant="destructive">−{diff.removed} Removed</Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-1.5">
              <Label>Original Text</Label>
              <Textarea
                rows={7}
                value={original}
                onChange={(e) => setOriginal(e.target.value)}
                className="font-mono text-xs"
              />
            </div>
            <div className="space-y-1.5">
              <Label>Modified Text</Label>
              <Textarea
                rows={7}
                value={modified}
                onChange={(e) => setModified(e.target.value)}
                className="font-mono text-xs"
              />
            </div>
          </div>

          <div className="space-y-1 rounded-lg border border-border bg-muted/20 p-3 font-mono text-xs">
            {diff.lines.map((line, idx) => (
              <div
                key={idx}
                className={`rounded px-2 py-0.5 ${
                  line.type === "added"
                    ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                    : line.type === "removed"
                    ? "bg-destructive/15 text-destructive"
                    : "text-muted-foreground"
                }`}
              >
                <span className="mr-2 font-bold">
                  {line.type === "added" ? "+" : line.type === "removed" ? "−" : " "}
                </span>
                {line.text || " "}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="text-diff"
        title="How to Compare Two Texts or Code Snippets"
        steps={[
          "Paste the Original version on the left and the Modified version on the right.",
          "View line-by-line differences highlighted in green (+) and red (−).",
          "Check the summary badges for exact Same, Added, and Removed line counts.",
        ]}
        faqs={[
          {
            question: "Is my code or essay uploaded to a server?",
            answer:
              "No, comparison runs 100% locally inside your browser.",
          },
          {
            question: "Can I compare JSON, SQL, or Java/Python code?",
            answer: "Yes, any plain text or programming code works cleanly.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/readability-checker", label: "Essay Readability" },
          { href: "/tools/text-formatter", label: "Text Case Formatter" },
          { href: "/tools/json-formatter", label: "JSON Formatter" },
        ]}
      />
    </div>
  );
}
