"use client";

import { useCallback, useEffect, useState } from "react";
import { Calendar, Download, Upload } from "lucide-react";
import {
  compressCanvasToTargetKb,
  CropArea,
  formatBytes,
  loadImageFromFile,
  ProcessedImageResult,
  renderCroppedCanvas,
} from "@/lib/imageUtils";
import { ImageCropper } from "@/components/tools/ImageCropper";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";

export default function DateOnPhotoPage() {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [cropArea, setCropArea] = useState<CropArea | null>(null);
  const [candidateName, setCandidateName] = useState("RAHUL PATEL");
  const [photoDate, setPhotoDate] = useState("2026-01-01");
  const [targetKb, setTargetKb] = useState(40);
  const [result, setResult] = useState<ProcessedImageResult | null>(null);
  const [loading, setLoading] = useState(false);

  const handleCropChange = useCallback((crop: CropArea) => {
    setCropArea(crop);
  }, []);

  useEffect(() => {
    setPhotoDate(new Date().toISOString().slice(0, 10));
  }, []);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
      if (result?.url) URL.revokeObjectURL(result.url);
    };
  }, [previewUrl, result?.url]);

  function formatDisplayDate(iso: string) {
    if (!iso) return "";
    const [y, m, d] = iso.split("-");
    return `${d}-${m}-${y}`;
  }

  async function handleGenerate() {
    if (!file) return;
    setLoading(true);
    try {
      const img = await loadImageFromFile(file);
      const outW = 350;
      const outH = 450;
      const stripH = 74;

      const canvas = document.createElement("canvas");
      canvas.width = outW;
      canvas.height = outH;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Canvas unavailable");

      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, outW, outH);

      // Draw photo in top area using user crop if available
      const photoAreaH = outH - stripH;
      if (cropArea) {
        const cropped = renderCroppedCanvas(img, cropArea, outW, photoAreaH);
        ctx.drawImage(cropped, 0, 0);
      } else {
        const imgRatio = img.naturalWidth / img.naturalHeight;
        const areaRatio = outW / photoAreaH;
        let drawW = outW;
        let drawH = photoAreaH;
        let ox = 0;
        let oy = 0;
        if (imgRatio > areaRatio) {
          drawH = photoAreaH;
          drawW = photoAreaH * imgRatio;
          ox = (outW - drawW) / 2;
        } else {
          drawW = outW;
          drawH = outW / imgRatio;
          oy = (photoAreaH - drawH) / 2;
        }
        ctx.save();
        ctx.beginPath();
        ctx.rect(0, 0, outW, photoAreaH);
        ctx.clip();
        ctx.drawImage(img, ox, oy, drawW, drawH);
        ctx.restore();
      }

      // White strip at bottom
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, photoAreaH, outW, stripH);

      ctx.strokeStyle = "#0f172a";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, photoAreaH);
      ctx.lineTo(outW, photoAreaH);
      ctx.stroke();

      ctx.fillStyle = "#0f172a";
      ctx.textAlign = "center";
      ctx.font = "bold 20px Arial, sans-serif";
      ctx.fillText(candidateName.trim().toUpperCase(), outW / 2, photoAreaH + 30, outW - 20);

      ctx.font = "bold 18px Arial, sans-serif";
      ctx.fillText(
        `DOP: ${formatDisplayDate(photoDate)}`,
        outW / 2,
        photoAreaH + 58,
        outW - 20
      );

      const processed = await compressCanvasToTargetKb(canvas, targetKb, "image/jpeg");
      setResult((prev) => {
        if (prev?.url) URL.revokeObjectURL(prev.url);
        return processed;
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
          Name & Date on Photo (DOP) Maker
        </h1>
        <p className="mt-1.5 text-sm text-slate-600">
          Add a crisp white bottom strip with your Name and Date of Photo (DOP) for SSC,
          Railway, and state government exam forms.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 px-4 py-6 text-center hover:border-indigo-400">
            <Upload className="h-7 w-7 text-indigo-600" />
            <span className="mt-2 text-sm font-semibold text-slate-800">
              {file ? file.name : "Upload Passport Photo"}
            </span>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                const f = e.target.files?.[0] ?? null;
                if (previewUrl) URL.revokeObjectURL(previewUrl);
                setFile(f);
                setPreviewUrl(f ? URL.createObjectURL(f) : null);
                setResult(null);
              }}
              className="hidden"
            />
          </label>

          {previewUrl && (
            <ImageCropper
              imageUrl={previewUrl}
              aspectRatio={350 / (450 - 74)}
              onCropChange={handleCropChange}
            />
          )}

          <div>
            <label className="block text-xs font-semibold text-slate-700">
              Candidate Name
            </label>
            <input
              type="text"
              value={candidateName}
              onChange={(e) => setCandidateName(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-medium"
              placeholder="e.g. RAHUL PATEL"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700">
                Date of Photo (DOP)
              </label>
              <input
                type="date"
                value={photoDate}
                onChange={(e) => setPhotoDate(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-medium"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700">
                Max Size (KB)
              </label>
              <input
                type="number"
                min={10}
                max={300}
                value={targetKb}
                onChange={(e) => setTargetKb(Number(e.target.value) || 40)}
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-medium"
              />
            </div>
          </div>

          <button
            type="button"
            onClick={handleGenerate}
            disabled={!file || loading}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-bold text-white hover:bg-indigo-700 disabled:opacity-50"
          >
            <Calendar className="h-4 w-4" />
            {loading ? "Generating..." : "Generate DOP Photo"}
          </button>
        </div>

        <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          {result ? (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={result.url}
                alt="DOP Photo Preview"
                className="max-h-72 rounded-lg border border-slate-300 shadow-sm"
              />
              <p className="mt-3 text-xs font-semibold text-slate-600">
                {result.width} × {result.height} px • {formatBytes(result.sizeBytes)}
              </p>
              <a
                href={result.url}
                download={`dop-photo-${targetKb}kb.jpg`}
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-bold text-white hover:bg-emerald-700"
              >
                <Download className="h-4 w-4" />
                Download DOP Photo
              </a>
            </>
          ) : (
            <p className="text-center text-xs text-slate-400">
              Upload your photo and click Generate to preview Name + DOP strip.
            </p>
          )}
        </div>
      </div>

      <AdSlot variant="banner" />

      <SeoContentSection
        title="How to Add Name & Date of Photo (DOP) for SSC & Railway Exams"
        steps={[
          "Upload your passport photo (plain light background recommended).",
          "Enter your Full Name in capital letters and select the Date of Photo (DOP).",
          "Set your target file size (default 40 KB works for SSC 20–50 KB limit).",
          "Click 'Generate DOP Photo' and download the ready-to-upload JPG.",
        ]}
        faqs={[
          {
            question: "Why do SSC and Railway forms ask for Date on Photo (DOP)?",
            answer:
              "Many notifications require a recent photo with the candidate's name and the date the photo was taken printed clearly on a white strip at the bottom.",
          },
          {
            question: "What is the output size of the generated DOP photo?",
            answer:
              "The output is 350×450 px JPG compressed under your chosen KB limit (40 KB by default, ideal for SSC's 20–50 KB rule).",
          },
        ]}
        relatedLinks={[
          { href: "/presets/ssc-photo-resizer", label: "SSC Photo Resizer" },
          { href: "/presets/ssc-signature-resizer", label: "SSC Signature Resizer" },
          { href: "/tools/photo-resizer", label: "All Exam Presets" },
        ]}
      />
    </div>
  );
}
