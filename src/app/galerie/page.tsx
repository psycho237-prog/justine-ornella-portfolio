import { getGalleryItems } from "@/lib/data";
import GalleryGrid from "@/components/GalleryGrid";

export default async function GaleriePage() {
  const galleryItems = await getGalleryItems();

  return (
    <main className="max-w-container-max mx-auto px-margin-mobile lg:px-margin-desktop py-12 lg:py-24">
      {/* Header */}
      <header className="mb-16 border-b-2 border-stark-black pb-8">
        <p className="font-jetbrains text-label-mono text-vibrant-orange uppercase mb-4 fade-up">
          Galerie
        </p>
        <h1 className="font-anybody text-[64px] lg:text-display-2xl uppercase tracking-tighter text-stark-black leading-none mb-6 fade-up">
          Travaux &<br /><span className="text-vibrant-orange">Portfolio</span>
        </h1>
        <p className="font-hanken text-body-lg text-on-surface-variant max-w-2xl fade-up delay-100">
          Deux univers créatifs : design graphique et modèle photo. Cliquez sur une image pour l&apos;agrandir.
        </p>
      </header>

      {/* Grid containing client-side filtering and lightbox */}
      <GalleryGrid initialItems={galleryItems} />
    </main>
  );
}

