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
import { getPresetBySlug } from "@/lib/presets";
import { ImageCropper } from "@/components/tools/ImageCropper";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function DateOnPhotoPage() {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [cropArea, setCropArea] = useState<CropArea | null>(null);
  const [candidateName, setCandidateName] = useState("XYZ");
  const [photoDate, setPhotoDate] = useState("2026-01-01");
  const sscPhotoPreset = getPresetBySlug("ssc-photo-resizer");
  const [targetKb, setTargetKb] = useState(sscPhotoPreset?.targetKb ?? 42);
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

      const processed = await compressCanvasToTargetKb(
        canvas,
        targetKb,
        "image/jpeg",
        sscPhotoPreset?.minKb
      );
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
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Name & Date on Photo (DOP) Maker
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Add a crisp white bottom strip with your Name and Date of Photo (DOP) for SSC,
          Railway, and state government exam forms.
        </p>
        {sscPhotoPreset?.warning && (
          <div className="mt-3 rounded-lg border border-amber-500/40 bg-amber-500/10 px-3 py-2 text-xs font-medium text-amber-800 dark:text-amber-300">
            {sscPhotoPreset.warning}
          </div>
        )}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardContent className="space-y-4 p-5">
            <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-border bg-muted/40 px-4 py-6 text-center transition hover:border-primary hover:bg-muted/70">
              <Upload className="h-7 w-7 text-primary" />
              <span className="mt-2 text-sm font-semibold text-foreground">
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

            <div className="space-y-1.5">
              <Label>Candidate Name</Label>
              <Input
                type="text"
                value={candidateName}
                onChange={(e) => setCandidateName(e.target.value)}
                placeholder="e.g. XYZ"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label>Date of Photo (DOP)</Label>
                <Input
                  type="date"
                  value={photoDate}
                  onChange={(e) => setPhotoDate(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label>Max Size (KB)</Label>
                <Input
                  type="number"
                  min={10}
                  max={300}
                  value={targetKb}
                  onChange={(e) => setTargetKb(Number(e.target.value) || 40)}
                />
              </div>
            </div>

            <Button
              type="button"
              size="lg"
              onClick={handleGenerate}
              disabled={!file || loading}
              className="w-full"
            >
              <Calendar className="h-4 w-4" />
              {loading ? "Generating..." : "Generate DOP Photo"}
            </Button>
          </CardContent>
        </Card>

        <Card className="flex flex-col items-center justify-center p-5">
          {result ? (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={result.url}
                alt="DOP Photo Preview"
                className="max-h-72 rounded-lg border border-border bg-white shadow-sm"
              />
              <p className="mt-3 text-xs font-semibold text-muted-foreground">
                {result.width} × {result.height} px • {formatBytes(result.sizeBytes)}
              </p>
              <Button variant="success" size="lg" className="mt-4 w-full" asChild>
                <a href={result.url} download={`dop-photo-${targetKb}kb.jpg`}>
                  <Download className="h-4 w-4" />
                  Download DOP Photo
                </a>
              </Button>
            </>
          ) : (
            <p className="text-center text-xs text-muted-foreground">
              Upload your photo and click Generate to preview Name + DOP strip.
            </p>
          )}
        </Card>
      </div>

      <AdSlot variant="banner" />

      <SeoContentSection
        toolId="date-on-photo"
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
