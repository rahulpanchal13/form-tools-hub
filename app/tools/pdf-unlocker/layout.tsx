import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "e-Aadhaar & PDF Password Remover (Unlock PDF Free)",
  description:
    "Remove password protection from e-Aadhaar, Digilocker marksheets, and bank PDFs in your browser so govt portals accept them. 100% private.",
  keywords: [
    "pdf password remover",
    "unlock e aadhaar pdf",
    "remove password from pdf online free",
    "digilocker pdf unlock",
  ],
  alternates: { canonical: "/tools/pdf-unlocker" },
  openGraph: {
    title: "e-Aadhaar & PDF Password Remover (Unlock PDF Free)",
    description: "Remove password protection from e-Aadhaar, Digilocker marksheets, and bank PDFs in your browser so govt portals accept them. 100% private.",
    url: "/tools/pdf-unlocker",
    type: "website",
  },
};

export default function PdfUnlockerLayout({ children }: { children: React.ReactNode }) {
  return children;
}
