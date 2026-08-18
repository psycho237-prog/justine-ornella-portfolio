"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function AdminLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");

    try {
      const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
      const isConfigured = supabaseUrl && !supabaseUrl.includes("placeholder.supabase.co");

      // Local fallback mode when Supabase is not yet configured with real API keys
      if (!isConfigured) {
        if (email === "admin@justineornella.com" && password === "admin123") {
          document.cookie = "local_admin_session=true; path=/";
          router.push("/admin");
          router.refresh();
        } else {
          setErrorMsg("Identifiants incorrects. En démo local, utilisez : admin@justineornella.com / admin123");
        }
        return;
      }

      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        setErrorMsg(error.message);
      } else {
        router.push("/admin");
        router.refresh();
      }
    } catch (err: any) {
      setErrorMsg(err?.message || "Une erreur inattendue est survenue.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-margin-mobile py-12">
      <div className="w-full max-w-md bg-surface-white border-2 border-stark-black p-8 brutalist-shadow-lg relative">
        {/* Decorative corner tag */}
        <div className="absolute top-0 right-0 bg-vibrant-orange text-stark-black font-jetbrains text-label-mono px-3 py-1 border-b-2 border-l-2 border-stark-black uppercase font-bold">
          SECURE
        </div>

        <h1 className="font-anybody text-headline-lg-mobile uppercase text-stark-black mb-2 tracking-tight">
          Connexion
        </h1>
        <p className="font-jetbrains text-label-mono text-xs uppercase text-secondary mb-8">
          Administration du Portfolio
        </p>

        {errorMsg && (
          <div className="bg-orange-50 border-2 border-vibrant-orange p-4 mb-6 font-hanken text-body-md text-vibrant-orange uppercase font-semibold">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleLogin} className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <label htmlFor="email" className="font-jetbrains text-label-mono text-xs uppercase text-stark-black">
              Adresse Email
            </label>
            <input
              type="email"
              id="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="brutalist-border p-4 bg-surface text-stark-black font-hanken outline-none focus:border-vibrant-orange focus:ring-1 focus:ring-vibrant-orange transition-all"
              placeholder="admin@example.com"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="password" className="font-jetbrains text-label-mono text-xs uppercase text-stark-black">
              Mot de passe
            </label>
            <input
              type="password"
              id="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="brutalist-border p-4 bg-surface text-stark-black font-hanken outline-none focus:border-vibrant-orange focus:ring-1 focus:ring-vibrant-orange transition-all"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="bg-vibrant-orange text-stark-black font-jetbrains text-label-mono px-6 py-4 uppercase border-2 border-stark-black hover:bg-stark-black hover:text-white transition-all hover:-translate-y-1 hover:-translate-x-1 brutalist-shadow disabled:opacity-50 text-center font-bold"
          >
            {loading ? "Connexion..." : "Se connecter →"}
          </button>
        </form>
      </div>
    </div>
  );
}
