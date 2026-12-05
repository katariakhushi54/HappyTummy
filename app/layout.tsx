import type { Metadata } from "next";
import { Space_Grotesk, Manrope } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/layout/site-header";
import { Footer } from "@/components/layout/footer";
import { businessData } from "@/data/business";
import { generateRestaurantStructuredData } from "@/lib/seo/structured-data";

const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: '--font-display' });
const manrope = Manrope({ subsets: ["latin"], variable: '--font-body' });

export const metadata: Metadata = {
  title: {
    template: '%s | Crave Wala Bite',
    default: 'Crave Wala Bite | Bold, Unapologetic Flavors', // a default is required when creating a template
  },
  description: "Experience bold, unapologetic flavors crafted fresh for the craving that wouldn't leave you alone. Fast street food, premium ingredients.",
  openGraph: {
    title: 'Crave Wala Bite',
    description: "Experience bold, unapologetic flavors crafted fresh for the craving that wouldn't leave you alone.",
    url: 'https://cravewalabite.com',
    siteName: 'Crave Wala Bite',
    images: [
      {
        url: '/hero-combo.png', // Fallback social share image
        width: 1200,
        height: 630,
        alt: 'Crave Wala Bite Signature Combo',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
};

import { PageTransition } from "@/components/layout/page-transition";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${spaceGrotesk.variable} ${manrope.variable} font-body min-h-screen flex flex-col bg-background-primary text-text-primary antialiased selection:bg-accent-primary selection:text-background-primary overflow-x-hidden w-full max-w-full`}>
        <SiteHeader />
        <main className="flex-1 relative">
          <PageTransition>
            {children}
            <Footer />
          </PageTransition>
        </main>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(generateRestaurantStructuredData(businessData))
          }}
        />
      </body>
    </html>
  );
}
