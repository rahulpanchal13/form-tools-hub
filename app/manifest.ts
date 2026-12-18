import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "FormSeva Hub — Exam & Sarkari Form Tools",
    short_name: "FormSeva",
    description:
      "Resize exam photos & signatures (OJAS, SSC, UPSC, NEET), compress KB, merge PDFs, and calculate exam age.",
    start_url: "/",
    display: "standalone",
    background_color: "#f8fafc",
    theme_color: "#4f46e5",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
