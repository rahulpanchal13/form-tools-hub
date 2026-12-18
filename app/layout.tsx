import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "FormSeva Hub — Exam & Sarkari Form Tools (Photo, Sign, PDF, Age Calc)",
    template: "%s | FormSeva Hub",
  },
  description:
    "Free, 100% private client-side tools for OJAS, GPSC, SSC, UPSC, NEET, IBPS, PAN & Passport forms. Resize photo to 15KB/20KB/50KB, add Date on Photo, merge PDFs & calculate exam age.",
  keywords: [
    "OJAS photo resizer",
    "GPSC photo 15kb",
    "SSC photo resizer 20kb to 50kb",
    "Date on photo maker",
    "Exam age calculator",
    "PDF merger online free",
    "Sarkari form tools",
  ],
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  themeColor: "#4f46e5",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const adsenseClient = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;

  return (
    <html lang="en" className="h-full antialiased">
      <head>
        {adsenseClient ? (
          <script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseClient}`}
            crossOrigin="anonymous"
          />
        ) : null}
      </head>
      <body className="flex min-h-full flex-col bg-slate-50 text-slate-900">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
