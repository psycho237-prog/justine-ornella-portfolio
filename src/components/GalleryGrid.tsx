"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { GalleryItem } from "@/lib/data";

interface GalleryGridProps {
  initialItems: GalleryItem[];
}

export default function GalleryGrid({ initialItems }: GalleryGridProps) {
  const [filter, setFilter] = useState<"all" | "design" | "modele">("all");
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);
  const [activeIndex, setActiveIndex] = useState<number>(-1);

  // Filter items
  const filteredItems = initialItems.filter((item) => {
    if (filter === "all") return true;
    return item.category === filter;
  });

  // Handle keyboard navigation for Lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!activeItem) return;

      if (e.key === "Escape") {
        closeLightbox();
      } else if (e.key === "ArrowRight") {
        navigateLightbox(1);
      } else if (e.key === "ArrowLeft") {
        navigateLightbox(-1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeItem, activeIndex, filteredItems]);

  const openLightbox = (item: GalleryItem, index: number) => {
    setActiveItem(item);
    setActiveIndex(index);
  };

  const closeLightbox = () => {
    setActiveItem(null);
    setActiveIndex(-1);
  };

  const navigateLightbox = (direction: number) => {
    if (filteredItems.length === 0) return;
    let nextIndex = activeIndex + direction;
    if (nextIndex >= filteredItems.length) {
      nextIndex = 0;
    } else if (nextIndex < 0) {
      nextIndex = filteredItems.length - 1;
    }
    setActiveItem(filteredItems[nextIndex]);
    setActiveIndex(nextIndex);
  };

  return (
    <>
      {/* Lightbox */}
      {activeItem && (
        <div
          className="fixed inset-0 bg-stark-black/95 z-50 flex items-center justify-center p-6 animate-fade-in"
          onClick={closeLightbox}
        >
          {/* Close button */}
          <button
            className="absolute top-6 right-6 text-surface-white hover:text-vibrant-orange transition-colors z-10"
            onClick={closeLightbox}
            aria-label="Fermer"
          >
            <span className="material-symbols-outlined text-4xl">close</span>
          </button>

          {/* Left Navigation */}
          <button
            className="absolute left-4 md:left-8 text-surface-white hover:text-vibrant-orange transition-colors z-10 p-2 bg-stark-black/40 border border-surface-white/20 hover:border-vibrant-orange"
            onClick={(e) => {
              e.stopPropagation();
              navigateLightbox(-1);
            }}
            aria-label="Précédent"
          >
            <span className="material-symbols-outlined text-3xl md:text-4xl">chevron_left</span>
          </button>

          {/* Image & Caption Container */}
          <div
            className="relative flex flex-col items-center justify-center max-w-[85vw] max-h-[80vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative border-4 border-vibrant-orange max-w-full max-h-[70vh] overflow-hidden bg-stark-black">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={activeItem.image_url}
                alt={activeItem.title}
                className="object-contain max-h-[70vh] w-auto h-auto max-w-full"
              />
            </div>
            
            {/* Details overlay below the image */}
            <div className="mt-6 text-center text-surface-white max-w-xl">
              <h3 className="font-anybody text-headline-md uppercase text-vibrant-orange tracking-tight">
                {activeItem.title}
              </h3>
              <p className="font-jetbrains text-label-mono text-secondary-fixed-dim/80 text-xs uppercase mt-1">
                {activeItem.subtitle}
              </p>
              <p className="font-hanken text-body-md text-surface-white/90 mt-2">
                {activeItem.caption}
              </p>
            </div>
          </div>

          {/* Right Navigation */}
          <button
            className="absolute right-4 md:right-8 text-surface-white hover:text-vibrant-orange transition-colors z-10 p-2 bg-stark-black/40 border border-surface-white/20 hover:border-vibrant-orange"
            onClick={(e) => {
              e.stopPropagation();
              navigateLightbox(1);
            }}
            aria-label="Suivant"
          >
            <span className="material-symbols-outlined text-3xl md:text-4xl">chevron_right</span>
          </button>

          {/* Navigation instruction */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 font-jetbrains text-[10px] text-surface-white/40 uppercase tracking-widest pointer-events-none hidden md:block">
            Utilisez les flèches du clavier ← → pour naviguer
          </div>
        </div>
      )}

      {/* Filter Tabs */}
      <div className="flex gap-4 mb-12 flex-wrap fade-up">
        <button
          className={`font-jetbrains text-label-mono uppercase px-6 py-3 border-2 border-stark-black transition-all ${
            filter === "all"
              ? "bg-vibrant-orange text-white border-vibrant-orange brutalist-shadow"
              : "bg-surface-white text-stark-black hover:bg-stark-black hover:text-white"
          }`}
          onClick={() => setFilter("all")}
        >
          Tout
        </button>
        <button
          className={`font-jetbrains text-label-mono uppercase px-6 py-3 border-2 border-stark-black transition-all ${
            filter === "design"
              ? "bg-vibrant-orange text-white border-vibrant-orange brutalist-shadow"
              : "bg-surface-white text-stark-black hover:bg-stark-black hover:text-white"
          }`}
          onClick={() => setFilter("design")}
        >
          Design Graphique
        </button>
        <button
          className={`font-jetbrains text-label-mono uppercase px-6 py-3 border-2 border-stark-black transition-all ${
            filter === "modele"
              ? "bg-vibrant-orange text-white border-vibrant-orange brutalist-shadow"
              : "bg-surface-white text-stark-black hover:bg-stark-black hover:text-white"
          }`}
          onClick={() => setFilter("modele")}
        >
          Modèle Photo
        </button>
      </div>

      {/* Grid rendering */}
      {filteredItems.length === 0 ? (
        <div className="text-center py-24 border-2 border-dashed border-stark-black/25 brutalist-border fade-up">
          <span className="material-symbols-outlined text-5xl text-stark-black/40 mb-4">image_not_supported</span>
          <p className="font-anybody text-headline-md uppercase text-stark-black/60">Aucune photo trouvée</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-gutter">
          {filteredItems.map((item, index) => {
            // portrait for models, square for design
            const aspectClass = item.category === "modele" ? "aspect-[3/4]" : "aspect-square";
            // staggered vertical offset only on md+ screens
            const offsetClass = item.category === "modele" && index % 3 === 1 ? "md:mt-12" : "";

            return (
              <div
                key={item.id || index}
                className={`gallery-item relative overflow-hidden group cursor-pointer border-2 border-stark-black/10 hover:border-vibrant-orange transition-colors duration-300 fade-up ${aspectClass} ${offsetClass}`}
                onClick={() => openLightbox(item, index)}
              >
                {/* Background image container */}
                <div className="relative w-full h-full bg-surface-container-low transition-transform duration-500 group-hover:scale-105">
                  <Image
                    src={item.image_url}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover"
                    priority={index < 3}
                  />
                </div>

                {/* Number badge */}
                <div className="absolute top-4 left-4 z-20 bg-stark-black text-white px-3 py-1 font-jetbrains text-label-mono uppercase group-hover:bg-vibrant-orange group-hover:text-stark-black transition-colors duration-300">
                  {item.category === "design" ? "DESIGN" : "MODÈLE"}
                </div>

                {/* Dark Brutalist Hover Overlay */}
                <div className="absolute inset-0 bg-stark-black/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 z-10">
                  <h3 className="font-anybody text-headline-md text-surface-white uppercase mb-1 tracking-tight">
                    {item.title}
                  </h3>
                  <p className="font-jetbrains text-label-mono text-vibrant-orange uppercase text-xs">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </>
  );
}
