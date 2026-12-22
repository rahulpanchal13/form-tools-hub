"use client";

import { useState } from "react";
import { PDFDocument, StandardFonts, degrees, rgb } from "pdf-lib";
import { ShieldCheck, Upload, Download } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function SelfAttestPage() {
  const [file, setFile] = useState<File | null>(null);
  const [signerName, setSignerName] = useState("Aarav Patel");
  const [attestDate, setAttestDate] = useState("22-12-2026");
  const [watermarkText, setWatermarkText] = useState("FOR ADMISSION PURPOSE ONLY");
  const [addSelfAttest, setAddSelfAttest] = useState(true);
  const [addWatermark, setAddWatermark] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [outputUrl, setOutputUrl] = useState<string | null>(null);
  const [outputExt, setOutputExt] = useState<"pdf" | "jpg">("pdf");

  async function handleProcess() {
    if (!file) return;
    setProcessing(true);
    setError(null);
    if (outputUrl) URL.revokeObjectURL(outputUrl);
    setOutputUrl(null);

    try {
      const isPdf =
        file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf");

      if (isPdf) {
        const bytes = await file.arrayBuffer();
        const pdfDoc = await PDFDocument.load(bytes);
        const font = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
        const regularFont = await pdfDoc.embedFont(StandardFonts.Helvetica);

        for (const page of pdfDoc.getPages()) {
          const { width, height } = page.getSize();

          if (addWatermark && watermarkText.trim()) {
            const text = watermarkText.trim().toUpperCase();
            page.drawText(text, {
              x: width * 0.14,
              y: height * 0.35,
              size: Math.max(18, Math.min(34, width / 18)),
              font,
              color: rgb(0.25, 0.3, 0.45),
              opacity: 0.22,
              rotate: degrees(35),
            });
          }

          if (addSelfAttest) {
            const boxW = 175;
            const boxH = 54;
            const x = Math.max(20, width - boxW - 24);
            const y = 24;
            page.drawRectangle({
              x,
              y,
              width: boxW,
              height: boxH,
              borderColor: rgb(0.08, 0.25, 0.55),
              borderWidth: 1.5,
              color: rgb(1, 1, 1),
              opacity: 0.9,
            });
            page.drawText("SELF-ATTESTED", {
              x: x + 10,
              y: y + 36,
              size: 11,
              font,
              color: rgb(0.08, 0.25, 0.55),
            });
            page.drawText(signerName || "Applicant", {
              x: x + 10,
              y: y + 21,
              size: 10,
              font: regularFont,
              color: rgb(0.1, 0.1, 0.15),
            });
            page.drawText(`Date: ${attestDate || "—"}`, {
              x: x + 10,
              y: y + 8,
              size: 9,
              font: regularFont,
              color: rgb(0.25, 0.25, 0.3),
            });
          }
        }

        const outBytes = await pdfDoc.save();
        const blob = new Blob([new Uint8Array(outBytes)], { type: "application/pdf" });
        setOutputUrl(URL.createObjectURL(blob));
        setOutputExt("pdf");
      } else {
        // Image (JPG / PNG / WebP) via HTML5 Canvas
        const img = new Image();
        const srcUrl = URL.createObjectURL(file);
        await new Promise<void>((resolve, reject) => {
          img.onload = () => resolve();
          img.onerror = () => reject(new Error("Could not load image."));
          img.src = srcUrl;
        });

        const canvas = document.createElement("canvas");
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
        const ctx = canvas.getContext("2d");
        if (!ctx) throw new Error("Canvas unavailable.");

        ctx.drawImage(img, 0, 0);
        URL.revokeObjectURL(srcUrl);

        if (addWatermark && watermarkText.trim()) {
          ctx.save();
          ctx.translate(canvas.width / 2, canvas.height / 2);
          ctx.rotate((-32 * Math.PI) / 180);
          const fontSize = Math.max(20, Math.round(canvas.width / 20));
          ctx.font = `700 ${fontSize}px sans-serif`;
          ctx.fillStyle = "rgba(30, 58, 138, 0.22)";
          ctx.textAlign = "center";
          ctx.fillText(watermarkText.trim().toUpperCase(), 0, 0);
          ctx.restore();
        }

        if (addSelfAttest) {
          const scale = Math.max(1, canvas.width / 900);
          const boxW = Math.round(230 * scale);
          const boxH = Math.round(76 * scale);
          const pad = Math.round(24 * scale);
          const x = Math.max(10, canvas.width - boxW - pad);
          const y = Math.max(10, canvas.height - boxH - pad);

          ctx.fillStyle = "rgba(255, 255, 255, 0.92)";
          ctx.fillRect(x, y, boxW, boxH);
          ctx.strokeStyle = "#1e3a8a";
          ctx.lineWidth = Math.max(2, Math.round(2 * scale));
          ctx.strokeRect(x, y, boxW, boxH);

          ctx.fillStyle = "#1e3a8a";
          ctx.font = `700 ${Math.round(15 * scale)}px sans-serif`;
          ctx.fillText("SELF-ATTESTED", x + Math.round(12 * scale), y + Math.round(24 * scale));

          ctx.fillStyle = "#0f172a";
          ctx.font = `600 ${Math.round(13 * scale)}px sans-serif`;
          ctx.fillText(
            signerName || "Applicant",
            x + Math.round(12 * scale),
            y + Math.round(45 * scale)
          );

          ctx.fillStyle = "#334155";
          ctx.font = `500 ${Math.round(12 * scale)}px sans-serif`;
          ctx.fillText(
            `Date: ${attestDate || "—"}`,
            x + Math.round(12 * scale),
            y + Math.round(64 * scale)
          );
        }

        const blob = await new Promise<Blob | null>((resolve) =>
          canvas.toBlob(resolve, "image/jpeg", 0.92)
        );
        if (!blob) throw new Error("Failed to export image.");
        setOutputUrl(URL.createObjectURL(blob));
        setOutputExt("jpg");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to process document.");
    } finally {
      setProcessing(false);
    }
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Self-Attested &amp; Watermark Document Tool
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Safely add a &ldquo;Self-Attested + Date&rdquo; stamp and privacy watermark to
          your Aadhar card, marksheet, or PDF before uploading to admission or
          scholarship portals.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-primary" />
            Upload Document &amp; Configure Stamp
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-border bg-muted/30 p-6 text-center transition hover:border-primary/60 hover:bg-muted/50">
            <Upload className="mb-2 h-7 w-7 text-primary" />
            <span className="text-sm font-semibold text-foreground">
              {file ? file.name : "Click to upload PDF, JPG, PNG, or WebP"}
            </span>
            <span className="mt-1 text-xs text-muted-foreground">
              100% private — your Aadhar &amp; marksheets never leave your device
            </span>
            <input
              type="file"
              accept="application/pdf,image/jpeg,image/png,image/webp"
              className="hidden"
              onChange={(e) => {
                const f = e.target.files?.[0] || null;
                setFile(f);
                setOutputUrl(null);
                setError(null);
              }}
            />
          </label>

          <div className="flex flex-wrap gap-2">
            <Button
              type="button"
              size="sm"
              variant={addSelfAttest ? "default" : "outline"}
              onClick={() => setAddSelfAttest((v) => !v)}
            >
              {addSelfAttest ? "✓ Self-Attested Stamp ON" : "Self-Attested Stamp OFF"}
            </Button>
            <Button
              type="button"
              size="sm"
              variant={addWatermark ? "default" : "outline"}
              onClick={() => setAddWatermark((v) => !v)}
            >
              {addWatermark ? "✓ Privacy Watermark ON" : "Privacy Watermark OFF"}
            </Button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="signer-name">Your Full Name (for Stamp)</Label>
              <Input
                id="signer-name"
                value={signerName}
                onChange={(e) => setSignerName(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="attest-date">Date</Label>
              <Input
                id="attest-date"
                value={attestDate}
                onChange={(e) => setAttestDate(e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="watermark-text">Privacy Watermark Text</Label>
            <Input
              id="watermark-text"
              value={watermarkText}
              onChange={(e) => setWatermarkText(e.target.value)}
            />
            <div className="flex flex-wrap gap-1.5 pt-1">
              {[
                "FOR ADMISSION PURPOSE ONLY",
                "FOR SCHOLARSHIP USE ONLY",
                "FOR EXAM VERIFICATION ONLY",
              ].map((preset) => (
                <Button
                  key={preset}
                  type="button"
                  size="sm"
                  variant="secondary"
                  onClick={() => setWatermarkText(preset)}
                >
                  {preset}
                </Button>
              ))}
            </div>
          </div>

          {error && (
            <p className="rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">
              {error}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-3">
            <Button
              type="button"
              size="lg"
              disabled={!file || processing || (!addSelfAttest && !addWatermark)}
              onClick={handleProcess}
            >
              {processing ? "Processing..." : "Apply Stamp & Watermark"}
            </Button>

            {outputUrl && (
              <Button asChild size="lg" variant="secondary">
                <a
                  href={outputUrl}
                  download={`self-attested-document.${outputExt}`}
                >
                  <Download className="h-4 w-4" />
                  Download {outputExt.toUpperCase()}
                </a>
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="self-attest-pdf"
        title="How to Add Self-Attested Stamp & Watermark to Documents"
        steps={[
          "Upload your PDF, JPG, PNG, or WebP document (Aadhar, marksheet, or certificate).",
          "Enter your Name, Date, and Watermark text (e.g. FOR ADMISSION PURPOSE ONLY).",
          "Click Apply Stamp & Watermark and download your protected PDF or JPG.",
        ]}
        faqs={[
          {
            question: "Are my Aadhar card and marksheets uploaded to a server?",
            answer:
              "No, 100% of the stamping and watermarking happens locally in your browser using Canvas and pdf-lib.",
          },
          {
            question: "Can I add only a watermark without the Self-Attested box?",
            answer:
              "Yes, toggle the Self-Attested Stamp or Privacy Watermark buttons on/off anytime.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/pdf-signer", label: "PDF Signer" },
          { href: "/tools/pdf-merger", label: "PDF Merger" },
          { href: "/tools/kb-compressor", label: "Exact KB Compressor" },
        ]}
      />
    </div>
  );
}
