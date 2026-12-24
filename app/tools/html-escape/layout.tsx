import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "HTML & XML Entity Escape / Unescape (Web Lab)",
  description:
    "Escape or unescape HTML special characters (<, >, &, quotes) safely in your browser for Web Development labs and technical reports.",
  keywords: [
    "html escape and unescape online",
    "html entity encoder decoder",
    "escape html tags for code snippet",
    "web dev html entity tool",
  ],
  alternates: { canonical: "/tools/html-escape" },
  openGraph: {
    title: "HTML & XML Entity Escape / Unescape (Web Lab)",
    description: "Escape or unescape HTML special characters (<, >, &, quotes) safely in your browser for Web Development labs and technical reports.",
    url: "/tools/html-escape",
    type: "website",
  },
};

export default function HtmlEscapeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
