"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  Download,
  Image as ImageIcon,
  RefreshCw,
  SlidersHorizontal,
  Upload,
} from "lucide-react";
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

const RESIZER_UI = {
  en: {
    selectExam: "Select exam",
    swipe: "Swipe presets →",
    advanced: "Advanced settings",
    reset: "Reset settings",
    width: "Width (px)",
    height: "Height (px)",
    targetKb: "Target Size (KB)",
    fitMode: "Fit Mode",
    cover: "Crop & Fill",
    contain: "Fit White BG",
    stretch: "Stretch",
    resizing: "Resizing & compressing your image...",
    emptyPreview: "Your resized photo/signature will appear here.",
    withinOfficial: (min: number, max: number) =>
      `Size is within the official limit (${min}–${max} KB)`,
    withinListed: (min: number, max: number) =>
      `Size is within the listed limit (${min}–${max} KB)`,
    outsideWarning: (size: string, min: number, max: number) =>
      `Warning: ${size} is outside the ${min}–${max} KB limit.`,
    noticeDisclaimer:
      "Check your exam notice. A size check does not mean the form will accept the photo.",
    downloadAnyway: "Download anyway",
  },
  gu: {
    selectExam: "પરીક્ષા પસંદ કરો",
    swipe: "સ્વાઇપ કરો →",
    advanced: "એડવાન્સ સેટિંગ્સ",
    reset: "સેટિંગ્સ રીસેટ કરો",
    width: "પહોળાઈ (px)",
    height: "ઊંચાઈ (px)",
    targetKb: "ટાર્ગેટ સાઇઝ (KB)",
    fitMode: "ફિટ મોડ",
    cover: "ક્રોપ અને ફિલ",
    contain: "સફેદ BG માં ફિટ",
    stretch: "સ્ટ્રેચ",
    resizing: "ઇમેજ રિસાઇઝ અને કોમ્પ્રેસ થઈ રહી છે...",
    emptyPreview: "તમારો રિસાઇઝ થયેલો ફોટો/સહી અહીં દેખાશે.",
    withinOfficial: (min: number, max: number) =>
      `સાઇઝ સત્તાવાર મર્યાદામાં છે (${min}–${max} KB)`,
    withinListed: (min: number, max: number) =>
      `સાઇઝ જણાવેલ મર્યાદામાં છે (${min}–${max} KB)`,
    outsideWarning: (size: string, min: number, max: number) =>
      `ચેતવણી: ${size} એ ${min}–${max} KB ની મર્યાદાની બહાર છે.`,
    noticeDisclaimer:
      "તમારી પરીક્ષાની જાહેરાત ચકાસો. માત્ર સાઇઝ ચેકનો અર્થ એ નથી કે ફોર્મ ફોટો સ્વીકારશે જ.",
    downloadAnyway: "તેમ છતાં ડાઉનલોડ કરો",
  },
  hi: {
    selectExam: "परीक्षा चुनें",
    swipe: "स्वाइप करें →",
    advanced: "एडवांस सेटिंग्स",
    reset: "सेटिंग्स रीसेट करें",
    width: "चौड़ाई (px)",
    height: "ऊंचाई (px)",
    targetKb: "लक्ष्य साइज (KB)",
    fitMode: "फिट मोड",
    cover: "क्रॉप और फिल",
    contain: "सफेद BG में फिट",
    stretch: "स्ट्रेच",
    resizing: "इमेज रिसाइज और कंप्रेस हो रही है...",
    emptyPreview: "आपका रिसाइज किया हुआ फोटो/साइन यहां दिखेगा।",
    withinOfficial: (min: number, max: number) =>
      `साइज आधिकारिक सीमा के अंदर है (${min}–${max} KB)`,
    withinListed: (min: number, max: number) =>
      `साइज सूचीबद्ध सीमा के अंदर है (${min}–${max} KB)`,
    outsideWarning: (size: string, min: number, max: number) =>
      `चेतावनी: ${size} तय ${min}–${max} KB सीमा से बाहर है।`,
    noticeDisclaimer:
      "अपना परीक्षा नोटिफिकेशन जांचें। केवल साइज सही होने का मतलब यह नहीं कि फॉर्म फोटो स्वीकार ही करेगा।",
    downloadAnyway: "फिर भी डाउनलोड करें",
  },
} as const;

interface PhotoResizerToolProps {
  initialPresetSlug?: string;
  hidePresetBanner?: boolean;
  allowedPresetSlugs?: string[];
  onPresetChange?: (slug: string) => void;
}

export function PhotoResizerTool({
  initialPresetSlug,
  hidePresetBanner = false,
  allowedPresetSlugs,
  onPresetChange,
}: PhotoResizerToolProps) {
  const { lang, t } = useLanguage();
  const ui = RESIZER_UI[lang];
  const visiblePresets =
    allowedPresetSlugs && allowedPresetSlugs.length > 0
      ? EXAM_PRESETS.filter((p) => allowedPresetSlugs.includes(p.slug))
      : EXAM_PRESETS;
  const defaultPreset =
    visiblePresets.find((p) => p.slug === initialPresetSlug) ?? visiblePresets[0];

  const [selectedSlug, setSelectedSlug] = useState<string>(defaultPreset.slug);
  const [widthPx, setWidthPx] = useState<number>(defaultPreset.widthPx);
  const [heightPx, setHeightPx] = useState<number>(defaultPreset.heightPx);
  const [targetKb, setTargetKb] = useState<number>(defaultPreset.targetKb);
  const [fitMode, setFitMode] = useState<FitMode>(
    defaultPreset.category === "Signature" ? "contain" : "cover"
  );
  const [showAdvanced, setShowAdvanced] = useState(false);

  const [sourceFile, setSourceFile] = useState<File | null>(null);
  const [sourcePreview, setSourcePreview] = useState<string | null>(null);
  const [cropArea, setCropArea] = useState<CropArea | null>(null);
  const [result, setResult] = useState<ProcessedImageResult | null>(null);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const presetBtnRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const isFirstScrollRef = useRef(true);
  const resizeRunIdRef = useRef(0);

  const handleCropChange = useCallback((crop: CropArea) => {
    setCropArea(crop);
  }, []);

  const activePreset: ExamPreset | undefined = EXAM_PRESETS.find(
    (p) => p.slug === selectedSlug
  );

  // Scroll the selected preset button into view on mobile horizontal strip
  useEffect(() => {
    const btn = presetBtnRefs.current[selectedSlug];
    if (btn) {
      btn.scrollIntoView({
        behavior: isFirstScrollRef.current ? "auto" : "smooth",
        block: "nearest",
        inline: "center",
      });
    }
    isFirstScrollRef.current = false;
  }, [selectedSlug]);

  useEffect(() => {
    return () => {
      if (sourcePreview) URL.revokeObjectURL(sourcePreview);
    };
  }, [sourcePreview]);

  useEffect(() => {
    return () => {
      if (result?.url) URL.revokeObjectURL(result.url);
    };
  }, [result?.url]);

  const runResize = useCallback(
    async (
      file: File,
      w: number,
      h: number,
      kb: number,
      mode: FitMode,
      minKb?: number,
      crop?: CropArea | null
    ) => {
      const runId = ++resizeRunIdRef.current;
      setProcessing(true);
      setError(null);
      try {
        const img = await loadImageFromFile(file);
        if (runId !== resizeRunIdRef.current) return;
        const canvas =
          mode === "cover" && crop
            ? renderCroppedCanvas(img, crop, w, h)
            : renderImageToCanvas(img, w, h, mode);
        const processed = await compressCanvasToTargetKb(
          canvas,
          kb,
          "image/jpeg",
          minKb
        );
        if (runId !== resizeRunIdRef.current) {
          URL.revokeObjectURL(processed.url);
          return;
        }
        setResult((prev) => {
          if (prev?.url) URL.revokeObjectURL(prev.url);
          return processed;
        });
      } catch (err) {
        if (runId === resizeRunIdRef.current) {
          setError(err instanceof Error ? err.message : "Failed to process image.");
        }
      } finally {
        if (runId === resizeRunIdRef.current) {
          setProcessing(false);
        }
      }
    },
    []
  );

  function applyPreset(slug: string) {
    setSelectedSlug(slug);
    onPresetChange?.(slug);
    const preset = EXAM_PRESETS.find((p) => p.slug === slug);
    if (!preset) return;
    const nextFitMode: FitMode = preset.category === "Signature" ? "contain" : "cover";
    setWidthPx(preset.widthPx);
    setHeightPx(preset.heightPx);
    setTargetKb(preset.targetKb);
    setFitMode(nextFitMode);
    setCropArea(null);

    if (sourceFile) {
      void runResize(
        sourceFile,
        preset.widthPx,
        preset.heightPx,
        preset.targetKb,
        nextFitMode,
        preset.minKb,
        null
      );
    }
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setError(null);
    if (sourcePreview) URL.revokeObjectURL(sourcePreview);
    setSourceFile(file);
    setSourcePreview(URL.createObjectURL(file));
    setCropArea(null);
    setResult((prev) => {
      if (prev?.url) URL.revokeObjectURL(prev.url);
      return null;
    });

    void runResize(
      file,
      widthPx,
      heightPx,
      targetKb,
      fitMode,
      activePreset?.minKb,
      null
    );
  }

  function handleManualReprocess() {
    if (!sourceFile) {
      setError("Please upload a photo or signature image first.");
      return;
    }
    void runResize(
      sourceFile,
      widthPx,
      heightPx,
      targetKb,
      fitMode,
      activePreset?.minKb,
      cropArea
    );
  }

  const isWithinLimit =
    result && activePreset
      ? result.sizeBytes >= activePreset.minKb * 1024 &&
        result.sizeBytes <= activePreset.maxKb * 1024
      : null;

  const isDimensionMatch =
    result && activePreset
      ? result.width === activePreset.widthPx &&
        result.height === activePreset.heightPx
      : true;

  const isAllMatch = Boolean(isWithinLimit) && isDimensionMatch;

  const limitPhrase = activePreset?.verifiedLimit
    ? "within the official limit"
    : "within the listed limit";

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Preset Selector: 1 side-scrolling line on mobile, wrapping on desktop */}
      <Card>
        <CardHeader className="px-4 pb-2 pt-3 sm:px-6 sm:pb-3 sm:pt-5">
          <div className="flex items-center justify-between gap-2 whitespace-nowrap">
            <CardTitle className="text-sm sm:text-base">
              <span className="sm:hidden">{ui.selectExam}</span>
              <span className="hidden sm:inline">{t.step1Title}</span>
            </CardTitle>
            <span className="shrink-0 text-[11px] text-muted-foreground sm:hidden">
              {ui.swipe}
            </span>
          </div>
        </CardHeader>
        <CardContent className="space-y-2.5 px-4 pb-3 pt-0 sm:px-6 sm:pb-5">
          <div className="relative">
            <div
              className="flex flex-nowrap gap-2 overflow-x-auto pb-1 pr-6 sm:flex-wrap sm:overflow-visible sm:pb-0 sm:pr-0"
              role="region"
              aria-label="Exam presets"
            >
              {visiblePresets.map((preset) => {
                const isSelected = preset.slug === selectedSlug;
                return (
                  <Button
                    key={preset.slug}
                    ref={(el) => {
                      presetBtnRefs.current[preset.slug] = el;
                    }}
                    type="button"
                    size="sm"
                    variant={isSelected ? "default" : "outline"}
                    onClick={() => applyPreset(preset.slug)}
                    className="shrink-0 whitespace-nowrap"
                  >
                    {preset.shortName}
                  </Button>
                );
              })}
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-6 bg-gradient-to-l from-card to-transparent sm:hidden"
            />
          </div>

          {activePreset && !hidePresetBanner && (
            <div className="space-y-2">
              {activePreset.warning && (
                <Alert
                  variant="default"
                  className="border-amber-500/40 bg-amber-500/10 text-xs font-medium text-amber-800 dark:text-amber-300"
                >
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
      <div className="grid gap-5 lg:grid-cols-2">
        {/* Input & Controls */}
        <Card>
          <CardHeader className="px-4 pb-2 pt-4 sm:px-6 sm:pt-6">
            <CardTitle className="text-base sm:text-lg">{t.step2Title}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 px-4 pb-4 sm:px-6 sm:pb-6">
            <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-border bg-muted/40 px-4 py-5 text-center transition hover:border-primary hover:bg-muted/70 sm:py-7">
              <Upload className="h-7 w-7 text-primary sm:h-8 sm:w-8" />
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

            {/* Collapsible Advanced Settings */}
            <div className="rounded-lg border border-border bg-muted/20">
              <button
                type="button"
                onClick={() => setShowAdvanced((v) => !v)}
                aria-expanded={showAdvanced}
                className="flex w-full cursor-pointer items-center justify-between px-3 py-2.5 text-left text-xs font-semibold text-foreground hover:bg-muted/40"
              >
                <span className="inline-flex items-center gap-1.5">
                  <SlidersHorizontal className="h-3.5 w-3.5 text-muted-foreground" />
                  {ui.advanced} ({widthPx}×{heightPx} px • {targetKb} KB)
                </span>
                <ChevronDown
                  className={`h-4 w-4 text-muted-foreground transition-transform ${
                    showAdvanced ? "rotate-180" : ""
                  }`}
                />
              </button>

              {showAdvanced && (
                <div className="space-y-3 border-t border-border px-3 pb-3 pt-3">
                  <div className="grid grid-cols-3 gap-2.5">
                    <div className="space-y-1">
                      <Label className="text-xs">{ui.width}</Label>
                      <Input
                        type="number"
                        min={20}
                        max={3000}
                        value={widthPx}
                        onChange={(e) => setWidthPx(Number(e.target.value) || 120)}
                      />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-xs">{ui.height}</Label>
                      <Input
                        type="number"
                        min={20}
                        max={3000}
                        value={heightPx}
                        onChange={(e) => setHeightPx(Number(e.target.value) || 150)}
                      />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-xs">{ui.targetKb}</Label>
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
                    <div className="flex items-center justify-between gap-2">
                      <Label className="text-xs">{ui.fitMode}</Label>
                      {activePreset && (
                        <button
                          type="button"
                          onClick={() => applyPreset(activePreset.slug)}
                          className="cursor-pointer text-xs font-semibold text-primary hover:underline"
                        >
                          {ui.reset}
                        </button>
                      )}
                    </div>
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
                            ? ui.cover
                            : mode === "contain"
                            ? ui.contain
                            : ui.stretch}
                        </Button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {error && (
              <Alert variant="destructive" className="text-xs font-medium">
                {error}
              </Alert>
            )}

            <Button
              type="button"
              size="lg"
              onClick={handleManualReprocess}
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
          <CardHeader className="px-4 pb-2 pt-4 sm:px-6 sm:pt-6">
            <CardTitle className="text-base sm:text-lg">{t.step3Title}</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-1 flex-col justify-between space-y-4 px-4 pb-4 sm:px-6 sm:pb-6">
            <div className="flex min-h-[210px] flex-col items-center justify-center rounded-xl border border-border bg-muted/40 p-4 sm:min-h-[240px]">
              {processing ? (
                <div className="flex flex-col items-center text-center text-muted-foreground">
                  <RefreshCw className="h-8 w-8 animate-spin text-primary" />
                  <p className="mt-2.5 text-xs font-medium text-foreground">
                    {ui.resizing}
                  </p>
                </div>
              ) : result ? (
                <>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={result.url}
                    alt="Resized output"
                    className="max-h-52 rounded-lg border border-border bg-white object-contain shadow-sm sm:max-h-56"
                  />
                  <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
                    <Badge variant={isWithinLimit ? "success" : "destructive"}>
                      Size: {formatBytes(result.sizeBytes)}
                    </Badge>
                    <Badge variant={isDimensionMatch ? "secondary" : "destructive"}>
                      {result.width} × {result.height} px
                    </Badge>
                    <Badge variant="default">JPG</Badge>
                  </div>

                  {activePreset && isWithinLimit !== null && (
                    <div className="mt-3 w-full space-y-1.5">
                      {isWithinLimit ? (
                        <div className="flex items-center justify-center gap-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                          <CheckCircle2 className="h-4 w-4 shrink-0" />
                          <span>
                            {activePreset.verifiedLimit
                              ? ui.withinOfficial(activePreset.minKb, activePreset.maxKb)
                              : ui.withinListed(activePreset.minKb, activePreset.maxKb)}
                          </span>
                        </div>
                      ) : (
                        <div className="flex items-center justify-center gap-1.5 rounded-lg border border-destructive/40 bg-destructive/10 px-3 py-2 text-xs font-semibold text-destructive">
                          <AlertTriangle className="h-4 w-4 shrink-0" />
                          <span>
                            {ui.outsideWarning(
                              formatBytes(result.sizeBytes),
                              activePreset.minKb,
                              activePreset.maxKb
                            )}
                          </span>
                        </div>
                      )}
                      {!isDimensionMatch && (
                        <div className="flex items-center justify-center gap-1.5 rounded-lg border border-amber-500/40 bg-amber-500/10 px-3 py-2 text-xs font-semibold text-amber-800 dark:text-amber-300">
                          <AlertTriangle className="h-4 w-4 shrink-0" />
                          <span>
                            Dimensions ({result.width}×{result.height} px) differ from{" "}
                            {activePreset.shortName} ({activePreset.widthPx}×
                            {activePreset.heightPx} px).
                          </span>
                        </div>
                      )}
                      <p className="text-center text-[11px] text-muted-foreground">
                        {ui.noticeDisclaimer}
                      </p>
                    </div>
                  )}
                </>
              ) : (
                <div className="text-center text-muted-foreground">
                  <ImageIcon className="mx-auto h-10 w-10 opacity-50" />
                  <p className="mt-2 text-xs">{ui.emptyPreview}</p>
                </div>
              )}
            </div>

            {result && !processing && (
              <Button
                variant={isAllMatch ? "success" : "default"}
                size="lg"
                className={
                  isAllMatch
                    ? "w-full"
                    : "w-full bg-amber-600 text-white hover:bg-amber-700"
                }
                asChild
              >
                <a
                  href={result.url}
                  download={`${selectedSlug}-${result.width}x${result.height}.jpg`}
                >
                  <Download className="h-4 w-4" />
                  {isAllMatch ? t.downloadJpg : ui.downloadAnyway} (
                  {formatBytes(result.sizeBytes)})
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
