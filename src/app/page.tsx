import Link from "next/link";
import { getProfile, getGalleryItems, getServices } from "@/lib/data";

export default async function Home() {
  const profile = await getProfile();
  const galleryItems = await getGalleryItems();
  const services = await getServices();

  // Filter gallery items for preview — 3 design shots & 2 unique model shots (excluding hero image)
  const designItems = galleryItems.filter(item => item.category === "design").slice(0, 3);
  const modelItems = galleryItems.filter(item => item.category === "modele" && item.image_url !== profile.hero_image_url).slice(0, 2);

  return (
    <div>
      {/* Hero Section — Mobile: Fullscreen Overlay with TRANSPARENT text background | Desktop: Split Grid */}
      <section className="relative pt-4 md:pt-12 px-margin-mobile md:px-margin-desktop mb-section-gap">
        
        {/* MOBILE HERO (Visible on mobile only: full background image + completely transparent text over image) */}
        <div className="md:hidden relative min-h-[80vh] flex flex-col justify-end border-2 border-stark-black brutalist-shadow overflow-hidden p-6 mb-8">
          <div className="absolute inset-0 w-full h-full z-0">
            {profile.hero_image_url ? (
              <img
                alt="Portrait de Justine Ornella Bella Messina"
                className="w-full h-full object-cover object-top filter brightness-[0.7]"
                src={profile.hero_image_url}
              />
            ) : (
              <div className="w-full h-full bg-stark-black" />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-stark-black/80 via-transparent to-transparent z-10" />
          </div>

          <div className="relative z-20 bg-transparent p-0">
            <p className="font-jetbrains text-label-mono text-vibrant-orange uppercase mb-2 text-xs font-bold tracking-wider">
              Yaoundé, Cameroun · 2026
            </p>
            <h1 className="text-[38px] leading-[40px] font-anybody uppercase mb-4 tracking-tighter text-white">
              JUSTINE<br />ORNELLA<br />
              <span className="text-vibrant-orange">BELLA MESSINA</span>
            </h1>
            <p className="text-base font-hanken text-white/90 font-normal leading-normal mb-6">
              {profile.title}
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/galerie"
                className="bg-vibrant-orange text-white px-6 py-3 uppercase font-jetbrains text-label-mono border-2 border-stark-black brutalist-shadow font-bold text-xs"
              >
                Voir la galerie
              </Link>
              <Link
                href="/contact"
                className="bg-transparent text-white px-6 py-3 uppercase font-jetbrains text-label-mono border-2 border-white font-bold text-xs"
              >
                Contact
              </Link>
            </div>
          </div>
        </div>

        {/* DESKTOP HERO (Visible on md+ desktop screens: Clean split layout with large photo) */}
        <div className="hidden md:grid md:grid-cols-12 gap-8 md:gap-gutter items-center min-h-[75vh]">
          {/* TEXT — Left column */}
          <div className="md:col-span-5 flex flex-col justify-center py-8">
            <p className="font-jetbrains text-label-mono text-vibrant-orange uppercase mb-4 text-base font-bold fade-up">
              Yaoundé, Cameroun · 2026
            </p>
            <h1 className="text-[64px] leading-[66px] lg:text-[76px] lg:leading-[78px] font-anybody uppercase mb-6 tracking-tighter text-stark-black fade-up">
              JUSTINE<br />ORNELLA<br />
              <span className="text-vibrant-orange">BELLA MESSINA</span>
            </h1>
            <p className="text-xl font-hanken text-stark-black font-medium leading-relaxed max-w-lg fade-up delay-100">
              {profile.title}
            </p>
            <div className="flex flex-wrap gap-4 mt-8 fade-up delay-200">
              <Link
                href="/galerie"
                className="bg-vibrant-orange text-white px-8 py-4 uppercase font-jetbrains text-label-mono border-2 border-stark-black brutalist-shadow hover:bg-stark-black transition-all duration-300 font-bold text-base"
              >
                Voir la galerie
              </Link>
              <Link
                href="/contact"
                className="bg-transparent text-stark-black px-8 py-4 uppercase font-jetbrains text-label-mono border-2 border-stark-black hover:bg-vibrant-orange hover:text-white transition-all duration-300 font-bold text-base"
              >
                Contact
              </Link>
            </div>
          </div>

          {/* IMAGE — Right column */}
          <div className="md:col-span-7 fade-up">
            <div className="w-full aspect-[3/4] max-h-[80vh] relative overflow-hidden border-2 border-stark-black brutalist-shadow">
              {profile.hero_image_url ? (
                <img
                  alt="Portrait de Justine Ornella Bella Messina"
                  className="object-cover object-top w-full h-full"
                  src={profile.hero_image_url}
                />
              ) : (
                <div className="w-full h-full bg-stark-black" />
              )}
            </div>
          </div>
        </div>

      </section>

      {/* Philosophie Section */}
      <section className="px-margin-mobile md:px-margin-desktop mb-section-gap">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
          <div className="md:col-start-3 md:col-span-8 text-center">
            <h2 className="text-headline-md font-anybody text-vibrant-orange mb-8 uppercase fade-up">
              Philosophie
            </h2>
            <p className="text-headline-lg-mobile md:text-headline-lg font-anybody text-stark-black leading-tight tracking-tighter fade-up delay-100">
              {profile.philosophie}
            </p>
            <p className="text-body-lg font-hanken text-on-surface-variant mt-8 max-w-2xl mx-auto fade-up delay-200">
              {profile.philosophie_subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Section Preview */}
      <section className="mb-section-gap" id="work">
        {/* Design Category Preview */}
        <div className="mb-16">
          <div className="px-margin-mobile md:px-margin-desktop mb-8 flex justify-between items-end border-b-2 border-stark-black pb-4 fade-up">
            <h2 className="text-headline-lg-mobile md:text-headline-lg font-anybody text-stark-black uppercase leading-none">
              DESIGN
            </h2>
            <span className="font-jetbrains text-label-mono text-on-surface-variant hidden md:block">
              01 / CRÉATION VISUELLE
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter px-margin-mobile md:px-margin-desktop">
            {designItems.length > 0 && (
              <>
                <div className="md:col-span-8 gallery-item relative overflow-hidden bg-surface-container-low aspect-[4/3] group cursor-pointer border-2 border-stark-black/10 hover:border-vibrant-orange transition-colors fade-up delay-100">
                  <img
                    alt={designItems[0].title}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0"
                    src={designItems[0].image_url}
                  />
                  <div className="overlay absolute inset-0 bg-stark-black/70 flex flex-col justify-end p-8">
                    <h3 className="text-headline-md font-anybody text-white uppercase mb-2">
                      {designItems[0].title}
                    </h3>
                    <p className="font-jetbrains text-label-mono text-white/80 uppercase tracking-widest">
                      {designItems[0].subtitle}
                    </p>
                  </div>
                </div>
                <div className="md:col-span-4 flex flex-col gap-gutter">
                  {designItems.slice(1).map((item, index) => (
                    <div
                      key={item.id || index}
                      className="gallery-item relative overflow-hidden bg-surface-container-low flex-1 min-h-[200px] group cursor-pointer border-2 border-stark-black/10 hover:border-vibrant-orange transition-colors fade-up delay-200"
                    >
                      <img
                        alt={item.title}
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0"
                        src={item.image_url}
                      />
                      <div className="overlay absolute inset-0 bg-stark-black/70 flex flex-col justify-end p-6">
                        <h3 className="text-body-lg font-hanken font-bold text-white uppercase mb-1">
                          {item.title}
                        </h3>
                        <p className="font-jetbrains text-label-mono text-white/80 uppercase text-xs">
                          {item.subtitle}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>

        {/* Modeling Category Preview */}
        <div>
          <div className="px-margin-mobile md:px-margin-desktop mb-8 flex justify-between items-end border-b-2 border-stark-black pb-4 fade-up">
            <h2 className="text-headline-lg-mobile md:text-headline-lg font-anybody text-stark-black uppercase leading-none">
              MODÈLE PHOTO
            </h2>
            <span className="font-jetbrains text-label-mono text-on-surface-variant hidden md:block">
              02 / ÉDITORIAL
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter px-margin-mobile md:px-margin-desktop">
            {modelItems.map((item, index) => (
              <div
                key={item.id || index}
                className={`md:col-span-5 ${
                  index === 0 ? "md:col-start-2" : "md:col-start-8 mt-0 md:mt-24"
                } gallery-item relative overflow-hidden bg-surface-container-low aspect-[3/4] group cursor-pointer border-2 border-stark-black/10 hover:border-vibrant-orange transition-colors fade-up delay-100`}
              >
                <img
                  alt={item.title}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0"
                  src={item.image_url}
                />
                <div className="overlay absolute inset-0 bg-stark-black/60 flex flex-col justify-end p-8">
                  <h3 className="text-headline-md font-anybody text-white uppercase mb-2">
                    {item.title}
                  </h3>
                  <p className="font-jetbrains text-label-mono text-white/80 uppercase tracking-widest">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center mt-16 fade-up">
          <Link
            href="/galerie"
            className="inline-block bg-stark-black text-white px-12 py-4 uppercase font-jetbrains text-label-mono border-2 border-stark-black hover:bg-vibrant-orange transition-all duration-300 brutalist-shadow"
          >
            Voir toute la galerie →
          </Link>
        </div>
      </section>

      {/* Services Section Preview */}
      <section className="px-margin-mobile md:px-margin-desktop mb-section-gap">
        <h2 className="text-headline-md font-anybody text-stark-black uppercase mb-12 text-center fade-up">
          Services
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
          {services.map((service, index) => (
            <div
              key={service.id || index}
              className="border-2 border-stark-black p-8 hover:bg-surface-container-low group hover:border-vibrant-orange bg-surface-white hover:-translate-y-2 hover:brutalist-shadow transition-all duration-300 fade-up delay-100"
            >
              <span className="material-symbols-outlined text-4xl text-on-surface-variant group-hover:text-vibrant-orange mb-6 block transition-colors">
                {service.icon}
              </span>
              <h3 className="text-body-lg font-hanken font-bold text-stark-black mb-4 uppercase">
                {service.title}
              </h3>
              <p className="text-body-md font-hanken text-on-surface-variant">
                {service.description}
              </p>
            </div>
          ))}
        </div>
        <div className="text-center mt-12 fade-up">
          <Link
            href="/services"
            className="inline-block border-2 border-stark-black text-stark-black px-12 py-4 uppercase font-jetbrains text-label-mono hover:bg-vibrant-orange hover:text-white hover:border-vibrant-orange transition-all duration-300"
          >
            Tous les services →
          </Link>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="px-margin-mobile md:px-margin-desktop py-32 bg-vibrant-orange border-t-2 border-stark-black">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-headline-lg-mobile md:text-headline-lg font-anybody text-white uppercase mb-8 fade-up">
            Collaborons
          </h2>
          <p className="text-body-lg font-hanken text-white/90 mb-12 fade-up delay-100">
            Disponible pour des commandes créatives, des événements et des projets à impact.
          </p>
          <Link
            className="inline-block text-headline-md font-anybody text-stark-black border-b-2 border-stark-black pb-2 hover:text-white hover:border-white transition-colors mb-16 uppercase fade-up delay-200"
            href="/contact"
          >
            Démarrer un projet →
          </Link>
          <div className="flex justify-center gap-8 font-jetbrains text-label-mono uppercase tracking-widest text-stark-black fade-up delay-300">
            <a className="hover:text-white transition-colors" href={profile.instagram_url}>
              Instagram
            </a>
            <a className="hover:text-white transition-colors" href={profile.linkedin_url}>
              LinkedIn
            </a>
            <a className="hover:text-white transition-colors" href={profile.whatsapp_url}>
              WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
