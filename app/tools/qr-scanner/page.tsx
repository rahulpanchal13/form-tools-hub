"use client";

import { useState } from "react";
import { Check, Copy, ExternalLink, QrCode, Upload } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface BarcodeDetectorLike {
  detect(source: ImageBitmapSource): Promise<Array<{ rawValue: string }>>;
}

export default function QrScannerPage() {
  const [fileName, setFileName] = useState("");
  const [decoded, setDecoded] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  async function handleFile(file: File | null) {
    if (!file) return;
    setFileName(file.name);
    setDecoded(null);
    setError(null);

    try {
      const Detector = (
        window as unknown as {
          BarcodeDetector?: new (opts: {
            formats: string[];
          }) => BarcodeDetectorLike;
        }
      ).BarcodeDetector;

      if (!Detector) {
        setError(
          "Your browser does not support native BarcodeDetector. Please use Chrome, Edge, or Android Chrome to scan QR images."
        );
        return;
      }

      const bitmap = await createImageBitmap(file);
      const detector = new Detector({ formats: ["qr_code"] });
      const results = await detector.detect(bitmap);
      if (results.length === 0) {
        setError("No QR code found in this image. Try a clearer or cropped screenshot.");
        return;
      }
      setDecoded(results[0].rawValue);
    } catch {
      setError("Could not decode QR code from this image.");
    }
  }

  async function copyResult() {
    if (!decoded) return;
    await navigator.clipboard.writeText(decoded);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  const isUrl = decoded ? /^https?:\/\//i.test(decoded.trim()) : false;

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          QR Code Reader &amp; Scanner (From Image)
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Upload a screenshot or photo of any QR code (from admit cards,
          marksheets, or books) to read its hidden link or text locally.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <QrCode className="h-4 w-4 text-primary" />
            Upload QR Image
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-border bg-muted/30 p-6 text-center transition hover:border-primary/60 hover:bg-muted/50">
            <Upload className="mb-2 h-7 w-7 text-primary" />
            <span className="text-sm font-semibold text-foreground">
              {fileName || "Click to upload QR Code image (JPG, PNG, WebP)"}
            </span>
            <span className="mt-1 text-xs text-muted-foreground">
              100% private — decoded locally in your browser
            </span>
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => handleFile(e.target.files?.[0] || null)}
            />
          </label>

          {error && (
            <p className="rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">
              {error}
            </p>
          )}

          {decoded && (
            <div className="space-y-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4">
              <div className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                Decoded QR Content
              </div>
              <p className="break-all font-mono text-sm font-semibold text-foreground">
                {decoded}
              </p>
              <div className="flex flex-wrap gap-2">
                <Button type="button" size="sm" onClick={copyResult}>
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy Text
                    </>
                  )}
                </Button>
                {isUrl && (
                  <Button asChild size="sm" variant="secondary">
                    <a href={decoded} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="h-3.5 w-3.5" />
                      Open Link
                    </a>
                  </Button>
                )}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="qr-scanner"
        title="How to Scan a QR Code from a Screenshot or Image"
        steps={[
          "Upload or select any JPG, PNG, or WebP image containing a QR code.",
          "Your browser decodes the QR code locally without uploading the image.",
          "Click Copy Text or Open Link immediately.",
        ]}
        faqs={[
          {
            question: "Which browsers support native QR image scanning?",
            answer:
              "Google Chrome, Microsoft Edge, and Android Chrome support the built-in BarcodeDetector API.",
          },
          {
            question: "Can I also create a QR code for my resume or Drive folder?",
            answer:
              "Yes, use our QR Code Generator tool to create high-resolution QR codes.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/qr-generator", label: "QR Code Generator" },
          { href: "/tools/url-encoder", label: "URL Encoder & Slug" },
          { href: "/tools/exif-privacy-remover", label: "EXIF Privacy Remover" },
        ]}
      />
    </div>
  );
}
