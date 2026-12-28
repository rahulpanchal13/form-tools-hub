"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Camera, Download, RefreshCw, SwitchCamera } from "lucide-react";
import {
  compressCanvasToTargetKb,
  CropArea,
  formatBytes,
  loadImageFromFile,
  ProcessedImageResult,
  renderCroppedCanvas,
} from "@/lib/imageUtils";
import { CAMERA_PRESET_SLUGS, EXAM_PRESETS } from "@/lib/presets";
import { ImageCropper } from "@/components/tools/ImageCropper";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const CAMERA_PRESETS = CAMERA_PRESET_SLUGS.map((slug) => {
  const p = EXAM_PRESETS.find((item) => item.slug === slug)!;
  return {
    slug: p.slug,
    label: `${p.shortName.replace(" Photo", "")} (${p.widthPx}×${p.heightPx}, ${p.minKb}–${p.maxKb}KB)`,
    w: p.widthPx,
    h: p.heightPx,
    minKb: p.minKb,
    kb: p.targetKb,
    warning: p.warning,
  };
});

export default function CameraPhotoPage() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const [cameraActive, setCameraActive] = useState(false);
  const [facingMode, setFacingMode] = useState<"user" | "environment">("user");
  const [capturedUrl, setCapturedUrl] = useState<string | null>(null);
  const [capturedFile, setCapturedFile] = useState<File | null>(null);
  const [cropArea, setCropArea] = useState<CropArea | null>(null);

  const [widthPx, setWidthPx] = useState(CAMERA_PRESETS[1].w);
  const [heightPx, setHeightPx] = useState(CAMERA_PRESETS[1].h);
  const [targetKb, setTargetKb] = useState(CAMERA_PRESETS[1].kb);
  const [result, setResult] = useState<ProcessedImageResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleCropChange = useCallback((crop: CropArea) => {
    setCropArea(crop);
  }, []);

  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    setCameraActive(false);
  }, []);

  useEffect(() => {
    return () => {
      stopCamera();
      if (capturedUrl) URL.revokeObjectURL(capturedUrl);
      if (result?.url) URL.revokeObjectURL(result.url);
    };
  }, [stopCamera, capturedUrl, result?.url]);

  async function startCamera(nextFacing = facingMode) {
    setError(null);
    stopCamera();
    try {
      if (!navigator.mediaDevices?.getUserMedia) {
        throw new Error("Camera API is not supported in this browser.");
      }
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: nextFacing, width: { ideal: 1280 }, height: { ideal: 720 } },
        audio: false,
      });
      streamRef.current = stream;
      setCameraActive(true);
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Camera permission denied. Please allow camera access in browser."
      );
    }
  }

  function handleCapture() {
    const video = videoRef.current;
    if (!video || !video.videoWidth) return;

    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    if (facingMode === "user") {
      ctx.translate(canvas.width, 0);
      ctx.scale(-1, 1);
    }
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    canvas.toBlob(
      (blob) => {
        if (!blob) return;
        const file = new File([blob], "camera-photo.jpg", { type: "image/jpeg" });
        if (capturedUrl) URL.revokeObjectURL(capturedUrl);
        setCapturedFile(file);
        setCapturedUrl(URL.createObjectURL(blob));
        setResult(null);
        stopCamera();
      },
      "image/jpeg",
      0.95
    );
  }

  async function handleProcess() {
    if (!capturedFile || !cropArea) return;
    setLoading(true);
    setError(null);
    try {
      const img = await loadImageFromFile(capturedFile);
      const canvas = renderCroppedCanvas(img, cropArea, widthPx, heightPx);
      const matchedPreset = CAMERA_PRESETS.find(
        (p) => p.w === widthPx && p.h === heightPx
      );
      const processed = await compressCanvasToTargetKb(
        canvas,
        targetKb,
        "image/jpeg",
        matchedPreset?.minKb
      );
      setResult((prev) => {
        if (prev?.url) URL.revokeObjectURL(prev.url);
        return processed;
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to process captured photo.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Live Camera Passport Photo Capture
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Take a passport photo directly from your phone or webcam, crop it to exam
          dimensions, and download in 15KB–100KB.
        </p>
      </div>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle>1. Select Exam Preset</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex flex-wrap gap-2">
            {CAMERA_PRESETS.map((p) => (
              <Button
                key={p.label}
                type="button"
                size="sm"
                variant={widthPx === p.w && heightPx === p.h ? "default" : "outline"}
                onClick={() => {
                  setWidthPx(p.w);
                  setHeightPx(p.h);
                  setTargetKb(p.kb);
                }}
              >
                {p.label}
              </Button>
            ))}
          </div>
          {CAMERA_PRESETS.find((p) => p.w === widthPx && p.h === heightPx)?.warning && (
            <Alert className="border-amber-500/40 bg-amber-500/10 text-xs font-medium text-amber-800 dark:text-amber-300">
              {CAMERA_PRESETS.find((p) => p.w === widthPx && p.h === heightPx)?.warning}
            </Alert>
          )}
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>2. Capture &amp; Crop Photo</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {!capturedUrl ? (
              <div className="space-y-3">
                <div className="relative flex min-h-[260px] items-center justify-center overflow-hidden rounded-xl border border-border bg-slate-950">
                  <video
                    ref={videoRef}
                    playsInline
                    muted
                    className={`h-64 w-full object-cover ${
                      facingMode === "user" ? "-scale-x-100" : ""
                    } ${cameraActive ? "block" : "hidden"}`}
                  />
                  {cameraActive && (
                    <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                      <div className="h-44 w-36 rounded-full border-2 border-dashed border-white/80" />
                    </div>
                  )}
                  {!cameraActive && (
                    <div className="p-6 text-center text-slate-400">
                      <Camera className="mx-auto h-10 w-10 opacity-60" />
                      <p className="mt-2 text-xs">
                        Click &ldquo;Start Camera&rdquo; below to take your photo.
                      </p>
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap gap-2">
                  {!cameraActive ? (
                    <Button
                      type="button"
                      size="lg"
                      className="flex-1"
                      onClick={() => startCamera(facingMode)}
                    >
                      <Camera className="h-4 w-4" />
                      Start Camera
                    </Button>
                  ) : (
                    <>
                      <Button
                        type="button"
                        size="lg"
                        className="flex-1"
                        onClick={handleCapture}
                      >
                        <Camera className="h-4 w-4" />
                        Capture Photo
                      </Button>
                      <Button
                        type="button"
                        size="lg"
                        variant="outline"
                        onClick={() => {
                          const next = facingMode === "user" ? "environment" : "user";
                          setFacingMode(next);
                          startCamera(next);
                        }}
                        title="Switch Camera"
                      >
                        <SwitchCamera className="h-4 w-4" />
                      </Button>
                    </>
                  )}
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <ImageCropper
                  imageUrl={capturedUrl}
                  aspectRatio={widthPx / Math.max(1, heightPx)}
                  onCropChange={handleCropChange}
                />

                <div className="grid grid-cols-3 gap-2">
                  <div className="space-y-1">
                    <Label>Width (px)</Label>
                    <Input
                      type="number"
                      value={widthPx}
                      onChange={(e) => setWidthPx(Number(e.target.value) || 200)}
                    />
                  </div>
                  <div className="space-y-1">
                    <Label>Height (px)</Label>
                    <Input
                      type="number"
                      value={heightPx}
                      onChange={(e) => setHeightPx(Number(e.target.value) || 230)}
                    />
                  </div>
                  <div className="space-y-1">
                    <Label>Max KB</Label>
                    <Input
                      type="number"
                      value={targetKb}
                      onChange={(e) => setTargetKb(Number(e.target.value) || 40)}
                    />
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      if (capturedUrl) URL.revokeObjectURL(capturedUrl);
                      setCapturedUrl(null);
                      setCapturedFile(null);
                      setResult(null);
                      startCamera(facingMode);
                    }}
                  >
                    Retake
                  </Button>
                  <Button
                    type="button"
                    className="flex-1"
                    onClick={handleProcess}
                    disabled={loading}
                  >
                    <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
                    {loading ? "Processing..." : "Resize & Compress"}
                  </Button>
                </div>
              </div>
            )}

            {error && <Alert variant="destructive">{error}</Alert>}
          </CardContent>
        </Card>

        <Card className="flex flex-col justify-between">
          <CardHeader>
            <CardTitle>3. Passport Photo Output</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-1 flex-col justify-between space-y-4">
            <div className="flex min-h-[240px] flex-col items-center justify-center rounded-xl border border-border bg-muted/40 p-4">
              {result ? (
                <>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={result.url}
                    alt="Captured passport photo"
                    className="max-h-56 rounded-md border border-border bg-white object-contain shadow-xs"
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
                  Capture and crop your photo to download the exact-KB JPG.
                </p>
              )}
            </div>

            {result && (
              <Button variant="success" size="lg" className="w-full" asChild>
                <a href={result.url} download={`camera-passport-${targetKb}kb.jpg`}>
                  <Download className="h-4 w-4" />
                  Download JPG ({formatBytes(result.sizeBytes)})
                </a>
              </Button>
            )}
          </CardContent>
        </Card>
      </div>

      <AdSlot variant="banner" />

      <SeoContentSection
        toolId="camera-photo"
        title="How to Take a Passport Photo Using Your Camera"
        steps={[
          "Select your exam preset (OJAS 15KB, SSC 20–50KB, UPSC, or Passport).",
          "Stand in front of a plain light-colored wall and click 'Start Camera'.",
          "Align your face inside the oval guide and click 'Capture Photo'.",
          "Adjust the crop frame, click 'Resize & Compress', and download your JPG.",
        ]}
        faqs={[
          {
            question: "Is my live camera video recorded or uploaded anywhere?",
            answer:
              "No. Camera access stays strictly inside your own browser tab and stops immediately after capture.",
          },
          {
            question: "Can I switch between front and back camera on mobile?",
            answer:
              "Yes, tap the Switch Camera button next to Capture Photo.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/photo-bg-changer", label: "Photo BG Changer" },
          { href: "/tools/photo-resizer", label: "Photo & Sign Resizer" },
          { href: "/tools/photo-sheet", label: "Passport Photo Sheet" },
        ]}
      />
    </div>
  );
}
