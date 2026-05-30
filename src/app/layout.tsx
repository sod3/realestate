import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Brickly — Own Real Estate. Instantly.",
  description: "Brickly is the world's first AI-powered fractional real estate investment platform. Buy, sell, and co-own premium properties with as little as ₨ 10,000. Invest in property like stocks.",
  keywords: ["real estate investment", "fractional ownership", "property investment pakistan", "real estate platform", "brickly"],
  authors: [{ name: "Brickly" }],
  creator: "Brickly",
  openGraph: {
    title: "Brickly — Own Real Estate. Instantly.",
    description: "The future of property ownership. Invest in premium real estate like stocks.",
    type: "website",
    siteName: "Brickly",
  },
  twitter: {
    card: "summary_large_image",
    title: "Brickly — Own Real Estate. Instantly.",
    description: "AI-powered fractional real estate investment. Start with ₨ 10,000.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
