import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { InstallAppButton } from "@/components/InstallAppButton";
import { LanguageProvider } from "@/components/LanguageProvider";
import { ThemeProvider } from "@/components/ThemeProvider";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://abhyastools.in";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "AbhyasTools — 300+ Free Student Study Tools, Calculators & Exam Helpers",
    template: "%s | AbhyasTools",
  },
  description:
    "Free, 100% private browser tools for College Students, Engineering, JEE/NEET & Sarkari Exams (OJAS, SSC, UPSC). Photo/Sign Resizer, PDF Merger, SGPA, Physics/Maths & Daily Calculators.",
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
    siteName: "AbhyasTools",
    title: "AbhyasTools — 300+ Free Student, Exam & Utility Tools",
    description:
      "300+ free client-side tools for College Students, Engineering, JEE/NEET & Govt Exams — Photo/Sign Resizer, PDF Merger, SGPA & Daily Calculators.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "AbhyasTools — 300+ Free Student, Exam & Utility Tools",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AbhyasTools — Student Study Tools, Calculators & Exam Helpers",
    description:
      "Free 1-click Photo/Signature resizer, KB compressor, DOP maker, PDF merger & Age calculator for Indian exams.",
    images: ["/og-image.png"],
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
          src="https://www.googletagmanager.com/gtag/js?id=G-5SH6H907T4"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-5SH6H907T4');
          `}
        </Script>
        <ThemeProvider>
          <LanguageProvider>
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
            <div className="fixed bottom-4 right-4 z-40 sm:hidden no-print">
              <InstallAppButton
                showLabelOnMobile
                className="rounded-full bg-background/95 px-3.5 shadow-lg backdrop-blur"
              />
            </div>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
