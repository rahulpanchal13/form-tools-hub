"use client";

import { useEffect, useState } from "react";
import { ArrowRightLeft, Download, Upload } from "lucide-react";
import { formatBytes, loadImageFromFile } from "@/lib/imageUtils";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";

type TargetFormat = "image/jpeg" | "image/png" | "image/webp";

const FORMAT_OPTIONS: { mime: TargetFormat; label: string; ext: string }[] = [
  { mime: "image/jpeg", label: "JPG (Exam Portals)", ext: "jpg" },
  { mime: "image/png", label: "PNG (Lossless)", ext: "png" },
  { mime: "image/webp", label: "WebP (Small Size)", ext: "webp" },
];

export default function ImageConverterPage() {
  const [file, setFile] = useState<File | null>(null);
  const [format, setFormat] = useState<TargetFormat>("image/jpeg");
  const [quality, setQuality] = useState<number>(90);
  const [outUrl, setOutUrl] = useState<string | null>(null);
  const [outSize, setOutSize] = useState<number>(0);
  const [dims, setDims] = useState<{ w: number; h: number }>({ w: 0, h: 0 });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (outUrl) URL.revokeObjectURL(outUrl);
    };
  }, [outUrl]);

  const currentOpt =
    FORMAT_OPTIONS.find((f) => f.mime === format) ?? FORMAT_OPTIONS[0];

  async function handleConvert() {
    if (!file) return;
    setLoading(true);
    setError(null);
    try {
      const img = await loadImageFromFile(file);
      const canvas = document.createElement("canvas");
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Canvas unavailable");

      if (format === "image/jpeg") {
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
      ctx.drawImage(img, 0, 0);

      const blob = await new Promise<Blob>((resolve, reject) => {
        canvas.toBlob(
          (b) => (b ? resolve(b) : reject(new Error("Conversion failed"))),
          format,
          quality / 100
        );
      });

      if (outUrl) URL.revokeObjectURL(outUrl);
      setOutUrl(URL.createObjectURL(blob));
      setOutSize(blob.size);
      setDims({ w: canvas.width, h: canvas.height });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to convert image.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Image Format Converter (JPG / PNG / WebP)
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Convert PNG, WebP, or JPG images into exact JPG, PNG, or WebP format in 1
          click inside your browser.
        </p>
      </div>

      <Card>
        <CardContent className="space-y-5 p-6">
          <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-border bg-muted/40 px-4 py-8 text-center transition hover:border-primary hover:bg-muted/70">
            <Upload className="h-8 w-8 text-primary" />
            <span className="mt-2 text-sm font-semibold text-foreground">
              {file ? file.name : "Upload Any Image (PNG, WebP, JPG)"}
            </span>
            <span className="mt-1 text-xs text-muted-foreground">
              {file ? `Original: ${formatBytes(file.size)}` : "100% Private • Local conversion"}
            </span>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                setFile(e.target.files?.[0] ?? null);
                setOutUrl(null);
                setError(null);
              }}
              className="hidden"
            />
          </label>

          <div className="space-y-2">
            <Label>Convert To Format</Label>
            <div className="grid gap-2 sm:grid-cols-3">
              {FORMAT_OPTIONS.map((opt) => (
                <Button
                  key={opt.mime}
                  type="button"
                  size="sm"
                  variant={format === opt.mime ? "default" : "outline"}
                  onClick={() => setFormat(opt.mime)}
                >
                  {opt.label}
                </Button>
              ))}
            </div>
          </div>

          {format !== "image/png" && (
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <Label>Quality</Label>
                <span className="text-xs font-semibold text-muted-foreground">
                  {quality}%
                </span>
              </div>
              <input
                type="range"
                min={30}
                max={100}
                value={quality}
                onChange={(e) => setQuality(Number(e.target.value))}
                className="h-1.5 w-full cursor-pointer accent-primary"
              />
            </div>
          )}

          {error && <Alert variant="destructive">{error}</Alert>}

          <Button
            type="button"
            size="lg"
            onClick={handleConvert}
            disabled={!file || loading}
            className="w-full"
          >
            <ArrowRightLeft className="h-4 w-4" />
            {loading
              ? "Converting..."
              : `Convert to ${currentOpt.ext.toUpperCase()}`}
          </Button>

          {outUrl && (
            <Alert variant="success">
              <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
                <div className="flex items-center gap-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={outUrl}
                    alt="Converted preview"
                    className="h-16 w-16 rounded-md border border-border bg-white object-contain"
                  />
                  <div>
                    <p className="text-sm font-bold">
                      Converted to {currentOpt.ext.toUpperCase()}
                    </p>
                    <div className="mt-1 flex gap-2">
                      <Badge variant="success">{formatBytes(outSize)}</Badge>
                      <Badge variant="secondary">
                        {dims.w} × {dims.h} px
                      </Badge>
                    </div>
                  </div>
                </div>
                <Button variant="success" asChild>
                  <a href={outUrl} download={`converted.${currentOpt.ext}`}>
                    <Download className="h-4 w-4" />
                    Download {currentOpt.ext.toUpperCase()}
                  </a>
                </Button>
              </div>
            </Alert>
          )}
        </CardContent>
      </Card>

      <AdSlot variant="banner" />

      <SeoContentSection
        toolId="image-converter"
        title="How to Convert PNG or WebP Images to JPG Online"
        steps={[
          "Upload your PNG, WebP, or JPG image.",
          "Select your target format: JPG (recommended for exam portals), PNG, or WebP.",
          "Click Convert and download your converted image immediately.",
        ]}
        faqs={[
          {
            question: "Why do exam portals reject PNG or WebP photos?",
            answer:
              "Most Indian exam portals (OJAS, SSC, UPSC, GPSC) strictly accept .jpg / .jpeg files. Converting WebP/PNG to JPG fixes upload errors.",
          },
          {
            question: "What happens to transparent backgrounds when converting PNG to JPG?",
            answer:
              "Transparent areas are automatically filled with a clean white background so your image looks crisp.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/photo-resizer", label: "Photo & Sign Resizer" },
          { href: "/tools/kb-compressor", label: "Exact KB Compressor" },
          { href: "/tools/jpg-to-pdf", label: "JPG to A4 PDF" },
        ]}
      />
    </div>
  );
}
