"use client";

import { useEffect, useState } from "react";
import { PDFDocument } from "pdf-lib";
import { Download, FileDown, Upload } from "lucide-react";
import { formatBytes } from "@/lib/imageUtils";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const QUICK_PDF_TARGETS = [100, 200, 300, 500, 1000];

export default function PdfCompressorPage() {
  const [file, setFile] = useState<File | null>(null);
  const [targetKb, setTargetKb] = useState<number>(200);
  const [outUrl, setOutUrl] = useState<string | null>(null);
  const [outSize, setOutSize] = useState<number>(0);
  const [pageCount, setPageCount] = useState<number>(0);
  const [progressText, setProgressText] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (outUrl) URL.revokeObjectURL(outUrl);
    };
  }, [outUrl]);

  async function buildCompressedPdf(
    pdfBytes: ArrayBuffer,
    scale: number,
    jpegQuality: number
  ): Promise<{ blob: Blob; pages: number }> {
    const pdfjsLib = await import("pdfjs-dist");
    pdfjsLib.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

    const loadingTask = pdfjsLib.getDocument({ data: pdfBytes.slice(0) });
    const srcPdf = await loadingTask.promise;
    const outPdf = await PDFDocument.create();

    for (let p = 1; p <= srcPdf.numPages; p++) {
      setProgressText(`Processing page ${p} of ${srcPdf.numPages}...`);
      const page = await srcPdf.getPage(p);
      const viewport = page.getViewport({ scale });

      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(viewport.width));
      canvas.height = Math.max(1, Math.round(viewport.height));
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Canvas unavailable");

      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      await page.render({ canvasContext: ctx, viewport, canvas }).promise;

      const jpgBlob = await new Promise<Blob>((resolve, reject) => {
        canvas.toBlob(
          (b) => (b ? resolve(b) : reject(new Error("Failed to encode page"))),
          "image/jpeg",
          jpegQuality
        );
      });

      const jpgBytes = new Uint8Array(await jpgBlob.arrayBuffer());
      const embedded = await outPdf.embedJpg(jpgBytes);
      const outPage = outPdf.addPage([viewport.width, viewport.height]);
      outPage.drawImage(embedded, {
        x: 0,
        y: 0,
        width: viewport.width,
        height: viewport.height,
      });
    }

    const saved = await outPdf.save();
    return {
      blob: new Blob([new Uint8Array(saved)], { type: "application/pdf" }),
      pages: srcPdf.numPages,
    };
  }

  async function handleCompress() {
    if (!file) return;
    setLoading(true);
    setError(null);
    setProgressText("Reading PDF...");
    try {
      if (file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) {
        throw new Error("Please select a valid PDF file.");
      }
      if (file.size > 30 * 1024 * 1024) {
        throw new Error("File exceeds 30 MB safety limit.");
      }

      const rawBytes = await file.arrayBuffer();
      const targetBytes = targetKb * 1024;

      // Try progressive compression passes until under targetBytes
      const passes: [number, number][] = [
        [1.4, 0.72],
        [1.15, 0.52],
        [0.95, 0.36],
        [0.75, 0.25],
      ];

      let bestBlob: Blob | null = null;
      let pages = 0;

      for (const [scale, quality] of passes) {
        const res = await buildCompressedPdf(rawBytes, scale, quality);
        bestBlob = res.blob;
        pages = res.pages;
        if (res.blob.size <= targetBytes) break;
      }

      if (!bestBlob) throw new Error("Compression failed.");
      if (outUrl) URL.revokeObjectURL(outUrl);
      setOutUrl(URL.createObjectURL(bestBlob));
      setOutSize(bestBlob.size);
      setPageCount(pages);
      setProgressText("");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Could not compress PDF. Ensure it is not password-protected."
      );
      setProgressText("");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Exact KB PDF Compressor
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Reduce large scanned marksheets & certificate PDFs under 100KB, 200KB, or
          500KB right inside your browser.
        </p>
      </div>

      <Card>
        <CardContent className="space-y-5 p-6">
          <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-border bg-muted/40 px-4 py-8 text-center transition hover:border-primary hover:bg-muted/70">
            <Upload className="h-8 w-8 text-primary" />
            <span className="mt-2 text-sm font-semibold text-foreground">
              {file ? file.name : "Upload PDF File to Compress"}
            </span>
            <span className="mt-1 text-xs text-muted-foreground">
              {file ? `Original Size: ${formatBytes(file.size)}` : "Max 30 MB • 100% Private"}
            </span>
            <input
              type="file"
              accept="application/pdf"
              onChange={(e) => {
                setFile(e.target.files?.[0] ?? null);
                setOutUrl(null);
                setError(null);
              }}
              className="hidden"
            />
          </label>

          <div className="space-y-2">
            <Label>Target Maximum PDF Size (KB)</Label>
            <div className="flex flex-wrap items-center gap-2">
              {QUICK_PDF_TARGETS.map((kb) => (
                <Button
                  key={kb}
                  type="button"
                  size="sm"
                  variant={targetKb === kb ? "default" : "outline"}
                  onClick={() => setTargetKb(kb)}
                >
                  ≤ {kb} KB
                </Button>
              ))}
              <Input
                type="number"
                min={30}
                max={10000}
                value={targetKb}
                onChange={(e) => setTargetKb(Number(e.target.value) || 200)}
                className="h-8 w-24 text-xs"
                aria-label="Custom PDF KB"
              />
            </div>
          </div>

          {error && <Alert variant="destructive">{error}</Alert>}

          <Button
            type="button"
            size="lg"
            onClick={handleCompress}
            disabled={!file || loading}
            className="w-full"
          >
            <FileDown className="h-4 w-4" />
            {loading ? progressText || "Compressing PDF..." : `Compress PDF to ≤ ${targetKb} KB`}
          </Button>

          {outUrl && (
            <Alert variant="success">
              <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
                <div>
                  <p className="text-sm font-bold">
                    Compressed: {formatBytes(outSize)} ({pageCount} pages)
                  </p>
                  {file && (
                    <p className="text-xs opacity-80">
                      Original: {formatBytes(file.size)}
                    </p>
                  )}
                </div>
                <Button variant="success" asChild>
                  <a href={outUrl} download={`compressed-${targetKb}kb.pdf`}>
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
        toolId="pdf-compressor"
        title="How to Compress a PDF Under 200KB or 500KB Online"
        steps={[
          "Upload your large PDF file (marksheet, certificate, or merged document).",
          "Choose a target size (100 KB, 200 KB, 300 KB, 500 KB, or custom KB).",
          "Click 'Compress PDF' — your browser optimizes each page locally.",
          "Download the reduced-size PDF ready for OJAS, GPSC, SSC, or UPSC upload.",
        ]}
        faqs={[
          {
            question: "Are my PDFs uploaded to any server during compression?",
            answer:
              "No! All PDF rendering and compression happens 100% inside your own browser.",
          },
          {
            question: "Why do govt portals ask for PDF under 200KB or 500KB?",
            answer:
              "Portals limit file sizes to save server space. Our tool shrinks heavy scanned PDFs while keeping text readable.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/pdf-merger", label: "PDF Merger" },
          { href: "/tools/jpg-to-pdf", label: "JPG to A4 PDF" },
          { href: "/tools/kb-compressor", label: "Image KB Compressor" },
        ]}
      />
    </div>
  );
}
