"use client";

import { useEffect, useState } from "react";
import { PDFDocument } from "pdf-lib";
import { Download, FileImage, Trash2, Upload } from "lucide-react";
import { formatBytes } from "@/lib/imageUtils";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";

async function fileToJpegBytes(file: File): Promise<{ bytes: Uint8Array; width: number; height: number }> {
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
        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
          JPG / PNG to A4 PDF Converter
        </h1>
        <p className="mt-1.5 text-sm text-slate-600">
          Turn mobile-scanned marksheets, certificates, or photos into a clean A4 PDF
          ready for upload.
        </p>
      </div>

      <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 px-4 py-8 text-center hover:border-indigo-400">
          <Upload className="h-8 w-8 text-indigo-600" />
          <span className="mt-2 text-sm font-semibold text-slate-800">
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
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2"
              >
                <span className="truncate text-sm font-medium text-slate-800">
                  Page {i + 1}: {img.name} ({formatBytes(img.size)})
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setImages((prev) => prev.filter((_, idx) => idx !== i));
                    setPdfUrl(null);
                  }}
                  className="rounded-lg p-1 text-rose-600 hover:bg-rose-50"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        )}

        <button
          type="button"
          onClick={handleConvert}
          disabled={!images.length || loading}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-bold text-white hover:bg-indigo-700 disabled:opacity-50"
        >
          <FileImage className="h-4 w-4" />
          {loading ? "Creating A4 PDF..." : "Convert to A4 PDF"}
        </button>

        {pdfUrl && (
          <div className="flex flex-col items-center justify-between gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 sm:flex-row">
            <div>
              <p className="text-sm font-bold text-emerald-900">A4 PDF Ready!</p>
              <p className="text-xs text-emerald-700">Size: {formatBytes(pdfSize)}</p>
            </div>
            <a
              href={pdfUrl}
              download="documents-a4.pdf"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-emerald-700"
            >
              <Download className="h-4 w-4" />
              Download PDF
            </a>
          </div>
        )}
      </div>

      <AdSlot variant="banner" />

      <SeoContentSection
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
