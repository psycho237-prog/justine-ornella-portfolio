"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const { lang, setLang, t } = useLanguage();

  const navLinks = [
    { name: t("Portfolio", "Portfolio"), path: "/" },
    { name: t("Bio", "About"), path: "/bio" },
    { name: t("CV", "Resume"), path: "/cv" },
    { name: t("Services", "Services"), path: "/services" },
    { name: t("Galerie", "Gallery"), path: "/galerie" },
    { name: t("Contact", "Contact"), path: "/contact" },
  ];

  const isActive = (path: string) => {
    if (path === "/") {
      return pathname === "/";
    }
    return pathname.startsWith(path);
  };

  return (
    <>
      <header className="fixed top-0 left-0 w-full z-40 flex justify-between items-center px-margin-mobile md:px-margin-desktop py-3 md:py-gutter bg-surface-white/90 backdrop-blur-md border-b-2 border-stark-black">
        <div className="flex items-center gap-4">
          <Link href="/" className="font-anybody font-bold tracking-tighter text-stark-black uppercase hover:text-vibrant-orange transition-colors text-[18px] md:text-headline-md">
            <span className="block text-sm md:text-body-lg font-hanken italic normal-case tracking-normal mb-0.5 text-vibrant-orange">
              Justine Ornella
            </span>
            BELLA MESSINA
          </Link>
        </div>

        <nav className="hidden md:flex gap-8 items-center">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              href={link.path}
              className={`uppercase font-jetbrains text-label-mono pb-1 border-b-2 transition-colors duration-300 ${
                isActive(link.path)
                  ? "text-vibrant-orange font-bold border-vibrant-orange"
                  : "text-on-surface-variant font-medium border-transparent hover:text-vibrant-orange"
              }`}
            >
              {link.name}
            </Link>
          ))}
          <div className="flex gap-2 font-jetbrains text-label-mono text-stark-black ml-4 border-l border-stark-black/20 pl-4">
            <button
              onClick={() => setLang("FR")}
              className={`transition-colors ${lang === "FR" ? "font-bold border-b-2 border-stark-black text-stark-black" : "text-on-surface-variant hover:text-vibrant-orange"}`}
            >
              FR
            </button>
            <span className="text-on-surface-variant">/</span>
            <button
              onClick={() => setLang("EN")}
              className={`transition-colors ${lang === "EN" ? "font-bold border-b-2 border-stark-black text-stark-black" : "text-on-surface-variant hover:text-vibrant-orange"}`}
            >
              EN
            </button>
          </div>
        </nav>

        <Link
          href="/contact"
          className="hidden md:block bg-vibrant-orange text-white px-6 py-2 uppercase font-jetbrains text-label-mono hover:bg-stark-black hover:translate-x-1 transition-all duration-300 border-2 border-stark-black"
        >
          {t("Me contacter", "Contact Me")}
        </Link>

        <button
          onClick={() => setIsOpen(true)}
          className="md:hidden text-stark-black"
          aria-label="Ouvrir le menu"
        >
          <span className="material-symbols-outlined text-[32px]">menu</span>
        </button>
      </header>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 bg-stark-black z-50 flex flex-col items-center justify-center gap-8 transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <button
          onClick={() => setIsOpen(false)}
          className="absolute top-6 right-6 text-white"
          aria-label="Fermer le menu"
        >
          <span className="material-symbols-outlined text-[32px]">close</span>
        </button>
        {navLinks.map((link) => (
          <Link
            key={link.path}
            href={link.path}
            onClick={() => setIsOpen(false)}
            className={`text-headline-md font-anybody uppercase transition-colors ${
              isActive(link.path)
                ? "text-vibrant-orange font-bold"
                : "text-white hover:text-vibrant-orange"
            }`}
          >
            {link.name}
          </Link>
        ))}
        <div className="flex gap-4 font-jetbrains text-label-mono text-white mt-4">
          <button
            onClick={() => setLang("FR")}
            className={`transition-colors ${lang === "FR" ? "font-bold border-b border-white text-white" : "text-white/70 hover:text-vibrant-orange"}`}
          >
            FR
          </button>
          <span className="text-white/50">/</span>
          <button
            onClick={() => setLang("EN")}
            className={`transition-colors ${lang === "EN" ? "font-bold border-b border-white text-white" : "text-white/70 hover:text-vibrant-orange"}`}
          >
            EN
          </button>
        </div>
      </div>
    </>
  );
}
