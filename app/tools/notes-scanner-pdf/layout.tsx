import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Notebook & Whiteboard Notes Scanner to Clean B&W PDF",
  description:
    "Convert photos of handwritten notes, textbooks, or whiteboards into sharp, high-contrast Black & White or Magic Color A4 PDFs locally in your browser.",
  keywords: [
    "notes scanner to pdf online",
    "convert photo of notes to black and white pdf",
    "whiteboard photo to clean pdf",
    "camscanner alternative free no watermark",
  ],
  alternates: { canonical: "/tools/notes-scanner-pdf" },
  openGraph: {
    title: "Notebook & Whiteboard Notes Scanner to Clean B&W PDF",
    description: "Convert photos of handwritten notes, textbooks, or whiteboards into sharp, high-contrast Black & White or Magic Color A4 PDFs locally in your browser.",
    url: "/tools/notes-scanner-pdf",
    type: "website",
  },
};

export default function NotesScannerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
