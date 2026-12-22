"use client";

import { useEffect, useState } from "react";
import { Check, Copy, Download, Fingerprint, Upload } from "lucide-react";
import {
  compressCanvasToTargetKb,
  formatBytes,
  loadImageFromFile,
  ProcessedImageResult,
  renderImageToCanvas,
} from "@/lib/imageUtils";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const PRESETS = [
  {
    id: "ibps-thumb",
    label: "IBPS / SBI Left Thumb (240×240, 20–50KB)",
    width: 240,
    height: 240,
    targetKb: 42,
    note: "IBPS/SBI Left Thumb Impression: 240×240 px, 20 KB to 50 KB JPG.",
  },
  {
    id: "ibps-decl",
    label: "IBPS / SBI Declaration (800×400, 50–100KB)",
    width: 800,
    height: 400,
    targetKb: 85,
    note: "IBPS/SBI Hand-Written Declaration: 800×400 px, 50 KB to 100 KB JPG.",
  },
  {
    id: "neet-thumb",
    label: "NEET Thumb Impression (240×240, 10–200KB)",
    width: 240,
    height: 240,
    targetKb: 80,
    note: "NTA NEET Left & Right Thumb Impression: 10 KB to 200 KB JPG.",
  },
  {
    id: "rrb-decl",
    label: "Railway / SSC Declaration (800×400, 50–100KB)",
    width: 800,
    height: 400,
    targetKb: 80,
    note: "Railway RRB / SSC Hand-Written Declaration: 50 KB to 100 KB JPG.",
  },
];

const OFFICIAL_DECL_TEXT =
  "I, _______ (Name of the candidate), hereby declare that all the information submitted by me in the application form is correct, true and valid. I will present the supporting documents as and when required.";

export default function ThumbDeclarationPage() {
  const [selectedId, setSelectedId] = useState(PRESETS[0].id);
  const [widthPx, setWidthPx] = useState(PRESETS[0].width);
  const [heightPx, setHeightPx] = useState(PRESETS[0].height);
  const [targetKb, setTargetKb] = useState(PRESETS[0].targetKb);
  const [whitenPaper, setWhitenPaper] = useState(true);

  const [file, setFile] = useState<File | null>(null);
  const [result, setResult] = useState<ProcessedImageResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copiedText, setCopiedText] = useState(false);

  const activePreset = PRESETS.find((p) => p.id === selectedId) ?? PRESETS[0];

  useEffect(() => {
    return () => {
      if (result?.url) URL.revokeObjectURL(result.url);
    };
  }, [result?.url]);

  function applyPreset(p: (typeof PRESETS)[number]) {
    setSelectedId(p.id);
    setWidthPx(p.width);
    setHeightPx(p.height);
    setTargetKb(p.targetKb);
    setResult(null);
  }

  async function handleProcess() {
    if (!file) return;
    setLoading(true);
    setError(null);
    try {
      const img = await loadImageFromFile(file);
      const canvas = renderImageToCanvas(img, widthPx, heightPx, "contain");

      if (whitenPaper) {
        const ctx = canvas.getContext("2d");
        if (ctx) {
          const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
          const d = imgData.data;
          for (let i = 0; i < d.length; i += 4) {
            const lum = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
            if (lum > 180) {
              d[i] = 255;
              d[i + 1] = 255;
              d[i + 2] = 255;
            }
          }
          ctx.putImageData(imgData, 0, 0);
        }
      }

      const res = await compressCanvasToTargetKb(canvas, targetKb, "image/jpeg");
      setResult((prev) => {
        if (prev?.url) URL.revokeObjectURL(prev.url);
        return res;
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to process image.");
    } finally {
      setLoading(false);
    }
  }

  async function copyDeclaration() {
    try {
      await navigator.clipboard.writeText(OFFICIAL_DECL_TEXT);
      setCopiedText(true);
      setTimeout(() => setCopiedText(false), 1500);
    } catch {
      // ignore
    }
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Thumb Impression &amp; Hand-Written Declaration Resizer
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          1-click exact pixel &amp; KB resizer for IBPS, SBI, NEET, and Railway (RRB)
          Left Thumb Impression and Hand-Written Declaration.
        </p>
      </div>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle>1. Select Exam Requirement</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex flex-wrap gap-2">
            {PRESETS.map((p) => (
              <Button
                key={p.id}
                type="button"
                size="sm"
                variant={selectedId === p.id ? "default" : "outline"}
                onClick={() => applyPreset(p)}
              >
                {p.label}
              </Button>
            ))}
          </div>
          <Alert>{activePreset.note}</Alert>
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardContent className="space-y-4 p-6">
            <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-border bg-muted/40 px-4 py-7 text-center transition hover:border-primary hover:bg-muted/70">
              <Upload className="h-7 w-7 text-primary" />
              <span className="mt-2 text-sm font-semibold text-foreground">
                {file ? file.name : "Upload Thumb Impression or Declaration"}
              </span>
              <span className="mt-1 text-xs text-muted-foreground">
                {file ? formatBytes(file.size) : "JPG, PNG, WebP"}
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

            <div className="grid grid-cols-3 gap-3">
              <div className="space-y-1.5">
                <Label>Width (px)</Label>
                <Input
                  type="number"
                  value={widthPx}
                  onChange={(e) => setWidthPx(Number(e.target.value) || 240)}
                />
              </div>
              <div className="space-y-1.5">
                <Label>Height (px)</Label>
                <Input
                  type="number"
                  value={heightPx}
                  onChange={(e) => setHeightPx(Number(e.target.value) || 240)}
                />
              </div>
              <div className="space-y-1.5">
                <Label>Max KB</Label>
                <Input
                  type="number"
                  value={targetKb}
                  onChange={(e) => setTargetKb(Number(e.target.value) || 40)}
                />
              </div>
            </div>

            <div className="flex items-center justify-between rounded-lg border border-border bg-muted/40 px-3 py-2">
              <Label htmlFor="whiten-paper" className="cursor-pointer">
                Auto-Whiten Paper Background
              </Label>
              <input
                id="whiten-paper"
                type="checkbox"
                checked={whitenPaper}
                onChange={(e) => setWhitenPaper(e.target.checked)}
                className="h-4 w-4 cursor-pointer accent-primary"
              />
            </div>

            {error && <Alert variant="destructive">{error}</Alert>}

            <Button
              type="button"
              size="lg"
              onClick={handleProcess}
              disabled={!file || loading}
              className="w-full"
            >
              <Fingerprint className="h-4 w-4" />
              {loading ? "Processing..." : "Resize & Compress Now"}
            </Button>
          </CardContent>
        </Card>

        <Card className="flex flex-col justify-between">
          <CardHeader>
            <CardTitle>Output Preview</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-1 flex-col justify-between space-y-4">
            <div className="flex min-h-[210px] flex-col items-center justify-center rounded-xl border border-border bg-muted/40 p-4">
              {result ? (
                <>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={result.url}
                    alt="Thumb or declaration preview"
                    className="max-h-52 rounded-md border border-border bg-white object-contain shadow-xs"
                  />
                  <div className="mt-3 flex flex-wrap gap-2">
                    <Badge variant="success">{formatBytes(result.sizeBytes)}</Badge>
                    <Badge variant="secondary">
                      {result.width} × {result.height} px
                    </Badge>
                  </div>
                </>
              ) : (
                <p className="text-center text-xs text-muted-foreground">
                  Your resized Thumb Impression or Declaration will appear here.
                </p>
              )}
            </div>

            {result && (
              <Button variant="success" size="lg" className="w-full" asChild>
                <a href={result.url} download={`${selectedId}-${targetKb}kb.jpg`}>
                  <Download className="h-4 w-4" />
                  Download JPG ({formatBytes(result.sizeBytes)})
                </a>
              </Button>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Official Declaration Sample Text */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-base">
            Standard IBPS / SBI Hand-Written Declaration Text
          </CardTitle>
          <Button type="button" size="sm" variant="outline" onClick={copyDeclaration}>
            {copiedText ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            {copiedText ? "Copied" : "Copy Text"}
          </Button>
        </CardHeader>
        <CardContent>
          <p className="rounded-lg border border-border bg-muted/40 p-3 text-sm leading-relaxed text-muted-foreground">
            &ldquo;{OFFICIAL_DECL_TEXT}&rdquo;
          </p>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />

      <SeoContentSection
        toolId="thumb-declaration"
        title="How to Resize Thumb Impression & Declaration for IBPS / NEET"
        steps={[
          "Select IBPS Left Thumb (240×240 px, 20–50KB) or IBPS Declaration (800×400 px, 50–100KB).",
          "Upload your white-paper thumb impression or hand-written declaration photo.",
          "Keep 'Auto-Whiten Paper Background' checked to remove grey shadows.",
          "Click Resize & Compress Now and download the exact JPG.",
        ]}
        faqs={[
          {
            question: "Should the hand-written declaration be in capital letters?",
            answer:
              "No. IBPS/SBI notifications require the declaration to be written in English in running handwriting (NOT in ALL CAPS).",
          },
          {
            question: "Which ink should be used for Left Thumb Impression?",
            answer:
              "Use blue or black ink stamp pad on clean white paper and upload in JPG format.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/photo-resizer", label: "Photo & Sign Resizer" },
          { href: "/tools/signature-cleaner", label: "Signature Cleaner" },
          { href: "/presets/ibps-photo-resizer", label: "IBPS Photo Preset" },
        ]}
      />
    </div>
  );
}
