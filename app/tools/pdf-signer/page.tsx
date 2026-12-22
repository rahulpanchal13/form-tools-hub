"use client";

import { useEffect, useRef, useState } from "react";
import { PDFDocument } from "pdf-lib";
import { Download, FileSignature, Upload } from "lucide-react";
import { formatBytes } from "@/lib/imageUtils";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";

export default function PdfSignerPage() {
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [sigFile, setSigFile] = useState<File | null>(null);
  const [sigPreview, setSigPreview] = useState<string | null>(null);
  const [totalPages, setTotalPages] = useState<number>(0);
  const [pageNum, setPageNum] = useState<number>(1);
  const [posXPercent, setPosXPercent] = useState<number>(68);
  const [posYPercent, setPosYPercent] = useState<number>(80);
  const [sigWidthPercent, setSigWidthPercent] = useState<number>(22);

  const previewCanvasRef = useRef<HTMLCanvasElement>(null);
  const [outUrl, setOutUrl] = useState<string | null>(null);
  const [outSize, setOutSize] = useState<number>(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (sigPreview) URL.revokeObjectURL(sigPreview);
      if (outUrl) URL.revokeObjectURL(outUrl);
    };
  }, [sigPreview, outUrl]);

  // Render selected PDF page preview
  useEffect(() => {
    let cancelled = false;
    async function renderPreview() {
      if (!pdfFile || !previewCanvasRef.current) return;
      try {
        const bytes = await pdfFile.arrayBuffer();
        const pdfjsLib = await import("pdfjs-dist");
        pdfjsLib.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";
        const pdf = await pdfjsLib.getDocument({ data: bytes.slice(0) }).promise;
        if (cancelled) return;
        setTotalPages(pdf.numPages);

        const safePage = Math.min(Math.max(1, pageNum), pdf.numPages);
        const page = await pdf.getPage(safePage);
        const viewport = page.getViewport({ scale: 1.0 });

        const canvas = previewCanvasRef.current;
        if (!canvas || cancelled) return;
        canvas.width = Math.round(viewport.width);
        canvas.height = Math.round(viewport.height);
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        await page.render({ canvasContext: ctx, viewport, canvas }).promise;
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error ? err.message : "Could not preview PDF page."
          );
        }
      }
    }
    renderPreview();
    return () => {
      cancelled = true;
    };
  }, [pdfFile, pageNum]);

  function handlePreviewClick(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const xPct = Math.min(95, Math.max(5, ((e.clientX - rect.left) / rect.width) * 100));
    const yPct = Math.min(95, Math.max(5, ((e.clientY - rect.top) / rect.height) * 100));
    setPosXPercent(Math.round(xPct));
    setPosYPercent(Math.round(yPct));
    setOutUrl(null);
  }

  async function handleSignPdf() {
    if (!pdfFile || !sigFile) {
      setError("Please upload both a PDF file and a Signature image.");
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const pdfBytes = await pdfFile.arrayBuffer();
      const pdfDoc = await PDFDocument.load(pdfBytes);
      const pages = pdfDoc.getPages();
      const targetIndex = Math.min(Math.max(0, pageNum - 1), pages.length - 1);
      const page = pages[targetIndex];

      // Convert signature file to PNG bytes via canvas so PNG/JPG/WebP all embed cleanly
      const bitmap = await createImageBitmap(sigFile);
      const sigCanvas = document.createElement("canvas");
      sigCanvas.width = bitmap.width;
      sigCanvas.height = bitmap.height;
      const sctx = sigCanvas.getContext("2d");
      if (!sctx) throw new Error("Canvas unavailable");
      sctx.drawImage(bitmap, 0, 0);
      const pngBlob = await new Promise<Blob>((resolve, reject) => {
        sigCanvas.toBlob(
          (b) => (b ? resolve(b) : reject(new Error("Signature encode failed"))),
          "image/png"
        );
      });
      const pngBytes = new Uint8Array(await pngBlob.arrayBuffer());
      const embeddedSig = await pdfDoc.embedPng(pngBytes);

      const { width: pageW, height: pageH } = page.getSize();
      const drawW = (pageW * sigWidthPercent) / 100;
      const drawH = (embeddedSig.height / embeddedSig.width) * drawW;

      // Convert top-down UI percentages into PDF bottom-left coordinates
      const centerX = (pageW * posXPercent) / 100;
      const centerYFromTop = (pageH * posYPercent) / 100;
      const x = Math.min(Math.max(0, centerX - drawW / 2), pageW - drawW);
      const y = Math.min(Math.max(0, pageH - centerYFromTop - drawH / 2), pageH - drawH);

      page.drawImage(embeddedSig, { x, y, width: drawW, height: drawH });

      const saved = await pdfDoc.save();
      const blob = new Blob([new Uint8Array(saved)], { type: "application/pdf" });
      if (outUrl) URL.revokeObjectURL(outUrl);
      setOutUrl(URL.createObjectURL(blob));
      setOutSize(blob.size);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to sign PDF.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          PDF Signer (Add Digital Signature to PDF)
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Upload your PDF and Signature image, click where you want to sign, and
          download the signed PDF without printing or scanning.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>1. Upload PDF &amp; Signature</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-border bg-muted/40 px-4 py-5 text-center transition hover:border-primary hover:bg-muted/70">
              <Upload className="h-6 w-6 text-primary" />
              <span className="mt-1.5 text-sm font-semibold text-foreground">
                {pdfFile ? pdfFile.name : "Upload PDF Document"}
              </span>
              <input
                type="file"
                accept="application/pdf"
                onChange={(e) => {
                  setPdfFile(e.target.files?.[0] ?? null);
                  setPageNum(1);
                  setOutUrl(null);
                  setError(null);
                }}
                className="hidden"
              />
            </label>

            <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-border bg-muted/40 px-4 py-5 text-center transition hover:border-primary hover:bg-muted/70">
              <Upload className="h-6 w-6 text-primary" />
              <span className="mt-1.5 text-sm font-semibold text-foreground">
                {sigFile ? sigFile.name : "Upload Signature Image (PNG / JPG)"}
              </span>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const f = e.target.files?.[0] ?? null;
                  if (sigPreview) URL.revokeObjectURL(sigPreview);
                  setSigFile(f);
                  setSigPreview(f ? URL.createObjectURL(f) : null);
                  setOutUrl(null);
                }}
                className="hidden"
              />
            </label>

            {totalPages > 1 && (
              <div className="space-y-1.5">
                <Label>Page to Sign (1 – {totalPages})</Label>
                <div className="flex flex-wrap gap-1.5">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                    <Button
                      key={p}
                      type="button"
                      size="sm"
                      variant={pageNum === p ? "default" : "outline"}
                      onClick={() => setPageNum(p)}
                    >
                      P.{p}
                    </Button>
                  ))}
                </div>
              </div>
            )}

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <Label>Signature Width</Label>
                <span className="text-xs font-semibold text-muted-foreground">
                  {sigWidthPercent}%
                </span>
              </div>
              <input
                type="range"
                min={10}
                max={45}
                value={sigWidthPercent}
                onChange={(e) => setSigWidthPercent(Number(e.target.value))}
                className="h-1.5 w-full cursor-pointer accent-primary"
              />
            </div>

            {error && <Alert variant="destructive">{error}</Alert>}

            <Button
              type="button"
              size="lg"
              onClick={handleSignPdf}
              disabled={!pdfFile || !sigFile || loading}
              className="w-full"
            >
              <FileSignature className="h-4 w-4" />
              {loading ? "Signing PDF..." : "Sign & Create PDF"}
            </Button>

            {outUrl && (
              <Alert variant="success">
                <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
                  <div>
                    <p className="text-sm font-bold">Signed PDF Ready!</p>
                    <p className="text-xs opacity-80">Size: {formatBytes(outSize)}</p>
                  </div>
                  <Button variant="success" asChild>
                    <a href={outUrl} download="signed-document.pdf">
                      <Download className="h-4 w-4" />
                      Download PDF
                    </a>
                  </Button>
                </div>
              </Alert>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>2. Click on PDF to Position Signature</CardTitle>
          </CardHeader>
          <CardContent>
            {pdfFile ? (
              <div
                onClick={handlePreviewClick}
                className="relative mx-auto cursor-crosshair overflow-hidden rounded-lg border border-border bg-white shadow-xs"
              >
                <canvas ref={previewCanvasRef} className="block h-auto w-full" />
                {sigPreview && (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={sigPreview}
                    alt="Signature placement"
                    style={{
                      left: `${posXPercent}%`,
                      top: `${posYPercent}%`,
                      width: `${sigWidthPercent}%`,
                      transform: "translate(-50%, -50%)",
                    }}
                    className="pointer-events-none absolute border border-dashed border-primary bg-white/40 object-contain"
                  />
                )}
              </div>
            ) : (
              <div className="flex min-h-[280px] items-center justify-center rounded-xl border border-border bg-muted/40 p-6 text-center text-xs text-muted-foreground">
                Upload a PDF on the left to preview the page and click where to place your
                signature.
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <AdSlot variant="banner" />

      <SeoContentSection
        toolId="pdf-signer"
        title="How to Sign a PDF Document Online Without Printing"
        steps={[
          "Upload your PDF document and your signature image (PNG or JPG).",
          "Select the page number and click anywhere on the PDF preview to place your signature.",
          "Adjust the Signature Width slider if needed.",
          "Click 'Sign & Create PDF' and download your signed PDF immediately.",
        ]}
        faqs={[
          {
            question: "Where can I create a transparent signature image first?",
            answer:
              "Use our Digital Signature Maker tool to draw your signature and download it as a Transparent PNG.",
          },
          {
            question: "Are my PDF and signature uploaded to any server?",
            answer:
              "No. Signing happens 100% inside your own browser using pdf-lib.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/digital-signature", label: "Digital Signature Maker" },
          { href: "/tools/signature-cleaner", label: "Signature Cleaner" },
          { href: "/tools/pdf-merger", label: "PDF Merger" },
        ]}
      />
    </div>
  );
}
