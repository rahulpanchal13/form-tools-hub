"use client";

import { useEffect, useState } from "react";
import { Download, FileDown, Upload } from "lucide-react";
import { formatBytes } from "@/lib/imageUtils";
import { compressPdfToTargetKb, isPasswordProtectedPdfError } from "@/lib/pdfUtils";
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
      const res = await compressPdfToTargetKb(rawBytes, targetKb, setProgressText);

      if (outUrl) URL.revokeObjectURL(outUrl);
      setOutUrl(URL.createObjectURL(res.blob));
      setOutSize(res.blob.size);
      setPageCount(res.pages);
      setProgressText("");
    } catch (err) {
      if (isPasswordProtectedPdfError(err)) {
        setError("This PDF is password-protected. Please unlock it first.");
      } else {
        setError(
          err instanceof Error
            ? err.message
            : "Could not compress PDF. Ensure it is not password-protected."
        );
      }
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
