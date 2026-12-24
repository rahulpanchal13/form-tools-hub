import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "JSON Formatter, Beautifier & Validator (Free)",
  description:
    "Format, beautify, minify, and validate JSON syntax locally in your browser with instant error detection for CS/IT students and developers.",
  keywords: [
    "json formatter and validator online",
    "json beautifier free browser",
    "minify json online",
    "json syntax checker",
  ],
  alternates: { canonical: "/tools/json-formatter" },
  openGraph: {
    title: "JSON Formatter, Beautifier & Validator (Free)",
    description: "Format, beautify, minify, and validate JSON syntax locally in your browser with instant error detection for CS/IT students and developers.",
    url: "/tools/json-formatter",
    type: "website",
  },
};

export default function JsonFormatterLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
