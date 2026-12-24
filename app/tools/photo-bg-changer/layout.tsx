import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Passport Photo Background Changer (White / Light Blue BG)",
  description:
    "Change passport photo background to pure white or studio light blue in your browser for OJAS, SSC, UPSC, and Passport forms. 100% private.",
  keywords: [
    "passport photo background white",
    "change photo background to white online",
    "studio blue background photo",
    "exam photo background changer",
  ],
  alternates: { canonical: "/tools/photo-bg-changer" },
  openGraph: {
    title: "Passport Photo Background Changer (White / Light Blue BG)",
    description: "Change passport photo background to pure white or studio light blue in your browser for OJAS, SSC, UPSC, and Passport forms. 100% private.",
    url: "/tools/photo-bg-changer",
    type: "website",
  },
};

export default function PhotoBgChangerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
