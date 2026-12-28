import type { Metadata } from "next";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "./globals.css";
import { BrandIntroLoader } from "@/components/BrandIntroLoader";
import { ButtonClickFeedback } from "@/components/ButtonClickFeedback";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { PageTransitionShell } from "@/components/PageTransitionShell";
import { Scroll3DBackground } from "@/components/Scroll3DBackground";
import { SmartBackGuard } from "@/components/SmartBackGuard";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: `${siteConfig.companyName} | ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.companyName}`,
  },
  description: siteConfig.description,
  keywords: [
    "Online Business Solutions India",
    "Business Solutions Company India",
    "Multi-Service Company India",
    "Website Development Services",
    "Business Outsourcing Services",
    "Supplier Sourcing India",
    "Manufacturing Sourcing",
    "Recruitment Solutions",
    "Digital Marketing Services",
    "Business Procurement Services",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteConfig.siteUrl,
    siteName: siteConfig.companyName,
    title: `${siteConfig.companyName} | ${siteConfig.tagline}`,
    description: siteConfig.description,
    images: [
      {
        url: "/images/hero-brand.png",
        width: 1920,
        height: 1080,
        alt: `${siteConfig.companyName} — Multi-Service Business Solutions Across India`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.companyName} | ${siteConfig.tagline}`,
    description: siteConfig.description,
    images: ["/images/hero-brand.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="relative min-h-screen flex flex-col bg-[#D6DDE6] text-ink-900">
        <BrandIntroLoader />
        <SmartBackGuard />
        <ButtonClickFeedback />
        <Scroll3DBackground />
        <Navbar />
        <main className="relative z-10 flex-1">
          <PageTransitionShell>{children}</PageTransitionShell>
        </main>
        <div className="relative z-10">
          <Footer />
        </div>
        <WhatsAppButton />
      </body>
    </html>
  );
}
