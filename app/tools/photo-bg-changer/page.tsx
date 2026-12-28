"use client";

import { useEffect, useState } from "react";
import { Download, Palette, Upload } from "lucide-react";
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

const BG_PRESETS = [
  { label: "Pure White", hex: "#ffffff" },
  { label: "Studio Light Blue", hex: "#dbeafe" },
  { label: "Sky Blue", hex: "#bae6fd" },
  { label: "Off-White", hex: "#f8fafc" },
];

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace("#", "");
  const num = parseInt(clean, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

export default function PhotoBgChangerPage() {
  const [file, setFile] = useState<File | null>(null);
  const [bgHex, setBgHex] = useState<string>("#ffffff");
  const [tolerance, setTolerance] = useState<number>(42);
  const [targetKb, setTargetKb] = useState<number>(50);
  const [result, setResult] = useState<ProcessedImageResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (result?.url) URL.revokeObjectURL(result.url);
    };
  }, [result?.url]);

  async function handleApplyBg() {
    if (!file) return;
    setLoading(true);
    setError(null);
    try {
      const img = await loadImageFromFile(file);
      const maxW = 800;
      const scale = img.naturalWidth > maxW ? maxW / img.naturalWidth : 1;
      const w = Math.max(100, Math.round(img.naturalWidth * scale));
      const h = Math.max(100, Math.round(img.naturalHeight * scale));

      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Canvas unavailable");

      ctx.drawImage(img, 0, 0, w, h);
      const imgData = ctx.getImageData(0, 0, w, h);
      const d = imgData.data;

      // Sample top-left & top-right edge background colors
      const samplePts = [
        [2, 2],
        [w - 3, 2],
        [Math.floor(w / 2), 2],
        [2, Math.floor(h * 0.25)],
        [w - 3, Math.floor(h * 0.25)],
      ];
      let sr = 0;
      let sg = 0;
      let sb = 0;
      for (const [sx, sy] of samplePts) {
        const idx = (sy * w + sx) * 4;
        sr += d[idx];
        sg += d[idx + 1];
        sb += d[idx + 2];
      }
      sr = Math.round(sr / samplePts.length);
      sg = Math.round(sg / samplePts.length);
      sb = Math.round(sb / samplePts.length);

      const [tr, tg, tb] = hexToRgb(bgHex);

      // BFS flood-fill from outer border pixels so inner face/shirt colors are protected
      const visited = new Uint8Array(w * h);
      const queue = new Int32Array(w * h);
      let head = 0;
      let tail = 0;

      const tryPush = (x: number, y: number) => {
        if (x < 0 || x >= w || y < 0 || y >= h) return;
        const p = y * w + x;
        if (visited[p]) return;
        const idx = p * 4;
        const dist = Math.sqrt(
          (d[idx] - sr) ** 2 + (d[idx + 1] - sg) ** 2 + (d[idx + 2] - sb) ** 2
        );
        if (dist <= tolerance * 1.9) {
          visited[p] = 1;
          queue[tail++] = p;
        }
      };

      for (let x = 0; x < w; x++) {
        tryPush(x, 0);
        tryPush(x, h - 1);
      }
      for (let y = 0; y < h; y++) {
        tryPush(0, y);
        tryPush(w - 1, y);
      }

      while (head < tail) {
        const p = queue[head++];
        const x = p % w;
        const y = Math.floor(p / w);
        const idx = p * 4;

        d[idx] = tr;
        d[idx + 1] = tg;
        d[idx + 2] = tb;

        tryPush(x + 1, y);
        tryPush(x - 1, y);
        tryPush(x, y + 1);
        tryPush(x, y - 1);
      }

      ctx.putImageData(imgData, 0, 0);
      const processed = await compressCanvasToTargetKb(canvas, targetKb, "image/jpeg");
      setResult((prev) => {
        if (prev?.url) URL.revokeObjectURL(prev.url);
        return processed;
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to change background.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Photo Background Changer (White / Light Blue)
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Replace plain wall/curtain backgrounds around your portrait with Pure White or
          Studio Light Blue for exam &amp; passport forms.
        </p>
      </div>

      <Alert className="border-amber-500/40 bg-amber-500/10 text-xs font-medium text-amber-800 dark:text-amber-300">
        Check your exam notice. Edited photos or drawn signatures may be rejected.
      </Alert>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>1. Upload &amp; Select Background</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-border bg-muted/40 px-4 py-6 text-center transition hover:border-primary hover:bg-muted/70">
              <Upload className="h-7 w-7 text-primary" />
              <span className="mt-2 text-sm font-semibold text-foreground">
                {file ? file.name : "Upload Passport Photo"}
              </span>
              <span className="mt-1 text-xs text-muted-foreground">
                Best with plain wall/even lighting behind you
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
              <Label>New Background Color</Label>
              <div className="flex flex-wrap items-center gap-2">
                {BG_PRESETS.map((p) => (
                  <Button
                    key={p.hex}
                    type="button"
                    size="sm"
                    variant={bgHex === p.hex ? "default" : "outline"}
                    onClick={() => setBgHex(p.hex)}
                  >
                    <span
                      className="h-3 w-3 rounded-full border border-border"
                      style={{ backgroundColor: p.hex }}
                    />
                    {p.label}
                  </Button>
                ))}
                <input
                  type="color"
                  value={bgHex}
                  onChange={(e) => setBgHex(e.target.value)}
                  className="h-8 w-10 cursor-pointer rounded border border-border bg-transparent p-0.5"
                  aria-label="Custom background color"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <Label>Background Sensitivity</Label>
                <span className="text-xs font-semibold text-muted-foreground">
                  {tolerance}
                </span>
              </div>
              <input
                type="range"
                min={15}
                max={90}
                value={tolerance}
                onChange={(e) => setTolerance(Number(e.target.value))}
                className="h-1.5 w-full cursor-pointer accent-primary"
              />
            </div>

            <div className="space-y-1.5">
              <Label>Max Output Size (KB)</Label>
              <Input
                type="number"
                min={10}
                max={500}
                value={targetKb}
                onChange={(e) => setTargetKb(Number(e.target.value) || 50)}
              />
            </div>

            {error && <Alert variant="destructive">{error}</Alert>}

            <Button
              type="button"
              size="lg"
              onClick={handleApplyBg}
              disabled={!file || loading}
              className="w-full"
            >
              <Palette className="h-4 w-4" />
              {loading ? "Processing..." : "Apply New Background"}
            </Button>
          </CardContent>
        </Card>

        <Card className="flex flex-col justify-between">
          <CardHeader>
            <CardTitle>2. Studio Preview &amp; Download</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-1 flex-col justify-between space-y-4">
            <div className="flex min-h-[240px] flex-col items-center justify-center rounded-xl border border-border bg-muted/40 p-4">
              {result ? (
                <>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={result.url}
                    alt="Studio background preview"
                    className="max-h-60 rounded-lg border border-border bg-white object-contain shadow-xs"
                  />
                  <div className="mt-3 flex flex-wrap gap-2">
                    <Badge variant="success">Size: {formatBytes(result.sizeBytes)}</Badge>
                    <Badge variant="secondary">
                      {result.width} × {result.height} px
                    </Badge>
                  </div>
                </>
              ) : (
                <p className="text-center text-xs text-muted-foreground">
                  Upload your photo and click Apply New Background to preview.
                </p>
              )}
            </div>

            {result && (
              <Button variant="success" size="lg" className="w-full" asChild>
                <a href={result.url} download={`studio-bg-${targetKb}kb.jpg`}>
                  <Download className="h-4 w-4" />
                  Download Studio JPG ({formatBytes(result.sizeBytes)})
                </a>
              </Button>
            )}
          </CardContent>
        </Card>
      </div>

      <AdSlot variant="banner" />

      <SeoContentSection
        toolId="photo-bg-changer"
        title="How to Change Passport Photo Background to White or Blue"
        steps={[
          "Upload a front-facing photo taken against a plain wall or even background.",
          "Choose Pure White or Studio Light Blue background.",
          "Adjust the Background Sensitivity slider if needed and click Apply New Background.",
          "Download the clean JPG ready for exam forms or Passport Photo Sheet.",
        ]}
        faqs={[
          {
            question: "Which background color is required for OJAS, SSC, and UPSC?",
            answer:
              "Most Indian exam portals (OJAS, SSC, UPSC, NEET, Passport) prefer a plain white or very light background.",
          },
          {
            question: "Does it upload my photo to any server?",
            answer:
              "No. Edge flood-fill background replacement runs 100% inside your own browser.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/photo-resizer", label: "Photo & Sign Resizer" },
          { href: "/tools/photo-sheet", label: "Passport Photo Sheet" },
          { href: "/tools/date-on-photo", label: "Name & Date on Photo" },
        ]}
      />
    </div>
  );
}
