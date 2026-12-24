import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "UUID v4 & Dummy JSON Data Generator",
  description:
    "Generate bulk RFC 4122 UUID v4 identifiers and clean placeholder JSON mock arrays for student web development and API testing.",
  keywords: [
    "uuid v4 generator bulk",
    "dummy json data generator",
    "mock api data student project",
  ],
  alternates: { canonical: "/tools/uuid-dummy-json-generator" },
  openGraph: {
    title: "UUID v4 & Dummy JSON Data Generator",
    description: "Generate bulk RFC 4122 UUID v4 identifiers and clean placeholder JSON mock arrays for student web development and API testing.",
    url: "/tools/uuid-dummy-json-generator",
    type: "website",
  },
};

export default function UuidDummyJsonLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
