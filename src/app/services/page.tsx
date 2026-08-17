import Link from "next/link";
import { getServices } from "@/lib/data";

export default async function ServicesPage() {
  const services = await getServices();

  return (
    <div>
      {/* Hero */}
      <section className="px-margin-mobile lg:px-margin-desktop py-24 lg:py-32 max-w-container-max mx-auto border-b-2 border-stark-black fade-up">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center">
          <div className="lg:col-span-7">
            <h1 className="font-anybody text-[80px] leading-[80px] lg:text-display-2xl text-stark-black uppercase break-words mb-10">
              Services
            </h1>
            <p className="font-hanken text-body-lg text-on-surface border-l-4 border-vibrant-orange pl-6 fade-up delay-100">
              Une approche multidisciplinaire au service de vos projets créatifs, communicationnels et entrepreneuriaux. Du design graphique à l&apos;accompagnement de projets, en passant par la communication digitale et l&apos;événementiel.
            </p>
          </div>
          {/* Lucky Graphic Design shoot — costume bordeaux, image professionnelle forte */}
          <div className="lg:col-span-5 fade-up delay-200 mt-8 lg:mt-0">
            <div className="relative border-2 border-stark-black overflow-hidden group brutalist-shadow">
              <img
                src="/images/photo_2026-08-17_22-06-44.jpg"
                alt="Justine Ornella — prestation professionnelle"
                className="w-full aspect-[4/3] lg:aspect-[3/4] object-cover object-top grayscale group-hover:grayscale-0 transition-all duration-700"
              />
              <div className="absolute top-0 left-0 bg-vibrant-orange text-stark-black font-jetbrains text-label-mono px-4 py-2 uppercase font-bold border-b-2 border-r-2 border-stark-black">
                Lucky Graphic Design
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services en détail */}
      <section className="max-w-container-max mx-auto px-margin-mobile lg:px-margin-desktop py-section-gap flex flex-col gap-section-gap">
        {services.map((service, index) => {
          const isEven = index % 2 === 0;
          return (
            <div
              key={service.id || index}
              className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center fade-up"
            >
              {isEven ? (
                <>
                  <div className="lg:col-span-7 order-2 lg:order-1 relative group cursor-pointer">
                    <div className="absolute inset-0 bg-vibrant-orange translate-x-2 translate-y-2 border-2 border-stark-black z-0 transition-transform duration-300 group-hover:translate-x-4 group-hover:translate-y-4"></div>
                    <div className="w-full aspect-[4/3] border-2 border-stark-black relative z-10 bg-surface-light-gray flex items-center justify-center overflow-hidden">
                      <div className="text-center p-8">
                        <span className="material-symbols-outlined text-vibrant-orange" style={{ fontSize: "80px" }}>
                          {service.icon}
                        </span>
                        <p className="font-jetbrains text-label-mono uppercase mt-4 text-secondary">
                          {service.title}
                        </p>
                      </div>
                    </div>
                    <div className="absolute top-4 left-4 z-20 bg-stark-black text-white px-3 py-1 font-jetbrains text-label-mono uppercase group-hover:bg-vibrant-orange group-hover:text-stark-black transition-colors">
                      0{index + 1}
                    </div>
                  </div>
                  <div className="lg:col-span-5 order-1 lg:order-2 lg:pl-12 mb-8 lg:mb-0">
                    <h2 className="font-anybody text-headline-lg-mobile lg:text-[44px] lg:leading-[48px] text-stark-black uppercase mb-6 hover:text-vibrant-orange transition-colors">
                      {service.title}
                    </h2>
                    <p className="font-hanken text-body-md text-on-surface mb-8">
                      {service.description}
                    </p>
                  </div>
                </>
              ) : (
                <>
                  <div className="lg:col-span-5 order-1 lg:pr-12 mb-8 lg:mb-0">
                    <h2 className="font-anybody text-headline-lg-mobile lg:text-[44px] lg:leading-[48px] text-stark-black uppercase mb-6 hover:text-vibrant-orange transition-colors">
                      {service.title}
                    </h2>
                    <p className="font-hanken text-body-md text-on-surface mb-8">
                      {service.description}
                    </p>
                  </div>
                  <div className="lg:col-span-7 order-2 relative group cursor-pointer">
                    <div className="absolute inset-0 bg-stark-black translate-x-2 translate-y-2 z-0 transition-transform duration-300 group-hover:translate-x-4 group-hover:translate-y-4"></div>
                    <div className="w-full aspect-[4/3] border-2 border-stark-black relative z-10 bg-surface-light-gray flex items-center justify-center overflow-hidden">
                      <div className="text-center p-8">
                        <span className="material-symbols-outlined text-vibrant-orange" style={{ fontSize: "80px" }}>
                          {service.icon}
                        </span>
                        <p className="font-jetbrains text-label-mono uppercase mt-4 text-secondary">
                          {service.title}
                        </p>
                      </div>
                    </div>
                    <div className="absolute top-4 right-4 z-20 bg-vibrant-orange text-stark-black px-3 py-1 font-jetbrains text-label-mono uppercase group-hover:bg-stark-black group-hover:text-white transition-colors">
                      0{index + 1}
                    </div>
                  </div>
                </>
              )}
            </div>
          );
        })}
      </section>

      {/* Publics accompagnés */}
      <section className="border-t-2 border-stark-black bg-surface-white py-section-gap fade-up">
        <div className="max-w-container-max mx-auto px-margin-mobile lg:px-margin-desktop">
          <div className="flex justify-between items-end border-b-2 border-stark-black pb-8 mb-16">
            <h2 className="font-anybody text-headline-md text-stark-black uppercase">
              Publics accompagnés
            </h2>
            <span className="font-jetbrains text-label-mono text-vibrant-orange uppercase hidden md:block">
              Pour tous.
            </span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-0 border-2 border-stark-black">
            <div className="p-6 border-b-2 md:border-b-0 lg:border-r-2 border-stark-black hover:bg-vibrant-orange hover:text-white transition-all group cursor-pointer">
              <span className="material-symbols-outlined mb-4 block group-hover:text-white text-vibrant-orange">
                business_center
              </span>
              <h3 className="font-anybody text-[20px] uppercase mb-2">Entrepreneurs</h3>
              <p className="font-hanken text-body-md opacity-80">Porteurs de projets, startups, créateurs d&apos;entreprise.</p>
            </div>
            <div className="p-6 border-b-2 md:border-b-0 lg:border-r-2 border-stark-black hover:bg-stark-black hover:text-white transition-all group cursor-pointer">
              <span className="material-symbols-outlined mb-4 block group-hover:text-vibrant-orange text-vibrant-orange">
                palette
              </span>
              <h3 className="font-anybody text-[20px] uppercase mb-2 group-hover:text-vibrant-orange">Créateurs</h3>
              <p className="font-hanken text-body-md opacity-80">Artistes, designers, content creators.</p>
            </div>
            <div className="p-6 border-b-2 md:border-b-0 lg:border-r-2 border-stark-black hover:bg-vibrant-orange hover:text-white transition-all group cursor-pointer">
              <span className="material-symbols-outlined mb-4 block group-hover:text-white text-vibrant-orange">
                groups
              </span>
              <h3 className="font-anybody text-[20px] uppercase mb-2">Associations</h3>
              <p className="font-hanken text-body-md opacity-80">ONG, collectifs, organisations communautaires.</p>
            </div>
            <div className="p-6 hover:bg-stark-black hover:text-white transition-all group cursor-pointer">
              <span className="material-symbols-outlined mb-4 block group-hover:text-vibrant-orange text-vibrant-orange">
                event
              </span>
              <h3 className="font-anybody text-[20px] uppercase mb-2 group-hover:text-vibrant-orange">Événements</h3>
              <p className="font-hanken text-body-md opacity-80">Organisateurs d&apos;événements, entreprises, institutions.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-section-gap border-t-2 border-stark-black bg-surface relative overflow-hidden fade-up">
        <div className="absolute top-0 right-0 w-full h-full opacity-5 pointer-events-none" style={{ backgroundImage: "repeating-linear-gradient(45deg,#000 0,#000 2px,transparent 2px,transparent 10px)" }}></div>
        <div className="max-w-container-max mx-auto px-margin-mobile lg:px-margin-desktop text-center relative z-10">
          <h2 className="font-anybody text-[64px] leading-[64px] lg:text-[120px] lg:leading-[110px] text-stark-black uppercase mb-12 break-words">
            Prêt à<br /><span className="text-vibrant-orange">Commencer ?</span>
          </h2>
          <Link href="/contact" className="inline-block bg-vibrant-orange text-stark-black font-jetbrains text-label-mono px-12 py-6 uppercase border-2 border-stark-black hover:bg-stark-black hover:text-white transition-all hover:-translate-y-2 hover:-translate-x-2 brutalist-shadow hover:brutalist-shadow-lg text-lg">
            Me contacter →
          </Link>
        </div>
      </section>
    </div>
  );
}
