"use client";

import { useCallback, useEffect, useState } from "react";
import { Download, Image as ImageIcon, RefreshCw, Upload } from "lucide-react";
import { EXAM_PRESETS, ExamPreset, getPresetLimitLabel } from "@/lib/presets";
import {
  compressCanvasToTargetKb,
  CropArea,
  FitMode,
  formatBytes,
  loadImageFromFile,
  ProcessedImageResult,
  renderCroppedCanvas,
  renderImageToCanvas,
} from "@/lib/imageUtils";
import { ImageCropper } from "@/components/tools/ImageCropper";
import { AdSlot } from "@/components/AdSlot";
import { useLanguage } from "@/components/LanguageProvider";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface PhotoResizerToolProps {
  initialPresetSlug?: string;
  hidePresetBanner?: boolean;
}

export function PhotoResizerTool({
  initialPresetSlug,
  hidePresetBanner = false,
}: PhotoResizerToolProps) {
  const { t } = useLanguage();
  const defaultPreset =
    EXAM_PRESETS.find((p) => p.slug === initialPresetSlug) ?? EXAM_PRESETS[0];

  const [selectedSlug, setSelectedSlug] = useState<string>(defaultPreset.slug);
  const [widthPx, setWidthPx] = useState<number>(defaultPreset.widthPx);
  const [heightPx, setHeightPx] = useState<number>(defaultPreset.heightPx);
  const [targetKb, setTargetKb] = useState<number>(defaultPreset.targetKb);
  const [fitMode, setFitMode] = useState<FitMode>(
    defaultPreset.category === "Signature" ? "contain" : "cover"
  );

  const [sourceFile, setSourceFile] = useState<File | null>(null);
  const [sourcePreview, setSourcePreview] = useState<string | null>(null);
  const [cropArea, setCropArea] = useState<CropArea | null>(null);
  const [result, setResult] = useState<ProcessedImageResult | null>(null);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleCropChange = useCallback((crop: CropArea) => {
    setCropArea(crop);
  }, []);

  const activePreset: ExamPreset | undefined = EXAM_PRESETS.find(
    (p) => p.slug === selectedSlug
  );

  useEffect(() => {
    return () => {
      if (sourcePreview) URL.revokeObjectURL(sourcePreview);
      if (result?.url) URL.revokeObjectURL(result.url);
    };
  }, [sourcePreview, result?.url]);

  function applyPreset(slug: string) {
    setSelectedSlug(slug);
    const preset = EXAM_PRESETS.find((p) => p.slug === slug);
    if (preset) {
      setWidthPx(preset.widthPx);
      setHeightPx(preset.heightPx);
      setTargetKb(preset.targetKb);
      setFitMode(preset.category === "Signature" ? "contain" : "cover");
    }
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setError(null);
    if (sourcePreview) URL.revokeObjectURL(sourcePreview);
    setSourceFile(file);
    setSourcePreview(URL.createObjectURL(file));
    setResult(null);
  }

  async function handleProcess() {
    if (!sourceFile) {
      setError("Please upload a photo or signature image first.");
      return;
    }
    setProcessing(true);
    setError(null);
    try {
      const img = await loadImageFromFile(sourceFile);
      const canvas =
        fitMode === "cover" && cropArea
          ? renderCroppedCanvas(img, cropArea, widthPx, heightPx)
          : renderImageToCanvas(img, widthPx, heightPx, fitMode);
      const processed = await compressCanvasToTargetKb(
        canvas,
        targetKb,
        "image/jpeg",
        activePreset?.minKb
      );
      setResult((prev) => {
        if (prev?.url) URL.revokeObjectURL(prev.url);
        return processed;
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to process image.");
    } finally {
      setProcessing(false);
    }
  }

  return (
    <div className="space-y-6">
      {/* Preset Selector */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between gap-2">
            <CardTitle>{t.step1Title}</CardTitle>
            <span className="text-xs text-slate-500">Or customize below</span>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex flex-wrap gap-2">
            {EXAM_PRESETS.map((preset) => {
              const isSelected = preset.slug === selectedSlug;
              return (
                <Button
                  key={preset.slug}
                  type="button"
                  size="sm"
                  variant={isSelected ? "default" : "outline"}
                  onClick={() => applyPreset(preset.slug)}
                >
                  {preset.shortName}
                </Button>
              );
            })}
          </div>

          {activePreset && !hidePresetBanner && (
            <div className="space-y-2">
              {activePreset.warning && (
                <Alert variant="default" className="border-amber-500/40 bg-amber-500/10 text-xs font-medium text-amber-800 dark:text-amber-300">
                  {activePreset.warning}
                </Alert>
              )}
              <Alert variant="default" className="text-xs font-medium">
                <strong>{activePreset.examName}:</strong> {activePreset.notes}{" "}
                <span className="font-semibold">
                  {getPresetLimitLabel(activePreset)} • Target: {activePreset.targetKb} KB.
                </span>
              </Alert>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Main Workspace */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Input & Controls */}
        <Card>
          <CardHeader>
            <CardTitle>{t.step2Title}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-border bg-muted/40 px-4 py-8 text-center transition hover:border-primary hover:bg-muted/70">
              <Upload className="h-8 w-8 text-primary" />
              <span className="mt-2 text-sm font-semibold text-foreground">
                {sourceFile ? sourceFile.name : t.uploadLabel}
              </span>
              <span className="mt-1 text-xs text-muted-foreground">
                JPG, PNG, WebP • Original:{" "}
                {sourceFile ? formatBytes(sourceFile.size) : "Any size"}
              </span>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
            </label>

            {sourcePreview && fitMode === "cover" && (
              <ImageCropper
                imageUrl={sourcePreview}
                aspectRatio={Math.max(0.2, widthPx / Math.max(1, heightPx))}
                onCropChange={handleCropChange}
              />
            )}

            <div className="grid grid-cols-3 gap-3">
              <div className="space-y-1.5">
                <Label>Width (px)</Label>
                <Input
                  type="number"
                  min={20}
                  max={3000}
                  value={widthPx}
                  onChange={(e) => setWidthPx(Number(e.target.value) || 120)}
                />
              </div>
              <div className="space-y-1.5">
                <Label>Height (px)</Label>
                <Input
                  type="number"
                  min={20}
                  max={3000}
                  value={heightPx}
                  onChange={(e) => setHeightPx(Number(e.target.value) || 150)}
                />
              </div>
              <div className="space-y-1.5">
                <Label>Target Size (KB)</Label>
                <Input
                  type="number"
                  min={5}
                  max={2000}
                  value={targetKb}
                  onChange={(e) => setTargetKb(Number(e.target.value) || 15)}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label>Fit Mode</Label>
              <div className="grid grid-cols-3 gap-2">
                {(["cover", "contain", "stretch"] as FitMode[]).map((mode) => (
                  <Button
                    key={mode}
                    type="button"
                    size="sm"
                    variant={fitMode === mode ? "default" : "outline"}
                    onClick={() => setFitMode(mode)}
                  >
                    {mode === "cover"
                      ? "Crop & Fill"
                      : mode === "contain"
                      ? "Fit White BG"
                      : "Stretch"}
                  </Button>
                ))}
              </div>
            </div>

            {error && (
              <Alert variant="destructive" className="text-xs font-medium">
                {error}
              </Alert>
            )}

            <Button
              type="button"
              size="lg"
              onClick={handleProcess}
              disabled={processing || !sourceFile}
              className="w-full"
            >
              <RefreshCw className={`h-4 w-4 ${processing ? "animate-spin" : ""}`} />
              {processing ? t.processingBtn : t.processBtn}
            </Button>
          </CardContent>
        </Card>

        {/* Output Preview */}
        <Card className="flex flex-col justify-between">
          <CardHeader>
            <CardTitle>{t.step3Title}</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-1 flex-col justify-between space-y-4">
            <div className="flex min-h-[240px] flex-col items-center justify-center rounded-xl border border-border bg-muted/40 p-4">
              {result ? (
                <>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={result.url}
                    alt="Resized output"
                    className="max-h-56 rounded-lg border border-border bg-white object-contain shadow-sm"
                  />
                  <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
                    <Badge variant="success">Size: {formatBytes(result.sizeBytes)}</Badge>
                    <Badge variant="secondary">
                      {result.width} × {result.height} px
                    </Badge>
                    <Badge variant="default">JPG</Badge>
                  </div>
                </>
              ) : (
                <div className="text-center text-muted-foreground">
                  <ImageIcon className="mx-auto h-10 w-10 opacity-50" />
                  <p className="mt-2 text-xs">
                    Your resized photo/signature will appear here.
                  </p>
                </div>
              )}
            </div>

            {result && (
              <Button variant="success" size="lg" className="w-full" asChild>
                <a
                  href={result.url}
                  download={`${selectedSlug}-${widthPx}x${heightPx}.jpg`}
                >
                  <Download className="h-4 w-4" />
                  {t.downloadJpg} ({formatBytes(result.sizeBytes)})
                </a>
              </Button>
            )}
          </CardContent>
        </Card>
      </div>

      <AdSlot variant="banner" />
    </div>
  );
}
