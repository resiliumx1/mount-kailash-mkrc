import type { Metadata } from "next";
import { Space_Grotesk, DM_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "New Horizon Digital — AI-Powered Marketing & Automation | Antigua & Caribbean",
  description:
    "Websites in 9 days. Automations in 14. We help Caribbean businesses grow with AI-powered marketing, WhatsApp automation, Google Business, and conversion-focused websites. On-time or free.",
  keywords: ["marketing agency", "Caribbean", "Antigua", "WhatsApp automation", "website design", "AI marketing"],
  openGraph: {
    title: "New Horizon Digital — AI-Powered Marketing & Automation",
    description: "Websites in 9 days. Automations in 14. Caribbean businesses grow faster.",
    type: "website",
  },
  robots: "index, follow",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "New Horizon Digital",
    description: "AI-powered marketing and automation agency. Websites in 9 days, automations in 14. Serving Caribbean and North America.",
    url: "https://newhorizondigital.com",
    areaServed: [{ "@type": "Place", name: "Antigua and Barbuda" }, { "@type": "Place", name: "Caribbean" }],
  };

  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${spaceGrotesk.variable} ${dmSans.variable} ${jetbrainsMono.variable} font-body antialiased bg-bg-primary text-text-primary`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
