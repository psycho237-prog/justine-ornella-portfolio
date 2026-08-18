import Link from "next/link";
import { getProfile } from "@/lib/data";

export default async function BioPage() {
  const profile = await getProfile();

  return (
    <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-12 lg:py-24">

      {/* ── HERO ─────────────────────────────────────────────── */}
      <section className="relative mb-12 md:mb-section-gap">
        
        {/* MOBILE HERO (Visible on mobile only: Full background photo with COMPLETELY TRANSPARENT text overlay) */}
        <div className="md:hidden relative min-h-[75vh] flex flex-col justify-end border-2 border-stark-black brutalist-shadow overflow-hidden p-6 mb-8">
          <div className="absolute inset-0 w-full h-full z-0">
            <img
              alt="Portrait professionnel de Justine Ornella"
              className="w-full h-full object-cover object-top filter brightness-[0.75]"
              src="/images/photo_2026-08-17_22-06-40.jpg"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stark-black/80 via-transparent to-transparent z-10" />
          </div>

          <div className="relative z-20 bg-transparent p-0">
            <p className="font-jetbrains text-label-mono text-vibrant-orange uppercase mb-2 text-xs font-bold tracking-wider">
              Biographie · Yaoundé 2026
            </p>
            <h1 className="font-anybody text-[36px] leading-[38px] text-white mb-4 uppercase tracking-tight">
              <span className="text-vibrant-orange">Justine</span><br />Ornella<br />Bella Messina
            </h1>
            <p className="font-jetbrains text-label-mono uppercase text-xs text-white/90 tracking-widest border-l-2 border-vibrant-orange pl-3 py-1 mb-2">
              Entrepreneuriat · Communication · Création digitale
            </p>
          </div>
        </div>

        {/* DESKTOP HERO (Visible on md+ screens: Split view with photo & text) */}
        <div className="hidden md:grid md:grid-cols-12 gap-8 lg:gap-gutter items-start">
          {/* Texte — desktop left */}
          <div className="md:col-span-5 flex flex-col justify-center pt-4">
            <p className="font-jetbrains text-label-mono text-vibrant-orange uppercase mb-4 text-sm font-bold">Biographie</p>
            <h1 className="font-anybody text-[64px] leading-[64px] lg:text-[76px] lg:leading-[76px] text-stark-black mb-6 uppercase leading-none tracking-tight">
              <span className="text-vibrant-orange">Justine</span><br />Ornella<br />Bella Messina
            </h1>
            <div className="bg-stark-black text-surface-white p-5 border-l-4 border-vibrant-orange w-fit mb-6">
              <p className="font-jetbrains text-label-mono tracking-widest uppercase text-xs">
                Entrepreneuriat · Communication · Création digitale
              </p>
            </div>
            <p className="font-hanken text-body-lg text-stark-black font-bold uppercase tracking-tight">
              Yaoundé, Cameroun · 2026
            </p>
          </div>

          {/* Image — desktop right */}
          <div className="md:col-span-7">
            <div className="relative">
              <img
                alt="Portrait professionnel de Justine Ornella"
                className="w-full aspect-[3/4] object-cover object-top border-2 border-stark-black brutalist-shadow"
                src="/images/photo_2026-08-17_22-06-40.jpg"
              />
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-vibrant-orange z-[-1] border-2 border-stark-black" />
            </div>
          </div>
        </div>

      </section>

      {/* ── QUI SUIS-JE ? ─────────────────────────────────────── */}
      {/* Sur mobile : layout LINÉAIRE — pas de sticky, pas d'overlap */}
      <section className="mb-16 md:mb-section-gap">
        <div className="border-b-2 border-stark-black pb-4 mb-10">
          <h2 className="font-anybody text-[40px] md:text-headline-lg text-stark-black uppercase">Qui suis-je ?</h2>
          <div className="w-16 h-2 bg-vibrant-orange mt-3 border border-stark-black" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-gutter">
          {/* Texte bio */}
          <div className="lg:col-span-8 space-y-6 font-hanken text-body-lg text-stark-black">
            <p className="leading-relaxed">
              Bella Messina Justine Ornella est une jeune entrepreneure et créative camerounaise basée à Yaoundé. Elle développe son activité à la croisée de l&apos;entrepreneuriat, de la communication, du digital, de la culture et de la création de projets.
            </p>
            <p className="leading-relaxed">
              Curieuse, polyvalente et orientée vers l&apos;action, elle s&apos;intéresse particulièrement à la création de solutions accessibles et adaptées aux réalités locales.
            </p>
            <blockquote className="pl-6 border-l-8 border-vibrant-orange py-4 bg-surface-light-gray my-8">
              <p className="font-anybody text-[24px] md:text-headline-md text-vibrant-orange leading-tight uppercase italic">
                &quot;{profile.philosophie}&quot;
              </p>
            </blockquote>
            <p className="leading-relaxed">
              Elle est notamment à l&apos;initiative de <strong>Joker</strong>, une structure multiservice proposant différentes prestations digitales et créatives ; <strong>MICROFARM BOX</strong>, un système circulaire agricole ; ainsi que de <strong>KULTURA</strong>, un concept de médiathèque hybride.
            </p>
          </div>

          {/* Image portrait côté — visible sur toutes tailles, après le texte sur mobile */}
          <div className="lg:col-span-4">
            <img
              alt="Justine Ornella — portrait lifestyle"
              className="w-full aspect-[4/3] lg:aspect-[3/4] object-cover"
              src="/images/photo_2026-08-17_22-06-35.jpg"
            />
            <p className="font-jetbrains text-[10px] uppercase text-secondary mt-2 tracking-widest">
              Yaoundé, Cameroun
            </p>
          </div>
        </div>
      </section>

      {/* ── GALERIE PORTRAITS — plein bord, sans box ──────────── */}
      <section className="mb-16 md:mb-section-gap">
        <div className="border-b-2 border-stark-black pb-4 mb-8">
          <p className="font-jetbrains text-label-mono text-vibrant-orange uppercase">En images</p>
        </div>
        {/* Grille 3 photos plein bord, ratio portrait */}
        <div className="grid grid-cols-3 gap-2 md:gap-4">
          <div className="overflow-hidden group">
            <img
              src="/images/photo_2026-08-17_22-06-18.jpg"
              alt="Justine Ornella portrait artistique"
              className="w-full aspect-[2/3] object-cover object-top group-hover:scale-105 transition-transform duration-500"
            />
          </div>
          <div className="overflow-hidden group mt-8">
            <img
              src="/images/photo_2026-08-17_22-06-02.jpg"
              alt="Justine Ornella portrait mode"
              className="w-full aspect-[2/3] object-cover object-top group-hover:scale-105 transition-transform duration-500"
            />
          </div>
          <div className="overflow-hidden group">
            <img
              src="/images/photo_2026-08-17_22-06-49.jpg"
              alt="Justine Ornella portrait"
              className="w-full aspect-[2/3] object-cover object-top group-hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>
        <div className="text-right mt-4">
          <Link href="/galerie" className="font-jetbrains text-label-mono uppercase text-vibrant-orange hover:underline text-xs">
            Voir toute la galerie →
          </Link>
        </div>
      </section>

      {/* ── DOMAINES D'EXPERTISE ──────────────────────────────── */}
      <section className="mb-16 md:mb-section-gap">
        <div className="border-b-2 border-stark-black pb-4 mb-10">
          <h2 className="font-anybody text-[40px] md:text-headline-lg text-stark-black uppercase">Domaines d&apos;expertise</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-gutter">
          {[
            { num: "01", title: "Entrepreneuriat", desc: "Conception et développement de projets entrepreneuriaux à impact local et international." },
            { num: "02", title: "Communication Digitale", desc: "Stratégie de contenu, community management, campagnes de communication." },
            { num: "03", title: "Création Visuelle", desc: "Identités visuelles, affiches, supports événementiels, portraits au stylo, templates Canva." },
            { num: "04", title: "Événementiel", desc: "Conception, organisation, hôtesse, communication événementielle." },
          ].map((item) => (
            <div key={item.num} className="border-2 border-stark-black bg-surface-white p-6 relative hover:-translate-y-1 transition-transform duration-300">
              <div className="absolute top-0 right-0 w-6 h-6 bg-vibrant-orange border-l-2 border-b-2 border-stark-black" />
              <h3 className="font-jetbrains text-label-mono uppercase text-secondary mb-3 text-xs">{item.num}</h3>
              <h4 className="font-anybody text-[18px] leading-[22px] font-bold text-stark-black mb-2 uppercase">{item.title}</h4>
              <p className="font-hanken text-body-md text-stark-black text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────────── */}
      <section className="bg-vibrant-orange border-2 border-stark-black p-10 lg:p-24 text-center brutalist-shadow mb-8">
        <h2 className="font-anybody text-[40px] md:text-[80px] md:leading-[80px] text-stark-black uppercase mb-6">Travaillons ensemble !</h2>
        <p className="font-hanken text-body-lg text-stark-black mb-10 max-w-2xl mx-auto font-bold">Disponible pour des missions freelance, de la direction créative et des projets à impact.</p>
        <Link className="inline-block bg-stark-black text-surface-white font-jetbrains text-label-mono uppercase px-8 py-4 border-2 border-stark-black hover:bg-surface-white hover:text-stark-black transition-colors duration-200" href="/contact">
          Démarrer une conversation
        </Link>
      </section>

    </div>
  );
}
