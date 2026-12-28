"use client";

import { useCallback, useEffect, useState } from "react";
import {
  AlertTriangle,
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  Download,
  FileText,
  Image as ImageIcon,
  RefreshCw,
  Sparkles,
  Trash2,
  Upload,
} from "lucide-react";
import { ExamKitConfig } from "@/lib/kits";
import { getPresetBySlug } from "@/lib/presets";
import { useLanguage } from "@/components/LanguageProvider";
import {
  cleanSignatureToCanvas,
  compressCanvasToTargetKb,
  CropArea,
  formatBytes,
  loadImageFromFile,
  ProcessedImageResult,
  renderCroppedCanvas,
  renderDateOnPhotoCanvas,
  renderImageToCanvas,
} from "@/lib/imageUtils";
import { ImageCropper } from "@/components/tools/ImageCropper";
import {
  compressPdfToTargetKb,
  isPasswordProtectedPdfError,
  mergePdfFiles,
} from "@/lib/pdfUtils";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

interface ExamFormKitToolProps {
  kit: ExamKitConfig;
}

interface DocResult {
  url: string;
  sizeBytes: number;
  pageCount: number;
}

function getImageErrorMessage(err: unknown): string {
  const msg = err instanceof Error ? err.message : "";
  if (msg.includes("Invalid file type")) {
    return "Invalid file type. Please choose a JPG, PNG, or WebP image. | અમાન્ય ફાઇલ. કૃપા કરીને JPG, PNG અથવા WebP ફોટો પસંદ કરો.";
  }
  if (msg.includes("25 MB")) {
    return "Image is too large (over 25 MB). Please choose a smaller photo. | ફોટો ખૂબ મોટો છે (25 MB થી વધુ). કૃપા કરીને નાનો ફોટો પસંદ કરો.";
  }
  return `${msg || "Could not process image."} | ઇમેજ પ્રોસેસ થઈ શકી નથી.`;
}

const KIT_I18N = {
  en: {
    step1Title: (name: string) => `1. Passport Photo (${name})`,
    step1Sub: (w: number, h: number, min: number, max: number) =>
      `ફોટો અપલોડ કરો — આપમેળે ${w}×${h} px અને ${min}–${max} KB માં તૈયાર થઈ જશે.`,
    uploadPhoto: "Upload Passport Photo (JPG, PNG, WebP)",
    uploadPhotoGu: "પાસપોર્ટ ફોટો પસંદ કરો",
    step2Title: (name: string) => `2. Signature (${name})`,
    step2Sub: (min: number, max: number) =>
      `સહી અપલોડ કરો — ઈચ્છો તો કાગળનું બેકગ્રાઉન્ડ સફેદ કરો અને ${min}–${max} KB માં તૈયાર કરો.`,
    uploadSig: "Upload Signature Image (JPG, PNG, WebP)",
    uploadSigGu: "કોરા સફેદ કાગળ પર કરેલી સહી અપલોડ કરો",
    cleanLabel: "Clean white paper background before resizing",
    cleanLabelGu: "(સહીનું બેકગ્રાઉન્ડ સફેદ કરો)",
    step3Title: (name: string) => `3. Optional: Marksheets & Certificates (${name})`,
    optionalBadge: "Optional",
    step3Desc: "Keep ready for document verification. Merge PDFs or scanned photos into one PDF.",
    step3Gu: "વૈકલ્પિક — દસ્તાવેજ ચકાસણી (Document Verification) માટે માર્કશીટ અને સર્ટિફિકેટ એક PDF માં તૈયાર રાખો.",
    addDocs: "Add Marksheets / Certificates (PDF, JPG, PNG)",
    addDocsGu: "એક અથવા વધુ PDF કે ફોટો ઉમેરો (અનલોક કરેલી PDF)",
    compressLabel: "Compress PDF under (KB):",
    createPdf: (name: string) => `Create ${name}`,
    step4Title: (n: number) => `4. Ready Files Summary (${n} ready)`,
    step4Sub: "ફોર્મમાં દરેક ફાઇલ અલગ-અલગ અપલોડ કરવાની હોય છે, એટલે નીચેથી દરેક ફાઇલ સીધી ડાઉનલોડ કરો.",
    emptySummary: "Upload your photo or signature above to see your ready files here.",
    downloadBtn: (name: string) => `Download ${name}`,
    downloadAll: (n: number) => `Download all files (${n})`,
    downloadAllNote:
      "Some browsers may block multiple downloads at once — use the individual buttons above if needed.",
    withinLimit: (min: number, max: number) => `Within official limit (${min}–${max} KB)`,
    outsideLimit: (min: number, max: number) => `Outside ${min}–${max} KB limit`,
    dopToggle: "Add Name & Date on Photo (DOP)",
    dopNotice: "Use only if your exam notice asks for it.",
    dopNameLabel: "Name on photo (optional)",
    dopNamePlaceholder: "e.g. RAHULBHAI PATEL",
    dopDateLabel: "Date of photo (optional)",
    dopFutureErr: "Future photo date is not allowed. | ભવિષ્યની તારીખ માન્ય નથી.",
    dopCropHint: "Adjust photo crop above the name/date strip:",
    dopUpdateBtn: "Update photo with crop",
  },
  gu: {
    step1Title: (name: string) => `1. પાસપોર્ટ ફોટો (${name})`,
    step1Sub: (w: number, h: number, min: number, max: number) =>
      `ફોટો અપલોડ કરો — આપમેળે ${w}×${h} px અને ${min}–${max} KB માં તૈયાર થઈ જશે.`,
    uploadPhoto: "પાસપોર્ટ ફોટો અપલોડ કરો (JPG, PNG, WebP)",
    uploadPhotoGu: "પાસપોર્ટ ફોટો પસંદ કરો",
    step2Title: (name: string) => `2. સહી (${name})`,
    step2Sub: (min: number, max: number) =>
      `સહી અપલોડ કરો — ઈચ્છો તો કાગળનું બેકગ્રાઉન્ડ સફેદ કરો અને ${min}–${max} KB માં તૈયાર કરો.`,
    uploadSig: "સહીનો ફોટો અપલોડ કરો (JPG, PNG, WebP)",
    uploadSigGu: "કોરા સફેદ કાગળ પર કરેલી સહી અપલોડ કરો",
    cleanLabel: "રિસાઇઝ કરતાં પહેલાં કાગળનું બેકગ્રાઉન્ડ સફેદ કરો",
    cleanLabelGu: "",
    step3Title: (name: string) => `3. વૈકલ્પિક: માર્કશીટ અને સર્ટિફિકેટ (${name})`,
    optionalBadge: "વૈકલ્પિક",
    step3Desc: "દસ્તાવેજ ચકાસણી (Document Verification) માટે માર્કશીટ અને સર્ટિફિકેટ એક PDF માં તૈયાર રાખો.",
    step3Gu: "",
    addDocs: "માર્કશીટ / સર્ટિફિકેટ ઉમેરો (PDF, JPG, PNG)",
    addDocsGu: "એક અથવા વધુ PDF કે ફોટો ઉમેરો (અનલોક કરેલી PDF)",
    compressLabel: "PDF સાઇઝ આનાથી ઓછી રાખો (KB):",
    createPdf: (name: string) => `${name} બનાવો`,
    step4Title: (n: number) => `4. તૈયાર ફાઇલો (${n} તૈયાર)`,
    step4Sub: "ફોર્મમાં દરેક ફાઇલ અલગ-અલગ અપલોડ કરવાની હોય છે, એટલે નીચેથી દરેક ફાઇલ સીધી ડાઉનલોડ કરો.",
    emptySummary: "તમારો ફોટો કે સહી ઉપર અપલોડ કરો એટલે તૈયાર ફાઇલો અહીં દેખાશે.",
    downloadBtn: (name: string) => `${name} ડાઉનલોડ કરો`,
    downloadAll: (n: number) => `બધી ફાઇલો ડાઉનલોડ કરો (${n})`,
    downloadAllNote:
      "કેટલાક બ્રાઉઝર એકસાથે વધુ ફાઇલો રોકી શકે છે — જરૂર પડે તો ઉપરના અલગ બટન વાપરો.",
    withinLimit: (min: number, max: number) => `સત્તાવાર મર્યાદામાં છે (${min}–${max} KB)`,
    outsideLimit: (min: number, max: number) => `${min}–${max} KB મર્યાદાની બહાર છે`,
    dopToggle: "ફોટો પર નામ અને તારીખ (DOP) ઉમેરો",
    dopNotice: "તમારી પરીક્ષાની જાહેરાતમાં માંગ્યું હોય તો જ વાપરો.",
    dopNameLabel: "ફોટો પર નામ (વૈકલ્પિક)",
    dopNamePlaceholder: "દા.ત. રાહુલભાઈ પટેલ",
    dopDateLabel: "ફોટો પાડ્યાની તારીખ (વૈકલ્પિક)",
    dopFutureErr: "ભવિષ્યની તારીખ માન્ય નથી.",
    dopCropHint: "નામ/તારીખ પટ્ટીની ઉપર ફોટો ક્રોપ સેટ કરો:",
    dopUpdateBtn: "ક્રોપ સાથે ફોટો અપડેટ કરો",
  },
  hi: {
    step1Title: (name: string) => `1. पासपोर्ट फोटो (${name})`,
    step1Sub: (w: number, h: number, min: number, max: number) =>
      `फोटो अपलोड करें — अपने आप ${w}×${h} px और ${min}–${max} KB में तैयार हो जाएगा।`,
    uploadPhoto: "पासपोर्ट फोटो अपलोड करें (JPG, PNG, WebP)",
    uploadPhotoGu: "पासपोर्ट फोटो चुनें",
    step2Title: (name: string) => `2. हस्ताक्षर (${name})`,
    step2Sub: (min: number, max: number) =>
      `हस्ताक्षर अपलोड करें — चाहें तो बैकग्राउंड सफेद करें और ${min}–${max} KB में तैयार करें।`,
    uploadSig: "हस्ताक्षर इमेज अपलोड करें (JPG, PNG, WebP)",
    uploadSigGu: "सादे सफेद कागज पर किए गए हस्ताक्षर अपलोड करें",
    cleanLabel: "रिसाइज करने से पहले कागज का बैकग्राउंड सफेद करें",
    cleanLabelGu: "",
    step3Title: (name: string) => `3. वैकल्पिक: मार्कशीट और सर्टिफिकेट (${name})`,
    optionalBadge: "वैकल्पिक",
    step3Desc: "डॉक्यूमेंट वेरिफिकेशन के लिए मार्कशीट और सर्टिफिकेट एक PDF में तैयार रखें।",
    step3Gu: "",
    addDocs: "मार्कशीट / सर्टिफिकेट जोड़ें (PDF, JPG, PNG)",
    addDocsGu: "एक या अधिक PDF या फोटो जोड़ें (अनलॉक PDF)",
    compressLabel: "PDF साइज इससे कम रखें (KB):",
    createPdf: (name: string) => `${name} बनाएं`,
    step4Title: (n: number) => `4. तैयार फाइलें (${n} तैयार)`,
    step4Sub: "फॉर्म में हर फाइल अलग-अलग अपलोड करनी होती है, इसलिए नीचे से हर फाइल सीधे डाउनलोड करें।",
    emptySummary: "अपना फोटो या हस्ताक्षर ऊपर अपलोड करें, तैयार फाइलें यहां दिखेंगी।",
    downloadBtn: (name: string) => `${name} डाउनलोड करें`,
    downloadAll: (n: number) => `सभी फाइलें डाउनलोड करें (${n})`,
    downloadAllNote:
      "कुछ ब्राउज़र एक साथ कई डाउनलोड रोक सकते हैं — जरूरत हो तो ऊपर के अलग बटन इस्तेमाल करें।",
    withinLimit: (min: number, max: number) => `आधिकारिक सीमा में है (${min}–${max} KB)`,
    outsideLimit: (min: number, max: number) => `${min}–${max} KB सीमा से बाहर है`,
    dopToggle: "फोटो पर नाम और तारीख (DOP) जोड़ें",
    dopNotice: "यदि आपके परीक्षा नोटिफिकेशन में मांगा गया हो तभी उपयोग करें।",
    dopNameLabel: "फोटो पर नाम (वैकल्पिक)",
    dopNamePlaceholder: "जैसे RAHULBHAI PATEL",
    dopDateLabel: "फोटो की तारीख (वैकल्पिक)",
    dopFutureErr: "भविष्य की तारीख मान्य नहीं है।",
    dopCropHint: "नाम/तारीख पट्टी के ऊपर फोटो क्रॉप सेट करें:",
    dopUpdateBtn: "क्रॉप के साथ फोटो अपडेट करें",
  },
} as const;

export function ExamFormKitTool({ kit }: ExamFormKitToolProps) {
  const { lang } = useLanguage();
  const ui = KIT_I18N[lang];
  const photoPreset = getPresetBySlug(kit.photoPresetSlug)!;
  const sigPreset = getPresetBySlug(kit.signaturePresetSlug)!;

  // Step 1: Photo state (memory only)
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [photoPreviewUrl, setPhotoPreviewUrl] = useState<string | null>(null);
  const [photoCrop, setPhotoCrop] = useState<CropArea | null>(null);
  const [useDop, setUseDop] = useState(false);
  const [dopName, setDopName] = useState("");
  const [todayIso] = useState(() => new Date().toISOString().slice(0, 10));
  const [dopDate, setDopDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [dopDateError, setDopDateError] = useState<string | null>(null);
  const [photoResult, setPhotoResult] = useState<ProcessedImageResult | null>(null);
  const [photoLoading, setPhotoLoading] = useState(false);
  const [photoError, setPhotoError] = useState<string | null>(null);
  const [photoDownloaded, setPhotoDownloaded] = useState(false);

  const handlePhotoCropChange = useCallback((crop: CropArea) => {
    setPhotoCrop(crop);
  }, []);

  // Step 2: Signature state (memory only)
  const [sigFile, setSigFile] = useState<File | null>(null);
  const [sigBeforeUrl, setSigBeforeUrl] = useState<string | null>(null);
  const [cleanSig, setCleanSig] = useState(true);
  const [sigResult, setSigResult] = useState<ProcessedImageResult | null>(null);
  const [sigLoading, setSigLoading] = useState(false);
  const [sigError, setSigError] = useState<string | null>(null);
  const [sigDownloaded, setSigDownloaded] = useState(false);

  // Step 3: Optional Document Verification PDF state (memory only)
  const [docFiles, setDocFiles] = useState<File[]>([]);
  const [compressDocs, setCompressDocs] = useState(false);
  const [docTargetKb, setDocTargetKb] = useState(500);
  const [docResult, setDocResult] = useState<DocResult | null>(null);
  const [docLoading, setDocLoading] = useState(false);
  const [docProgress, setDocProgress] = useState("");
  const [docError, setDocError] = useState<string | null>(null);
  const [docDownloaded, setDocDownloaded] = useState(false);

  // Warn before leaving if any ready file has not been downloaded
  const hasPendingDownloads =
    (Boolean(photoResult) && !photoDownloaded) ||
    (Boolean(sigResult) && !sigDownloaded) ||
    (Boolean(docResult) && !docDownloaded);

  useEffect(() => {
    if (!hasPendingDownloads) return;
    const handler = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", handler);
    return () => window.removeEventListener("beforeunload", handler);
  }, [hasPendingDownloads]);

  useEffect(() => {
    return () => {
      if (photoPreviewUrl) URL.revokeObjectURL(photoPreviewUrl);
    };
  }, [photoPreviewUrl]);

  useEffect(() => {
    return () => {
      if (photoResult?.url) URL.revokeObjectURL(photoResult.url);
    };
  }, [photoResult?.url]);

  useEffect(() => {
    return () => {
      if (sigBeforeUrl) URL.revokeObjectURL(sigBeforeUrl);
    };
  }, [sigBeforeUrl]);

  useEffect(() => {
    return () => {
      if (sigResult?.url) URL.revokeObjectURL(sigResult.url);
    };
  }, [sigResult?.url]);

  useEffect(() => {
    return () => {
      if (docResult?.url) URL.revokeObjectURL(docResult.url);
    };
  }, [docResult?.url]);

  const processPhoto = useCallback(
    async (
      file: File,
      dopEnabled: boolean,
      nameVal: string,
      dateVal: string,
      cropVal: CropArea | null
    ) => {
      setPhotoLoading(true);
      setPhotoError(null);
      setPhotoDownloaded(false);
      try {
        if (!file.type.startsWith("image/")) {
          throw new Error("Invalid file type.");
        }
        const img = await loadImageFromFile(file);
        const canvas = dopEnabled
          ? renderDateOnPhotoCanvas(img, {
              width: photoPreset.widthPx,
              height: photoPreset.heightPx,
              candidateName: nameVal,
              photoDate: dateVal,
              cropArea: cropVal,
            })
          : cropVal
          ? renderCroppedCanvas(img, cropVal, photoPreset.widthPx, photoPreset.heightPx)
          : renderImageToCanvas(
              img,
              photoPreset.widthPx,
              photoPreset.heightPx,
              "cover"
            );
        const processed = await compressCanvasToTargetKb(
          canvas,
          photoPreset.targetKb,
          "image/jpeg",
          photoPreset.minKb
        );
        setPhotoResult((prev) => {
          if (prev?.url) URL.revokeObjectURL(prev.url);
          return processed;
        });
      } catch (err) {
        setPhotoError(getImageErrorMessage(err));
        setPhotoResult(null);
      } finally {
        setPhotoLoading(false);
      }
    },
    [photoPreset.heightPx, photoPreset.minKb, photoPreset.targetKb, photoPreset.widthPx]
  );

  const processSignature = useCallback(
    async (file: File, shouldClean: boolean) => {
      setSigLoading(true);
      setSigError(null);
      setSigDownloaded(false);
      try {
        if (!file.type.startsWith("image/")) {
          throw new Error("Invalid file type.");
        }
        const img = await loadImageFromFile(file);
        const source: HTMLImageElement | HTMLCanvasElement = shouldClean
          ? cleanSignatureToCanvas(img, { threshold: 165, inkMode: "black" })
          : img;
        const resized = renderImageToCanvas(
          source,
          sigPreset.widthPx,
          sigPreset.heightPx,
          "contain"
        );
        const processed = await compressCanvasToTargetKb(
          resized,
          sigPreset.targetKb,
          "image/jpeg",
          sigPreset.minKb
        );
        setSigResult((prev) => {
          if (prev?.url) URL.revokeObjectURL(prev.url);
          return processed;
        });
      } catch (err) {
        setSigError(getImageErrorMessage(err));
        setSigResult(null);
      } finally {
        setSigLoading(false);
      }
    },
    [sigPreset.heightPx, sigPreset.minKb, sigPreset.targetKb, sigPreset.widthPx]
  );

  function handlePhotoChange(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (!f) return;
    setPhotoFile(f);
    setPhotoCrop(null);
    if (photoPreviewUrl) URL.revokeObjectURL(photoPreviewUrl);
    if (f.type.startsWith("image/")) {
      setPhotoPreviewUrl(URL.createObjectURL(f));
    } else {
      setPhotoPreviewUrl(null);
    }
    void processPhoto(f, useDop, dopName, dopDate, null);
  }

  function handleToggleDop(next: boolean) {
    setUseDop(next);
    if (photoFile) {
      void processPhoto(photoFile, next, dopName, dopDate, photoCrop);
    }
  }

  function handleDopNameChange(val: string) {
    setDopName(val);
    if (photoFile && useDop) {
      void processPhoto(photoFile, true, val, dopDate, photoCrop);
    }
  }

  function handleDopDateChange(val: string) {
    if (val && val > todayIso) {
      setDopDateError(ui.dopFutureErr);
      return;
    }
    setDopDateError(null);
    setDopDate(val);
    if (photoFile && useDop) {
      void processPhoto(photoFile, true, dopName, val, photoCrop);
    }
  }

  function handleSigChange(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (!f) return;
    setSigFile(f);
    if (sigBeforeUrl) URL.revokeObjectURL(sigBeforeUrl);
    if (f.type.startsWith("image/")) {
      setSigBeforeUrl(URL.createObjectURL(f));
    } else {
      setSigBeforeUrl(null);
    }
    void processSignature(f, cleanSig);
  }

  function toggleCleanSig(next: boolean) {
    setCleanSig(next);
    if (sigFile) {
      void processSignature(sigFile, next);
    }
  }

  function handleAddDocFiles(e: React.ChangeEvent<HTMLInputElement>) {
    const picked = Array.from(e.target.files ?? []);
    if (!picked.length) return;
    setDocError(null);
    setDocDownloaded(false);

    const invalid = picked.find(
      (f) =>
        f.type !== "application/pdf" &&
        !f.name.toLowerCase().endsWith(".pdf") &&
        !f.type.startsWith("image/")
    );
    if (invalid) {
      setDocError(
        `Unsupported file "${invalid.name}". Use PDF or JPG/PNG images. | અમાન્ય ફાઇલ "${invalid.name}". PDF અથવા JPG/PNG ફોટો પસંદ કરો.`
      );
      e.target.value = "";
      return;
    }

    setDocFiles((prev) => [...prev, ...picked]);
    setDocResult((prev) => {
      if (prev?.url) URL.revokeObjectURL(prev.url);
      return null;
    });
    e.target.value = "";
  }

  function moveDocFile(idx: number, dir: -1 | 1) {
    const next = [...docFiles];
    const target = idx + dir;
    if (target < 0 || target >= next.length) return;
    [next[idx], next[target]] = [next[target], next[idx]];
    setDocFiles(next);
    setDocResult(null);
  }

  function removeDocFile(idx: number) {
    setDocFiles((prev) => prev.filter((_, i) => i !== idx));
    setDocResult(null);
  }

  async function handleBuildDocumentsPdf() {
    if (docFiles.length === 0) return;
    setDocLoading(true);
    setDocError(null);
    setDocDownloaded(false);
    setDocProgress("Combining files...");
    try {
      const merged = await mergePdfFiles(docFiles, { allowImages: true });
      let finalBlob = merged.blob;
      let pages = merged.pageCount;

      if (compressDocs) {
        setDocProgress("Compressing PDF...");
        const buf = await merged.blob.arrayBuffer();
        const compressed = await compressPdfToTargetKb(buf, docTargetKb, setDocProgress);
        finalBlob = compressed.blob;
        pages = compressed.pages;
      }

      setDocResult((prev) => {
        if (prev?.url) URL.revokeObjectURL(prev.url);
        return {
          url: URL.createObjectURL(finalBlob),
          sizeBytes: finalBlob.size,
          pageCount: pages,
        };
      });
      setDocProgress("");
    } catch (err) {
      if (isPasswordProtectedPdfError(err)) {
        setDocError(
          "One of your PDFs is password-protected. Unlock it first using our PDF Password Remover. | તમારી PDF પાસવર્ડથી લોક છે. પહેલા PDF Password Remover થી અનલોક કરો."
        );
      } else {
        const msg = err instanceof Error ? err.message : "Could not build PDF.";
        setDocError(`${msg} | PDF બની શકી નથી.`);
      }
      setDocProgress("");
    } finally {
      setDocLoading(false);
    }
  }

  function triggerDownload(url: string, filename: string) {
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  function handleDownloadAllSequential() {
    const items: { url: string; name: string; mark: () => void }[] = [];
    if (photoResult) {
      items.push({
        url: photoResult.url,
        name: kit.photoFileName,
        mark: () => setPhotoDownloaded(true),
      });
    }
    if (sigResult) {
      items.push({
        url: sigResult.url,
        name: kit.signatureFileName,
        mark: () => setSigDownloaded(true),
      });
    }
    if (docResult) {
      items.push({
        url: docResult.url,
        name: kit.documentsFileName,
        mark: () => setDocDownloaded(true),
      });
    }
    items.forEach((item, idx) => {
      setTimeout(() => {
        triggerDownload(item.url, item.name);
        item.mark();
      }, idx * 450);
    });
  }

  const photoWithinLimit =
    photoResult !== null &&
    photoResult.sizeBytes >= photoPreset.minKb * 1024 &&
    photoResult.sizeBytes <= photoPreset.maxKb * 1024;

  const sigWithinLimit =
    sigResult !== null &&
    sigResult.sizeBytes >= sigPreset.minKb * 1024 &&
    sigResult.sizeBytes <= sigPreset.maxKb * 1024;

  const readyCount =
    (photoResult ? 1 : 0) + (sigResult ? 1 : 0) + (docResult ? 1 : 0);

  return (
    <div className="space-y-6">
      {/* Step 1: Photo */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
              <ImageIcon className="h-5 w-5 text-primary" />
              <span>{ui.step1Title(kit.photoFileName)}</span>
            </CardTitle>
            <Badge variant="secondary">
              {photoPreset.widthPx}×{photoPreset.heightPx} px • {photoPreset.minKb}–
              {photoPreset.maxKb} KB
            </Badge>
          </div>
          <p lang={lang === "hi" ? "hi" : "gu"} className="text-xs text-muted-foreground">
            {ui.step1Sub(
              photoPreset.widthPx,
              photoPreset.heightPx,
              photoPreset.minKb,
              photoPreset.maxKb
            )}
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-border bg-muted/40 px-4 py-5 text-center transition hover:border-primary hover:bg-muted/70">
            <Upload className="h-6 w-6 text-primary" />
            <span className="mt-1.5 text-sm font-semibold text-foreground">
              {photoFile ? photoFile.name : ui.uploadPhoto}
            </span>
            <span lang={lang === "hi" ? "hi" : "gu"} className="mt-0.5 text-xs text-muted-foreground">
              {photoFile ? `Original: ${formatBytes(photoFile.size)}` : ui.uploadPhotoGu}
            </span>
            <input
              type="file"
              accept="image/*"
              onChange={handlePhotoChange}
              className="hidden"
            />
          </label>

          <div className="space-y-2 rounded-lg border border-border bg-muted/30 p-3">
            <label className="flex cursor-pointer items-center gap-2.5 text-xs font-medium text-foreground">
              <input
                type="checkbox"
                checked={useDop}
                onChange={(e) => handleToggleDop(e.target.checked)}
                className="h-4 w-4 accent-primary"
              />
              <span>{ui.dopToggle}</span>
            </label>
            <p className="text-[11px] font-medium text-amber-700 dark:text-amber-300">
              {ui.dopNotice}
            </p>

            {useDop && (
              <div className="space-y-3 border-t border-border pt-2.5">
                <div className="grid gap-2.5 sm:grid-cols-2">
                  <div className="space-y-1">
                    <label className="text-[11px] font-medium text-foreground">
                      {ui.dopNameLabel}
                    </label>
                    <Input
                      type="text"
                      value={dopName}
                      onChange={(e) => handleDopNameChange(e.target.value)}
                      placeholder={ui.dopNamePlaceholder}
                      className="h-8 text-xs"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[11px] font-medium text-foreground">
                      {ui.dopDateLabel}
                    </label>
                    <Input
                      type="date"
                      max={todayIso}
                      value={dopDate}
                      onChange={(e) => handleDopDateChange(e.target.value)}
                      className="h-8 text-xs"
                    />
                  </div>
                </div>
                {dopDateError && (
                  <p className="text-[11px] font-medium text-destructive">{dopDateError}</p>
                )}

                {photoPreviewUrl && (
                  <div className="space-y-2">
                    <p className="text-[11px] text-muted-foreground">{ui.dopCropHint}</p>
                    <ImageCropper
                      imageUrl={photoPreviewUrl}
                      aspectRatio={photoPreset.widthPx / Math.max(1, photoPreset.heightPx - 40)}
                      onCropChange={handlePhotoCropChange}
                    />
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={() =>
                        photoFile &&
                        void processPhoto(photoFile, true, dopName, dopDate, photoCrop)
                      }
                    >
                      <RefreshCw className="h-3.5 w-3.5" />
                      {ui.dopUpdateBtn}
                    </Button>
                  </div>
                )}
              </div>
            )}
          </div>

          {photoError && (
            <Alert variant="destructive" className="text-xs font-medium">
              {photoError}
            </Alert>
          )}

          {photoLoading && (
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <RefreshCw className="h-4 w-4 animate-spin text-primary" />
              <span>Resizing photo... / ફોટો રિસાઇઝ થઈ રહ્યો છે...</span>
            </div>
          )}

          {photoResult && !photoLoading && (
            <div className="flex flex-wrap items-center gap-4 rounded-lg border border-border bg-muted/30 p-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={photoResult.url}
                alt="OJAS photo preview"
                className="h-24 w-auto rounded border border-border bg-white object-contain"
              />
              <div className="space-y-1.5 text-xs">
                <div className="flex flex-wrap gap-1.5">
                  <Badge variant={photoWithinLimit ? "success" : "destructive"}>
                    {formatBytes(photoResult.sizeBytes)}
                  </Badge>
                  <Badge variant="secondary">
                    {photoResult.width}×{photoResult.height} px
                  </Badge>
                </div>
                {photoWithinLimit ? (
                  <p className="flex items-center gap-1 font-semibold text-emerald-700 dark:text-emerald-300">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {ui.withinLimit(photoPreset.minKb, photoPreset.maxKb)}
                  </p>
                ) : (
                  <p className="flex items-center gap-1 font-semibold text-destructive">
                    <AlertTriangle className="h-3.5 w-3.5" />
                    {ui.outsideLimit(photoPreset.minKb, photoPreset.maxKb)}
                  </p>
                )}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Step 2: Signature */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
              <Sparkles className="h-5 w-5 text-primary" />
              <span>{ui.step2Title(kit.signatureFileName)}</span>
            </CardTitle>
            <Badge variant="secondary">
              {sigPreset.widthPx}×{sigPreset.heightPx} px • {sigPreset.minKb}–
              {sigPreset.maxKb} KB
            </Badge>
          </div>
          <p lang={lang === "hi" ? "hi" : "gu"} className="text-xs text-muted-foreground">
            {ui.step2Sub(sigPreset.minKb, sigPreset.maxKb)}
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-border bg-muted/40 px-4 py-5 text-center transition hover:border-primary hover:bg-muted/70">
            <Upload className="h-6 w-6 text-primary" />
            <span className="mt-1.5 text-sm font-semibold text-foreground">
              {sigFile ? sigFile.name : ui.uploadSig}
            </span>
            <span lang={lang === "hi" ? "hi" : "gu"} className="mt-0.5 text-xs text-muted-foreground">
              {sigFile ? `Original: ${formatBytes(sigFile.size)}` : ui.uploadSigGu}
            </span>
            <input
              type="file"
              accept="image/*"
              onChange={handleSigChange}
              className="hidden"
            />
          </label>

          <label className="flex cursor-pointer items-center gap-2.5 rounded-lg border border-border bg-muted/30 px-3 py-2 text-xs font-medium text-foreground">
            <input
              type="checkbox"
              checked={cleanSig}
              onChange={(e) => toggleCleanSig(e.target.checked)}
              className="h-4 w-4 accent-primary"
            />
            <span>
              {ui.cleanLabel}{" "}
              {ui.cleanLabelGu && (
                <span lang="gu" className="text-muted-foreground">
                  {ui.cleanLabelGu}
                </span>
              )}
            </span>
          </label>

          {sigError && (
            <Alert variant="destructive" className="text-xs font-medium">
              {sigError}
            </Alert>
          )}

          {sigLoading && (
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <RefreshCw className="h-4 w-4 animate-spin text-primary" />
              <span>Processing signature... / સહી તૈયાર થઈ રહી છે...</span>
            </div>
          )}

          {sigResult && !sigLoading && (
            <div className="space-y-3 rounded-lg border border-border bg-muted/30 p-3">
              <div className="grid gap-3 sm:grid-cols-2">
                {sigBeforeUrl && (
                  <div className="space-y-1">
                    <span className="text-[11px] font-semibold uppercase text-muted-foreground">
                      Before / પહેલાં
                    </span>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={sigBeforeUrl}
                      alt="Original signature before cleaning"
                      className="h-20 w-full rounded border border-border bg-white object-contain p-1"
                    />
                  </div>
                )}
                <div className="space-y-1">
                  <span className="text-[11px] font-semibold uppercase text-primary">
                    After ({sigResult.width}×{sigResult.height}) / પછી
                  </span>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={sigResult.url}
                    alt="Processed OJAS signature"
                    className="h-20 w-full rounded border border-border bg-white object-contain p-1"
                  />
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <Badge variant={sigWithinLimit ? "success" : "destructive"}>
                  {formatBytes(sigResult.sizeBytes)}
                </Badge>
                <Badge variant="secondary">
                  {sigResult.width}×{sigResult.height} px
                </Badge>
                {sigWithinLimit ? (
                  <span className="flex items-center gap-1 font-semibold text-emerald-700 dark:text-emerald-300">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {ui.withinLimit(sigPreset.minKb, sigPreset.maxKb)}
                  </span>
                ) : (
                  <span className="flex items-center gap-1 font-semibold text-destructive">
                    <AlertTriangle className="h-3.5 w-3.5" />
                    {ui.outsideLimit(sigPreset.minKb, sigPreset.maxKb)}
                  </span>
                )}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Step 3: Optional Document Verification PDF */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
              <FileText className="h-5 w-5 text-primary" />
              <span>{ui.step3Title(kit.documentsFileName)}</span>
            </CardTitle>
            <Badge variant="outline">{ui.optionalBadge}</Badge>
          </div>
          <p className="text-xs text-muted-foreground">{ui.step3Desc}</p>
          {ui.step3Gu && (
            <p lang="gu" className="text-xs text-foreground/85">
              {ui.step3Gu}
            </p>
          )}
        </CardHeader>
        <CardContent className="space-y-4">
          <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-border bg-muted/40 px-4 py-5 text-center transition hover:border-primary hover:bg-muted/70">
            <Upload className="h-6 w-6 text-primary" />
            <span className="mt-1.5 text-sm font-semibold text-foreground">
              {ui.addDocs}
            </span>
            <span lang={lang === "hi" ? "hi" : "gu"} className="mt-0.5 text-xs text-muted-foreground">
              {ui.addDocsGu}
            </span>
            <input
              type="file"
              accept="application/pdf,image/*"
              multiple
              onChange={handleAddDocFiles}
              className="hidden"
            />
          </label>

          {docFiles.length > 0 && (
            <div className="space-y-2">
              {docFiles.map((f, i) => (
                <div
                  key={`${f.name}-${i}`}
                  className="flex items-center justify-between gap-2 rounded-lg border border-border bg-muted/30 px-3 py-2 text-xs"
                >
                  <span className="truncate font-medium text-foreground">
                    {i + 1}. {f.name} ({formatBytes(f.size)})
                  </span>
                  <div className="flex shrink-0 items-center gap-1">
                    <Button
                      type="button"
                      size="sm"
                      variant="ghost"
                      onClick={() => moveDocFile(i, -1)}
                      disabled={i === 0}
                      aria-label="Move up"
                    >
                      <ArrowUp className="h-3.5 w-3.5" />
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant="ghost"
                      onClick={() => moveDocFile(i, 1)}
                      disabled={i === docFiles.length - 1}
                      aria-label="Move down"
                    >
                      <ArrowDown className="h-3.5 w-3.5" />
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant="ghost"
                      onClick={() => removeDocFile(i)}
                      aria-label="Remove file"
                    >
                      <Trash2 className="h-3.5 w-3.5 text-destructive" />
                    </Button>
                  </div>
                </div>
              ))}

              <div className="flex flex-wrap items-center gap-3 rounded-lg border border-border bg-muted/20 px-3 py-2 text-xs">
                <label className="flex cursor-pointer items-center gap-2 font-medium">
                  <input
                    type="checkbox"
                    checked={compressDocs}
                    onChange={(e) => {
                      setCompressDocs(e.target.checked);
                      setDocResult(null);
                    }}
                    className="h-4 w-4 accent-primary"
                  />
                  <span>{ui.compressLabel}</span>
                </label>
                <Input
                  type="number"
                  min={50}
                  max={5000}
                  value={docTargetKb}
                  disabled={!compressDocs}
                  onChange={(e) => {
                    setDocTargetKb(Number(e.target.value) || 500);
                    setDocResult(null);
                  }}
                  className="h-8 w-24 text-xs"
                />
              </div>

              <Button
                type="button"
                onClick={handleBuildDocumentsPdf}
                disabled={docLoading}
                className="w-full"
              >
                <RefreshCw className={`h-4 w-4 ${docLoading ? "animate-spin" : ""}`} />
                {docLoading
                  ? docProgress || "Building PDF..."
                  : ui.createPdf(kit.documentsFileName)}
              </Button>
            </div>
          )}

          {docError && (
            <Alert variant="destructive" className="text-xs font-medium">
              {docError}
            </Alert>
          )}

          {docResult && !docLoading && (
            <div className="flex flex-wrap items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
              <CheckCircle2 className="h-4 w-4" />
              <span>
                {kit.documentsFileName} ready ({docResult.pageCount} pages •{" "}
                {formatBytes(docResult.sizeBytes)})
              </span>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Step 4: Summary & Individual Downloads */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base sm:text-lg">
            {ui.step4Title(readyCount)}
          </CardTitle>
          <p lang={lang === "hi" ? "hi" : "gu"} className="text-xs text-muted-foreground">
            {ui.step4Sub}
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          {readyCount === 0 ? (
            <p className="rounded-lg border border-dashed border-border py-6 text-center text-xs text-muted-foreground">
              {ui.emptySummary}
            </p>
          ) : (
            <div className="space-y-3">
              {photoResult && (
                <div className="flex flex-col gap-3 rounded-lg border border-border p-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={photoResult.url}
                      alt={kit.photoFileName}
                      className="h-14 w-11 rounded border border-border bg-white object-contain"
                    />
                    <div className="text-xs">
                      <p className="font-semibold text-foreground">{kit.photoFileName}</p>
                      <p className="text-muted-foreground">
                        {formatBytes(photoResult.sizeBytes)} • {photoResult.width}×
                        {photoResult.height} px
                      </p>
                    </div>
                  </div>
                  <Button variant="success" size="sm" asChild>
                    <a
                      href={photoResult.url}
                      download={kit.photoFileName}
                      onClick={() => setPhotoDownloaded(true)}
                    >
                      <Download className="h-4 w-4" />
                      {ui.downloadBtn(kit.photoFileName)}
                    </a>
                  </Button>
                </div>
              )}

              {sigResult && (
                <div className="flex flex-col gap-3 rounded-lg border border-border p-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={sigResult.url}
                      alt={kit.signatureFileName}
                      className="h-12 w-24 rounded border border-border bg-white object-contain p-0.5"
                    />
                    <div className="text-xs">
                      <p className="font-semibold text-foreground">{kit.signatureFileName}</p>
                      <p className="text-muted-foreground">
                        {formatBytes(sigResult.sizeBytes)} • {sigResult.width}×
                        {sigResult.height} px
                      </p>
                    </div>
                  </div>
                  <Button variant="success" size="sm" asChild>
                    <a
                      href={sigResult.url}
                      download={kit.signatureFileName}
                      onClick={() => setSigDownloaded(true)}
                    >
                      <Download className="h-4 w-4" />
                      {ui.downloadBtn(kit.signatureFileName)}
                    </a>
                  </Button>
                </div>
              )}

              {docResult && (
                <div className="flex flex-col gap-3 rounded-lg border border-border p-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded border border-border bg-muted">
                      <FileText className="h-6 w-6 text-primary" />
                    </div>
                    <div className="text-xs">
                      <p className="font-semibold text-foreground">{kit.documentsFileName}</p>
                      <p className="text-muted-foreground">
                        {formatBytes(docResult.sizeBytes)} • {docResult.pageCount} pages
                      </p>
                    </div>
                  </div>
                  <Button variant="success" size="sm" asChild>
                    <a
                      href={docResult.url}
                      download={kit.documentsFileName}
                      onClick={() => setDocDownloaded(true)}
                    >
                      <Download className="h-4 w-4" />
                      {ui.downloadBtn(kit.documentsFileName)}
                    </a>
                  </Button>
                </div>
              )}

              {readyCount > 1 && (
                <div className="space-y-1.5 border-t border-border pt-3">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={handleDownloadAllSequential}
                    className="w-full"
                  >
                    <Download className="h-4 w-4" />
                    {ui.downloadAll(readyCount)}
                  </Button>
                  <p className="text-center text-[11px] text-muted-foreground">
                    {ui.downloadAllNote}
                  </p>
                </div>
              )}
            </div>
          )}

          <Alert className="border-amber-500/40 bg-amber-500/10 text-xs font-medium text-amber-800 dark:text-amber-300">
            {lang === "hi" ? (
              <p lang="hi">
                अपनी परीक्षा का नोटिफिकेशन जांचें। केवल साइज सही होने का मतलब यह नहीं कि फॉर्म फाइल स्वीकार ही करेगा।
              </p>
            ) : lang === "gu" ? (
              <p lang="gu">
                તમારી પરીક્ષાની જાહેરાત ચકાસો. માત્ર સાઇઝ ચેકનો અર્થ એ નથી કે ફોર્મ ફાઇલ સ્વીકારશે જ.
              </p>
            ) : (
              <>
                <p>Check your exam notice. A size check does not mean the form will accept the file.</p>
                <p lang="gu" className="mt-0.5">
                  તમારી પરીક્ષાની જાહેરાત ચકાસો. માત્ર સાઇઝ ચેકનો અર્થ એ નથી કે ફોર્મ ફાઇલ સ્વીકારશે જ.
                </p>
              </>
            )}
          </Alert>
        </CardContent>
      </Card>
    </div>
  );
}
