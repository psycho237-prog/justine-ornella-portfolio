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
  email: "itsbellaswork@gmail.com",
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
  { category: "design", title: "Branding & Identité Visuelle", subtitle: "Design Graphique", image_url: "/images/photo_2026-08-18_12-24-42.jpg", caption: "Mockup de présentation et identité de marque.", order_index: 0 },
  { category: "design", title: "Affiche Événementielle Pro", subtitle: "Communication Visuelle", image_url: "/images/photo_2026-08-18_12-25-03.jpg", caption: "Création visuelle pour campagne événementielle.", order_index: 1 },
  { category: "design", title: "Affiche Culturelle & Concert", subtitle: "Design Graphique", image_url: "/images/photo_2026-08-18_12-25-07.jpg", caption: "Affiche pour événement culturel et spectacle.", order_index: 2 },
  { category: "design", title: "Identité de Marque & Packaging", subtitle: "Branding Produit", image_url: "/images/photo_2026-08-18_12-25-53.jpg", caption: "Supports de communication grand format et packaging.", order_index: 3 },
  { category: "design", title: "Contenu Digital RS", subtitle: "Social Media", image_url: "/images/photo_2026-08-18_12-26-22.jpg", caption: "Visuels optimisés pour réseaux sociaux.", order_index: 4 },
  { category: "design", title: "Flyer & Visual Campaign", subtitle: "Communication Digitale", image_url: "/images/photo_2026-08-18_12-26-29.jpg", caption: "Design de supports promotionnels.", order_index: 5 },
  { category: "design", title: "Branding Corporate", subtitle: "Design Graphique", image_url: "/images/photo_2026-08-18_12-26-39.jpg", caption: "Identité visuelle d'entreprise.", order_index: 6 },
  { category: "design", title: "Affiche Événement Spécial", subtitle: "Communication Visuelle", image_url: "/images/photo_2026-08-18_12-27-03.jpg", caption: "Supports visuels imprimés.", order_index: 7 },
  { category: "design", title: "Visual Storytelling", subtitle: "Design & Content", image_url: "/images/photo_2026-08-18_12-27-10.jpg", caption: "Création graphique de contenu digital.", order_index: 8 },
  { category: "design", title: "Packaging & Brand Identity", subtitle: "Branding", image_url: "/images/photo_2026-08-18_12-27-31.jpg", caption: "Conception graphique sur mesure.", order_index: 9 },
  { category: "design", title: "Affiche Décorative & Art", subtitle: "Création Visuelle", image_url: "/images/photo_2026-08-18_12-27-45.jpg", caption: "Direction artistique et posters.", order_index: 10 },
  { category: "design", title: "Design d'Affiche & Marketing", subtitle: "Social Media", image_url: "/images/photo_2026-08-18_12-27-55.jpg", caption: "Campagnes visuelles marketing.", order_index: 11 },
  { category: "design", title: "Direction Artistique Pro", subtitle: "Design Graphique", image_url: "/images/photo_2026-08-18_12-28-06.jpg", caption: "Supports créatifs et direction artistique.", order_index: 12 },
  { category: "design", title: "Supports de Vente & Flyers", subtitle: "Print & Digital", image_url: "/images/photo_2026-08-18_12-28-10.jpg", caption: "Dépliant et visuel publicitaire.", order_index: 13 },
  { category: "design", title: "Design de Marque Élégante", subtitle: "Branding", image_url: "/images/photo_2026-08-18_12-28-25.jpg", caption: "Charte graphique et identité visuelle.", order_index: 14 },
  { category: "design", title: "Visuel Réseaux & Campagne", subtitle: "Digital Marketing", image_url: "/images/photo_2026-08-18_12-28-35.jpg", caption: "Réseaux sociaux et stratégie créative.", order_index: 15 },
  { category: "design", title: "Grand Format & Signalétique", subtitle: "Communication Visuelle", image_url: "/images/photo_2026-08-18_12-28-46.jpg", caption: "Supports de communication événementielle.", order_index: 16 },
  { category: "design", title: "Identité Visuelle & Logo", subtitle: "Design Graphique", image_url: "/images/photo_2026-08-18_12-29-03.jpg", caption: "Création de logos et univers de marque.", order_index: 17 },
  { category: "design", title: "Poster Événementiel", subtitle: "Design & Print", image_url: "/images/photo_2026-08-18_12-29-18.jpg", caption: "Affiches promotionnelles.", order_index: 18 },
  { category: "design", title: "Flyer Promotionnel", subtitle: "Communication Visuelle", image_url: "/images/photo_2026-08-18_12-29-26.jpg", caption: "Visuels publicitaires et leaflets.", order_index: 19 },
  { category: "design", title: "Branding Produits & Luxe", subtitle: "Packaging", image_url: "/images/photo_2026-08-18_12-29-36.jpg", caption: "Présentation produit de luxe.", order_index: 20 },
  { category: "design", title: "Visuel d'Annonce RS", subtitle: "Social Media", image_url: "/images/photo_2026-08-18_12-29-40.jpg", caption: "Contenu de marque sur réseaux sociaux.", order_index: 21 },
  { category: "design", title: "Création Graphique Multimédia", subtitle: "Design", image_url: "/images/photo_2026-08-18_12-30-01.jpg", caption: "Projet de design visuel global.", order_index: 22 },

  // SHOOTINGS & MODÈLE PHOTO REALISATIONS
  { category: "modele", title: "Lucky Graphic Design — Shoot", subtitle: "Shoot Professionnel / Mode", image_url: "/images/photo_2026-08-17_22-06-44.jpg", caption: "Shoot de mode et communication pour Lucky Graphic Design, Yaoundé.", order_index: 23 },
  { category: "modele", title: "Portrait Éditorial Bordeaux", subtitle: "Beauté / Éditorial", image_url: "/images/photo_2026-08-17_22-06-56.jpg", caption: "Portrait éditorial beauté, tresses cornrows, regard intense.", order_index: 24 },
  { category: "modele", title: "Session Artistique Studio", subtitle: "Éditorial / Pose Mode", image_url: "/images/photo_2026-08-17_22-06-02.jpg", caption: "Session mode artistique, studio Yaoundé.", order_index: 25 },
  { category: "modele", title: "Regard Caméra & Studio", subtitle: "Éditorial / Portrait", image_url: "/images/photo_2026-08-17_22-06-18.jpg", caption: "Portrait éditorial face caméra, éclairage studio chaud.", order_index: 26 },
  { category: "modele", title: "Miss Scoops CEC-A 2026", subtitle: "Finaliste / Concours · Éditorial", image_url: "/images/photo_2026-08-17_22-07-03.jpg", caption: "Finale Miss Scoops CEC-A 2ème édition 2026 — Justine Ornella sur scène.", order_index: 27 },
  { category: "modele", title: "Black & White Editorial", subtitle: "Mode / Brutaliste", image_url: "/images/photo_2026-08-17_22-06-23.jpg", caption: "Shooting noir et blanc, costume boutons dorés.", order_index: 28 },
  { category: "modele", title: "Campagne OrgAnnick", subtitle: "Campagne Produit / Beauté", image_url: "/images/photo_2026-08-17_22-07-08.jpg", caption: "Campagne photo pour la crème Unifying Complexion OrgAnnick — Yaoundé.", order_index: 29 },
  { category: "modele", title: "Shooting Beauté & Expression", subtitle: "Portraits / Mode", image_url: "/images/photo_2026-08-18_12-32-01.jpg", caption: "Session photo beauté et expression portrait.", order_index: 30 },
  { category: "modele", title: "Portfolio Modèle Photo — Studio", subtitle: "Éditorial / Beauté", image_url: "/images/photo_2026-08-18_12-32-08.jpg", caption: "Portrait studio et pose éditoriale.", order_index: 31 },
  { category: "modele", title: "Shooting Professionnel Mode", subtitle: "Mode / Lifestyle", image_url: "/images/photo_2026-08-18_12-32-20.jpg", caption: "Shooting mode en extérieur et studio.", order_index: 32 },
  { category: "modele", title: "Portrait Naturel & Élégance", subtitle: "Portraits / Beauté", image_url: "/images/photo_2026-08-18_12-32-24.jpg", caption: "Portrait beauté naturelle et lumière douce.", order_index: 33 },
  { category: "modele", title: "Session Photo Éditoriale", subtitle: "Éditorial Mode", image_url: "/images/photo_2026-08-18_12-32-32.jpg", caption: "Shoot éditorial haute couture.", order_index: 34 },
  { category: "modele", title: "Shoot Mode & Style", subtitle: "Lookbook / Style", image_url: "/images/photo_2026-08-18_12-32-40.jpg", caption: "Présentation de tenue et lookbook.", order_index: 35 },
  { category: "modele", title: "Beauté Afrique & Charisme", subtitle: "Portraits / Éditorial", image_url: "/images/photo_2026-08-18_12-32-48.jpg", caption: "Session portrait charismatique.", order_index: 36 },
  { category: "modele", title: "Shooting Commercial & Marque", subtitle: "Campagne Marque", image_url: "/images/photo_2026-08-18_12-32-52.jpg", caption: "Modèle pour marque et campagne commerciale.", order_index: 37 },
  { category: "modele", title: "Portrait Haute Définition", subtitle: "Éditorial Beauté", image_url: "/images/photo_2026-08-18_12-32-57.jpg", caption: "Shoot beauté et cadrage serré.", order_index: 38 },
  { category: "modele", title: "Lookbook & Collection Mode", subtitle: "Mode / Catalogue", image_url: "/images/photo_2026-08-18_12-33-10.jpg", caption: "Photos pour catalogue de mode.", order_index: 39 },
  { category: "modele", title: "Session Beauté & Make-Up", subtitle: "Beauté / Cosmétique", image_url: "/images/photo_2026-08-18_12-33-16.jpg", caption: "Valorisant le maquillage et les soins.", order_index: 40 },
  { category: "modele", title: "Shooting Photo Artistique", subtitle: "Pose / Studio", image_url: "/images/photo_2026-08-18_12-33-25.jpg", caption: "Pose artistique sous projecteurs.", order_index: 41 },
  { category: "modele", title: "Campagne Publicitaire Produit", subtitle: "Publicité / Brand", image_url: "/images/photo_2026-08-18_12-33-32.jpg", caption: "Mise en valeur de produits partenaire.", order_index: 42 },
  { category: "modele", title: "Shoot Événementiel & Hôtesse", subtitle: "Événementiel / Lifestyle", image_url: "/images/photo_2026-08-18_12-33-38.jpg", caption: "Photos d'événements et représentations.", order_index: 43 },
  { category: "modele", title: "Portrait Glamour & Mode", subtitle: "Éditorial", image_url: "/images/photo_2026-08-18_12-33-43.jpg", caption: "Shooting glamour et élégance.", order_index: 44 },
  { category: "modele", title: "Campagne Mode & Lifestyle", subtitle: "Mode / Outdoor", image_url: "/images/photo_2026-08-18_12-33-58.jpg", caption: "Photos outdoor et lifestyle.", order_index: 45 },
  { category: "modele", title: "Portrait Confiance & Prestance", subtitle: "Portraits", image_url: "/images/photo_2026-08-18_12-34-03.jpg", caption: "Portrait de marque personnelle.", order_index: 46 },
  { category: "modele", title: "Session Éditoriale Studio Pro", subtitle: "Mode / Studio", image_url: "/images/photo_2026-08-18_12-34-11.jpg", caption: "Shoot professionnel studio.", order_index: 47 },
  { category: "modele", title: "Shoot Expressif & Beauté", subtitle: "Beauté", image_url: "/images/photo_2026-08-18_12-34-18.jpg", caption: "Shooting visage et expression.", order_index: 48 },
  { category: "modele", title: "Lookbook Saison & Tendances", subtitle: "Mode / Style", image_url: "/images/photo_2026-08-18_12-34-22.jpg", caption: "Photos tendances et garde-robe.", order_index: 49 },
  { category: "modele", title: "Session Prestige & Soirée", subtitle: "Éditorial / Prestige", image_url: "/images/photo_2026-08-18_12-34-42.jpg", caption: "Tenue de soirée et prestige.", order_index: 50 },
  { category: "modele", title: "Finale & Clôture Shooting", subtitle: "Éditorial / Mode", image_url: "/images/photo_2026-08-18_12-34-46.jpg", caption: "Shooting éditorial de clôture.", order_index: 51 },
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
    return { ...STATIC_PROFILE, ...data };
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
  return STATIC_GALLERY;
}
