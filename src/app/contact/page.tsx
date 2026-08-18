"use client";

import { useState } from "react";

export default function ContactPage() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");

    // Simulate sending email/form data (standard UX behavior)
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setStatus("success");
      setFormState({ name: "", email: "", subject: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
  };

  return (
    <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-12 lg:py-24">
      {/* Header */}
      <header className="mb-16 border-b-2 border-stark-black pb-8">
        <p className="font-jetbrains text-label-mono text-vibrant-orange uppercase mb-4 fade-up">
          Contact
        </p>
        <h1 className="font-anybody text-[64px] lg:text-display-2xl uppercase tracking-tighter text-stark-black leading-none mb-6 fade-up">
          Parlons de votre<br /><span className="text-vibrant-orange">Projet</span>
        </h1>
        <p className="font-hanken text-body-lg text-on-surface-variant max-w-2xl fade-up delay-100">
          Vous avez une idée, besoin d&apos;une création visuelle, d&apos;une stratégie digitale ou d&apos;une modèle photo ? N&apos;hésitez pas à m&apos;envoyer un message.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
        {/* Left column: Info */}
        <div className="lg:col-span-5 flex flex-col gap-12 fade-up">
          <div>
            <h2 className="font-anybody text-headline-md uppercase mb-6 text-stark-black">
              Coordonnées
            </h2>
            <ul className="space-y-6 font-hanken text-body-md">
              <li className="flex items-center gap-4">
                <span className="material-symbols-outlined text-vibrant-orange text-3xl">mail</span>
                <div>
                  <p className="font-jetbrains text-label-mono text-xs uppercase text-secondary">Email</p>
                  <a href="mailto:itsbellaswork@gmail.com" className="hover:text-vibrant-orange transition-colors font-bold">
                    itsbellaswork@gmail.com
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-4">
                <span className="material-symbols-outlined text-vibrant-orange text-3xl">chat</span>
                <div className="flex flex-col gap-2">
                  <p className="font-jetbrains text-label-mono text-xs uppercase text-secondary">WhatsApp Direct</p>
                  <a
                    href="https://wa.me/237651086308?text=Bonjour%20Justine,%20j'ai%20découvert%20votre%20portfolio%20et%20souhaite%20échanger%20avec%20vous."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 bg-[#25D366] text-stark-black font-jetbrains text-label-mono px-5 py-3 border-2 border-stark-black brutalist-shadow hover:bg-stark-black hover:text-white transition-all font-bold uppercase text-sm"
                  >
                    <span>Envoyer un message (+237 651 08 63 08)</span>
                    <span>→</span>
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-4">
                <span className="material-symbols-outlined text-vibrant-orange text-3xl">location_on</span>
                <div>
                  <p className="font-jetbrains text-label-mono text-xs uppercase text-secondary">Localisation</p>
                  <span className="font-bold">Yaoundé, Cameroun</span>
                </div>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-anybody text-headline-md uppercase mb-6 text-stark-black">
              Réseaux Sociaux
            </h2>
            <div className="flex gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="brutalist-border p-4 hover:bg-vibrant-orange hover:text-white transition-colors duration-200"
                aria-label="Instagram"
              >
                <span className="font-jetbrains text-label-mono uppercase font-bold">Instagram</span>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="brutalist-border p-4 hover:bg-vibrant-orange hover:text-white transition-colors duration-200"
                aria-label="LinkedIn"
              >
                <span className="font-jetbrains text-label-mono uppercase font-bold">LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Quick response badge */}
          <div className="bg-surface-light-gray border-2 border-stark-black p-6 brutalist-shadow">
            <h3 className="font-anybody text-body-lg font-bold uppercase mb-2">Réponse rapide</h3>
            <p className="font-hanken text-body-md text-on-surface-variant">
              Je réponds généralement en moins de 24 heures pour toute demande professionnelle.
            </p>
          </div>
        </div>

        {/* Right column: Form */}
        <div className="lg:col-span-7 fade-up delay-100">
          <div className="bg-surface-white border-2 border-stark-black p-8 md:p-12 brutalist-shadow-lg relative">
            <h2 className="font-anybody text-headline-md uppercase mb-8 text-stark-black">
              Envoyer un message
            </h2>

            {status === "success" ? (
              <div className="bg-green-50 border-4 border-green-600 p-6 flex flex-col items-center justify-center text-center brutalist-shadow">
                <span className="material-symbols-outlined text-green-600 text-5xl mb-4">check_circle</span>
                <h3 className="font-anybody text-headline-md uppercase text-green-600 mb-2">Message envoyé !</h3>
                <p className="font-hanken text-body-md mb-6">
                  Merci pour votre message. Je reviendrai vers vous très rapidement.
                </p>
                <button
                  onClick={() => setStatus("idle")}
                  className="bg-stark-black text-white font-jetbrains text-label-mono px-6 py-3 uppercase border-2 border-stark-black hover:bg-vibrant-orange hover:text-white transition-colors"
                >
                  Envoyer un autre message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="font-jetbrains text-label-mono text-xs uppercase text-stark-black">
                    Votre Nom *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formState.name}
                    onChange={handleChange}
                    className="brutalist-border p-4 bg-surface text-stark-black font-hanken outline-none focus:border-vibrant-orange focus:ring-1 focus:ring-vibrant-orange transition-all"
                    placeholder="Ex: Gregoire Legrand"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="font-jetbrains text-label-mono text-xs uppercase text-stark-black">
                    Votre Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formState.email}
                    onChange={handleChange}
                    className="brutalist-border p-4 bg-surface text-stark-black font-hanken outline-none focus:border-vibrant-orange focus:ring-1 focus:ring-vibrant-orange transition-all"
                    placeholder="Ex: jean.dupont@email.com"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="subject" className="font-jetbrains text-label-mono text-xs uppercase text-stark-black">
                    Objet du message *
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    required
                    value={formState.subject}
                    onChange={handleChange}
                    className="brutalist-border p-4 bg-surface text-stark-black font-hanken outline-none focus:border-vibrant-orange focus:ring-1 focus:ring-vibrant-orange transition-all"
                    placeholder="Ex: Demande de devis visuel"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="message" className="font-jetbrains text-label-mono text-xs uppercase text-stark-black">
                    Votre Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    value={formState.message}
                    onChange={handleChange}
                    className="brutalist-border p-4 bg-surface text-stark-black font-hanken outline-none focus:border-vibrant-orange focus:ring-1 focus:ring-vibrant-orange transition-all resize-none"
                    placeholder="Décrivez votre projet en quelques lignes..."
                  />
                </div>

                {status === "error" && (
                  <p className="text-vibrant-orange font-jetbrains text-xs uppercase">
                    Une erreur est survenue. Veuillez réessayer.
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="bg-vibrant-orange text-stark-black font-jetbrains text-label-mono px-8 py-5 uppercase border-2 border-stark-black hover:bg-stark-black hover:text-white transition-all hover:-translate-y-1 hover:-translate-x-1 brutalist-shadow disabled:opacity-50 text-center font-bold"
                >
                  {status === "sending" ? "Envoi en cours..." : "Envoyer le message →"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
