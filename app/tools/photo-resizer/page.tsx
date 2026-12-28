import type { Metadata } from "next";
import { PhotoResizerTool } from "@/components/tools/PhotoResizerTool";
import { SeoContentSection } from "@/components/SeoContentSection";

export const metadata: Metadata = {
  title: "Exam Photo & Signature Resizer (OJAS, SSC, UPSC, NEET, PAN)",
  description:
    "Resize and compress passport photo or signature to exact KB and pixel dimensions for OJAS, GPSC, SSC, UPSC, IBPS, NEET, and PAN forms.",
  alternates: { canonical: "/tools/photo-resizer" },
};

export default function PhotoResizerPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Exam Photo & Signature Resizer
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          1-click presets for OJAS, GPSC, SSC, UPSC, NEET, IBPS, PAN & Passport. 100%
          client-side — your photo never leaves your device.
        </p>
      </div>

      <PhotoResizerTool />

      <SeoContentSection
        toolId="photo-resizer"
        title="How to Resize Photo & Signature for Sarkari Forms"
        steps={[
          "Select your exam preset at the top (OJAS, GPSC, SSC, UPSC, NEET, IBPS, PAN, or Passport).",
          "Upload your passport photo or white-paper signature image — it resizes and compresses automatically on upload.",
          "Optional: open Advanced settings to adjust Width, Height, Target KB, or Fit Mode ('Crop & Fill' for photos, 'Fit White BG' for signatures), then click 'Resize & Compress Now'.",
          "Check the size status and download your ready JPG file.",
        ]}
        faqs={[
          {
            question: "Which fit mode should I use for Signature?",
            answer:
              "Use 'Fit White BG' for signatures so your signature is never cropped at the edges and stays centered on a clean white background.",
          },
          {
            question: "Can I resize photo to 15 KB for OJAS or 20–50 KB for SSC?",
            answer:
              "Yes! Simply click the 'OJAS / GPSC Photo' or 'SSC Photo' preset button and it will automatically set the exact pixel dimensions and KB limit.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/kb-compressor", label: "Exact KB Compressor" },
          { href: "/tools/date-on-photo", label: "Name & Date on Photo" },
          { href: "/presets/ojas-photo-resizer", label: "OJAS Photo Preset" },
          { href: "/presets/ssc-photo-resizer", label: "SSC Photo Preset" },
        ]}
      />
    </div>
  );
}
