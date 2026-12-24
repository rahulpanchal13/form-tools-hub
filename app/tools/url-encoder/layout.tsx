import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "URL Encoder / Decoder & Slug Maker (Web Lab)",
  description:
    "Encode and decode URL query strings (encodeURIComponent / decodeURIComponent) and generate clean SEO URL slugs locally in your browser.",
  keywords: [
    "url encoder decoder online",
    "url slug generator free",
    "encodeuricomponent online tool",
    "web development url helper",
  ],
  alternates: { canonical: "/tools/url-encoder" },
  openGraph: {
    title: "URL Encoder / Decoder & Slug Maker (Web Lab)",
    description: "Encode and decode URL query strings (encodeURIComponent / decodeURIComponent) and generate clean SEO URL slugs locally in your browser.",
    url: "/tools/url-encoder",
    type: "website",
  },
};

export default function UrlEncoderLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
