"use client";

import { useEffect, useState } from "react";
import { Download, Image as ImageIcon, RefreshCw, Sparkles, Upload } from "lucide-react";
import { EXAM_PRESETS, ExamPreset } from "@/lib/presets";
import {
  compressCanvasToTargetKb,
  FitMode,
  formatBytes,
  loadImageFromFile,
  ProcessedImageResult,
  renderImageToCanvas,
} from "@/lib/imageUtils";
import { AdSlot } from "@/components/AdSlot";

interface PhotoResizerToolProps {
  initialPresetSlug?: string;
}

export function PhotoResizerTool({ initialPresetSlug }: PhotoResizerToolProps) {
  const defaultPreset =
    EXAM_PRESETS.find((p) => p.slug === initialPresetSlug) ?? EXAM_PRESETS[0];

  const [selectedSlug, setSelectedSlug] = useState<string>(defaultPreset.slug);
  const [widthPx, setWidthPx] = useState<number>(defaultPreset.widthPx);
  const [heightPx, setHeightPx] = useState<number>(defaultPreset.heightPx);
  const [targetKb, setTargetKb] = useState<number>(defaultPreset.targetKb);
  const [fitMode, setFitMode] = useState<FitMode>("cover");

  const [sourceFile, setSourceFile] = useState<File | null>(null);
  const [sourcePreview, setSourcePreview] = useState<string | null>(null);
  const [result, setResult] = useState<ProcessedImageResult | null>(null);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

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
      const canvas = renderImageToCanvas(img, widthPx, heightPx, fitMode);
      const processed = await compressCanvasToTargetKb(canvas, targetKb, "image/jpeg");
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
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-3 flex items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 text-base font-bold text-slate-900">
            <Sparkles className="h-4 w-4 text-indigo-600" />
            1. Select Exam Preset (1-Click Auto Size)
          </h2>
          <span className="text-xs text-slate-500">Or customize below</span>
        </div>

        <div className="flex flex-wrap gap-2">
          {EXAM_PRESETS.map((preset) => {
            const isSelected = preset.slug === selectedSlug;
            return (
              <button
                key={preset.slug}
                type="button"
                onClick={() => applyPreset(preset.slug)}
                className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                  isSelected
                    ? "border-indigo-600 bg-indigo-600 text-white shadow-sm"
                    : "border-slate-200 bg-slate-50 text-slate-700 hover:border-indigo-300 hover:bg-indigo-50"
                }`}
              >
                {preset.shortName}
              </button>
            );
          })}
        </div>

        {activePreset && (
          <p className="mt-3 rounded-xl bg-indigo-50/70 px-3.5 py-2 text-xs font-medium text-indigo-900">
            <strong>{activePreset.examName}:</strong> {activePreset.notes}
          </p>
        )}
      </div>

      {/* Main Workspace */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Input & Controls */}
        <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-base font-bold text-slate-900">
            2. Upload & Adjust Settings
          </h2>

          <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 px-4 py-8 text-center transition hover:border-indigo-400 hover:bg-indigo-50/30">
            <Upload className="h-8 w-8 text-indigo-600" />
            <span className="mt-2 text-sm font-semibold text-slate-800">
              {sourceFile ? sourceFile.name : "Click to upload Photo or Signature"}
            </span>
            <span className="mt-1 text-xs text-slate-500">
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

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600">
                Width (px)
              </label>
              <input
                type="number"
                min={20}
                max={3000}
                value={widthPx}
                onChange={(e) => setWidthPx(Number(e.target.value) || 120)}
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-medium focus:border-indigo-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600">
                Height (px)
              </label>
              <input
                type="number"
                min={20}
                max={3000}
                value={heightPx}
                onChange={(e) => setHeightPx(Number(e.target.value) || 150)}
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-medium focus:border-indigo-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600">
                Max Size (KB)
              </label>
              <input
                type="number"
                min={5}
                max={2000}
                value={targetKb}
                onChange={(e) => setTargetKb(Number(e.target.value) || 15)}
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-medium focus:border-indigo-500 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600">
              Fit Mode
            </label>
            <div className="mt-1.5 grid grid-cols-3 gap-2">
              {(["cover", "contain", "stretch"] as FitMode[]).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setFitMode(mode)}
                  className={`rounded-xl border px-3 py-2 text-xs font-semibold capitalize transition ${
                    fitMode === mode
                      ? "border-indigo-600 bg-indigo-50 text-indigo-700"
                      : "border-slate-200 text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  {mode === "cover"
                    ? "Crop & Fill"
                    : mode === "contain"
                    ? "Fit White BG"
                    : "Stretch"}
                </button>
              ))}
            </div>
          </div>

          {error && (
            <p className="rounded-xl bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700">
              {error}
            </p>
          )}

          <button
            type="button"
            onClick={handleProcess}
            disabled={processing || !sourceFile}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <RefreshCw className={`h-4 w-4 ${processing ? "animate-spin" : ""}`} />
            {processing ? "Processing..." : "Resize & Compress Now"}
          </button>
        </div>

        {/* Output Preview */}
        <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              3. Output Preview & Download
            </h2>

            <div className="mt-4 flex min-h-[240px] flex-col items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 p-4">
              {result ? (
                <>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={result.url}
                    alt="Resized output"
                    className="max-h-56 rounded-lg border border-slate-300 bg-white object-contain shadow-sm"
                  />
                  <div className="mt-3 flex flex-wrap items-center justify-center gap-2 text-xs font-semibold">
                    <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-emerald-800">
                      Size: {formatBytes(result.sizeBytes)}
                    </span>
                    <span className="rounded-full bg-slate-200 px-2.5 py-1 text-slate-700">
                      {result.width} × {result.height} px
                    </span>
                    <span className="rounded-full bg-indigo-100 px-2.5 py-1 text-indigo-800">
                      JPG
                    </span>
                  </div>
                </>
              ) : (
                <div className="text-center text-slate-400">
                  <ImageIcon className="mx-auto h-10 w-10 opacity-50" />
                  <p className="mt-2 text-xs">
                    Your resized photo/signature will appear here.
                  </p>
                </div>
              )}
            </div>
          </div>

          {result && (
            <a
              href={result.url}
              download={`${selectedSlug}-${widthPx}x${heightPx}.jpg`}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-700"
            >
              <Download className="h-4 w-4" />
              Download JPG ({formatBytes(result.sizeBytes)})
            </a>
          )}
        </div>
      </div>

      <AdSlot variant="banner" />
    </div>
  );
}
