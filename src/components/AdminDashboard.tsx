"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Profile, CVEntry, CVSkill, Service, GalleryItem } from "@/lib/data";

interface AdminDashboardProps {
  initialProfile: Profile;
  initialCVEntries: CVEntry[];
  initialSkills: CVSkill[];
  initialServices: Service[];
  initialGalleryItems: GalleryItem[];
}

export default function AdminDashboard({
  initialProfile,
  initialCVEntries,
  initialSkills,
  initialServices,
  initialGalleryItems,
}: AdminDashboardProps) {
  const router = useRouter();
  const supabase = createClient();
  const [activeTab, setActiveTab] = useState<"profile" | "cv" | "skills" | "services" | "gallery">("profile");

  // State arrays loaded from props
  const [profile, setProfile] = useState<Profile>(initialProfile);
  const [cvEntries, setCVEntries] = useState<CVEntry[]>(initialCVEntries);
  const [skills, setSkills] = useState<CVSkill[]>(initialSkills);
  const [services, setServices] = useState<Service[]>(initialServices);
  const [galleryItems, setGalleryItems] = useState<GalleryItem[]>(initialGalleryItems);

  // General Notification state
  const [notification, setNotification] = useState<{ message: string; type: "success" | "error" } | null>(null);
  const [loading, setLoading] = useState(false);

  // Form states for adding items
  const [newCVEntry, setNewCVEntry] = useState<Omit<CVEntry, "id">>({
    category: "experience",
    period: "",
    title: "",
    institution: "",
    description: "",
  });

  const [newSkill, setNewSkill] = useState<Omit<CVSkill, "id">>({
    skill_name: "",
    category: "tool",
  });

  const [newService, setNewService] = useState<Omit<Service, "id">>({
    icon: "palette",
    title: "",
    description: "",
  });

  const [newGalleryItem, setNewGalleryItem] = useState<Omit<GalleryItem, "id">>({
    category: "design",
    title: "",
    subtitle: "",
    image_url: "",
    caption: "",
  });

  // Automatically clear notifications after 3 seconds
  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => setNotification(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/admin/login");
    router.refresh();
  };

  // --- PROFILE ACTIONS ---
  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      // Upsert profile based on the ID or insert if none exists
      const { error } = await supabase.from("profile").upsert({
        ...profile,
        // Ensure we preserve the ID if it exists to update the same record
        id: profile.id || undefined,
      });

      if (error) throw error;
      setNotification({ message: "Profil mis à jour avec succès !", type: "success" });
    } catch (err: any) {
      setNotification({ message: err.message || "Erreur de mise à jour.", type: "error" });
    } finally {
      setLoading(false);
    }
  };

  // --- CV ENTRIES ACTIONS ---
  const handleAddCVEntry = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from("cv_entries")
        .insert([{ ...newCVEntry, order_index: cvEntries.length }])
        .select();

      if (error) throw error;
      if (data) {
        setCVEntries([...cvEntries, data[0]]);
        setNewCVEntry({ category: "experience", period: "", title: "", institution: "", description: "" });
        setNotification({ message: "Entrée CV ajoutée !", type: "success" });
      }
    } catch (err: any) {
      setNotification({ message: err.message || "Erreur d'ajout.", type: "error" });
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteCVEntry = async (id: string) => {
    if (!confirm("Voulez-vous vraiment supprimer cette entrée ?")) return;
    try {
      const { error } = await supabase.from("cv_entries").delete().eq("id", id);
      if (error) throw error;
      setCVEntries(cvEntries.filter((item) => item.id !== id));
      setNotification({ message: "Entrée supprimée !", type: "success" });
    } catch (err: any) {
      setNotification({ message: err.message || "Erreur de suppression.", type: "error" });
    }
  };

  // --- SKILLS ACTIONS ---
  const handleAddSkill = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from("cv_skills")
        .insert([{ ...newSkill, order_index: skills.length }])
        .select();

      if (error) throw error;
      if (data) {
        setSkills([...skills, data[0]]);
        setNewSkill({ skill_name: "", category: "tool" });
        setNotification({ message: "Compétence ajoutée !", type: "success" });
      }
    } catch (err: any) {
      setNotification({ message: err.message || "Erreur d'ajout.", type: "error" });
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteSkill = async (id: string) => {
    try {
      const { error } = await supabase.from("cv_skills").delete().eq("id", id);
      if (error) throw error;
      setSkills(skills.filter((item) => item.id !== id));
      setNotification({ message: "Compétence supprimée !", type: "success" });
    } catch (err: any) {
      setNotification({ message: err.message || "Erreur de suppression.", type: "error" });
    }
  };

  // --- SERVICES ACTIONS ---
  const handleUpdateService = async (index: number, key: string, value: string) => {
    const updated = [...services];
    updated[index] = { ...updated[index], [key]: value };
    setServices(updated);
  };

  const handleSaveService = async (service: Service) => {
    try {
      const { error } = await supabase
        .from("services")
        .upsert([service]);

      if (error) throw error;
      setNotification({ message: "Service mis à jour !", type: "success" });
    } catch (err: any) {
      setNotification({ message: err.message || "Erreur d'enregistrement.", type: "error" });
    }
  };

  // --- GALLERY ACTIONS ---
  const handleAddGalleryItem = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from("gallery_items")
        .insert([{ ...newGalleryItem, order_index: galleryItems.length }])
        .select();

      if (error) throw error;
      if (data) {
        setGalleryItems([...galleryItems, data[0]]);
        setNewGalleryItem({ category: "design", title: "", subtitle: "", image_url: "", caption: "" });
        setNotification({ message: "Photo ajoutée à la galerie !", type: "success" });
      }
    } catch (err: any) {
      setNotification({ message: err.message || "Erreur d'ajout.", type: "error" });
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteGalleryItem = async (id: string) => {
    if (!confirm("Voulez-vous supprimer cette photo ?")) return;
    try {
      const { error } = await supabase.from("gallery_items").delete().eq("id", id);
      if (error) throw error;
      setGalleryItems(galleryItems.filter((item) => item.id !== id));
      setNotification({ message: "Photo supprimée !", type: "success" });
    } catch (err: any) {
      setNotification({ message: err.message || "Erreur de suppression.", type: "error" });
    }
  };

  return (
    <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-12">
      {/* Admin Header */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12 border-b-2 border-stark-black pb-8">
        <div>
          <span className="font-jetbrains text-label-mono text-vibrant-orange uppercase font-bold">
            Console Administrateur
          </span>
          <h1 className="font-anybody text-[44px] uppercase text-stark-black tracking-tight leading-none mt-2">
            Tableau de Bord
          </h1>
        </div>
        <button
          onClick={handleLogout}
          className="bg-stark-black text-white font-jetbrains text-label-mono px-6 py-3 uppercase border-2 border-stark-black hover:bg-vibrant-orange hover:text-white transition-all hover:-translate-y-1 hover:-translate-x-1 brutalist-shadow"
        >
          Déconnexion
        </button>
      </header>

      {/* Floating alert */}
      {notification && (
        <div
          className={`fixed bottom-6 right-6 z-50 p-6 border-2 border-stark-black brutalist-shadow font-jetbrains text-label-mono uppercase ${
            notification.type === "success" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
          }`}
        >
          {notification.message}
        </div>
      )}

      {/* Tabs */}
      <div className="flex border-b-2 border-stark-black mb-12 flex-wrap bg-surface-light-gray p-2 brutalist-border">
        {(["profile", "cv", "skills", "services", "gallery"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`font-jetbrains text-label-mono uppercase px-6 py-3 transition-colors ${
              activeTab === tab
                ? "bg-vibrant-orange text-white font-bold"
                : "text-stark-black hover:text-vibrant-orange"
            }`}
          >
            {tab === "profile" && "Profil"}
            {tab === "cv" && "CV (Parcours)"}
            {tab === "skills" && "Compétences"}
            {tab === "services" && "Services"}
            {tab === "gallery" && "Galerie"}
          </button>
        ))}
      </div>

      {/* Tab Contents */}
      <div>
        {/* PROFILE TAB */}
        {activeTab === "profile" && (
          <section className="bg-surface-white border-2 border-stark-black p-8 brutalist-shadow-lg max-w-3xl">
            <h2 className="font-anybody text-headline-md uppercase mb-8">Informations de Profil</h2>
            <form onSubmit={handleUpdateProfile} className="flex flex-col gap-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="font-jetbrains text-label-mono text-xs uppercase text-stark-black">Nom complet</label>
                  <input
                    type="text"
                    value={profile.name || ""}
                    onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                    className="brutalist-border p-3 bg-surface font-hanken outline-none focus:border-vibrant-orange"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="font-jetbrains text-label-mono text-xs uppercase text-stark-black">Titre principal</label>
                  <input
                    type="text"
                    value={profile.title || ""}
                    onChange={(e) => setProfile({ ...profile, title: e.target.value })}
                    className="brutalist-border p-3 bg-surface font-hanken outline-none focus:border-vibrant-orange"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="font-jetbrains text-label-mono text-xs uppercase text-stark-black">Bio de présentation</label>
                <textarea
                  rows={4}
                  value={profile.bio || ""}
                  onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                  className="brutalist-border p-3 bg-surface font-hanken outline-none focus:border-vibrant-orange resize-none"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="font-jetbrains text-label-mono text-xs uppercase text-stark-black">Philosophie (Titre)</label>
                  <input
                    type="text"
                    value={profile.philosophie || ""}
                    onChange={(e) => setProfile({ ...profile, philosophie: e.target.value })}
                    className="brutalist-border p-3 bg-surface font-hanken outline-none focus:border-vibrant-orange"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="font-jetbrains text-label-mono text-xs uppercase text-stark-black">URL Photo Hero (Portrait)</label>
                  <input
                    type="text"
                    value={profile.hero_image_url || ""}
                    onChange={(e) => setProfile({ ...profile, hero_image_url: e.target.value })}
                    className="brutalist-border p-3 bg-surface font-hanken outline-none focus:border-vibrant-orange"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="font-jetbrains text-label-mono text-xs uppercase text-stark-black">Philosophie (Description)</label>
                <textarea
                  rows={3}
                  value={profile.philosophie_subtitle || ""}
                  onChange={(e) => setProfile({ ...profile, philosophie_subtitle: e.target.value })}
                  className="brutalist-border p-3 bg-surface font-hanken outline-none focus:border-vibrant-orange resize-none"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t-2 border-dashed border-stark-black/20 pt-6">
                <div className="flex flex-col gap-2">
                  <label className="font-jetbrains text-label-mono text-xs uppercase text-stark-black">Email Contact</label>
                  <input
                    type="email"
                    value={profile.email || ""}
                    onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                    className="brutalist-border p-3 bg-surface font-hanken outline-none focus:border-vibrant-orange"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="font-jetbrains text-label-mono text-xs uppercase text-stark-black">WhatsApp Link</label>
                  <input
                    type="text"
                    value={profile.whatsapp_url || ""}
                    onChange={(e) => setProfile({ ...profile, whatsapp_url: e.target.value })}
                    className="brutalist-border p-3 bg-surface font-hanken outline-none focus:border-vibrant-orange"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="font-jetbrains text-label-mono text-xs uppercase text-stark-black">Instagram URL</label>
                  <input
                    type="text"
                    value={profile.instagram_url || ""}
                    onChange={(e) => setProfile({ ...profile, instagram_url: e.target.value })}
                    className="brutalist-border p-3 bg-surface font-hanken outline-none focus:border-vibrant-orange"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="font-jetbrains text-label-mono text-xs uppercase text-stark-black">LinkedIn URL</label>
                  <input
                    type="text"
                    value={profile.linkedin_url || ""}
                    onChange={(e) => setProfile({ ...profile, linkedin_url: e.target.value })}
                    className="brutalist-border p-3 bg-surface font-hanken outline-none focus:border-vibrant-orange"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="font-jetbrains text-label-mono text-xs uppercase text-stark-black">URL PDF du CV</label>
                <input
                  type="text"
                  value={profile.cv_pdf_url || ""}
                  onChange={(e) => setProfile({ ...profile, cv_pdf_url: e.target.value })}
                  className="brutalist-border p-3 bg-surface font-hanken outline-none focus:border-vibrant-orange"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="bg-vibrant-orange text-stark-black font-jetbrains text-label-mono px-6 py-4 uppercase border-2 border-stark-black hover:bg-stark-black hover:text-white transition-all hover:-translate-y-1 hover:-translate-x-1 brutalist-shadow disabled:opacity-50 text-center font-bold mt-4"
              >
                {loading ? "Mise à jour..." : "Enregistrer les modifications →"}
              </button>
            </form>
          </section>
        )}

        {/* CV TAB */}
        {activeTab === "cv" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
            {/* List of entries */}
            <div className="lg:col-span-8 space-y-6">
              <h2 className="font-anybody text-headline-md uppercase">Parcours Expériences & Formations</h2>
              {cvEntries.map((entry) => (
                <div key={entry.id} className="brutalist-border p-6 bg-surface-white relative group">
                  <button
                    onClick={() => entry.id && handleDeleteCVEntry(entry.id)}
                    className="absolute top-4 right-4 text-red-500 hover:text-red-700 transition-colors"
                    title="Supprimer"
                  >
                    <span className="material-symbols-outlined">delete</span>
                  </button>
                  <span className="font-jetbrains text-label-mono text-vibrant-orange text-xs uppercase font-bold block mb-1">
                    {entry.category === "experience" ? "Expérience" : "Formation"} · {entry.period}
                  </span>
                  <h3 className="font-anybody text-body-lg font-bold text-stark-black mb-1">{entry.title}</h3>
                  <p className="font-jetbrains text-label-mono text-xs text-secondary mb-4">{entry.institution}</p>
                  <p className="font-hanken text-body-md text-stark-black">{entry.description}</p>
                </div>
              ))}
            </div>

            {/* Form to add */}
            <div className="lg:col-span-4 bg-surface-white border-2 border-stark-black p-6 brutalist-shadow">
              <h3 className="font-anybody text-body-lg font-bold uppercase mb-6">Ajouter une entrée</h3>
              <form onSubmit={handleAddCVEntry} className="flex flex-col gap-4">
                <div className="flex flex-col gap-1">
                  <label className="font-jetbrains text-label-mono text-xs uppercase">Catégorie</label>
                  <select
                    value={newCVEntry.category}
                    onChange={(e: any) => setNewCVEntry({ ...newCVEntry, category: e.target.value })}
                    className="brutalist-border p-2 bg-surface font-hanken outline-none"
                  >
                    <option value="experience">Expérience</option>
                    <option value="formation">Formation</option>
                  </select>
                </div>
                <div className="flex flex-col gap-1">
                  <label className="font-jetbrains text-label-mono text-xs uppercase">Période (Ex: 2026)</label>
                  <input
                    type="text"
                    required
                    value={newCVEntry.period}
                    onChange={(e) => setNewCVEntry({ ...newCVEntry, period: e.target.value })}
                    className="brutalist-border p-2 bg-surface font-hanken outline-none"
                    placeholder="2025 — Présent"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="font-jetbrains text-label-mono text-xs uppercase">Intitulé / Poste</label>
                  <input
                    type="text"
                    required
                    value={newCVEntry.title}
                    onChange={(e) => setNewCVEntry({ ...newCVEntry, title: e.target.value })}
                    className="brutalist-border p-2 bg-surface font-hanken outline-none"
                    placeholder="Ex: Co-Gestionnaire"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="font-jetbrains text-label-mono text-xs uppercase">Institution / Lieu</label>
                  <input
                    type="text"
                    required
                    value={newCVEntry.institution}
                    onChange={(e) => setNewCVEntry({ ...newCVEntry, institution: e.target.value })}
                    className="brutalist-border p-2 bg-surface font-hanken outline-none"
                    placeholder="Ex: FIND A JOB · Yaoundé"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="font-jetbrains text-label-mono text-xs uppercase">Description</label>
                  <textarea
                    required
                    rows={4}
                    value={newCVEntry.description}
                    onChange={(e) => setNewCVEntry({ ...newCVEntry, description: e.target.value })}
                    className="brutalist-border p-2 bg-surface font-hanken outline-none resize-none"
                    placeholder="Détails de la mission..."
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="bg-stark-black text-white font-jetbrains text-label-mono px-4 py-3 uppercase hover:bg-vibrant-orange hover:text-white transition-colors mt-2"
                >
                  Ajouter l&apos;entrée →
                </button>
              </form>
            </div>
          </div>
        )}

        {/* SKILLS TAB */}
        {activeTab === "skills" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Tools list */}
              <div>
                <h3 className="font-anybody text-body-lg font-bold uppercase border-b-2 border-stark-black pb-2 mb-4">
                  Outils & Logiciels
                </h3>
                <div className="flex flex-wrap gap-2">
                  {skills
                    .filter((s) => s.category === "tool")
                    .map((skill) => (
                      <span
                        key={skill.id}
                        className="bg-surface-light-gray brutalist-border font-jetbrains text-label-mono px-3 py-1 flex items-center gap-2 hover:bg-red-50 hover:border-red-500 hover:text-red-600 transition-colors cursor-pointer group"
                        onClick={() => skill.id && handleDeleteSkill(skill.id)}
                        title="Cliquez pour supprimer"
                      >
                        {skill.skill_name}
                        <span className="material-symbols-outlined text-sm hidden group-hover:inline">close</span>
                      </span>
                    ))}
                </div>
              </div>

              {/* Expertises list */}
              <div>
                <h3 className="font-anybody text-body-lg font-bold uppercase border-b-2 border-stark-black pb-2 mb-4">
                  Expertises Clés
                </h3>
                <div className="flex flex-col gap-2">
                  {skills
                    .filter((s) => s.category === "expertise")
                    .map((skill) => (
                      <div
                        key={skill.id}
                        onClick={() => skill.id && handleDeleteSkill(skill.id)}
                        className="font-hanken text-body-md brutalist-border px-3 py-2 bg-surface-white flex justify-between items-center hover:bg-red-50 hover:border-red-500 hover:text-red-600 cursor-pointer group"
                        title="Cliquez pour supprimer"
                      >
                        <span>{skill.skill_name}</span>
                        <span className="material-symbols-outlined text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                          delete
                        </span>
                      </div>
                    ))}
                </div>
              </div>
            </div>

            {/* Add skill form */}
            <div className="lg:col-span-4 bg-surface-white border-2 border-stark-black p-6 brutalist-shadow">
              <h3 className="font-anybody text-body-lg font-bold uppercase mb-6">Ajouter une Compétence</h3>
              <form onSubmit={handleAddSkill} className="flex flex-col gap-4">
                <div className="flex flex-col gap-1">
                  <label className="font-jetbrains text-label-mono text-xs uppercase">Nom de compétence</label>
                  <input
                    type="text"
                    required
                    value={newSkill.skill_name}
                    onChange={(e) => setNewSkill({ ...newSkill, skill_name: e.target.value })}
                    className="brutalist-border p-2 bg-surface font-hanken outline-none"
                    placeholder="Ex: Photoshop"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="font-jetbrains text-label-mono text-xs uppercase">Catégorie</label>
                  <select
                    value={newSkill.category}
                    onChange={(e: any) => setNewSkill({ ...newSkill, category: e.target.value })}
                    className="brutalist-border p-2 bg-surface font-hanken outline-none"
                  >
                    <option value="tool">Outil / Logiciel</option>
                    <option value="expertise">Expertise</option>
                  </select>
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="bg-stark-black text-white font-jetbrains text-label-mono px-4 py-3 uppercase hover:bg-vibrant-orange hover:text-white transition-colors mt-2"
                >
                  Ajouter compétence →
                </button>
              </form>
            </div>
          </div>
        )}

        {/* SERVICES TAB */}
        {activeTab === "services" && (
          <div className="space-y-8">
            <h2 className="font-anybody text-headline-md uppercase">Gestion des Services (Max 3 conseillés)</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {services.map((service, index) => (
                <div key={service.id || index} className="brutalist-border p-6 bg-surface-white relative flex flex-col justify-between">
                  <div className="flex flex-col gap-4">
                    <div className="flex justify-between items-center border-b pb-2 mb-2">
                      <span className="font-jetbrains text-label-mono text-xs uppercase text-secondary">
                        Service 0{index + 1}
                      </span>
                      <span className="material-symbols-outlined text-vibrant-orange text-2xl">{service.icon}</span>
                    </div>

                    <div className="flex flex-col gap-1">
                      <label className="font-jetbrains text-label-mono text-[10px] uppercase">Icône Google font</label>
                      <input
                        type="text"
                        value={service.icon}
                        onChange={(e) => handleUpdateService(index, "icon", e.target.value)}
                        className="brutalist-border p-2 bg-surface font-jetbrains text-xs"
                      />
                    </div>

                    <div className="flex flex-col gap-1">
                      <label className="font-jetbrains text-label-mono text-[10px] uppercase">Titre du service</label>
                      <input
                        type="text"
                        value={service.title}
                        onChange={(e) => handleUpdateService(index, "title", e.target.value)}
                        className="brutalist-border p-2 bg-surface font-hanken font-bold"
                      />
                    </div>

                    <div className="flex flex-col gap-1">
                      <label className="font-jetbrains text-label-mono text-[10px] uppercase">Description</label>
                      <textarea
                        rows={4}
                        value={service.description}
                        onChange={(e) => handleUpdateService(index, "description", e.target.value)}
                        className="brutalist-border p-2 bg-surface font-hanken text-sm resize-none"
                      />
                    </div>
                  </div>

                  <button
                    onClick={() => handleSaveService(service)}
                    className="bg-vibrant-orange text-stark-black hover:bg-stark-black hover:text-white transition-colors font-jetbrains text-label-mono uppercase py-2 mt-4 brutalist-border font-bold text-center w-full"
                  >
                    Enregistrer service
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* GALLERY TAB */}
        {activeTab === "gallery" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
            {/* Gallery items list */}
            <div className="lg:col-span-8 space-y-6">
              <h2 className="font-anybody text-headline-md uppercase">Photos de la Galerie</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {galleryItems.map((item) => (
                  <div key={item.id} className="brutalist-border bg-surface-white relative group overflow-hidden aspect-[3/4]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={item.image_url} alt={item.title} className="object-cover w-full h-full" />
                    
                    {/* Delete button on hover */}
                    <button
                      onClick={() => item.id && handleDeleteGalleryItem(item.id)}
                      className="absolute top-2 right-2 bg-red-600 text-white rounded-full p-2 border-2 border-stark-black hover:bg-red-800 transition-colors z-20"
                      title="Supprimer"
                    >
                      <span className="material-symbols-outlined text-sm leading-none">delete</span>
                    </button>

                    <div className="absolute inset-0 bg-stark-black/80 opacity-0 group-hover:opacity-100 transition-opacity p-4 flex flex-col justify-end text-white">
                      <h4 className="font-anybody text-sm uppercase text-vibrant-orange leading-tight">{item.title}</h4>
                      <p className="font-jetbrains text-[9px] uppercase mt-1">{item.category}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Add to Gallery form */}
            <div className="lg:col-span-4 bg-surface-white border-2 border-stark-black p-6 brutalist-shadow">
              <h3 className="font-anybody text-body-lg font-bold uppercase mb-6">Ajouter une Photo</h3>
              <form onSubmit={handleAddGalleryItem} className="flex flex-col gap-4">
                <div className="flex flex-col gap-1">
                  <label className="font-jetbrains text-label-mono text-xs uppercase">Catégorie</label>
                  <select
                    value={newGalleryItem.category}
                    onChange={(e: any) => setNewGalleryItem({ ...newGalleryItem, category: e.target.value })}
                    className="brutalist-border p-2 bg-surface font-hanken outline-none"
                  >
                    <option value="design">Design Graphique</option>
                    <option value="modele">Modèle Photo</option>
                  </select>
                </div>
                <div className="flex flex-col gap-1">
                  <label className="font-jetbrains text-label-mono text-xs uppercase">Titre</label>
                  <input
                    type="text"
                    required
                    value={newGalleryItem.title}
                    onChange={(e) => setNewGalleryItem({ ...newGalleryItem, title: e.target.value })}
                    className="brutalist-border p-2 bg-surface font-hanken outline-none"
                    placeholder="Ex: Miss Scoops Final"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="font-jetbrains text-label-mono text-xs uppercase">Sous-titre / Rôle</label>
                  <input
                    type="text"
                    required
                    value={newGalleryItem.subtitle}
                    onChange={(e) => setNewGalleryItem({ ...newGalleryItem, subtitle: e.target.value })}
                    className="brutalist-border p-2 bg-surface font-hanken outline-none"
                    placeholder="Ex: Éditorial / Finale 2026"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="font-jetbrains text-label-mono text-xs uppercase">URL de l&apos;image</label>
                  <input
                    type="text"
                    required
                    value={newGalleryItem.image_url}
                    onChange={(e) => setNewGalleryItem({ ...newGalleryItem, image_url: e.target.value })}
                    className="brutalist-border p-2 bg-surface font-hanken outline-none"
                    placeholder="Ex: /images/photo_...jpg"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="font-jetbrains text-label-mono text-xs uppercase">Légende</label>
                  <input
                    type="text"
                    required
                    value={newGalleryItem.caption}
                    onChange={(e) => setNewGalleryItem({ ...newGalleryItem, caption: e.target.value })}
                    className="brutalist-border p-2 bg-surface font-hanken outline-none"
                    placeholder="Ex: Shoot de mode à Yaoundé"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="bg-stark-black text-white font-jetbrains text-label-mono px-4 py-3 uppercase hover:bg-vibrant-orange hover:text-white transition-colors mt-2"
                >
                  Ajouter photo →
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
