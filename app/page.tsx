import { HomeContent } from "@/components/HomeContent";

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "FormSeva Hub",
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "All",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "INR",
    },
    description:
      "Free, 100% client-side tools for OJAS, GPSC, SSC, UPSC, NEET, IBPS, PAN and Passport exam forms: photo & signature resizer, KB compressor, Date on Photo, PDF merger, and age calculator.",
  };

  return (
    <div className="mx-auto max-w-6xl space-y-12 px-4 py-8 sm:py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HomeContent />
    </div>
  );
}
