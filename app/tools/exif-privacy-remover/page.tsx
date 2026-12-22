"use client";

import { useState } from "react";
import { Download, ShieldCheck, Upload } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ExifPrivacyRemoverPage() {
  const [file, setFile] = useState<File | null>(null);
  const [dimensions, setDimensions] = useState<string>("");
  const [cleanUrl, setCleanUrl] = useState<string | null>(null);
  const [cleanSizeKb, setCleanSizeKb] = useState<number>(0);
  const [processing, setProcessing] = useState(false);

  async function handleFile(f: File | null) {
    setFile(f);
    if (cleanUrl) URL.revokeObjectURL(cleanUrl);
    setCleanUrl(null);
    setDimensions("");
    if (!f) return;

    setProcessing(true);
    try {
      const img = new Image();
      const src = URL.createObjectURL(f);
      await new Promise<void>((resolve, reject) => {
        img.onload = () => resolve();
        img.onerror = () => reject(new Error("Could not load image."));
        img.src = src;
      });

      const canvas = document.createElement("canvas");
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      ctx.drawImage(img, 0, 0);
      URL.revokeObjectURL(src);
      setDimensions(`${img.naturalWidth} × ${img.naturalHeight} px`);

      const blob = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob(resolve, "image/jpeg", 0.94)
      );
      if (blob) {
        setCleanUrl(URL.createObjectURL(blob));
        setCleanSizeKb(Math.round(blob.size / 1024));
      }
    } finally {
      setProcessing(false);
    }
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Photo EXIF &amp; GPS Location Privacy Remover
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Remove hidden EXIF metadata (GPS location, phone model, timestamp)
          from your photos by re-encoding cleanly inside your browser.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <ShieldCheck className="h-4 w-4 text-primary" />
            Upload Photo to Strip Metadata
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-border bg-muted/30 p-6 text-center transition hover:border-primary/60 hover:bg-muted/50">
            <Upload className="mb-2 h-7 w-7 text-primary" />
            <span className="text-sm font-semibold text-foreground">
              {file ? file.name : "Click to select JPG, PNG, or WebP photo"}
            </span>
            <span className="mt-1 text-xs text-muted-foreground">
              100% private — your photo never leaves your device
            </span>
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => handleFile(e.target.files?.[0] || null)}
            />
          </label>

          {processing && (
            <p className="text-sm font-medium text-primary">
              Stripping EXIF &amp; GPS metadata...
            </p>
          )}

          {cleanUrl && file && (
            <div className="flex flex-col justify-between gap-4 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 sm:flex-row sm:items-center">
              <div className="space-y-0.5 text-sm">
                <div className="font-bold text-emerald-700 dark:text-emerald-300">
                  Metadata Removed Successfully
                </div>
                <div className="text-xs text-muted-foreground">
                  {dimensions} • Original: {Math.round(file.size / 1024)} KB → Clean
                  JPG: {cleanSizeKb} KB
                </div>
              </div>
              <Button asChild size="lg">
                <a href={cleanUrl} download="clean-no-exif.jpg">
                  <Download className="h-4 w-4" />
                  Download Clean JPG
                </a>
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="exif-privacy-remover"
        title="How to Remove EXIF & GPS Metadata from Photos"
        steps={[
          "Select any photo taken from your phone or camera.",
          "Your browser automatically redraws the pixels onto a fresh HTML5 Canvas, removing all EXIF, GPS coordinates, and device tags.",
          "Click Download Clean JPG for a privacy-safe photo.",
        ]}
        faqs={[
          {
            question: "What personal info is hidden inside phone photos?",
            answer:
              "Smartphone photos often store exact GPS latitude/longitude, camera model, and date/time in EXIF headers.",
          },
          {
            question: "Does this reduce image dimensions?",
            answer:
              "No, it preserves the exact original pixel width and height.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/self-attest-pdf", label: "Self-Attested & Watermark" },
          { href: "/tools/kb-compressor", label: "Exact KB Compressor" },
          { href: "/tools/photo-resizer", label: "Photo & Sign Resizer" },
        ]}
      />
    </div>
  );
}
