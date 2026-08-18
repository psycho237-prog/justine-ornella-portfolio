import type { Metadata } from "next";
import { Anybody, Hanken_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FadeUpObserver from "@/components/FadeUpObserver";

const anybody = Anybody({
  variable: "--font-anybody",
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
});

const hanken = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
  weight: ["400", "600"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://justine-ornella.vercel.app"),
  title: {
    default: "Bella Messina Justine Ornella | Entrepreneuriat, Design & Modèle Photo — Yaoundé, Cameroun",
    template: "%s | Bella Messina Justine Ornella",
  },
  description:
    "Portfolio officiel de Bella Messina Justine Ornella. Entrepreneure, Designer Graphique, Spécialiste en Communication Digitale et Modèle Photo basée à Yaoundé, Cameroun.",
  keywords: [
    "Bella Messina Justine Ornella",
    "Justine Ornella",
    "Bella Messina",
    "Designer graphique Yaoundé",
    "Modèle photo Cameroun",
    "Communication digitale Yaoundé",
    "Portfolio créatif Cameroun",
    "Lucky Graphic Design",
    "Find A Job Cameroun",
    "Miss Scoops CEC-A",
    "Branding Cameroun",
  ],
  authors: [{ name: "Bella Messina Justine Ornella" }],
  creator: "XYBERCLAN",
  publisher: "Bella Messina Justine Ornella",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "fr_CM",
    url: "https://justine-ornella.vercel.app",
    title: "Bella Messina Justine Ornella | Portfolio Créatif & Modèle Photo",
    description:
      "Entrepreneure, Designer Graphique, Spécialiste en Communication Digitale et Modèle Photo basée à Yaoundé, Cameroun.",
    siteName: "Bella Messina Justine Ornella Portfolio",
    images: [
      {
        url: "/images/photo_2026-08-17_22-06-44.jpg",
        width: 1200,
        height: 1600,
        alt: "Bella Messina Justine Ornella — Costume Bordeaux Lucky Graphic Design",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bella Messina Justine Ornella | Creative Portfolio",
    description:
      "Designer Graphique, Communication Digitale et Modèle Photo — Yaoundé, Cameroun.",
    images: ["/images/photo_2026-08-17_22-06-44.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://justine-ornella.vercel.app",
  },
  verification: {
    google: "GFWqfJ9O7g0QhfuIJBHEHCQP9SS9r1B5sYo1wDVVsF8",
  },
};

import { LanguageProvider } from "@/context/LanguageContext";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="fr"
      className={`${anybody.variable} ${hanken.variable} ${jetbrains.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-hanken paper-texture text-stark-black relative">
        {/* Structured Data Schema.org (JSON-LD) for Google Rich Snippets */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Bella Messina Justine Ornella",
              alternateName: ["Justine Ornella", "Bella Messina"],
              jobTitle: "Entrepreneure, Designer Graphique & Modèle Photo",
              worksFor: {
                "@type": "Organization",
                name: "Find A Job / Joker",
              },
              url: "https://justine-ornella.vercel.app",
              image: "https://justine-ornella.vercel.app/images/photo_2026-08-17_22-06-44.jpg",
              email: "itsbellaswork@gmail.com",
              telephone: "+237651086308",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Yaoundé",
                addressCountry: "CM",
              },
              sameAs: [
                "https://wa.me/237651086308",
                "https://instagram.com",
                "https://linkedin.com",
              ],
              knowsAbout: [
                "Design Graphique",
                "Communication Digitale",
                "Branding",
                "Modèle Photo",
                "Gestion de Projets",
              ],
            }),
          }}
        />

        <LanguageProvider>
          {/* Grid Background Overlay */}
          <div className="fixed inset-0 grid-bg-lines pointer-events-none z-0 hidden md:block"></div>
          
          <Header />
          
          <main className="flex-1 w-full relative z-10 pt-[72px] md:pt-[100px]">
            {children}
          </main>
          
          <Footer />
          
          <FadeUpObserver />
        </LanguageProvider>
      </body>
    </html>
  );
}
