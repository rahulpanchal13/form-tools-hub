export interface ProcessedImageResult {
  blob: Blob;
  url: string;
  sizeBytes: number;
  width: number;
  height: number;
  qualityUsed: number;
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  return `${kb.toFixed(1)} KB`;
}

const MAX_IMAGE_BYTES = 25 * 1024 * 1024; // 25 MB safety limit

export function loadImageFromFile(file: File): Promise<HTMLImageElement> {
  if (!file.type.startsWith("image/")) {
    return Promise.reject(new Error("Invalid file type. Please select a valid image file."));
  }
  if (file.size > MAX_IMAGE_BYTES) {
    return Promise.reject(new Error("File is too large. Maximum allowed size is 25 MB."));
  }

  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error("Could not decode image file."));
      img.src = reader.result as string;
    };
    reader.onerror = () => reject(new Error("Could not read file."));
    reader.readAsDataURL(file);
  });
}

function canvasToBlob(
  canvas: HTMLCanvasElement,
  mimeType: string,
  quality: number
): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          reject(new Error("Failed to encode image."));
          return;
        }
        resolve(blob);
      },
      mimeType,
      quality
    );
  });
}

export type FitMode = "cover" | "contain" | "stretch";

export function renderImageToCanvas(
  img: HTMLImageElement | HTMLCanvasElement,
  width: number,
  height: number,
  fitMode: FitMode = "contain"
): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(width));
  canvas.height = Math.max(1, Math.round(height));
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas 2D context unavailable.");

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  if (fitMode === "stretch") {
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    return canvas;
  }

  const naturalW = img instanceof HTMLImageElement ? img.naturalWidth : img.width;
  const naturalH = img instanceof HTMLImageElement ? img.naturalHeight : img.height;
  const imgRatio = naturalW / Math.max(1, naturalH);
  const targetRatio = canvas.width / canvas.height;

  let drawW = canvas.width;
  let drawH = canvas.height;
  let offsetX = 0;
  let offsetY = 0;

  if (fitMode === "contain") {
    if (imgRatio > targetRatio) {
      drawW = canvas.width;
      drawH = canvas.width / imgRatio;
      offsetY = (canvas.height - drawH) / 2;
    } else {
      drawH = canvas.height;
      drawW = canvas.height * imgRatio;
      offsetX = (canvas.width - drawW) / 2;
    }
  } else {
    // cover
    if (imgRatio > targetRatio) {
      drawH = canvas.height;
      drawW = canvas.height * imgRatio;
      offsetX = (canvas.width - drawW) / 2;
    } else {
      drawW = canvas.width;
      drawH = canvas.width / imgRatio;
      offsetY = (canvas.height - drawH) / 2;
    }
  }

  ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
  return canvas;
}

export interface CropArea {
  x: number;
  y: number;
  width: number;
  height: number;
  rotation?: number; // 0, 90, 180, 270
}

export function renderCroppedCanvas(
  img: HTMLImageElement,
  crop: CropArea,
  outWidth: number,
  outHeight: number
): HTMLCanvasElement {
  const rotation = ((crop.rotation ?? 0) % 360 + 360) % 360;

  // First draw rotated source onto an intermediate canvas if rotated
  let sourceCanvas: HTMLCanvasElement | HTMLImageElement = img;
  if (rotation !== 0) {
    const rotCanvas = document.createElement("canvas");
    const swap = rotation === 90 || rotation === 270;
    rotCanvas.width = swap ? img.naturalHeight : img.naturalWidth;
    rotCanvas.height = swap ? img.naturalWidth : img.naturalHeight;
    const rctx = rotCanvas.getContext("2d");
    if (!rctx) throw new Error("Canvas 2D context unavailable.");
    rctx.translate(rotCanvas.width / 2, rotCanvas.height / 2);
    rctx.rotate((rotation * Math.PI) / 180);
    rctx.drawImage(img, -img.naturalWidth / 2, -img.naturalHeight / 2);
    sourceCanvas = rotCanvas;
  }

  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(outWidth));
  canvas.height = Math.max(1, Math.round(outHeight));
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas 2D context unavailable.");

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.drawImage(
    sourceCanvas,
    crop.x,
    crop.y,
    crop.width,
    crop.height,
    0,
    0,
    canvas.width,
    canvas.height
  );
  return canvas;
}

function padJpegToMinBytes(blob: Blob, minBytes: number): Promise<Blob> {
  return blob.arrayBuffer().then((buf) => {
    if (buf.byteLength >= minBytes) return blob;
    const src = new Uint8Array(buf);
    // Verify JPEG EOI marker (0xFF 0xD9) at the end
    if (src.length < 4 || src[src.length - 2] !== 0xff || src[src.length - 1] !== 0xd9) {
      return blob;
    }

    const totalNeeded = minBytes - src.length;
    const chunks: Uint8Array[] = [src.subarray(0, src.length - 2)];
    let remaining = totalNeeded;

    // Insert standard JPEG COM (0xFF 0xFE) segments before EOI
    while (remaining > 0) {
      // Each COM segment adds 4 header bytes (FF FE LL LL) + payload bytes
      const payloadLen = Math.min(65530, Math.max(1, remaining - 4));
      const segLen = payloadLen + 2; // length field includes the 2 length bytes
      const seg = new Uint8Array(payloadLen + 4);
      seg[0] = 0xff;
      seg[1] = 0xfe;
      seg[2] = (segLen >> 8) & 0xff;
      seg[3] = segLen & 0xff;
      seg.fill(0x20, 4);
      chunks.push(seg);
      remaining -= seg.length;
    }

    chunks.push(new Uint8Array([0xff, 0xd9]));
    return new Blob(chunks as BlobPart[], { type: "image/jpeg" });
  });
}

export async function compressCanvasToTargetKb(
  canvas: HTMLCanvasElement,
  targetKb: number,
  mimeType: "image/jpeg" | "image/png" = "image/jpeg",
  minKb?: number
): Promise<ProcessedImageResult> {
  const targetBytes = targetKb * 1024;
  const minBytes = minKb && minKb > 0 ? Math.min(minKb * 1024, targetBytes) : 0;

  if (mimeType === "image/png") {
    const blob = await canvasToBlob(canvas, "image/png", 1);
    return {
      blob,
      url: URL.createObjectURL(blob),
      sizeBytes: blob.size,
      width: canvas.width,
      height: canvas.height,
      qualityUsed: 1,
    };
  }

  let low = 0.08;
  let high = 0.98;
  let bestBlob: Blob | null = null;
  let bestQuality = 0.85;

  for (let i = 0; i < 10; i++) {
    const mid = (low + high) / 2;
    const blob = await canvasToBlob(canvas, "image/jpeg", mid);

    if (blob.size <= targetBytes) {
      bestBlob = blob;
      bestQuality = mid;
      low = mid;
    } else {
      high = mid;
    }
  }

  if (!bestBlob) {
    bestBlob = await canvasToBlob(canvas, "image/jpeg", 0.06);
    bestQuality = 0.06;
  }

  // If output is below minBytes (e.g. OJAS 10 KB floor), try max quality first, then pad COM segment
  if (minBytes > 0 && bestBlob.size < minBytes) {
    const maxQBlob = await canvasToBlob(canvas, "image/jpeg", 1.0);
    if (maxQBlob.size <= targetBytes && maxQBlob.size >= minBytes) {
      bestBlob = maxQBlob;
      bestQuality = 1.0;
    } else {
      const baseBlob = maxQBlob.size <= targetBytes ? maxQBlob : bestBlob;
      // Add a small +128B buffer above minBytes so KB display is cleanly >= minKb
      const desiredMin = Math.min(targetBytes, minBytes + 128);
      bestBlob = await padJpegToMinBytes(baseBlob, desiredMin);
      if (maxQBlob.size <= targetBytes) bestQuality = 1.0;
    }
  }

  return {
    blob: bestBlob,
    url: URL.createObjectURL(bestBlob),
    sizeBytes: bestBlob.size,
    width: canvas.width,
    height: canvas.height,
    qualityUsed: bestQuality,
  };
}

export async function compressPhotoMaintainingRatio(
  img: HTMLImageElement,
  targetKb: number
): Promise<ProcessedImageResult> {
  const targetBytes = targetKb * 1024;
  let scale = 1;
  let lastResult: ProcessedImageResult | null = null;

  // Try full dimensions first, then progressively scale down if photo is huge (e.g., 12MP)
  for (let attempt = 0; attempt < 5; attempt++) {
    const w = Math.max(100, Math.round(img.naturalWidth * scale));
    const h = Math.max(100, Math.round(img.naturalHeight * scale));
    const canvas = renderImageToCanvas(img, w, h, "contain");
    const res = await compressCanvasToTargetKb(canvas, targetKb, "image/jpeg");
    lastResult = res;

    if (res.sizeBytes <= targetBytes) {
      return res;
    }
    URL.revokeObjectURL(res.url);
    scale *= 0.65;
  }

  if (!lastResult) {
    throw new Error("Compression failed.");
  }
  return lastResult;
}

export function cleanSignatureToCanvas(
  img: HTMLImageElement,
  options?: { threshold?: number; inkMode?: "black" | "original"; maxW?: number }
): HTMLCanvasElement {
  const threshold = options?.threshold ?? 165;
  const inkMode = options?.inkMode ?? "black";
  const maxW = options?.maxW ?? 600;

  const scale = img.naturalWidth > maxW ? maxW / img.naturalWidth : 1;
  const w = Math.max(100, Math.round(img.naturalWidth * scale));
  const h = Math.max(40, Math.round(img.naturalHeight * scale));

  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas unavailable");

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, w, h);
  ctx.drawImage(img, 0, 0, w, h);

  const imageData = ctx.getImageData(0, 0, w, h);
  const data = imageData.data;

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    const lum = 0.299 * r + 0.587 * g + 0.114 * b;

    if (lum >= threshold) {
      data[i] = 255;
      data[i + 1] = 255;
      data[i + 2] = 255;
    } else if (inkMode === "black") {
      const factor = Math.max(0, lum / threshold);
      const darkVal = Math.round(factor * 45);
      data[i] = darkVal;
      data[i + 1] = darkVal;
      data[i + 2] = darkVal;
    } else {
      data[i] = Math.max(0, Math.round(r * 0.8));
      data[i + 1] = Math.max(0, Math.round(g * 0.8));
      data[i + 2] = Math.max(0, Math.round(b * 0.8));
    }
  }

  ctx.putImageData(imageData, 0, 0);
  return canvas;
}

export interface DateOnPhotoOptions {
  width: number;
  height: number;
  candidateName?: string;
  photoDate?: string; // YYYY-MM-DD
  cropArea?: CropArea | null;
}

function formatDopDisplayDate(iso: string): string {
  if (!iso) return "";
  const parts = iso.split("-");
  if (parts.length !== 3) return iso;
  return `${parts[2]}-${parts[1]}-${parts[0]}`;
}

function fitNameLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  startFontPx: number,
  minFontPx: number,
  fontFamily: string
): { lines: string[]; fontPx: number } {
  const clean = text.trim();
  if (!clean) return { lines: [], fontPx: startFontPx };

  // Try 1 line from startFontPx down to minFontPx using integer px for clean glyph spacing
  for (let size = Math.floor(startFontPx); size >= Math.floor(minFontPx); size -= 1) {
    ctx.font = `600 ${size}px ${fontFamily}`;
    if (ctx.measureText(clean).width <= maxWidth) {
      return { lines: [clean], fontPx: size };
    }
  }

  // Wrap into 2 balanced lines
  const words = clean.split(/\s+/);
  let bestSplit: [string, string] | null = null;
  if (words.length >= 2) {
    let bestDiff = Infinity;
    for (let i = 1; i < words.length; i++) {
      const l1 = words.slice(0, i).join(" ");
      const l2 = words.slice(i).join(" ");
      const diff = Math.abs(l1.length - l2.length);
      if (diff < bestDiff) {
        bestDiff = diff;
        bestSplit = [l1, l2];
      }
    }
  } else {
    const mid = Math.ceil(clean.length / 2);
    bestSplit = [clean.slice(0, mid), clean.slice(mid)];
  }

  const lines = bestSplit ?? [clean];
  for (let size = Math.floor(minFontPx) + 1; size >= 7; size -= 1) {
    ctx.font = `600 ${size}px ${fontFamily}`;
    if (lines.every((line) => ctx.measureText(line).width <= maxWidth)) {
      return { lines, fontPx: size };
    }
  }

  return { lines, fontPx: 7 };
}

export function renderDateOnPhotoCanvas(
  img: HTMLImageElement,
  options: DateOnPhotoOptions
): HTMLCanvasElement {
  const outW = Math.max(1, Math.round(options.width));
  const outH = Math.max(1, Math.round(options.height));
  const rawName = (options.candidateName ?? "").trim();
  const displayName = /[a-zA-Z]/.test(rawName) ? rawName.toUpperCase() : rawName;
  const dateText = options.photoDate ? `DOP: ${formatDopDisplayDate(options.photoDate)}` : "";

  const canvas = document.createElement("canvas");
  canvas.width = outW;
  canvas.height = outH;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas unavailable");

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, outW, outH);

  // If neither name nor date is provided, render plain photo
  if (!displayName && !dateText) {
    const plain = options.cropArea
      ? renderCroppedCanvas(img, options.cropArea, outW, outH)
      : renderImageToCanvas(img, outW, outH, "cover");
    ctx.drawImage(plain, 0, 0);
    return canvas;
  }

  const fontFamily = "'Segoe UI', Roboto, 'Noto Sans Gujarati', sans-serif";
  if ("letterSpacing" in ctx) {
    (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = "0px";
  }
  const padX = Math.max(8, Math.round(outW * 0.06));
  const maxTextW = outW - padX;
  const startNameFont = Math.max(10, Math.round(outW * 0.068));
  const minNameFont = Math.max(8, Math.round(outW * 0.055));

  const { lines: nameLines, fontPx: nameFontPx } = fitNameLines(
    ctx,
    displayName,
    maxTextW,
    startNameFont,
    minNameFont,
    fontFamily
  );

  let dateFontPx = Math.max(8, Math.round(outW * 0.056));
  if (dateText) {
    for (let s = dateFontPx; s >= 7; s -= 1) {
      ctx.font = `600 ${s}px ${fontFamily}`;
      if (ctx.measureText(dateText).width <= maxTextW) {
        dateFontPx = s;
        break;
      }
    }
  }

  const lineGap = Math.max(2, Math.round(outH * 0.015));
  const padY = Math.max(4, Math.round(outH * 0.025));
  const nameBlockH = nameLines.length > 0 ? nameLines.length * (nameFontPx + lineGap) : 0;
  const dateBlockH = dateText ? dateFontPx + lineGap : 0;
  const stripH = Math.min(Math.round(outH * 0.34), Math.max(18, Math.round(padY * 2 + nameBlockH + dateBlockH)));
  const photoAreaH = Math.max(20, outH - stripH);

  const photoCanvas = options.cropArea
    ? renderCroppedCanvas(img, options.cropArea, outW, photoAreaH)
    : renderImageToCanvas(img, outW, photoAreaH, "cover");
  ctx.drawImage(photoCanvas, 0, 0);

  // Clean white strip at bottom (never covers face/chin above photoAreaH)
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, photoAreaH, outW, stripH);

  ctx.strokeStyle = "#0f172a";
  ctx.lineWidth = Math.max(1, Math.round(outW / 180));
  ctx.beginPath();
  ctx.moveTo(0, photoAreaH);
  ctx.lineTo(outW, photoAreaH);
  ctx.stroke();

  ctx.fillStyle = "#0f172a";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  const totalContentH = nameBlockH + dateBlockH;
  let y = photoAreaH + (stripH - totalContentH) / 2;

  if (nameLines.length > 0) {
    ctx.font = `600 ${nameFontPx}px ${fontFamily}`;
    for (const line of nameLines) {
      y += (nameFontPx + lineGap) / 2;
      ctx.fillText(line, outW / 2, y);
      y += (nameFontPx + lineGap) / 2;
    }
  }

  if (dateText) {
    ctx.font = `600 ${dateFontPx}px ${fontFamily}`;
    y += (dateFontPx + lineGap) / 2;
    ctx.fillText(dateText, outW / 2, y);
  }

  return canvas;
}
