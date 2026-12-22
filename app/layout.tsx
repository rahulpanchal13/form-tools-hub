import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { LanguageProvider } from "@/components/LanguageProvider";
import { ThemeProvider } from "@/components/ThemeProvider";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://form-tools-hub.formseva.workers.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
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
    "UPSC photo resizer",
    "Date on photo maker",
    "Exam age calculator",
    "PDF merger online free",
    "JPG to PDF converter",
    "Sarkari form tools",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "FormSeva Hub",
    title: "FormSeva Hub — Free Exam & Sarkari Form Tools",
    description:
      "Resize photo & signature to exact KB (OJAS 15KB, SSC 20-50KB), add Date on Photo, merge PDFs, and calculate exam age — 100% private in your browser.",
  },
  twitter: {
    card: "summary",
    title: "FormSeva Hub — Exam & Sarkari Form Tools",
    description:
      "Free 1-click Photo/Signature resizer, KB compressor, DOP maker, PDF merger & Age calculator for Indian exams.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
    },
  },
  verification: {
    google: "9nW9Jd3Wl0nOUqO2iQc1XRGZaZmAGXfT94PMoaDGcWQ",
  },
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
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <head>
        {adsenseClient ? (
          <script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseClient}`}
            crossOrigin="anonymous"
          />
        ) : null}
      </head>
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-9D1BWQ0VHH"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-9D1BWQ0VHH');
          `}
        </Script>
        <ThemeProvider>
          <LanguageProvider>
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
