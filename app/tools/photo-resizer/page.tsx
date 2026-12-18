import type { Metadata } from "next";
import { PhotoResizerTool } from "@/components/tools/PhotoResizerTool";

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
        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
          Exam Photo & Signature Resizer
        </h1>
        <p className="mt-1.5 text-sm text-slate-600">
          1-click presets for OJAS, GPSC, SSC, UPSC, NEET, IBPS, PAN & Passport. 100%
          client-side — your photo never leaves your device.
        </p>
      </div>

      <PhotoResizerTool />
    </div>
  );
}
