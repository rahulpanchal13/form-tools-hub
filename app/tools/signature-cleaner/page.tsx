"use client";

import { useEffect, useState } from "react";
import { Download, Eraser, Sparkles, Upload } from "lucide-react";
import {
  compressCanvasToTargetKb,
  formatBytes,
  loadImageFromFile,
  ProcessedImageResult,
} from "@/lib/imageUtils";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function SignatureCleanerPage() {
  const [file, setFile] = useState<File | null>(null);
  const [threshold, setThreshold] = useState<number>(165);
  const [inkMode, setInkMode] = useState<"black" | "original">("black");
  const [targetKb, setTargetKb] = useState<number>(15);
  const [result, setResult] = useState<ProcessedImageResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (result?.url) URL.revokeObjectURL(result.url);
    };
  }, [result?.url]);

  async function handleClean() {
    if (!file) return;
    setLoading(true);
    setError(null);
    try {
      const img = await loadImageFromFile(file);
      // Scale signature to crisp max width 600px while preserving aspect ratio
      const maxW = 600;
      const scale = img.naturalWidth > maxW ? maxW / img.naturalWidth : 1;
      const w = Math.max(100, Math.round(img.naturalWidth * scale));
      const h = Math.max(40, Math.round(img.naturalHeight * scale));

      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Canvas unavailable");

      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, w, h);
      ctx.drawImage(img, 0, 0, w, h);

      const imageData = ctx.getImageData(0, 0, w, h);
      const data = imageData.data;

      for (let i = 0; i < data.length; i += 4) {
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];
        const lum = 0.299 * r + 0.587 * g + 0.114 * b;

        if (lum >= threshold) {
          // Turn paper / shadow pure white
          data[i] = 255;
          data[i + 1] = 255;
          data[i + 2] = 255;
        } else if (inkMode === "black") {
          // Deepen ink to crisp dark black/charcoal
          const factor = Math.max(0, lum / threshold);
          const darkVal = Math.round(factor * 45);
          data[i] = darkVal;
          data[i + 1] = darkVal;
          data[i + 2] = darkVal;
        } else {
          // Darken original blue/black ink slightly for clarity
          data[i] = Math.max(0, Math.round(r * 0.8));
          data[i + 1] = Math.max(0, Math.round(g * 0.8));
          data[i + 2] = Math.max(0, Math.round(b * 0.8));
        }
      }

      ctx.putImageData(imageData, 0, 0);
      const processed = await compressCanvasToTargetKb(canvas, targetKb, "image/jpeg");
      setResult((prev) => {
        if (prev?.url) URL.revokeObjectURL(prev.url);
        return processed;
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to clean signature.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Signature Whitener & Background Cleaner
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Remove grey shadow from phone-clicked paper signatures, make the background
          pure white, and compress under 15KB or 20KB.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>1. Upload & Adjust Cleaning</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-border bg-muted/40 px-4 py-6 text-center transition hover:border-primary hover:bg-muted/70">
              <Upload className="h-7 w-7 text-primary" />
              <span className="mt-2 text-sm font-semibold text-foreground">
                {file ? file.name : "Upload Signature Photo"}
              </span>
              <span className="mt-1 text-xs text-muted-foreground">
                JPG, PNG, WebP • {file ? formatBytes(file.size) : "Any paper photo"}
              </span>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => {
                  setFile(e.target.files?.[0] ?? null);
                  setResult(null);
                }}
                className="hidden"
              />
            </label>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <Label>Paper Whiteness Threshold</Label>
                <span className="text-xs font-semibold text-muted-foreground">
                  {threshold}
                </span>
              </div>
              <input
                type="range"
                min={100}
                max={230}
                value={threshold}
                onChange={(e) => setThreshold(Number(e.target.value))}
                className="h-1.5 w-full cursor-pointer accent-primary"
              />
              <p className="text-[11px] text-muted-foreground">
                Increase if grey shadows remain; decrease if thin ink fades.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label>Ink Style</Label>
                <div className="grid grid-cols-2 gap-1.5">
                  <Button
                    type="button"
                    size="sm"
                    variant={inkMode === "black" ? "default" : "outline"}
                    onClick={() => setInkMode("black")}
                  >
                    Black Ink
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant={inkMode === "original" ? "default" : "outline"}
                    onClick={() => setInkMode("original")}
                  >
                    Original
                  </Button>
                </div>
              </div>
              <div className="space-y-1.5">
                <Label>Max Size (KB)</Label>
                <Input
                  type="number"
                  min={5}
                  max={300}
                  value={targetKb}
                  onChange={(e) => setTargetKb(Number(e.target.value) || 15)}
                />
              </div>
            </div>

            {error && <Alert variant="destructive">{error}</Alert>}

            <Button
              type="button"
              size="lg"
              onClick={handleClean}
              disabled={!file || loading}
              className="w-full"
            >
              <Eraser className="h-4 w-4" />
              {loading ? "Cleaning..." : "Clean Signature Background"}
            </Button>
          </CardContent>
        </Card>

        <Card className="flex flex-col justify-between">
          <CardHeader>
            <CardTitle>2. Clean White-BG Preview</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-1 flex-col justify-between space-y-4">
            <div className="flex min-h-[220px] flex-col items-center justify-center rounded-xl border border-border bg-muted/40 p-4">
              {result ? (
                <>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={result.url}
                    alt="Cleaned signature"
                    className="max-h-48 rounded-lg border border-border bg-white object-contain shadow-xs"
                  />
                  <div className="mt-3 flex flex-wrap gap-2">
                    <Badge variant="success">Size: {formatBytes(result.sizeBytes)}</Badge>
                    <Badge variant="secondary">
                      {result.width} × {result.height} px
                    </Badge>
                  </div>
                </>
              ) : (
                <div className="text-center text-muted-foreground">
                  <Sparkles className="mx-auto h-9 w-9 opacity-50" />
                  <p className="mt-2 text-xs">
                    Clean white-background signature will appear here.
                  </p>
                </div>
              )}
            </div>

            {result && (
              <Button variant="success" size="lg" className="w-full" asChild>
                <a href={result.url} download={`clean-signature-${targetKb}kb.jpg`}>
                  <Download className="h-4 w-4" />
                  Download Clean Signature ({formatBytes(result.sizeBytes)})
                </a>
              </Button>
            )}
          </CardContent>
        </Card>
      </div>

      <AdSlot variant="banner" />

      <SeoContentSection
        toolId="signature-cleaner"
        title="How to Make Signature Background Pure White Online"
        steps={[
          "Sign on plain white paper with a dark pen and take a clear photo.",
          "Upload the signature photo above and adjust the Whiteness Threshold slider if needed.",
          "Set Max Size (e.g., 15 KB for OJAS/GPSC or 20 KB for SSC) and click Clean Signature Background.",
          "Download the crisp white-background JPG ready for portal upload.",
        ]}
        faqs={[
          {
            question: "Why do exam portals reject phone-clicked signature photos?",
            answer:
              "Phone cameras add grey shadows on paper. Portals require a bright white background and dark, clear ink.",
          },
          {
            question: "Does this work for blue pen signatures too?",
            answer:
              "Yes! Choose 'Black Ink' to convert blue/black ink to sharp black, or 'Original' to keep blue ink while turning the paper pure white.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/photo-resizer", label: "Photo & Sign Resizer" },
          { href: "/presets/ojas-signature-resizer", label: "OJAS 15KB Sign" },
          { href: "/presets/ssc-signature-resizer", label: "SSC 10-20KB Sign" },
        ]}
      />
    </div>
  );
}
