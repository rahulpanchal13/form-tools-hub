"use client";

import { useEffect, useState } from "react";
import { PDFDocument } from "pdf-lib";
import { ArrowDown, ArrowUp, Download, FilePlus2, Layers, Trash2 } from "lucide-react";
import { formatBytes } from "@/lib/imageUtils";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";

export default function PdfMergerPage() {
  const [files, setFiles] = useState<File[]>([]);
  const [mergedUrl, setMergedUrl] = useState<string | null>(null);
  const [mergedSize, setMergedSize] = useState<number>(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (mergedUrl) URL.revokeObjectURL(mergedUrl);
    };
  }, [mergedUrl]);

  function handleAddFiles(e: React.ChangeEvent<HTMLInputElement>) {
    const selected = Array.from(e.target.files ?? []);
    if (!selected.length) return;
    setFiles((prev) => [...prev, ...selected]);
    setMergedUrl(null);
    setError(null);
    e.target.value = "";
  }

  function moveFile(index: number, direction: -1 | 1) {
    const next = [...files];
    const target = index + direction;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    setFiles(next);
    setMergedUrl(null);
  }

  function removeFile(index: number) {
    setFiles((prev) => prev.filter((_, i) => i !== index));
    setMergedUrl(null);
  }

  async function handleMerge() {
    if (files.length < 2) {
      setError("Please select at least 2 PDF files to merge.");
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const MAX_PDF_BYTES = 30 * 1024 * 1024; // 30 MB per PDF safety limit
      const mergedPdf = await PDFDocument.create();
      for (const file of files) {
        if (file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) {
          throw new Error(`"${file.name}" is not a valid PDF file.`);
        }
        if (file.size > MAX_PDF_BYTES) {
          throw new Error(`"${file.name}" exceeds the 30 MB safety limit.`);
        }
        const bytes = await file.arrayBuffer();
        const pdf = await PDFDocument.load(bytes);
        const copiedPages = await mergedPdf.copyPages(pdf, pdf.getPageIndices());
        copiedPages.forEach((page) => mergedPdf.addPage(page));
      }
      const outBytes = await mergedPdf.save();
      const blob = new Blob([new Uint8Array(outBytes)], { type: "application/pdf" });
      if (mergedUrl) URL.revokeObjectURL(mergedUrl);
      setMergedUrl(URL.createObjectURL(blob));
      setMergedSize(blob.size);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to merge PDFs. Ensure files are not password-protected."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
          PDF Merger & Page Reorder
        </h1>
        <p className="mt-1.5 text-sm text-slate-600">
          Combine Marksheets, Caste Certificate, LC, and Aadhar into one single PDF for
          govt portals. 100% private in your browser.
        </p>
      </div>

      <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 px-4 py-8 text-center hover:border-indigo-400">
          <FilePlus2 className="h-8 w-8 text-indigo-600" />
          <span className="mt-2 text-sm font-semibold text-slate-800">
            Click to Add PDF Files (2 or more)
          </span>
          <span className="mt-1 text-xs text-slate-500">
            You can add multiple files at once or one by one
          </span>
          <input
            type="file"
            accept="application/pdf"
            multiple
            onChange={handleAddFiles}
            className="hidden"
          />
        </label>

        {files.length > 0 && (
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Selected PDFs ({files.length}) — Arrange order
            </p>
            {files.map((file, idx) => (
              <div
                key={`${file.name}-${idx}`}
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5"
              >
                <div className="min-w-0 pr-3">
                  <p className="truncate text-sm font-semibold text-slate-800">
                    {idx + 1}. {file.name}
                  </p>
                  <p className="text-xs text-slate-500">{formatBytes(file.size)}</p>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => moveFile(idx, -1)}
                    disabled={idx === 0}
                    className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 hover:bg-slate-100 disabled:opacity-40"
                    title="Move Up"
                  >
                    <ArrowUp className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveFile(idx, 1)}
                    disabled={idx === files.length - 1}
                    className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 hover:bg-slate-100 disabled:opacity-40"
                    title="Move Down"
                  >
                    <ArrowDown className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => removeFile(idx)}
                    className="rounded-lg border border-rose-200 bg-white p-1.5 text-rose-600 hover:bg-rose-50"
                    title="Remove"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {error && (
          <p className="rounded-xl bg-rose-50 px-3 py-2 text-xs text-rose-700">{error}</p>
        )}

        <button
          type="button"
          onClick={handleMerge}
          disabled={files.length < 2 || loading}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-bold text-white shadow-sm hover:bg-indigo-700 disabled:opacity-50"
        >
          <Layers className="h-4 w-4" />
          {loading ? "Merging PDFs..." : "Merge PDFs Now"}
        </button>

        {mergedUrl && (
          <div className="flex flex-col items-center justify-between gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 sm:flex-row">
            <div>
              <p className="text-sm font-bold text-emerald-900">PDF Merged Successfully!</p>
              <p className="text-xs text-emerald-700">
                Final Size: {formatBytes(mergedSize)}
              </p>
            </div>
            <a
              href={mergedUrl}
              download="merged-documents.pdf"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-emerald-700"
            >
              <Download className="h-4 w-4" />
              Download Merged PDF
            </a>
          </div>
        )}
      </div>

      <AdSlot variant="banner" />

      <SeoContentSection
        title="How to Merge Marksheets & Certificates into One PDF"
        steps={[
          "Click 'Add PDF Files' and select 2 or more PDF files (marksheets, LC, caste certificate, Aadhar).",
          "Use the Up/Down arrows to arrange the pages in the exact order required by the portal.",
          "Click 'Merge PDFs Now' — everything combines locally in your browser via pdf-lib.",
          "Download your single merged PDF file.",
        ]}
        faqs={[
          {
            question: "Are my confidential PDF documents uploaded to any server?",
            answer:
              "No. Merging runs 100% inside your browser memory, so your marksheets and certificates never leave your device.",
          },
          {
            question: "Is there any watermark or page limit?",
            answer:
              "Zero watermarks and completely free. You can merge multiple documents up to 30 MB per file.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/jpg-to-pdf", label: "JPG to A4 PDF" },
          { href: "/tools/kb-compressor", label: "KB Compressor" },
          { href: "/tools/biodata-maker", label: "Biodata PDF Maker" },
        ]}
      />
    </div>
  );
}
