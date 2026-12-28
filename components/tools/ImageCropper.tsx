"use client";

import { useEffect, useRef, useState } from "react";
import { RotateCw, RotateCcw, ZoomIn, ZoomOut } from "lucide-react";
import { CropArea } from "@/lib/imageUtils";
import { Button } from "@/components/ui/button";

interface ImageCropperProps {
  imageUrl: string;
  aspectRatio: number; // width / height
  onCropChange: (crop: CropArea) => void;
}

export function ImageCropper({
  imageUrl,
  aspectRatio,
  onCropChange,
}: ImageCropperProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState<number>(280);
  const [naturalSize, setNaturalSize] = useState<{ w: number; h: number }>({
    w: 0,
    h: 0,
  });
  const [rotation, setRotation] = useState<number>(0);
  const [zoom, setZoom] = useState<number>(1);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const dragStartRef = useRef<{ x: number; y: number; panX: number; panY: number }>({
    x: 0,
    y: 0,
    panX: 0,
    panY: 0,
  });

  // Reset pan/zoom when image changes
  useEffect(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setRotation(0);
  }, [imageUrl]);

  // Measure responsive container width so crop box never overflows 360px cards
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const update = () => {
      if (el.clientWidth > 0) setContainerWidth(Math.min(280, el.clientWidth));
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Effective rotated image dimensions
  const swap = rotation % 180 !== 0;
  const effW = swap ? naturalSize.h : naturalSize.w;
  const effH = swap ? naturalSize.w : naturalSize.h;

  // Frame size inside the preview box (max 280x240, fits narrow 360px cards)
  const boxW = containerWidth;
  const boxH = 220;
  let frameW = boxW - 32;
  let frameH = frameW / aspectRatio;
  if (frameH > boxH - 32) {
    frameH = boxH - 32;
    frameW = frameH * aspectRatio;
  }

  // Base scale so the image covers the crop frame at zoom=1
  const baseScale =
    effW > 0 && effH > 0 ? Math.max(frameW / effW, frameH / effH) : 1;
  const displayScale = baseScale * zoom;
  const dispW = effW * displayScale;
  const dispH = effH * displayScale;

  // Clamp pan so image always covers the crop frame
  const maxPanX = Math.max(0, (dispW - frameW) / 2);
  const maxPanY = Math.max(0, (dispH - frameH) / 2);
  const clampedPanX = Math.min(maxPanX, Math.max(-maxPanX, pan.x));
  const clampedPanY = Math.min(maxPanY, Math.max(-maxPanY, pan.y));

  // Report exact crop rectangle in rotated source pixels
  useEffect(() => {
    if (effW === 0 || effH === 0) return;
    const cropW = frameW / displayScale;
    const cropH = frameH / displayScale;
    const cropX = (effW - cropW) / 2 - clampedPanX / displayScale;
    const cropY = (effH - cropH) / 2 - clampedPanY / displayScale;

    onCropChange({
      x: Math.max(0, cropX),
      y: Math.max(0, cropY),
      width: Math.min(effW, cropW),
      height: Math.min(effH, cropH),
      rotation,
    });
  }, [
    effW,
    effH,
    frameW,
    frameH,
    displayScale,
    clampedPanX,
    clampedPanY,
    rotation,
    onCropChange,
  ]);

  function handlePointerDown(e: React.PointerEvent) {
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      panX: clampedPanX,
      panY: clampedPanY,
    };
  }

  function handlePointerMove(e: React.PointerEvent) {
    if (!dragging) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    setPan({
      x: Math.min(maxPanX, Math.max(-maxPanX, dragStartRef.current.panX + dx)),
      y: Math.min(maxPanY, Math.max(-maxPanY, dragStartRef.current.panY + dy)),
    });
  }

  function handlePointerUp() {
    setDragging(false);
  }

  return (
    <div className="w-full max-w-full space-y-3 overflow-hidden rounded-xl border border-border bg-muted/40 p-3">
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span className="font-medium">Drag photo to adjust crop</span>
        <div className="flex items-center gap-1">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => {
              setRotation((r) => (r + 90) % 360);
              setPan({ x: 0, y: 0 });
            }}
            title="Rotate 90°"
          >
            <RotateCw className="h-3.5 w-3.5" />
            Rotate
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => {
              setZoom(1);
              setPan({ x: 0, y: 0 });
              setRotation(0);
            }}
            title="Reset"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>

      {/* Interactive Crop Viewport */}
      <div
        ref={containerRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        style={{ width: "100%", maxWidth: 280, height: boxH }}
        className="relative mx-auto cursor-grab touch-none select-none overflow-hidden rounded-lg bg-slate-900 active:cursor-grabbing"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={imageUrl}
          alt="Crop source"
          draggable={false}
          onLoad={(e) => {
            const target = e.currentTarget;
            setNaturalSize({ w: target.naturalWidth, h: target.naturalHeight });
          }}
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            width: naturalSize.w * displayScale || "auto",
            height: naturalSize.h * displayScale || "auto",
            maxWidth: "none",
            transform: `translate(calc(-50% + ${clampedPanX}px), calc(-50% + ${clampedPanY}px)) rotate(${rotation}deg)`,
          }}
        />

        {/* Crop Frame Overlay */}
        <div
          style={{ width: frameW, height: frameH }}
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-white shadow-[0_0_0_9999px_rgba(15,23,42,0.55)]"
        />
      </div>

      {/* Zoom Slider */}
      <div className="flex items-center gap-2 px-2">
        <ZoomOut className="h-4 w-4 shrink-0 text-muted-foreground" />
        <input
          type="range"
          min={1}
          max={3}
          step={0.05}
          value={zoom}
          onChange={(e) => setZoom(Number(e.target.value))}
          className="h-1.5 w-full cursor-pointer accent-primary"
          aria-label="Zoom"
        />
        <ZoomIn className="h-4 w-4 shrink-0 text-muted-foreground" />
        <span className="w-10 text-right text-xs font-medium text-muted-foreground">
          {zoom.toFixed(1)}x
        </span>
      </div>
    </div>
  );
}
