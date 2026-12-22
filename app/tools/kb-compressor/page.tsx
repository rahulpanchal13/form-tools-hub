"use client";

import { useEffect, useState } from "react";
import { Download, Minimize2, Upload } from "lucide-react";
import {
  compressPhotoMaintainingRatio,
  formatBytes,
  loadImageFromFile,
  ProcessedImageResult,
} from "@/lib/imageUtils";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const QUICK_TARGETS = [15, 20, 50, 100, 200, 500];

export default function KbCompressorPage() {
  const [file, setFile] = useState<File | null>(null);
  const [targetKb, setTargetKb] = useState<number>(50);
  const [result, setResult] = useState<ProcessedImageResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (result?.url) URL.revokeObjectURL(result.url);
    };
  }, [result?.url]);

  async function handleCompress() {
    if (!file) return;
    setLoading(true);
    setError(null);
    try {
      const img = await loadImageFromFile(file);
      const res = await compressPhotoMaintainingRatio(img, targetKb);
      setResult((prev) => {
        if (prev?.url) URL.revokeObjectURL(prev.url);
        return res;
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Compression failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Exact KB Image Compressor
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Compress any photo, marksheet, or certificate to 15KB, 20KB, 50KB, 100KB, or
          200KB while keeping the original aspect ratio.
        </p>
      </div>

      <Card>
        <CardContent className="space-y-5 p-6">
          <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-border bg-muted/40 px-4 py-8 text-center transition hover:border-primary hover:bg-muted/70">
            <Upload className="h-8 w-8 text-primary" />
            <span className="mt-2 text-sm font-semibold text-foreground">
              {file ? file.name : "Upload JPG, PNG, or WebP Image"}
            </span>
            <span className="mt-1 text-xs text-muted-foreground">
              {file ? `Original Size: ${formatBytes(file.size)}` : "Processed 100% locally"}
            </span>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                const f = e.target.files?.[0] ?? null;
                setFile(f);
                setResult(null);
              }}
              className="hidden"
            />
          </label>

          <div className="space-y-2">
            <Label>Target Maximum Size (KB)</Label>
            <div className="flex flex-wrap items-center gap-2">
              {QUICK_TARGETS.map((kb) => (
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
                min={5}
                max={5000}
                value={targetKb}
                onChange={(e) => setTargetKb(Number(e.target.value) || 50)}
                className="h-8 w-24 text-xs"
                aria-label="Custom KB"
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
            <Minimize2 className="h-4 w-4" />
            {loading ? "Compressing..." : `Compress to ≤ ${targetKb} KB`}
          </Button>

          {result && (
            <Alert variant="success">
              <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
                <div className="flex items-center gap-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={result.url}
                    alt="Compressed preview"
                    className="h-20 w-20 rounded-lg border border-border bg-white object-contain"
                  />
                  <div>
                    <p className="text-sm font-bold">
                      Compressed: {formatBytes(result.sizeBytes)}
                    </p>
                    <p className="text-xs opacity-80">
                      Dimensions: {result.width} × {result.height} px
                    </p>
                  </div>
                </div>

                <Button variant="success" asChild>
                  <a href={result.url} download={`compressed-${targetKb}kb.jpg`}>
                    <Download className="h-4 w-4" />
                    Download JPG
                  </a>
                </Button>
              </div>
            </Alert>
          )}
        </CardContent>
      </Card>

      <AdSlot variant="banner" />

      <SeoContentSection
        toolId="kb-compressor"
        title="How to Compress an Image to Exact KB (15KB, 20KB, 50KB, 100KB)"
        steps={[
          "Upload your JPG, PNG, or WebP photo, marksheet, or certificate.",
          "Pick a quick target size (15 KB, 20 KB, 50 KB, 100 KB, 200 KB) or type any custom KB value.",
          "Click 'Compress' — your browser automatically optimizes JPEG quality and dimensions while preserving aspect ratio.",
          "Download the compressed JPG and upload it directly to your exam or govt portal.",
        ]}
        faqs={[
          {
            question: "Does this compressor change my image aspect ratio?",
            answer:
              "No. It maintains your original aspect ratio so marksheets, certificates, and photos never look stretched.",
          },
          {
            question: "Can I reduce a 3MB phone photo down to 20KB or 50KB?",
            answer:
              "Yes! Our multi-step compressor automatically scales down huge camera resolutions if needed so even 5MB photos hit 20KB or 50KB cleanly.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/photo-resizer", label: "Photo & Sign Resizer" },
          { href: "/tools/jpg-to-pdf", label: "JPG to A4 PDF" },
          { href: "/presets/ojas-photo-resizer", label: "OJAS 15KB Photo" },
        ]}
      />
    </div>
  );
}
