"use client";

import { useEffect, useState } from "react";
import { PDFDocument } from "pdf-lib";
import { Download, Scissors, Upload } from "lucide-react";
import { formatBytes } from "@/lib/imageUtils";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function PdfSplitterPage() {
  const [file, setFile] = useState<File | null>(null);
  const [totalPages, setTotalPages] = useState<number>(0);
  const [selectedPages, setSelectedPages] = useState<number[]>([]);
  const [rangeInput, setRangeInput] = useState<string>("");
  const [outUrl, setOutUrl] = useState<string | null>(null);
  const [outSize, setOutSize] = useState<number>(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (outUrl) URL.revokeObjectURL(outUrl);
    };
  }, [outUrl]);

  async function handleFileSelect(f: File | null) {
    setFile(f);
    setOutUrl(null);
    setError(null);
    setTotalPages(0);
    setSelectedPages([]);
    setRangeInput("");
    if (!f) return;

    try {
      if (f.type !== "application/pdf" && !f.name.toLowerCase().endsWith(".pdf")) {
        throw new Error("Please select a valid PDF file.");
      }
      if (f.size > 30 * 1024 * 1024) {
        throw new Error("File exceeds 30 MB safety limit.");
      }
      const bytes = await f.arrayBuffer();
      const pdf = await PDFDocument.load(bytes);
      const count = pdf.getPageCount();
      setTotalPages(count);
      const all = Array.from({ length: count }, (_, i) => i + 1);
      setSelectedPages(all);
      setRangeInput(count > 1 ? `1-${count}` : "1");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Could not read PDF. Ensure it is not password-protected."
      );
    }
  }

  function togglePage(pageNum: number) {
    setOutUrl(null);
    setSelectedPages((prev) =>
      prev.includes(pageNum)
        ? prev.filter((p) => p !== pageNum)
        : [...prev, pageNum].sort((a, b) => a - b)
    );
  }

  function applyRange(val: string) {
    setRangeInput(val);
    setOutUrl(null);
    if (!totalPages) return;
    const picked = new Set<number>();
    const parts = val.split(",").map((s) => s.trim());
    for (const part of parts) {
      if (!part) continue;
      if (part.includes("-")) {
        const [aStr, bStr] = part.split("-");
        const a = Math.max(1, parseInt(aStr, 10) || 1);
        const b = Math.min(totalPages, parseInt(bStr, 10) || totalPages);
        for (let p = Math.min(a, b); p <= Math.max(a, b); p++) {
          if (p >= 1 && p <= totalPages) picked.add(p);
        }
      } else {
        const n = parseInt(part, 10);
        if (n >= 1 && n <= totalPages) picked.add(n);
      }
    }
    if (picked.size > 0) {
      setSelectedPages(Array.from(picked).sort((a, b) => a - b));
    }
  }

  async function handleExtract() {
    if (!file || selectedPages.length === 0) {
      setError("Please select at least 1 page to keep.");
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const bytes = await file.arrayBuffer();
      const srcPdf = await PDFDocument.load(bytes);
      const outPdf = await PDFDocument.create();
      const zeroBased = selectedPages.map((p) => p - 1);
      const copied = await outPdf.copyPages(srcPdf, zeroBased);
      copied.forEach((page) => outPdf.addPage(page));

      const saved = await outPdf.save();
      const blob = new Blob([new Uint8Array(saved)], { type: "application/pdf" });
      if (outUrl) URL.revokeObjectURL(outUrl);
      setOutUrl(URL.createObjectURL(blob));
      setOutSize(blob.size);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to split PDF.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          PDF Page Splitter &amp; Remover
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Keep only the pages you need or remove unwanted pages from any PDF right in
          your browser.
        </p>
      </div>

      <Card>
        <CardContent className="space-y-5 p-6">
          <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-border bg-muted/40 px-4 py-8 text-center transition hover:border-primary hover:bg-muted/70">
            <Upload className="h-8 w-8 text-primary" />
            <span className="mt-2 text-sm font-semibold text-foreground">
              {file ? file.name : "Upload PDF File"}
            </span>
            <span className="mt-1 text-xs text-muted-foreground">
              {totalPages > 0
                ? `${totalPages} pages • ${formatBytes(file?.size ?? 0)}`
                : "Max 30 MB • 100% Private"}
            </span>
            <input
              type="file"
              accept="application/pdf"
              onChange={(e) => handleFileSelect(e.target.files?.[0] ?? null)}
              className="hidden"
            />
          </label>

          {totalPages > 0 && (
            <div className="space-y-4">
              <div className="space-y-1.5">
                <Label>Page Range (e.g. 1-3, 5) — or click pages below</Label>
                <Input
                  value={rangeInput}
                  onChange={(e) => applyRange(e.target.value)}
                  placeholder="e.g. 1-2, 4"
                />
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between text-xs text-muted-foreground">
                  <span>
                    Selected: {selectedPages.length} of {totalPages} pages
                  </span>
                  <div className="flex gap-2">
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={() =>
                        setSelectedPages(Array.from({ length: totalPages }, (_, i) => i + 1))
                      }
                    >
                      Select All
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={() => setSelectedPages([])}
                    >
                      Clear
                    </Button>
                  </div>
                </div>

                <div className="grid grid-cols-4 gap-2 sm:grid-cols-6 md:grid-cols-8">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => {
                    const active = selectedPages.includes(p);
                    return (
                      <Button
                        key={p}
                        type="button"
                        size="sm"
                        variant={active ? "default" : "outline"}
                        onClick={() => togglePage(p)}
                      >
                        P.{p}
                      </Button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {error && <Alert variant="destructive">{error}</Alert>}

          <Button
            type="button"
            size="lg"
            onClick={handleExtract}
            disabled={!file || selectedPages.length === 0 || loading}
            className="w-full"
          >
            <Scissors className="h-4 w-4" />
            {loading
              ? "Extracting Pages..."
              : `Extract ${selectedPages.length} Selected Page(s)`}
          </Button>

          {outUrl && (
            <Alert variant="success">
              <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
                <div>
                  <p className="text-sm font-bold">
                    New PDF Ready ({selectedPages.length} pages)
                  </p>
                  <p className="text-xs opacity-80">Size: {formatBytes(outSize)}</p>
                </div>
                <Button variant="success" asChild>
                  <a href={outUrl} download="split-pages.pdf">
                    <Download className="h-4 w-4" />
                    Download PDF
                  </a>
                </Button>
              </div>
            </Alert>
          )}
        </CardContent>
      </Card>

      <AdSlot variant="banner" />

      <SeoContentSection
        toolId="pdf-splitter"
        title="How to Split or Remove Pages from a PDF Online"
        steps={[
          "Upload your PDF document (up to 30 MB).",
          "Click page numbers to keep/remove them, or type a page range like '1-3, 5'.",
          "Click 'Extract Selected Page(s)' to generate a clean new PDF.",
          "Download the extracted PDF instantly with zero watermarks.",
        ]}
        faqs={[
          {
            question: "Can I delete just 1 unwanted page from a PDF?",
            answer:
              "Yes! Upload your PDF, click the unwanted page number to deselect it, and click Extract.",
          },
          {
            question: "Are my PDFs uploaded to any server?",
            answer:
              "No. Splitting runs 100% inside your own browser using pdf-lib.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/pdf-merger", label: "PDF Merger" },
          { href: "/tools/pdf-compressor", label: "PDF Compressor" },
          { href: "/tools/jpg-to-pdf", label: "JPG to A4 PDF" },
        ]}
      />
    </div>
  );
}
