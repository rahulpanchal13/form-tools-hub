"use client";

import { useState } from "react";
import { FileText, Upload, Copy, Check, Download } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";

export default function PdfToTextPage() {
  const [fileName, setFileName] = useState<string>("");
  const [extracted, setExtracted] = useState<string>("");
  const [pageCount, setPageCount] = useState<number>(0);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleFile(file: File | null) {
    if (!file) return;
    setFileName(file.name);
    setExtracted("");
    setError(null);
    setLoading(true);

    try {
      const bytes = new Uint8Array(await file.arrayBuffer());
      const pdfjsLib = await import("pdfjs-dist");
      pdfjsLib.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";
      const pdf = await pdfjsLib.getDocument({ data: bytes.slice(0) }).promise;
      setPageCount(pdf.numPages);

      const chunks: string[] = [];
      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const content = await page.getTextContent();
        const text = content.items
          .map((item) => ("str" in item ? item.str : ""))
          .join(" ")
          .replace(/\s+/g, " ")
          .trim();
        chunks.push(`--- Page ${i} ---\n${text}`);
      }

      setExtracted(chunks.join("\n\n"));
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Could not extract text. Make sure the PDF is not password-protected."
      );
    } finally {
      setLoading(false);
    }
  }

  async function copyAll() {
    if (!extracted) return;
    await navigator.clipboard.writeText(extracted);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  function downloadTxt() {
    if (!extracted) return;
    const blob = new Blob([extracted], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = (fileName.replace(/\.pdf$/i, "") || "extracted") + ".txt";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          PDF to Text Extractor (Copy Notes from PDF)
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Extract clean text from syllabus PDFs, study notes, or project documents
          locally in your browser — copy or download as `.txt` in 1 click.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-primary" />
            Upload PDF to Extract Text
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-border bg-muted/30 p-6 text-center transition hover:border-primary/60 hover:bg-muted/50">
            <Upload className="mb-2 h-7 w-7 text-primary" />
            <span className="text-sm font-semibold text-foreground">
              {fileName
                ? `${fileName}${pageCount ? ` (${pageCount} pages)` : ""}`
                : "Click to select a PDF file"}
            </span>
            <span className="mt-1 text-xs text-muted-foreground">
              100% private — processed locally using pdfjs-dist
            </span>
            <input
              type="file"
              accept="application/pdf"
              className="hidden"
              onChange={(e) => handleFile(e.target.files?.[0] || null)}
            />
          </label>

          {loading && (
            <p className="text-sm font-medium text-primary">
              Extracting text from PDF pages...
            </p>
          )}

          {error && (
            <p className="rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">
              {error}
            </p>
          )}

          {extracted && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold text-muted-foreground">
                  Extracted Text ({extracted.length.toLocaleString()} characters)
                </span>
                <div className="flex gap-2">
                  <Button type="button" size="sm" onClick={copyAll}>
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy All Text
                      </>
                    )}
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="secondary"
                    onClick={downloadTxt}
                  >
                    <Download className="h-3.5 w-3.5" />
                    Download .TXT
                  </Button>
                </div>
              </div>

              <Textarea
                rows={12}
                value={extracted}
                onChange={(e) => setExtracted(e.target.value)}
                className="font-mono text-xs leading-relaxed"
              />
            </div>
          )}
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="pdf-to-text"
        title="How to Extract and Copy Text from a PDF"
        steps={[
          "Upload any text-based PDF (syllabus, lecture notes, e-book, or assignment).",
          "Wait 1–2 seconds while your browser extracts text from every page locally.",
          "Click Copy All Text or Download .TXT to save your notes.",
        ]}
        faqs={[
          {
            question: "Does this work on scanned image PDFs?",
            answer:
              "This tool extracts selectable text layers from digital PDFs. If a PDF is purely a camera photo without text, it will appear blank.",
          },
          {
            question: "Are my PDF files uploaded anywhere?",
            answer:
              "No, extraction runs 100% inside your own browser with zero server uploads.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/word-counter", label: "Word & Essay Counter" },
          { href: "/tools/pdf-merger", label: "PDF Merger" },
          { href: "/tools/pdf-splitter", label: "PDF Splitter" },
        ]}
      />
    </div>
  );
}
