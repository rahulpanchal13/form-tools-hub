"use client";

import { useState } from "react";
import { PDFDocument, StandardFonts, degrees, rgb } from "pdf-lib";
import { FileDigit, Upload, Download, RotateCw } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";

type Position = "bottom-center" | "bottom-right" | "top-right";
type FormatStyle = "num" | "page-of";

export default function PdfPageNumbersPage() {
  const [file, setFile] = useState<File | null>(null);
  const [pageCount, setPageCount] = useState<number>(0);
  const [addNumbers, setAddNumbers] = useState(true);
  const [position, setPosition] = useState<Position>("bottom-center");
  const [formatStyle, setFormatStyle] = useState<FormatStyle>("page-of");
  const [skipFirstPage, setSkipFirstPage] = useState(false);
  const [rotateDeg, setRotateDeg] = useState<0 | 90 | 180 | 270>(0);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [outputUrl, setOutputUrl] = useState<string | null>(null);

  async function handleFileSelect(f: File | null) {
    setFile(f);
    setOutputUrl(null);
    setError(null);
    setPageCount(0);
    if (!f) return;
    try {
      const doc = await PDFDocument.load(await f.arrayBuffer());
      setPageCount(doc.getPageCount());
    } catch {
      setError("Could not read PDF file. Make sure it is not password-protected.");
    }
  }

  async function handleProcess() {
    if (!file) return;
    setProcessing(true);
    setError(null);
    if (outputUrl) URL.revokeObjectURL(outputUrl);
    setOutputUrl(null);

    try {
      const pdfDoc = await PDFDocument.load(await file.arrayBuffer());
      const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
      const allPages = pdfDoc.getPages();
      const total = allPages.length;

      allPages.forEach((page, idx) => {
        if (rotateDeg !== 0) {
          const currentAngle = page.getRotation().angle;
          page.setRotation(degrees((currentAngle + rotateDeg) % 360));
        }

        if (addNumbers) {
          if (skipFirstPage && idx === 0) return;
          const displayNum = skipFirstPage ? idx : idx + 1;
          const displayTotal = skipFirstPage ? total - 1 : total;
          const label =
            formatStyle === "page-of"
              ? `Page ${displayNum} of ${displayTotal}`
              : `${displayNum}`;

          const { width, height } = page.getSize();
          const fontSize = 10;
          const textWidth = font.widthOfTextAtSize(label, fontSize);

          let x = (width - textWidth) / 2;
          let y = 20;
          if (position === "bottom-right") {
            x = Math.max(24, width - textWidth - 28);
            y = 20;
          } else if (position === "top-right") {
            x = Math.max(24, width - textWidth - 28);
            y = Math.max(24, height - 28);
          }

          page.drawText(label, {
            x,
            y,
            size: fontSize,
            font,
            color: rgb(0.2, 0.2, 0.25),
          });
        }
      });

      const outBytes = await pdfDoc.save();
      const blob = new Blob([new Uint8Array(outBytes)], { type: "application/pdf" });
      setOutputUrl(URL.createObjectURL(blob));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to process PDF.");
    } finally {
      setProcessing(false);
    }
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          PDF Page Numbering &amp; Rotate Pages Tool
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Add clean page numbers to project reports or merged notes, and rotate
          sideways or upside-down PDF pages — 100% locally in your browser.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileDigit className="h-5 w-5 text-primary" />
            Upload PDF &amp; Configure Options
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-border bg-muted/30 p-6 text-center transition hover:border-primary/60 hover:bg-muted/50">
            <Upload className="mb-2 h-7 w-7 text-primary" />
            <span className="text-sm font-semibold text-foreground">
              {file
                ? `${file.name}${pageCount ? ` (${pageCount} pages)` : ""}`
                : "Click to select a PDF file"}
            </span>
            <span className="mt-1 text-xs text-muted-foreground">
              Processed privately on your device
            </span>
            <input
              type="file"
              accept="application/pdf"
              className="hidden"
              onChange={(e) => handleFileSelect(e.target.files?.[0] || null)}
            />
          </label>

          <div className="space-y-3">
            <div className="flex flex-wrap gap-2">
              <Button
                type="button"
                size="sm"
                variant={addNumbers ? "default" : "outline"}
                onClick={() => setAddNumbers((v) => !v)}
              >
                {addNumbers ? "✓ Add Page Numbers ON" : "Add Page Numbers OFF"}
              </Button>
              <Button
                type="button"
                size="sm"
                variant={skipFirstPage ? "default" : "outline"}
                onClick={() => setSkipFirstPage((v) => !v)}
                disabled={!addNumbers}
              >
                {skipFirstPage ? "✓ Skip Cover Page (Page 1)" : "Include Cover Page"}
              </Button>
            </div>

            {addNumbers && (
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label>Number Position</Label>
                  <div className="flex flex-wrap gap-1.5">
                    {(
                      [
                        { id: "bottom-center", label: "Bottom Center" },
                        { id: "bottom-right", label: "Bottom Right" },
                        { id: "top-right", label: "Top Right" },
                      ] as const
                    ).map((p) => (
                      <Button
                        key={p.id}
                        type="button"
                        size="sm"
                        variant={position === p.id ? "secondary" : "outline"}
                        onClick={() => setPosition(p.id)}
                      >
                        {p.label}
                      </Button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label>Format Style</Label>
                  <div className="flex flex-wrap gap-1.5">
                    <Button
                      type="button"
                      size="sm"
                      variant={formatStyle === "page-of" ? "secondary" : "outline"}
                      onClick={() => setFormatStyle("page-of")}
                    >
                      Page 1 of N
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant={formatStyle === "num" ? "secondary" : "outline"}
                      onClick={() => setFormatStyle("num")}
                    >
                      1, 2, 3...
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="space-y-1.5">
            <Label className="flex items-center gap-1.5">
              <RotateCw className="h-3.5 w-3.5" />
              Rotate All Pages (Optional)
            </Label>
            <div className="flex flex-wrap gap-2">
              {([0, 90, 180, 270] as const).map((deg) => (
                <Button
                  key={deg}
                  type="button"
                  size="sm"
                  variant={rotateDeg === deg ? "default" : "outline"}
                  onClick={() => setRotateDeg(deg)}
                >
                  {deg === 0 ? "No Rotation" : `Rotate ${deg}°`}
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
              disabled={!file || processing || (!addNumbers && rotateDeg === 0)}
              onClick={handleProcess}
            >
              {processing ? "Processing PDF..." : "Apply Changes to PDF"}
            </Button>

            {outputUrl && (
              <Button asChild size="lg" variant="secondary">
                <a href={outputUrl} download="numbered-document.pdf">
                  <Download className="h-4 w-4" />
                  Download Updated PDF
                </a>
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="pdf-page-numbers"
        title="How to Add Page Numbers or Rotate a PDF Online"
        steps={[
          "Upload your PDF file (project report, assignment, or scanned notes).",
          "Choose Page 1 of N or simple numbering, pick Bottom Center/Right/Top Right, and optionally skip the cover page.",
          "Optionally select 90°/180°/270° rotation, click Apply Changes to PDF, and download instantly.",
        ]}
        faqs={[
          {
            question: "Can I skip numbering on my assignment cover page?",
            answer:
              "Yes, enable Skip Cover Page (Page 1) so numbering starts cleanly from your second page.",
          },
          {
            question: "Are my PDFs uploaded to any server?",
            answer:
              "No, all page numbering and rotation happens locally in your browser using pdf-lib.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/front-page-maker", label: "Assignment Front Page" },
          { href: "/tools/pdf-merger", label: "PDF Merger" },
          { href: "/tools/notes-scanner-pdf", label: "Notes Scanner PDF" },
        ]}
      />
    </div>
  );
}
