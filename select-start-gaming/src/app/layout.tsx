import type { Metadata } from "next";
import "./globals.css";
import { CurrencyProvider } from "@/context/CurrencyContext";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import { OrganizationJsonLd, LocalBusinessJsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: {
    default: "Select Start Gaming | Antigua's Ultimate Gaming & Tech Destination",
    template: "%s | Select Start Gaming",
  },
  description:
    "Premium Gaming PCs, latest consoles, pro repairs, and epic tournaments in Antigua. Shop now or join our next tournament.",
  openGraph: {
    title: "Select Start Gaming | Antigua's Ultimate Gaming & Tech Destination",
    description: "Premium Gaming PCs, latest consoles, pro repairs, and epic tournaments in Antigua.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Select Start Gaming | Antigua's Ultimate Gaming & Tech Destination",
    description: "Premium Gaming PCs, latest consoles, pro repairs, and epic tournaments in Antigua.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen antialiased">
        <OrganizationJsonLd />
        <LocalBusinessJsonLd />
        <CurrencyProvider>
          <Header />
          <main id="main" className="min-h-screen pb-20 lg:pb-0">
            {children}
          </main>
          <Footer />
          <MobileBottomNav />
        </CurrencyProvider>
      </body>
    </html>
  );
}
