import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Base64 Encoder & Decoder (UTF-8 Safe)",
  description:
    "Encode plain text to Base64 or decode Base64 strings back to UTF-8 text locally in your browser for CS and Web Development labs.",
  keywords: [
    "base64 encoder decoder online",
    "decode base64 to text",
    "utf8 base64 converter",
    "web dev base64 tool",
  ],
  alternates: { canonical: "/tools/base64-encoder" },
  openGraph: {
    title: "Base64 Encoder & Decoder (UTF-8 Safe)",
    description: "Encode plain text to Base64 or decode Base64 strings back to UTF-8 text locally in your browser for CS and Web Development labs.",
    url: "/tools/base64-encoder",
    type: "website",
  },
};

export default function Base64EncoderLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
