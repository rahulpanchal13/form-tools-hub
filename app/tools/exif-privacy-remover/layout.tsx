import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Photo EXIF & GPS Location Privacy Remover (Free)",
  description:
    "Strip hidden EXIF metadata, GPS location, and camera model details from your phone photos locally in your browser before uploading to portals.",
  keywords: [
    "remove exif data from photo online",
    "strip gps location from jpg",
    "photo metadata remover free",
    "privacy photo cleaner browser",
  ],
  alternates: { canonical: "/tools/exif-privacy-remover" },
  openGraph: {
    title: "Photo EXIF & GPS Location Privacy Remover (Free)",
    description: "Strip hidden EXIF metadata, GPS location, and camera model details from your phone photos locally in your browser before uploading to portals.",
    url: "/tools/exif-privacy-remover",
    type: "website",
  },
};

export default function ExifPrivacyRemoverLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
