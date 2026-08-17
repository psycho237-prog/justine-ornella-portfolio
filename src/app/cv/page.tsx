import Link from "next/link";
import { getProfile, getCVEntries, getCVSkills } from "@/lib/data";

export default async function CVPage() {
  const profile = await getProfile();
  const cvEntries = await getCVEntries();
  const cvSkills = await getCVSkills();

  // Filter experiences & formations
  const experiences = cvEntries.filter(entry => entry.category === "experience");
  const formations = cvEntries.filter(entry => entry.category === "formation");

  // Filter skills
  const tools = cvSkills.filter(skill => skill.category === "tool");
  const expertises = cvSkills.filter(skill => skill.category === "expertise");

  return (
    <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-12 lg:py-24">
      {/* Header */}
      <header className="mb-section-gap border-b-2 border-stark-black pb-8">
        <h1 className="font-anybody text-display-2xl uppercase tracking-tighter text-stark-black mb-4 break-words fade-up">
          <span className="text-vibrant-orange">Justine Ornella</span><br />Bella Messina — CV
        </h1>
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 fade-up delay-100">
          <p className="font-hanken text-body-lg text-stark-black max-w-2xl">
            {profile.bio}
          </p>
          <div className="font-jetbrains text-label-mono text-stark-black flex flex-col gap-2 text-right">
            <span>Mise à jour : 2026</span>
            <a
              className="flex items-center gap-2 hover:text-vibrant-orange transition-colors font-bold uppercase"
              href={profile.cv_pdf_url}
              download
            >
              <span className="material-symbols-outlined">download</span> Télécharger PDF
            </a>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
        {/* Main Column */}
        <div className="lg:col-span-8 flex flex-col gap-section-gap">
          
          {/* Expériences */}
          <section>
            <h2 className="font-anybody text-headline-lg-mobile md:text-headline-lg uppercase border-b-4 border-vibrant-orange inline-block mb-12 fade-up">
              Expérience
            </h2>
            <div className="flex flex-col gap-8">
              {experiences.map((exp, index) => (
                <article
                  key={exp.id || index}
                  className="brutalist-border p-6 hover:bg-surface-light-gray transition-colors relative group fade-up delay-100"
                >
                  <div className="absolute top-0 right-0 bg-vibrant-orange text-white font-jetbrains text-label-mono px-3 py-1 brutalist-border translate-x-2 -translate-y-2 uppercase">
                    {exp.period}
                  </div>
                  <h3 className="font-anybody text-headline-md mb-2">{exp.title}</h3>
                  <p className="font-jetbrains text-label-mono text-vibrant-orange mb-4">
                    {exp.institution}
                  </p>
                  <p className="font-hanken text-body-md text-stark-black">
                    {exp.description}
                  </p>
                </article>
              ))}
            </div>
          </section>

          {/* Modèle / Hôtesse section */}
          <section>
            <h2 className="font-anybody text-headline-lg-mobile md:text-headline-lg uppercase border-b-4 border-stark-black inline-block mb-12 fade-up">
              Modèle & Hôtesse
            </h2>
            {/* Photo Miss Scoops sur scène — événementiel */}
            <div className="mb-8 border-2 border-stark-black overflow-hidden relative group fade-up delay-100">
              <img
                src="/images/photo_2026-08-17_22-07-03.jpg"
                alt="Justine Ornella — Finale Miss Scoops CEC-A 2026"
                className="w-full aspect-[4/3] sm:aspect-[16/9] object-cover object-top group-hover:scale-105 transition-transform duration-500"
              />
              <div className="bg-stark-black p-3 flex flex-wrap justify-between items-center gap-2">
                <span className="font-anybody text-sm sm:text-base text-white uppercase">Miss Scoops CEC-A · 2026</span>
                <span className="font-jetbrains text-label-mono text-vibrant-orange uppercase text-xs">Finaliste — Sur Scène</span>
              </div>
            </div>
            <div className="flex flex-col gap-6 border-l-4 border-vibrant-orange pl-6 fade-up delay-100">
              <div className="flex items-start gap-2">
                <div className="w-2 h-2 bg-vibrant-orange mt-2 flex-shrink-0"></div>
                <span className="font-hanken text-body-md">
                  <strong>Hôtesse de Noël</strong> — Première édition du Marché de Noël au Titanium (Bastos, Yaoundé) · Décembre 2025
                  <br />
                  <span className="text-secondary">Accueil, vente, encaissement pour Shopping by Violette.</span>
                </span>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-2 h-2 bg-vibrant-orange mt-2 flex-shrink-0"></div>
                <span className="font-hanken text-body-md">
                  <strong>Finaliste Miss Scoops CEC-A</strong> — 2ème édition · 2026
                  <br />
                  <span className="text-secondary">Représentation et communication autour du concours.</span>
                </span>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-2 h-2 bg-vibrant-orange mt-2 flex-shrink-0"></div>
                <span className="font-hanken text-body-md">
                  <strong>Hôtesse événementielle (divers)</strong> — Freelance · 2026
                  <br />
                  <span className="text-secondary">Missions ponctuelles lors d&apos;événements à Yaoundé.</span>
                </span>
              </div>
            </div>
          </section>
        </div>

        {/* Right Column */}
        <div className="lg:col-span-4 flex flex-col gap-12 border-t-4 lg:border-t-0 lg:border-l-2 border-stark-black pt-12 lg:pt-0 lg:pl-12">
          
          {/* Portrait pro bordeaux close-up — carte de visite visuelle */}
          <div className="border-2 border-stark-black overflow-hidden fade-up relative group">
            <img
              src="/images/photo_2026-08-17_22-06-56.jpg"
              alt="Portrait professionnel Justine Ornella"
              className="w-full aspect-[3/4] object-cover object-top grayscale hover:grayscale-0 transition-all duration-700"
            />
            <div className="absolute bottom-0 inset-x-0 p-4 bg-stark-black/90">
              <p className="font-jetbrains text-label-mono text-vibrant-orange uppercase text-xs">Justine Ornella · Yaoundé</p>
            </div>
          </div>

          {/* Skills */}
          <section className="fade-up">
            <h3 className="font-anybody text-headline-md mb-6 uppercase flex items-center gap-2">
              <span className="material-symbols-outlined text-vibrant-orange">bolt</span> Compétences
            </h3>
            <div className="space-y-6">
              <div>
                <p className="font-jetbrains text-label-mono mb-2 uppercase text-xs">Outils & Logiciels</p>
                <div className="flex flex-wrap gap-2">
                  {tools.map((tool, index) => (
                    <span
                      key={tool.id || index}
                      className="bg-surface-light-gray brutalist-border font-jetbrains text-label-mono px-3 py-1 hover:bg-stark-black hover:text-white transition-colors duration-200 cursor-default"
                    >
                      {tool.skill_name}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <p className="font-jetbrains text-label-mono mb-2 uppercase text-xs">Expertises Clés</p>
                <ul className="font-hanken text-body-md space-y-2">
                  {expertises.map((exp, index) => (
                    <li
                      key={exp.id || index}
                      className="border-b border-stark-black/20 pb-1"
                    >
                      {exp.skill_name}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* Formations */}
          <section className="bg-stark-black text-surface-white p-8 brutalist-shadow fade-up delay-100">
            <h3 className="font-anybody text-headline-md mb-6 uppercase text-vibrant-orange">
              Formation
            </h3>
            <div className="space-y-6">
              {formations.map((form, index) => (
                <div key={form.id || index}>
                  {index > 0 && <div className="w-full h-px bg-secondary-fixed-dim/20 my-4" />}
                  <p className="font-jetbrains text-label-mono text-secondary-fixed-dim/80 text-xs">
                    {form.period}
                  </p>
                  <p className="font-hanken text-body-lg font-bold">{form.title}</p>
                  <p className="font-hanken text-body-md">{form.institution} {form.description ? `— ${form.description}` : ""}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Langues */}
          <section className="fade-up delay-200">
            <h3 className="font-anybody text-headline-md mb-6 uppercase flex items-center gap-2">
              <span className="material-symbols-outlined text-vibrant-orange">language</span> Langues
            </h3>
            <ul className="space-y-4 font-hanken text-body-md">
              <li className="flex items-baseline gap-4">
                <span className="font-jetbrains text-label-mono text-vibrant-orange w-4 shrink-0">●</span>
                <span><strong>Français</strong> — Langue maternelle</span>
              </li>
              <li className="flex items-baseline gap-4">
                <span className="font-jetbrains text-label-mono text-vibrant-orange w-4 shrink-0">●</span>
                <span><strong>Anglais</strong> — Courant</span>
              </li>
              <li className="flex items-baseline gap-4">
                <span className="font-jetbrains text-label-mono text-on-surface-variant w-4 shrink-0">○</span>
                <span><strong>Arabe</strong> — Débutant (en apprentissage)</span>
              </li>
            </ul>
          </section>

          {/* Projets */}
          <section className="fade-up delay-300">
            <h3 className="font-anybody text-headline-md mb-6 uppercase flex items-center gap-2">
              <span className="material-symbols-outlined text-vibrant-orange">rocket_launch</span> Projets
            </h3>
            <ul className="space-y-4 font-hanken text-body-md">
              <li className="flex items-baseline gap-4">
                <span className="font-jetbrains text-label-mono text-vibrant-orange shrink-0">●</span>
                <span><strong>Joker</strong> — Structure multiservice créative & digitale</span>
              </li>
              <li className="flex items-baseline gap-4">
                <span className="font-jetbrains text-label-mono text-vibrant-orange shrink-0">●</span>
                <span><strong>MICROFARM BOX</strong> — Agriculture circulaire, petits espaces</span>
              </li>
              <li className="flex items-baseline gap-4">
                <span className="font-jetbrains text-label-mono text-vibrant-orange shrink-0">●</span>
                <span><strong>KULTURA</strong> — Médiathèque hybride (culture + éducation)</span>
              </li>
              <li className="flex items-baseline gap-4">
                <span className="font-jetbrains text-label-mono text-vibrant-orange shrink-0">●</span>
                <span><strong>Find A Job</strong> — Plateforme emploi Cameroun & international</span>
              </li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
