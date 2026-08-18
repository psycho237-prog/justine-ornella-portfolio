import { createClient } from "@/lib/supabase/client";

// Define interfaces for TypeScript
export interface Profile {
  id?: string;
  name: string;
  title: string;
  bio: string;
  philosophie: string;
  philosophie_subtitle: string;
  hero_image_url: string;
  instagram_url: string;
  linkedin_url: string;
  whatsapp_url: string;
  email: string;
  cv_pdf_url: string;
}

export interface CVEntry {
  id?: string;
  category: "experience" | "formation";
  period: string;
  title: string;
  institution: string;
  description: string;
  order_index?: number;
}

export interface CVSkill {
  id?: string;
  skill_name: string;
  category: "tool" | "expertise";
  order_index?: number;
}

export interface Service {
  id?: string;
  icon: string;
  title: string;
  description: string;
  order_index?: number;
}

export interface GalleryItem {
  id?: string;
  category: "design" | "modele";
  title: string;
  subtitle: string;
  image_url: string;
  caption: string;
  order_index?: number;
}

// Fallback Static Data
const STATIC_PROFILE: Profile = {
  name: "Bella Messina Justine Ornella",
  title: "Entrepreneuriat · Communication Digitale · Design Graphique · Modèle Photo",
  bio: "Entrepreneure créative basée à Yaoundé, Cameroun. Communication · Design · Gestion de projets.",
  philosophie: "Créativité, polyvalence et recherche de solutions concrètes.",
  philosophie_subtitle: "À la croisée de l'entrepreneuriat, de la communication, du digital, de la culture et de la création de projets — avec une approche ancrée dans les réalités locales camerounaises et une vision internationale.",
  // Hero: costume bordeaux Lucky Graphic Design — pose percutante et professionnelle
  hero_image_url: "/images/photo_2026-08-17_22-06-44.jpg",
  instagram_url: "https://www.instagram.com/",
  linkedin_url: "https://www.linkedin.com/",
  whatsapp_url: "https://wa.me/237651086308",
  email: "hello@justineornella.com",
  cv_pdf_url: "/cv_justine_ornella.pdf",
};

const STATIC_CV_ENTRIES: CVEntry[] = [
  {
    category: "experience",
    period: "2025 — PRÉSENT",
    title: "Co-Gestionnaire",
    institution: "FIND A JOB · YAOUNDÉ, CAMEROUN",
    description: "Co-gestion d'une plateforme innovante facilitant la mise en relation entre chercheurs d'emploi et recruteurs. Diffusion ciblée d'offres d'emplois et de stages, orientation professionnelle, partenariats internationaux (Suisse, France).",
    order_index: 0,
  },
  {
    category: "experience",
    period: "2024 — EN COURS",
    title: "Freelance — Créatrice & Designer",
    institution: "JOKER · YAOUNDÉ, CAMEROUN",
    description: "Prestations en création visuelle (affiches, flyers, visuels RS, identités visuelles), communication digitale, rédaction, accompagnement de projets, événementiel. Portraits au stylo. Hôtesse lors d'événements (marché de Noël Titanium, Bastos — décembre 2025 pour Shopping by Violette : accueil, vente, encaissement).",
    order_index: 1,
  },
  {
    category: "experience",
    period: "2026",
    title: "Finaliste Miss Scoops CEC-A",
    institution: "CONCOURS MISS SCOOPS CEC-A — 2ÈME ÉDITION · CAMEROUN",
    description: "Participation à la deuxième édition du concours Miss Scoops CEC-A en tant que finaliste.",
    order_index: 2,
  },
  {
    category: "formation",
    period: "En cours",
    title: "Formation continue",
    institution: "Arabe (Yaoundé, Cameroun)",
    description: "Apprentissage de l'arabe (débutant)",
    order_index: 0,
  },
  {
    category: "formation",
    period: "Parcours académique",
    title: "Communication & Marketing",
    institution: "Yaoundé, Cameroun",
    description: "Études supérieures en communication d'entreprise et marketing digital.",
    order_index: 1,
  },
];

const STATIC_SKILLS: CVSkill[] = [
  { skill_name: "Canva", category: "tool", order_index: 0 },
  { skill_name: "Suite Adobe", category: "tool", order_index: 1 },
  { skill_name: "Office 365", category: "tool", order_index: 2 },
  { skill_name: "Réseaux sociaux", category: "tool", order_index: 3 },
  { skill_name: "Communication digitale", category: "expertise", order_index: 0 },
  { skill_name: "Design graphique", category: "expertise", order_index: 1 },
  { skill_name: "Rédaction & storytelling", category: "expertise", order_index: 2 },
  { skill_name: "Gestion de projets", category: "expertise", order_index: 3 },
  { skill_name: "Entrepreneuriat", category: "expertise", order_index: 4 },
  { skill_name: "Événementiel", category: "expertise", order_index: 5 },
  { skill_name: "Portraits au stylo", category: "expertise", order_index: 6 },
];

const STATIC_SERVICES: Service[] = [
  {
    icon: "palette",
    title: "Création Visuelle",
    description: "Affiches, flyers, visuels réseaux sociaux, identités visuelles, moodboards, templates Canva.",
    order_index: 0,
  },
  {
    icon: "campaign",
    title: "Communication Digitale",
    description: "Contenu réseaux sociaux, calendriers éditoriaux, community management, campagnes de communication.",
    order_index: 1,
  },
  {
    icon: "rocket_launch",
    title: "Accompagnement Projets",
    description: "Conception d'idées, business plans, dossiers de partenariat, préparation de pitchs, stratégie de lancement.",
    order_index: 2,
  },
];

const STATIC_GALLERY: GalleryItem[] = [
  // DESIGN & GRAPHISME REALISATIONS
  {
    category: "design",
    title: "Mockup & Identité Visuelle",
    subtitle: "Branding / Design Graphique",
    image_url: "/images/photo_2026-08-18_12-24-42.jpg",
    caption: "Conception graphique et mockup de présentation de marque — Yaoundé.",
    order_index: 0,
  },
  {
    category: "design",
    title: "Affiche Événementielle",
    subtitle: "Communication Visuelle",
    image_url: "/images/photo_2026-08-18_12-25-07.jpg",
    caption: "Création d'affiche pour événement culturel et promotionnel.",
    order_index: 1,
  },
  {
    category: "design",
    title: "Support Promotionnel & Packaging",
    subtitle: "Design / Branding",
    image_url: "/images/photo_2026-08-18_12-25-53.jpg",
    caption: "Identité de marque et supports imprimés grand format.",
    order_index: 2,
  },
  {
    category: "design",
    title: "Flyer & Visual Content",
    subtitle: "Réseaux Sociaux / Digital",
    image_url: "/images/photo_2026-08-18_12-26-22.jpg",
    caption: "Visuels optimisés pour les réseaux sociaux et campagnes de communication.",
    order_index: 3,
  },
  {
    category: "design",
    title: "Branding & Packaging Pro",
    subtitle: "Design Produit",
    image_url: "/images/photo_2026-08-18_12-27-31.jpg",
    caption: "Conception graphique sur mesure pour ligne de produits.",
    order_index: 4,
  },
  {
    category: "design",
    title: "Campagne de Communication",
    subtitle: "Direction Artistique",
    image_url: "/images/photo_2026-08-18_12-28-06.jpg",
    caption: "Direction artistique et supports visuels de campagne.",
    order_index: 5,
  },

  // SHOOTINGS & MODÈLE PHOTO REALISATIONS
  {
    category: "modele",
    title: "Lucky Graphic Design",
    subtitle: "Shoot Professionnel / Mode",
    image_url: "/images/photo_2026-08-17_22-06-44.jpg",
    caption: "Shoot de mode et communication pour Lucky Graphic Design, Yaoundé.",
    order_index: 6,
  },
  {
    category: "modele",
    title: "Portrait Éditorial Bordeaux",
    subtitle: "Beauté / Éditorial",
    image_url: "/images/photo_2026-08-17_22-06-56.jpg",
    caption: "Portrait éditorial beauté, tresses cornrows, regard intense — Yaoundé.",
    order_index: 7,
  },
  {
    category: "modele",
    title: "Miss Scoops CEC-A 2026",
    subtitle: "Finaliste / Concours · Éditorial",
    image_url: "/images/photo_2026-08-17_22-07-03.jpg",
    caption: "Finale Miss Scoops CEC-A 2ème édition 2026 — Justine Ornella sur scène.",
    order_index: 8,
  },
  {
    category: "modele",
    title: "Shooting Beauté & Beauté Naturelle",
    subtitle: "Portraits / Mode",
    image_url: "/images/photo_2026-08-18_12-32-01.jpg",
    caption: "Session photo beauté et expression portrait.",
    order_index: 9,
  },
  {
    category: "modele",
    title: "Campagne OrgAnnick",
    subtitle: "Campagne Produit / Beauté",
    image_url: "/images/photo_2026-08-17_22-07-08.jpg",
    caption: "Campagne photo pour la crème Unifying Complexion OrgAnnick — Yaoundé.",
    order_index: 10,
  },
];

// Helper to check if Supabase keys exist
const isSupabaseConfigured = () => {
  return (
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
};

export async function getProfile(): Promise<Profile> {
  if (!isSupabaseConfigured()) return STATIC_PROFILE;
  try {
    const supabase = createClient();
    const { data, error } = await supabase.from("profile").select("*").maybeSingle();
    if (error || !data) return STATIC_PROFILE;
    return data;
  } catch {
    return STATIC_PROFILE;
  }
}

export async function getCVEntries(): Promise<CVEntry[]> {
  if (!isSupabaseConfigured()) return STATIC_CV_ENTRIES;
  try {
    const supabase = createClient();
    const { data, error } = await supabase
      .from("cv_entries")
      .select("*")
      .order("order_index", { ascending: true });
    if (error || !data || data.length === 0) return STATIC_CV_ENTRIES;
    return data;
  } catch {
    return STATIC_CV_ENTRIES;
  }
}

export async function getCVSkills(): Promise<CVSkill[]> {
  if (!isSupabaseConfigured()) return STATIC_SKILLS;
  try {
    const supabase = createClient();
    const { data, error } = await supabase
      .from("cv_skills")
      .select("*")
      .order("order_index", { ascending: true });
    if (error || !data || data.length === 0) return STATIC_SKILLS;
    return data;
  } catch {
    return STATIC_SKILLS;
  }
}

export async function getServices(): Promise<Service[]> {
  if (!isSupabaseConfigured()) return STATIC_SERVICES;
  try {
    const supabase = createClient();
    const { data, error } = await supabase
      .from("services")
      .select("*")
      .order("order_index", { ascending: true });
    if (error || !data || data.length === 0) return STATIC_SERVICES;
    return data;
  } catch {
    return STATIC_SERVICES;
  }
}

export async function getGalleryItems(): Promise<GalleryItem[]> {
  if (!isSupabaseConfigured()) return STATIC_GALLERY;
  try {
    const supabase = createClient();
    const { data, error } = await supabase
      .from("gallery_items")
      .select("*")
      .order("order_index", { ascending: true });
    if (error || !data || data.length === 0) return STATIC_GALLERY;
    return data;
  } catch {
    return STATIC_GALLERY;
  }
}
