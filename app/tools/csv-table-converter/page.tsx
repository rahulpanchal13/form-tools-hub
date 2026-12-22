"use client";

import { useMemo, useState } from "react";
import { Check, Copy, Table2 } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

function parseRows(raw: string): string[][] {
  const lines = raw
    .replace(/\r\n/g, "\n")
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);
  return lines.map((line) => {
    const sep = line.includes("\t") ? "\t" : ",";
    return line.split(sep).map((cell) => cell.trim());
  });
}

export default function CsvTableConverterPage() {
  const [csv, setCsv] = useState(
    "Subject,Credits,Grade\nMathematics,4,AA\nData Structures,4,AB\nDBMS,3,BB"
  );
  const [outputMode, setOutputMode] = useState<"markdown" | "json">("markdown");
  const [copied, setCopied] = useState(false);

  const output = useMemo(() => {
    const rows = parseRows(csv);
    if (rows.length === 0) return "";

    if (outputMode === "markdown") {
      const headers = rows[0];
      const headerLine = `| ${headers.join(" | ")} |`;
      const sepLine = `| ${headers.map(() => "---").join(" | ")} |`;
      const bodyLines = rows
        .slice(1)
        .map((r) => `| ${headers.map((_, i) => r[i] ?? "").join(" | ")} |`);
      return [headerLine, sepLine, ...bodyLines].join("\n");
    }

    const headers = rows[0];
    const objs = rows.slice(1).map((r) => {
      const rec: Record<string, string> = {};
      headers.forEach((h, i) => {
        rec[h || `col_${i + 1}`] = r[i] ?? "";
      });
      return rec;
    });
    return JSON.stringify(objs, null, 2);
  }, [csv, outputMode]);

  async function copyOut() {
    if (!output) return;
    await navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          CSV / Excel to Markdown Table &amp; JSON Converter
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Paste CSV or Excel rows to convert into a clean Markdown Table for
          GitHub READMEs / reports or a JSON array locally.
        </p>
      </div>

      <Card>
        <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-2 space-y-0">
          <CardTitle className="flex items-center gap-2 text-base">
            <Table2 className="h-4 w-4 text-primary" />
            Input CSV &amp; Output Format
          </CardTitle>
          <div className="flex gap-2">
            <Button
              type="button"
              size="sm"
              variant={outputMode === "markdown" ? "default" : "outline"}
              onClick={() => setOutputMode("markdown")}
            >
              Markdown Table
            </Button>
            <Button
              type="button"
              size="sm"
              variant={outputMode === "json" ? "default" : "outline"}
              onClick={() => setOutputMode("json")}
            >
              JSON Array
            </Button>
          </div>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-2">
          <div className="space-y-1.5">
            <Label htmlFor="csv-in">CSV or Excel Paste (Comma / Tab)</Label>
            <Textarea
              id="csv-in"
              rows={10}
              value={csv}
              onChange={(e) => setCsv(e.target.value)}
              className="font-mono text-xs"
            />
          </div>
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <Label>Converted Output</Label>
              <Button
                type="button"
                size="sm"
                variant="ghost"
                disabled={!output}
                onClick={copyOut}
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
            <Textarea
              rows={10}
              readOnly
              value={output}
              className="bg-muted/30 font-mono text-xs"
            />
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="csv-table-converter"
        title="How to Convert CSV or Excel to Markdown Table / JSON"
        steps={[
          "Paste comma-separated (CSV) or tab-separated (copied from Excel) rows on the left.",
          "Pick Markdown Table or JSON Array format.",
          "Click Copy to paste into your README.md, project report, or code.",
        ]}
        faqs={[
          {
            question: "Does this work when copying cells directly from Excel?",
            answer:
              "Yes, Excel copies cells separated by tabs, which are automatically detected and converted.",
          },
          {
            question: "Is my table data uploaded anywhere?",
            answer:
              "No, all conversion runs locally in your browser.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/markdown-notes", label: "Markdown to PDF" },
          { href: "/tools/json-formatter", label: "JSON Formatter" },
          { href: "/tools/sql-formatter", label: "SQL Formatter" },
        ]}
      />
    </div>
  );
}
