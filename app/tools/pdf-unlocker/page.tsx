"use client";

import { useEffect, useState } from "react";
import { PDFDocument } from "pdf-lib";
import { Download, KeyRound, Unlock, Upload } from "lucide-react";
import { formatBytes } from "@/lib/imageUtils";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function PdfUnlockerPage() {
  const [file, setFile] = useState<File | null>(null);
  const [password, setPassword] = useState("");
  const [outUrl, setOutUrl] = useState<string | null>(null);
  const [outSize, setOutSize] = useState<number>(0);
  const [pageCount, setPageCount] = useState<number>(0);
  const [progress, setProgress] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (outUrl) URL.revokeObjectURL(outUrl);
    };
  }, [outUrl]);

  async function handleUnlock() {
    if (!file) return;
    setLoading(true);
    setError(null);
    setProgress("Unlocking PDF...");
    try {
      if (file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) {
        throw new Error("Please select a valid PDF file.");
      }
      if (file.size > 30 * 1024 * 1024) {
        throw new Error("File exceeds 30 MB safety limit.");
      }

      const rawBytes = await file.arrayBuffer();
      const pdfjsLib = await import("pdfjs-dist");
      pdfjsLib.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

      const loadingTask = pdfjsLib.getDocument({
        data: rawBytes.slice(0),
        password: password || undefined,
      });

      const srcPdf = await loadingTask.promise;
      const outPdf = await PDFDocument.create();

      for (let p = 1; p <= srcPdf.numPages; p++) {
        setProgress(`Saving page ${p} of ${srcPdf.numPages}...`);
        const page = await srcPdf.getPage(p);
        const viewport = page.getViewport({ scale: 2.0 });

        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(viewport.width));
        canvas.height = Math.max(1, Math.round(viewport.height));
        const ctx = canvas.getContext("2d");
        if (!ctx) throw new Error("Canvas unavailable");

        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        await page.render({ canvasContext: ctx, viewport, canvas }).promise;

        const jpgBlob = await new Promise<Blob>((resolve, reject) => {
          canvas.toBlob(
            (b) => (b ? resolve(b) : reject(new Error("Failed to encode page"))),
            "image/jpeg",
            0.92
          );
        });

        const jpgBytes = new Uint8Array(await jpgBlob.arrayBuffer());
        const embedded = await outPdf.embedJpg(jpgBytes);
        const outPage = outPdf.addPage([viewport.width, viewport.height]);
        outPage.drawImage(embedded, {
          x: 0,
          y: 0,
          width: viewport.width,
          height: viewport.height,
        });
      }

      const saved = await outPdf.save();
      const blob = new Blob([new Uint8Array(saved)], { type: "application/pdf" });
      if (outUrl) URL.revokeObjectURL(outUrl);
      setOutUrl(URL.createObjectURL(blob));
      setOutSize(blob.size);
      setPageCount(srcPdf.numPages);
      setProgress("");
    } catch (err) {
      const msg = err instanceof Error ? err.message : "";
      if (msg.toLowerCase().includes("password")) {
        setError("Incorrect password. Please enter the exact PDF password.");
      } else {
        setError(msg || "Could not unlock PDF. Check the password and try again.");
      }
      setProgress("");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          e-Aadhaar &amp; PDF Password Remover
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Remove password protection from your e-Aadhaar, Digilocker, or marksheet PDF
          locally in your browser so govt portals accept it.
        </p>
      </div>

      <Alert className="border-amber-500/40 bg-amber-500/10 text-xs font-medium text-amber-800 dark:text-amber-300">
        You need your PDF password.
      </Alert>

      <Card>
        <CardContent className="space-y-5 p-6">
          <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-border bg-muted/40 px-4 py-8 text-center transition hover:border-primary hover:bg-muted/70">
            <Upload className="h-8 w-8 text-primary" />
            <span className="mt-2 text-sm font-semibold text-foreground">
              {file ? file.name : "Upload Locked PDF (e-Aadhaar / Statement)"}
            </span>
            <span className="mt-1 text-xs text-muted-foreground">
              {file ? `Size: ${formatBytes(file.size)}` : "100% Private • Never uploaded"}
            </span>
            <input
              type="file"
              accept="application/pdf"
              onChange={(e) => {
                setFile(e.target.files?.[0] ?? null);
                setOutUrl(null);
                setError(null);
              }}
              className="hidden"
            />
          </label>

          <div className="space-y-1.5">
            <Label className="flex items-center gap-1.5">
              <KeyRound className="h-3.5 w-3.5" />
              Current PDF Password
            </Label>
            <Input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter PDF password"
            />
            <p className="text-xs text-muted-foreground">
              e-Aadhaar tip: First 4 letters of your name in CAPITAL + Birth Year (e.g.{" "}
              <code>RAHU2001</code>).
            </p>
          </div>

          {error && <Alert variant="destructive">{error}</Alert>}

          <Button
            type="button"
            size="lg"
            onClick={handleUnlock}
            disabled={!file || !password || loading}
            className="w-full"
          >
            <Unlock className="h-4 w-4" />
            {loading ? progress || "Unlocking..." : "Unlock & Remove Password"}
          </Button>

          {outUrl && (
            <Alert variant="success">
              <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
                <div>
                  <p className="text-sm font-bold">
                    PDF Unlocked! ({pageCount} pages)
                  </p>
                  <p className="text-xs opacity-80">Size: {formatBytes(outSize)}</p>
                </div>
                <Button variant="success" asChild>
                  <a href={outUrl} download="unlocked-document.pdf">
                    <Download className="h-4 w-4" />
                    Download Unlocked PDF
                  </a>
                </Button>
              </div>
            </Alert>
          )}
        </CardContent>
      </Card>

      <AdSlot variant="banner" />

      <SeoContentSection
        toolId="pdf-unlocker"
        title="How to Remove Password from e-Aadhaar or Digilocker PDF"
        steps={[
          "Upload your password-protected e-Aadhaar or marksheet PDF.",
          "Enter the current PDF password (for e-Aadhaar: first 4 capital letters of name + birth year).",
          "Click 'Unlock & Remove Password' — everything decrypts locally inside your browser.",
          "Download the unlocked PDF ready for exam portal upload.",
        ]}
        faqs={[
          {
            question: "Is it safe to enter my e-Aadhaar password here?",
            answer:
              "Yes, 100% safe. Your PDF and password are never sent to any server; decryption runs strictly inside your browser.",
          },
          {
            question: "Why do exam portals reject e-Aadhaar PDFs?",
            answer:
              "Portals cannot read password-protected PDFs automatically, so unlocking it first prevents upload errors.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/pdf-compressor", label: "PDF Compressor" },
          { href: "/tools/pdf-merger", label: "PDF Merger" },
          { href: "/tools/dv-checklist", label: "DV Checklist" },
        ]}
      />
    </div>
  );
}
