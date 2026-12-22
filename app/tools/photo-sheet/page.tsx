"use client";

import { useCallback, useEffect, useState } from "react";
import { Download, Grid, Printer, Upload } from "lucide-react";
import {
  CropArea,
  formatBytes,
  loadImageFromFile,
  renderCroppedCanvas,
} from "@/lib/imageUtils";
import { ImageCropper } from "@/components/tools/ImageCropper";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";

type SheetType = "4x6" | "a4";

export default function PhotoSheetPage() {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [cropArea, setCropArea] = useState<CropArea | null>(null);
  const [sheetType, setSheetType] = useState<SheetType>("4x6");
  const [cutLines, setCutLines] = useState<boolean>(true);
  const [sheetUrl, setSheetUrl] = useState<string | null>(null);
  const [sheetSize, setSheetSize] = useState<number>(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleCropChange = useCallback((crop: CropArea) => {
    setCropArea(crop);
  }, []);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
      if (sheetUrl) URL.revokeObjectURL(sheetUrl);
    };
  }, [previewUrl, sheetUrl]);

  async function handleGenerateSheet() {
    if (!file) return;
    setLoading(true);
    setError(null);
    try {
      const img = await loadImageFromFile(file);

      // 300 DPI Passport photo: 3.5cm x 4.5cm => 413 x 531 px
      const photoW = 413;
      const photoH = 531;

      const singleCanvas = cropArea
        ? renderCroppedCanvas(img, cropArea, photoW, photoH)
        : (() => {
            const c = document.createElement("canvas");
            c.width = photoW;
            c.height = photoH;
            const cx = c.getContext("2d");
            if (cx) {
              cx.fillStyle = "#ffffff";
              cx.fillRect(0, 0, photoW, photoH);
              cx.drawImage(img, 0, 0, photoW, photoH);
            }
            return c;
          })();

      // 4x6 inch landscape @ 300 DPI = 1800 x 1200 px (2 rows x 4 cols = 8 photos)
      // A4 portrait @ 300 DPI = 2480 x 3508 px (5 rows x 4 cols = 20 photos)
      const cols = 4;
      const rows = sheetType === "4x6" ? 2 : 5;
      const sheetW = sheetType === "4x6" ? 1800 : 2480;
      const sheetH = sheetType === "4x6" ? 1200 : 3508;

      const gap = 28;
      const gridW = cols * photoW + (cols - 1) * gap;
      const gridH = rows * photoH + (rows - 1) * gap;
      const startX = Math.floor((sheetW - gridW) / 2);
      const startY = Math.floor((sheetH - gridH) / 2);

      const sheetCanvas = document.createElement("canvas");
      sheetCanvas.width = sheetW;
      sheetCanvas.height = sheetH;
      const ctx = sheetCanvas.getContext("2d");
      if (!ctx) throw new Error("Canvas unavailable");

      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, sheetW, sheetH);

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = startX + c * (photoW + gap);
          const y = startY + r * (photoH + gap);
          ctx.drawImage(singleCanvas, x, y, photoW, photoH);

          if (cutLines) {
            ctx.strokeStyle = "#cbd5e1";
            ctx.lineWidth = 2;
            ctx.strokeRect(x, y, photoW, photoH);
          }
        }
      }

      const blob = await new Promise<Blob>((resolve, reject) => {
        sheetCanvas.toBlob(
          (b) => (b ? resolve(b) : reject(new Error("Failed to encode sheet"))),
          "image/jpeg",
          0.95
        );
      });

      if (sheetUrl) URL.revokeObjectURL(sheetUrl);
      setSheetUrl(URL.createObjectURL(blob));
      setSheetSize(blob.size);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to generate photo sheet.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Passport Photo Sheet Maker (4×6 & A4)
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Create a 300 DPI printable sheet with 8 photos (4×6 inch) or 20 photos (A4)
          with cut lines. Print at any shop for ₹5–₹10.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>1. Upload, Crop & Choose Sheet</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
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
                  setSheetUrl(null);
                }}
                className="hidden"
              />
            </label>

            {previewUrl && (
              <ImageCropper
                imageUrl={previewUrl}
                aspectRatio={413 / 531}
                onCropChange={handleCropChange}
              />
            )}

            <div className="space-y-1.5">
              <Label>Print Paper Size (300 DPI)</Label>
              <div className="grid grid-cols-2 gap-2">
                <Button
                  type="button"
                  size="sm"
                  variant={sheetType === "4x6" ? "default" : "outline"}
                  onClick={() => setSheetType("4x6")}
                >
                  4×6 Sheet (8 Photos)
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant={sheetType === "a4" ? "default" : "outline"}
                  onClick={() => setSheetType("a4")}
                >
                  A4 Sheet (20 Photos)
                </Button>
              </div>
            </div>

            <div className="flex items-center justify-between rounded-lg border border-border bg-muted/40 px-3 py-2">
              <Label htmlFor="cut-lines" className="cursor-pointer">
                Add Thin Cut Lines Border
              </Label>
              <input
                id="cut-lines"
                type="checkbox"
                checked={cutLines}
                onChange={(e) => setCutLines(e.target.checked)}
                className="h-4 w-4 cursor-pointer accent-primary"
              />
            </div>

            {error && <Alert variant="destructive">{error}</Alert>}

            <Button
              type="button"
              size="lg"
              onClick={handleGenerateSheet}
              disabled={!file || loading}
              className="w-full"
            >
              <Grid className="h-4 w-4" />
              {loading ? "Generating Sheet..." : "Generate Printable Sheet"}
            </Button>
          </CardContent>
        </Card>

        <Card className="flex flex-col justify-between">
          <CardHeader>
            <CardTitle>2. Printable Sheet Preview</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-1 flex-col justify-between space-y-4">
            <div className="flex min-h-[260px] flex-col items-center justify-center rounded-xl border border-border bg-muted/40 p-4">
              {sheetUrl ? (
                <>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={sheetUrl}
                    alt="Passport photo sheet preview"
                    className="max-h-72 rounded-md border border-border bg-white object-contain shadow-xs"
                  />
                  <div className="mt-3 flex flex-wrap gap-2">
                    <Badge variant="success">
                      {sheetType === "4x6" ? "8 Photos (4×6)" : "20 Photos (A4)"}
                    </Badge>
                    <Badge variant="secondary">{formatBytes(sheetSize)}</Badge>
                    <Badge variant="default">300 DPI JPG</Badge>
                  </div>
                </>
              ) : (
                <div className="text-center text-muted-foreground">
                  <Printer className="mx-auto h-9 w-9 opacity-50" />
                  <p className="mt-2 text-xs">
                    Your printable passport photo grid will appear here.
                  </p>
                </div>
              )}
            </div>

            {sheetUrl && (
              <Button variant="success" size="lg" className="w-full" asChild>
                <a href={sheetUrl} download={`passport-sheet-${sheetType}.jpg`}>
                  <Download className="h-4 w-4" />
                  Download {sheetType.toUpperCase()} Sheet JPG
                </a>
              </Button>
            )}
          </CardContent>
        </Card>
      </div>

      <AdSlot variant="banner" />

      <SeoContentSection
        toolId="photo-sheet"
        title="How to Make a Printable Passport Photo Sheet at Home"
        steps={[
          "Upload your passport photo and adjust the crop frame (3.5×4.5 cm standard ratio).",
          "Select 4×6 Sheet (8 photos — standard studio photo paper) or A4 Sheet (20 photos).",
          "Click Generate Printable Sheet and download the high-resolution 300 DPI JPG.",
          "Print it on glossy photo paper at any local print shop for ₹5–₹10.",
        ]}
        faqs={[
          {
            question: "What is the resolution of the generated photo sheet?",
            answer:
              "4×6 sheets are generated at 1800×1200 px (300 DPI) and A4 sheets at 2480×3508 px (300 DPI), matching professional photo lab print quality.",
          },
          {
            question: "What size is each passport photo on the sheet?",
            answer:
              "Each photo is 3.5 cm × 4.5 cm (413×531 px at 300 DPI), the standard Indian passport and exam form size.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/photo-resizer", label: "Photo & Sign Resizer" },
          { href: "/tools/date-on-photo", label: "Name & Date on Photo" },
          { href: "/tools/signature-cleaner", label: "Signature Cleaner" },
        ]}
      />
    </div>
  );
}
