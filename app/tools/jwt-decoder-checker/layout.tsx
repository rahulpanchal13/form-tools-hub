import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Offline JWT Token Decoder & Expiry Checker",
  description:
    "Decode JSON Web Token (JWT) Header and Payload locally in your browser and inspect exp/iat timestamps without sending tokens to any server.",
  keywords: [
    "jwt decoder offline browser",
    "json web token expiry checker",
    "web development debug jwt",
  ],
  alternates: { canonical: "/tools/jwt-decoder-checker" },
  openGraph: {
    title: "Offline JWT Token Decoder & Expiry Checker",
    description: "Decode JSON Web Token (JWT) Header and Payload locally in your browser and inspect exp/iat timestamps without sending tokens to any server.",
    url: "/tools/jwt-decoder-checker",
    type: "website",
  },
};

export default function JwtDecoderLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
