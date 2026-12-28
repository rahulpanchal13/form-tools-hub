"use client";

import { useEffect, useRef, useState } from "react";
import { Download, Eraser, PenTool, Undo2 } from "lucide-react";
import { compressCanvasToTargetKb, formatBytes } from "@/lib/imageUtils";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const PEN_COLORS = [
  { label: "Black", hex: "#000000" },
  { label: "Blue", hex: "#1d4ed8" },
  { label: "Dark Blue", hex: "#1e3a8a" },
];

export default function DigitalSignaturePage() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const [drawing, setDrawing] = useState(false);
  const [penColor, setPenColor] = useState("#000000");
  const [penWidth, setPenWidth] = useState(4);
  const [targetKb, setTargetKb] = useState(15);
  const [hasDrawn, setHasDrawn] = useState(false);
  const [history, setHistory] = useState<string[]>([]);

  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const [downloadExt, setDownloadExt] = useState<"jpg" | "png">("jpg");
  const [downloadSize, setDownloadSize] = useState<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }, []);

  useEffect(() => {
    return () => {
      if (downloadUrl) URL.revokeObjectURL(downloadUrl);
    };
  }, [downloadUrl]);

  function getPoint(e: React.PointerEvent<HTMLCanvasElement>) {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  }

  function handlePointerDown(e: React.PointerEvent<HTMLCanvasElement>) {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    e.currentTarget.setPointerCapture(e.pointerId);
    setHistory((prev) => [...prev.slice(-15), canvas.toDataURL()]);
    setDrawing(true);
    setHasDrawn(true);
    setDownloadUrl(null);

    const pt = getPoint(e);
    lastPointRef.current = pt;
    ctx.fillStyle = penColor;
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, penWidth, 0, Math.PI * 2);
    ctx.fill();
  }

  function handlePointerMove(e: React.PointerEvent<HTMLCanvasElement>) {
    if (!drawing || !lastPointRef.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const pt = getPoint(e);
    const prev = lastPointRef.current;
    const midX = (prev.x + pt.x) / 2;
    const midY = (prev.y + pt.y) / 2;

    ctx.beginPath();
    ctx.moveTo(prev.x, prev.y);
    ctx.quadraticCurveTo(prev.x, prev.y, midX, midY);
    ctx.lineTo(pt.x, pt.y);
    ctx.strokeStyle = penColor;
    ctx.lineWidth = penWidth * 2;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.stroke();

    lastPointRef.current = pt;
  }

  function handlePointerUp() {
    setDrawing(false);
    lastPointRef.current = null;
  }

  function handleUndo() {
    const canvas = canvasRef.current;
    if (!canvas || history.length === 0) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const last = history[history.length - 1];
    setHistory((prev) => prev.slice(0, -1));
    setDownloadUrl(null);

    const img = new Image();
    img.onload = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0);
    };
    img.src = last;
  }

  function handleClear() {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setHistory([]);
    setHasDrawn(false);
    setDownloadUrl(null);
  }

  async function handleExport(type: "jpg" | "png") {
    const src = canvasRef.current;
    if (!src || !hasDrawn) return;

    if (type === "png") {
      const blob = await new Promise<Blob>((resolve, reject) => {
        src.toBlob(
          (b) => (b ? resolve(b) : reject(new Error("PNG export failed"))),
          "image/png"
        );
      });
      if (downloadUrl) URL.revokeObjectURL(downloadUrl);
      setDownloadUrl(URL.createObjectURL(blob));
      setDownloadExt("png");
      setDownloadSize(blob.size);
      return;
    }

    // White background JPG compressed to targetKb
    const out = document.createElement("canvas");
    out.width = src.width;
    out.height = src.height;
    const ctx = out.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, out.width, out.height);
    ctx.drawImage(src, 0, 0);

    const res = await compressCanvasToTargetKb(out, targetKb, "image/jpeg");
    if (downloadUrl) URL.revokeObjectURL(downloadUrl);
    setDownloadUrl(res.url);
    setDownloadExt("jpg");
    setDownloadSize(res.sizeBytes);
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Digital Signature Maker (Draw &amp; Download)
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Sign smoothly with your finger or mouse and download as a Transparent PNG or
          15KB/20KB White-Background JPG for exam portals.
        </p>
      </div>

      <Alert className="border-amber-500/40 bg-amber-500/10 text-xs font-medium text-amber-800 dark:text-amber-300">
        Check your exam notice. Edited photos or drawn signatures may be rejected.
      </Alert>

      <Card>
        <CardContent className="space-y-5 p-6">
          {/* Controls */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <Label>Ink:</Label>
              {PEN_COLORS.map((c) => (
                <Button
                  key={c.hex}
                  type="button"
                  size="sm"
                  variant={penColor === c.hex ? "default" : "outline"}
                  onClick={() => setPenColor(c.hex)}
                >
                  <span
                    className="h-3 w-3 rounded-full border border-white/40"
                    style={{ backgroundColor: c.hex }}
                  />
                  {c.label}
                </Button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <Label>Size:</Label>
              <input
                type="range"
                min={2}
                max={8}
                value={penWidth}
                onChange={(e) => setPenWidth(Number(e.target.value))}
                className="h-1.5 w-24 cursor-pointer accent-primary"
              />
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={handleUndo}
                disabled={history.length === 0}
              >
                <Undo2 className="h-3.5 w-3.5" />
                Undo
              </Button>
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={handleClear}
                disabled={!hasDrawn}
              >
                <Eraser className="h-3.5 w-3.5" />
                Clear
              </Button>
            </div>
          </div>

          {/* Drawing Canvas (2x HiDPI 1400x520 for crisp bold strokes) */}
          <div className="overflow-hidden rounded-xl border-2 border-dashed border-border bg-white">
            <canvas
              ref={canvasRef}
              width={1400}
              height={520}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className="block h-[220px] w-full cursor-crosshair touch-none sm:h-[260px]"
            />
          </div>

          {/* Export Actions */}
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="flex items-center gap-2">
              <Label className="shrink-0">JPG Max (KB):</Label>
              <Input
                type="number"
                min={5}
                max={300}
                value={targetKb}
                onChange={(e) => setTargetKb(Number(e.target.value) || 15)}
                className="h-9"
              />
            </div>
            <Button
              type="button"
              size="lg"
              onClick={() => handleExport("jpg")}
              disabled={!hasDrawn}
            >
              <PenTool className="h-4 w-4" />
              Create {targetKb}KB JPG
            </Button>
            <Button
              type="button"
              size="lg"
              variant="outline"
              onClick={() => handleExport("png")}
              disabled={!hasDrawn}
            >
              Transparent PNG
            </Button>
          </div>

          {downloadUrl && (
            <Alert variant="success">
              <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold">Signature Ready!</span>
                  <Badge variant="success">{formatBytes(downloadSize)}</Badge>
                  <Badge variant="secondary">{downloadExt.toUpperCase()}</Badge>
                </div>
                <Button variant="success" asChild>
                  <a
                    href={downloadUrl}
                    download={`digital-signature.${downloadExt}`}
                  >
                    <Download className="h-4 w-4" />
                    Download {downloadExt.toUpperCase()}
                  </a>
                </Button>
              </div>
            </Alert>
          )}
        </CardContent>
      </Card>

      <AdSlot variant="banner" />

      <SeoContentSection
        toolId="digital-signature"
        title="How to Create a Digital Signature Online"
        steps={[
          "Draw your signature inside the white pad using your finger (mobile) or mouse.",
          "Pick Black or Blue ink and adjust pen thickness if needed.",
          "Click 'Create JPG' for OJAS/SSC/UPSC forms (compressed under 15KB/20KB), or 'Transparent PNG' for signing documents.",
          "Click Download to save your signature immediately.",
        ]}
        faqs={[
          {
            question: "Is my digital signature stored anywhere?",
            answer:
              "No. Your signature is drawn locally on your device's HTML5 Canvas and never leaves your browser.",
          },
          {
            question: "Which format should I download for exam forms?",
            answer:
              "For OJAS, GPSC, SSC, and UPSC forms, download the White-Background JPG (15KB or 20KB). For PDFs, use Transparent PNG.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/signature-cleaner", label: "Signature Cleaner" },
          { href: "/tools/photo-resizer", label: "Photo & Sign Resizer" },
          { href: "/presets/ojas-signature-resizer", label: "OJAS 15KB Sign" },
        ]}
      />
    </div>
  );
}
