import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-surface-white border-t-2 border-stark-black w-full py-gutter px-margin-mobile md:px-margin-desktop flex flex-col md:flex-row justify-between items-center gap-unit relative z-20">
      <div className="flex items-center gap-4 text-headline-md font-anybody font-bold text-stark-black">
        <span className="italic normal-case text-vibrant-orange font-hanken">Justine Ornella</span>
        <span className="uppercase ml-2">// BELLA MESSINA</span>
      </div>
      <div className="flex gap-6 font-jetbrains text-label-mono text-on-surface-variant">
        <Link className="hover:text-vibrant-orange transition-colors" href="/bio">
          Bio
        </Link>
        <Link className="hover:text-vibrant-orange transition-colors" href="/cv">
          CV
        </Link>
        <Link className="hover:text-vibrant-orange transition-colors" href="/galerie">
          Galerie
        </Link>
        <Link className="hover:text-vibrant-orange transition-colors" href="/contact">
          Contact
        </Link>
      </div>
      <div className="font-jetbrains text-label-mono text-on-surface-variant flex flex-col md:flex-row items-center gap-2">
        <span>© 2026 Bella Messina Justine Ornella. Tous droits réservés.</span>
        <span className="hidden md:inline">•</span>
        <span>
          Developed by{" "}
          <a
            href="https://xyberclan.dev"
            target="_blank"
            rel="noopener noreferrer"
            className="text-vibrant-orange hover:underline font-bold"
          >
            XYBERCLAN
          </a>
        </span>
      </div>
    </footer>
  );
}

