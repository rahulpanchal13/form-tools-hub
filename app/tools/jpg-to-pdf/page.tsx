"use client";

import { useEffect, useState } from "react";
import { PDFDocument } from "pdf-lib";
import { Download, FileImage, Trash2, Upload } from "lucide-react";
import { formatBytes } from "@/lib/imageUtils";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

async function fileToJpegBytes(
  file: File
): Promise<{ bytes: Uint8Array; width: number; height: number }> {
  const bitmap = await createImageBitmap(file);
  const canvas = document.createElement("canvas");
  canvas.width = bitmap.width;
  canvas.height = bitmap.height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas unavailable");
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(bitmap, 0, 0);
  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (b) => (b ? resolve(b) : reject(new Error("Image encode failed"))),
      "image/jpeg",
      0.88
    );
  });
  return {
    bytes: new Uint8Array(await blob.arrayBuffer()),
    width: bitmap.width,
    height: bitmap.height,
  };
}

export default function JpgToPdfPage() {
  const [images, setImages] = useState<File[]>([]);
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const [pdfSize, setPdfSize] = useState<number>(0);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    return () => {
      if (pdfUrl) URL.revokeObjectURL(pdfUrl);
    };
  }, [pdfUrl]);

  async function handleConvert() {
    if (!images.length) return;
    setLoading(true);
    try {
      const pdfDoc = await PDFDocument.create();
      const A4_W = 595.28;
      const A4_H = 841.89;
      const margin = 24;

      for (const imgFile of images) {
        const { bytes } = await fileToJpegBytes(imgFile);
        const embedded = await pdfDoc.embedJpg(bytes);
        const page = pdfDoc.addPage([A4_W, A4_H]);

        const maxW = A4_W - margin * 2;
        const maxH = A4_H - margin * 2;
        const ratio = Math.min(maxW / embedded.width, maxH / embedded.height);
        const drawW = embedded.width * ratio;
        const drawH = embedded.height * ratio;

        page.drawImage(embedded, {
          x: (A4_W - drawW) / 2,
          y: (A4_H - drawH) / 2,
          width: drawW,
          height: drawH,
        });
      }

      const out = await pdfDoc.save();
      const blob = new Blob([new Uint8Array(out)], { type: "application/pdf" });
      if (pdfUrl) URL.revokeObjectURL(pdfUrl);
      setPdfUrl(URL.createObjectURL(blob));
      setPdfSize(blob.size);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          JPG / PNG to A4 PDF Converter
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Turn mobile-scanned marksheets, certificates, or photos into a clean A4 PDF
          ready for upload.
        </p>
      </div>

      <Card>
        <CardContent className="space-y-5 p-6">
          <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-border bg-muted/40 px-4 py-8 text-center transition hover:border-primary hover:bg-muted/70">
            <Upload className="h-8 w-8 text-primary" />
            <span className="mt-2 text-sm font-semibold text-foreground">
              Select One or Multiple Images (JPG, PNG, WebP)
            </span>
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={(e) => {
                const selected = Array.from(e.target.files ?? []);
                if (selected.length) {
                  setImages((prev) => [...prev, ...selected]);
                  setPdfUrl(null);
                }
                e.target.value = "";
              }}
              className="hidden"
            />
          </label>

          {images.length > 0 && (
            <div className="space-y-2">
              {images.map((img, i) => (
                <div
                  key={`${img.name}-${i}`}
                  className="flex items-center justify-between rounded-lg border border-border bg-muted/40 px-3.5 py-2"
                >
                  <span className="truncate text-sm font-medium text-foreground">
                    Page {i + 1}: {img.name} ({formatBytes(img.size)})
                  </span>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => {
                      setImages((prev) => prev.filter((_, idx) => idx !== i));
                      setPdfUrl(null);
                    }}
                    className="text-destructive hover:text-destructive"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          )}

          <Button
            type="button"
            size="lg"
            onClick={handleConvert}
            disabled={!images.length || loading}
            className="w-full"
          >
            <FileImage className="h-4 w-4" />
            {loading ? "Creating A4 PDF..." : "Convert to A4 PDF"}
          </Button>

          {pdfUrl && (
            <Alert variant="success">
              <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
                <div>
                  <p className="text-sm font-bold">A4 PDF Ready!</p>
                  <p className="text-xs opacity-80">Size: {formatBytes(pdfSize)}</p>
                </div>
                <Button variant="success" asChild>
                  <a href={pdfUrl} download="documents-a4.pdf">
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
        toolId="jpg-to-pdf"
        title="How to Convert JPG / PNG Scans into an A4 PDF"
        steps={[
          "Select one or multiple scanned document photos (JPG, PNG, or WebP).",
          "Verify the page order listed above.",
          "Click 'Convert to A4 PDF' to fit each image cleanly onto an A4 page with proper margins.",
          "Download the generated PDF file.",
        ]}
        faqs={[
          {
            question: "Does it support multiple images in a single PDF?",
            answer:
              "Yes! You can select multiple photos at once and each image becomes one neat A4 page in the final PDF.",
          },
          {
            question: "Can I merge this PDF with another existing PDF?",
            answer:
              "Yes, after downloading your A4 PDF, you can combine it with other PDFs using our PDF Merger tool.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/pdf-merger", label: "PDF Merger" },
          { href: "/tools/kb-compressor", label: "Exact KB Compressor" },
          { href: "/tools/photo-resizer", label: "Photo & Sign Resizer" },
        ]}
      />
    </div>
  );
}
