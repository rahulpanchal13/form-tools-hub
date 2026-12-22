"use client";

import { useState } from "react";
import { PDFDocument } from "pdf-lib";
import {
  ScanLine,
  Upload,
  Download,
  ArrowUp,
  ArrowDown,
  Trash2,
} from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";

type FilterMode = "bw" | "magic" | "grayscale" | "original";

interface PageItem {
  id: string;
  file: File;
  previewUrl: string;
}

async function processImageWithFilter(
  file: File,
  mode: FilterMode,
  contrastLevel: number
): Promise<Uint8Array> {
  const img = new Image();
  const url = URL.createObjectURL(file);
  await new Promise<void>((resolve, reject) => {
    img.onload = () => resolve();
    img.onerror = () => reject(new Error("Could not load image."));
    img.src = url;
  });

  // Cap max dimension at 1800px for crisp yet fast A4 PDF generation
  const maxDim = 1800;
  let w = img.naturalWidth;
  let h = img.naturalHeight;
  if (w > maxDim || h > maxDim) {
    const ratio = Math.min(maxDim / w, maxDim / h);
    w = Math.round(w * ratio);
    h = Math.round(h * ratio);
  }

  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas unavailable.");

  ctx.drawImage(img, 0, 0, w, h);
  URL.revokeObjectURL(url);

  if (mode !== "original") {
    const imageData = ctx.getImageData(0, 0, w, h);
    const d = imageData.data;
    const factor = (259 * (contrastLevel + 255)) / (255 * (259 - contrastLevel));

    for (let i = 0; i < d.length; i += 4) {
      const r = d[i];
      const g = d[i + 1];
      const b = d[i + 2];

      if (mode === "bw") {
        const lum = 0.299 * r + 0.587 * g + 0.114 * b;
        const boosted = Math.min(255, Math.max(0, factor * (lum - 128) + 140));
        const finalVal = boosted > 155 ? 255 : Math.max(0, boosted * 0.72);
        d[i] = finalVal;
        d[i + 1] = finalVal;
        d[i + 2] = finalVal;
      } else if (mode === "grayscale") {
        const lum = 0.299 * r + 0.587 * g + 0.114 * b;
        const boosted = Math.min(255, Math.max(0, factor * (lum - 128) + 132));
        d[i] = boosted;
        d[i + 1] = boosted;
        d[i + 2] = boosted;
      } else if (mode === "magic") {
        d[i] = Math.min(255, Math.max(0, factor * (r - 128) + 136));
        d[i + 1] = Math.min(255, Math.max(0, factor * (g - 128) + 136));
        d[i + 2] = Math.min(255, Math.max(0, factor * (b - 128) + 136));
      }
    }
    ctx.putImageData(imageData, 0, 0);
  }

  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, "image/jpeg", 0.88)
  );
  if (!blob) throw new Error("Failed to encode scanned image.");
  return new Uint8Array(await blob.arrayBuffer());
}

export default function NotesScannerPdfPage() {
  const [pages, setPages] = useState<PageItem[]>([]);
  const [filterMode, setFilterMode] = useState<FilterMode>("bw");
  const [contrast, setContrast] = useState<number>(65);
  const [processing, setProcessing] = useState(false);
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  function handleFiles(files: FileList | null) {
    if (!files) return;
    const next: PageItem[] = [];
    for (const file of Array.from(files)) {
      if (!file.type.startsWith("image/")) continue;
      next.push({
        id: `${file.name}-${Math.random().toString(36).slice(2)}`,
        file,
        previewUrl: URL.createObjectURL(file),
      });
    }
    setPages((prev) => [...prev, ...next]);
    setPdfUrl(null);
  }

  function movePage(idx: number, dir: -1 | 1) {
    const target = idx + dir;
    if (target < 0 || target >= pages.length) return;
    const copy = [...pages];
    [copy[idx], copy[target]] = [copy[target], copy[idx]];
    setPages(copy);
    setPdfUrl(null);
  }

  function removePage(idx: number) {
    URL.revokeObjectURL(pages[idx].previewUrl);
    setPages((prev) => prev.filter((_, i) => i !== idx));
    setPdfUrl(null);
  }

  async function buildScannedPdf() {
    if (pages.length === 0) return;
    setProcessing(true);
    setError(null);
    if (pdfUrl) URL.revokeObjectURL(pdfUrl);
    setPdfUrl(null);

    try {
      const pdfDoc = await PDFDocument.create();
      const pageW = 595.28; // A4 width pt
      const pageH = 841.89; // A4 height pt
      const margin = 20;

      for (const item of pages) {
        const jpgBytes = await processImageWithFilter(
          item.file,
          filterMode,
          contrast
        );
        const embedded = await pdfDoc.embedJpg(jpgBytes);
        const page = pdfDoc.addPage([pageW, pageH]);

        const availW = pageW - margin * 2;
        const availH = pageH - margin * 2;
        const scale = Math.min(availW / embedded.width, availH / embedded.height);
        const drawW = embedded.width * scale;
        const drawH = embedded.height * scale;

        page.drawImage(embedded, {
          x: (pageW - drawW) / 2,
          y: (pageH - drawH) / 2,
          width: drawW,
          height: drawH,
        });
      }

      const bytes = await pdfDoc.save();
      const blob = new Blob([new Uint8Array(bytes)], { type: "application/pdf" });
      setPdfUrl(URL.createObjectURL(blob));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create scanned PDF.");
    } finally {
      setProcessing(false);
    }
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Notebook &amp; Whiteboard Notes Scanner to Clean PDF
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Turn mobile photos of handwritten notes or whiteboards into crisp Black &amp;
          White or Magic Color A4 PDFs — 100% private, zero watermarks.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ScanLine className="h-5 w-5 text-primary" />
            Upload Note Pages &amp; Choose Scan Filter
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-border bg-muted/30 p-6 text-center transition hover:border-primary/60 hover:bg-muted/50">
            <Upload className="mb-2 h-7 w-7 text-primary" />
            <span className="text-sm font-semibold text-foreground">
              Click to add Note / Whiteboard Photos (JPG, PNG, WebP)
            </span>
            <span className="mt-1 text-xs text-muted-foreground">
              Select multiple pages at once or add one by one
            </span>
            <input
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={(e) => handleFiles(e.target.files)}
            />
          </label>

          <div className="space-y-2">
            <Label>Scan Filter Mode</Label>
            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: "bw", label: "B&W Document (Crisp)" },
                  { id: "magic", label: "Magic Color" },
                  { id: "grayscale", label: "Grayscale Clean" },
                  { id: "original", label: "Original" },
                ] as const
              ).map((m) => (
                <Button
                  key={m.id}
                  type="button"
                  size="sm"
                  variant={filterMode === m.id ? "default" : "outline"}
                  onClick={() => {
                    setFilterMode(m.id);
                    setPdfUrl(null);
                  }}
                >
                  {m.label}
                </Button>
              ))}
            </div>
          </div>

          {filterMode !== "original" && (
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <Label htmlFor="contrast-slider">Ink &amp; Paper Contrast</Label>
                <span className="font-semibold text-muted-foreground">
                  {contrast}%
                </span>
              </div>
              <input
                id="contrast-slider"
                type="range"
                min={10}
                max={120}
                value={contrast}
                onChange={(e) => {
                  setContrast(Number(e.target.value));
                  setPdfUrl(null);
                }}
                className="w-full accent-primary"
              />
            </div>
          )}

          {pages.length > 0 && (
            <div className="space-y-2">
              <Label>Selected Pages ({pages.length})</Label>
              <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
                {pages.map((p, idx) => (
                  <div
                    key={p.id}
                    className="flex items-center gap-3 rounded-lg border border-border bg-card p-2"
                  >
                    <img
                      src={p.previewUrl}
                      alt={`Page ${idx + 1}`}
                      className="h-14 w-12 rounded object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-semibold">
                        Page {idx + 1}
                      </p>
                      <p className="truncate text-[11px] text-muted-foreground">
                        {p.file.name}
                      </p>
                    </div>
                    <div className="flex flex-col gap-1">
                      <Button
                        type="button"
                        size="icon"
                        variant="ghost"
                        className="h-6 w-6"
                        disabled={idx === 0}
                        onClick={() => movePage(idx, -1)}
                        aria-label="Move up"
                      >
                        <ArrowUp className="h-3 w-3" />
                      </Button>
                      <Button
                        type="button"
                        size="icon"
                        variant="ghost"
                        className="h-6 w-6"
                        disabled={idx === pages.length - 1}
                        onClick={() => movePage(idx, 1)}
                        aria-label="Move down"
                      >
                        <ArrowDown className="h-3 w-3" />
                      </Button>
                    </div>
                    <Button
                      type="button"
                      size="icon"
                      variant="ghost"
                      className="h-7 w-7 text-muted-foreground hover:text-destructive"
                      onClick={() => removePage(idx)}
                      aria-label="Remove page"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {error && (
            <p className="rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">
              {error}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-3">
            <Button
              type="button"
              size="lg"
              disabled={pages.length === 0 || processing}
              onClick={buildScannedPdf}
            >
              {processing ? "Scanning & Building PDF..." : "Create Clean A4 PDF"}
            </Button>

            {pdfUrl && (
              <Button asChild size="lg" variant="secondary">
                <a href={pdfUrl} download="scanned-notes.pdf">
                  <Download className="h-4 w-4" />
                  Download Scanned PDF
                </a>
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="notes-scanner-pdf"
        title="How to Scan Handwritten Notes into a Clean Black & White PDF"
        steps={[
          "Upload multiple photos of your notebook pages, textbook, or classroom whiteboard.",
          "Pick B&W Document for sharp black ink on white paper, or Magic Color for highlighted notes.",
          "Reorder pages if needed, click Create Clean A4 PDF, and download immediately.",
        ]}
        faqs={[
          {
            question: "Are my notes uploaded to any server?",
            answer:
              "No, all contrast enhancement and PDF creation runs locally in your browser.",
          },
          {
            question: "Why use B&W Document mode instead of normal JPG to PDF?",
            answer:
              "B&W Document removes grey shadows from phone camera photos so your notes look clean and save printer ink.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/jpg-to-pdf", label: "JPG to A4 PDF" },
          { href: "/tools/pdf-compressor", label: "PDF Compressor" },
          { href: "/tools/front-page-maker", label: "Assignment Front Page" },
        ]}
      />
    </div>
  );
}
