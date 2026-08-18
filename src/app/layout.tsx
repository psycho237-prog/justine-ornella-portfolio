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
  title: "Bella Messina Justine Ornella | Creative Portfolio",
  description: "Portfolio de Bella Messina Justine Ornella — Entrepreneuriat, Communication Digitale, Design Graphique, Modèle Photo. Yaoundé, Cameroun.",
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
