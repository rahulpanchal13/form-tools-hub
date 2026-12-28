import { PDFDocument } from "pdf-lib";
import { loadImageFromFile } from "@/lib/imageUtils";

const MAX_PDF_BYTES = 30 * 1024 * 1024;

export function isPasswordProtectedPdfError(err: unknown): boolean {
  const msg = err instanceof Error ? err.message.toLowerCase() : String(err).toLowerCase();
  const name = err instanceof Error ? err.name.toLowerCase() : "";
  return (
    name.includes("password") ||
    msg.includes("password") ||
    msg.includes("encrypted")
  );
}

export async function mergePdfFiles(
  files: File[],
  options?: { allowImages?: boolean }
): Promise<{ blob: Blob; pageCount: number }> {
  const allowImages = options?.allowImages ?? false;
  const mergedPdf = await PDFDocument.create();

  for (const file of files) {
    const isPdf =
      file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf");
    const isImage = file.type.startsWith("image/");

    if (!isPdf && !(allowImages && isImage)) {
      throw new Error(`"${file.name}" is not a valid PDF file.`);
    }
    if (file.size > MAX_PDF_BYTES) {
      throw new Error(`"${file.name}" exceeds the 30 MB safety limit.`);
    }

    if (isPdf) {
      const bytes = await file.arrayBuffer();
      const pdf = await PDFDocument.load(bytes);
      const copiedPages = await mergedPdf.copyPages(pdf, pdf.getPageIndices());
      copiedPages.forEach((page) => mergedPdf.addPage(page));
    } else if (allowImages && isImage) {
      const img = await loadImageFromFile(file);
      const canvas = document.createElement("canvas");
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Canvas unavailable.");
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0);
      const jpgBlob = await new Promise<Blob>((resolve, reject) => {
        canvas.toBlob(
          (b) => (b ? resolve(b) : reject(new Error("Failed to encode image."))),
          "image/jpeg",
          0.9
        );
      });
      const jpgBytes = new Uint8Array(await jpgBlob.arrayBuffer());
      const embedded = await mergedPdf.embedJpg(jpgBytes);
      const page = mergedPdf.addPage([img.naturalWidth, img.naturalHeight]);
      page.drawImage(embedded, {
        x: 0,
        y: 0,
        width: img.naturalWidth,
        height: img.naturalHeight,
      });
    }
  }

  const outBytes = await mergedPdf.save();
  return {
    blob: new Blob([new Uint8Array(outBytes)], { type: "application/pdf" }),
    pageCount: mergedPdf.getPageCount(),
  };
}

async function buildCompressedPdfPass(
  pdfBytes: ArrayBuffer,
  scale: number,
  jpegQuality: number,
  onProgress?: (text: string) => void
): Promise<{ blob: Blob; pages: number }> {
  const pdfjsLib = await import("pdfjs-dist");
  pdfjsLib.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

  const loadingTask = pdfjsLib.getDocument({ data: pdfBytes.slice(0) });
  const srcPdf = await loadingTask.promise;
  const outPdf = await PDFDocument.create();

  for (let p = 1; p <= srcPdf.numPages; p++) {
    onProgress?.(`Processing page ${p} of ${srcPdf.numPages}...`);
    const page = await srcPdf.getPage(p);
    const viewport = page.getViewport({ scale });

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
        jpegQuality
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
  return {
    blob: new Blob([new Uint8Array(saved)], { type: "application/pdf" }),
    pages: srcPdf.numPages,
  };
}

export async function compressPdfToTargetKb(
  pdfBytes: ArrayBuffer,
  targetKb: number,
  onProgress?: (text: string) => void
): Promise<{ blob: Blob; pages: number }> {
  const targetBytes = targetKb * 1024;
  const passes: [number, number][] = [
    [1.4, 0.72],
    [1.15, 0.52],
    [0.95, 0.36],
    [0.75, 0.25],
  ];

  let bestBlob: Blob | null = null;
  let pages = 0;

  for (const [scale, quality] of passes) {
    const res = await buildCompressedPdfPass(pdfBytes, scale, quality, onProgress);
    bestBlob = res.blob;
    pages = res.pages;
    if (res.blob.size <= targetBytes) break;
  }

  if (!bestBlob) throw new Error("Compression failed.");
  return { blob: bestBlob, pages };
}
