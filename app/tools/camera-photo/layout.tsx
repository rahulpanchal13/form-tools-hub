import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Live Camera Passport Photo Maker (Capture, Crop & 15KB/50KB JPG)",
  description:
    "Take a passport photo directly using your phone or laptop camera, crop it to OJAS/SSC/UPSC dimensions, and download under 15KB or 50KB.",
  keywords: [
    "live camera passport photo",
    "webcam passport photo maker",
    "take photo and resize 15kb",
    "ssc live photo capture tool",
  ],
  alternates: { canonical: "/tools/camera-photo" },
  openGraph: {
    title: "Live Camera Passport Photo Maker (Capture, Crop & 15KB/50KB JPG)",
    description: "Take a passport photo directly using your phone or laptop camera, crop it to OJAS/SSC/UPSC dimensions, and download under 15KB or 50KB.",
    url: "/tools/camera-photo",
    type: "website",
  },
};

export default function CameraPhotoLayout({ children }: { children: React.ReactNode }) {
  return children;
}
