import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Qubotix - ابني بوت ديسكورد مخصص | برمجة بوتات ديسكورد احترافية",
    template: "%s | Qubotix"
  },
  description: "أبرمج لك بوت ديسكورد حسب طلبك. بوتات إدارة، موسيقى، ألعاب، حماية، وأي فكرة. أسعار تبدأ من $10. اطلب بوتك الآن خلال 24 ساعة.",
  keywords: [
    "بوت ديسكورد", "برمجة بوتات ديسكورد", "شراء بوت ديسكورد", 
    "بوت ديسكورد عربي", "بوت إدارة ديسكورد", "بوت موسيقى ديسكورد",
    "Discord bot", "Discord bot developer", "custom Discord bot",
    "Qubotix", "بوت ديسكورد مخصص", "برمجة بوتات"
  ],
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "ar_SA",
    siteName: "Qubotix",
    title: "Qubotix - ابني بوت ديسكورد مخصص حسب طلبك",
    description: "أبرمج لك بوت ديسكورد احترافي. أسعار تبدأ من $10.",
    url: "https://qubotix.netlify.app",
    images: [{ url: "https://qubotix.netlify.app/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Qubotix - ابني بوت ديسكورد مخصص",
    description: "أبرمج لك بوت ديسكورد احترافي. أسعار تبدأ من $10.",
    images: ["https://qubotix.netlify.app/og-image.png"],
  },
  alternates: { canonical: "https://qubotix.netlify.app" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Qubotix",
  description: "برمجة بوتات ديسكورد مخصصة حسب الطلب",
  url: "https://qubotix.netlify.app",
  priceRange: "$10 - $200",
  areaServed: "SA",
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "خدمات برمجة بوتات ديسكورد",
    itemListElement: [{
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: "بوت ديسكورد مخصص",
        description: "برمجة بوت ديسكورد حسب طلب العميل"
      },
      price: "10.00",
      priceCurrency: "USD"
    }]
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col overflow-x-hidden">
        {children}
        
        {/* Google Analytics */}
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX" strategy="afterInteractive" />
        <Script id="google-analytics" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-XXXXXXXXXX');`}
        </Script>

        {/* JSON-LD */}
        <Script id="json-ld" type="application/ld+json" strategy="afterInteractive">
          {JSON.stringify(jsonLd)}
        </Script>
      </body>
    </html>
  );
}
