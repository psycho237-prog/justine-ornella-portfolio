-- Create tables for Bella Messina Justine Ornella Portfolio

-- 1. Profile Table
CREATE TABLE IF NOT EXISTS public.profile (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL DEFAULT 'Bella Messina Justine Ornella',
    title TEXT NOT NULL DEFAULT 'Entrepreneure, Créative, Modèle Photo',
    bio TEXT NOT NULL DEFAULT 'Entrepreneure créative basée à Yaoundé, Cameroun. Communication · Design · Gestion de projets.',
    philosophie TEXT NOT NULL DEFAULT 'Créativité, polyvalence et recherche de solutions concrètes.',
    philosophie_subtitle TEXT NOT NULL DEFAULT 'À la croisée de l''entrepreneuriat, de la communication, du digital, de la culture et de la création de projets — avec une approche ancrée dans les réalités locales camerounaises et une vision internationale.',
    hero_image_url TEXT NOT NULL DEFAULT '/images/photo_2026-08-17_22-06-44.jpg',
    instagram_url TEXT DEFAULT '#',
    linkedin_url TEXT DEFAULT '#',
    whatsapp_url TEXT DEFAULT 'https://wa.me/237651086308',
    email TEXT DEFAULT 'hello@justineornella.com',
    cv_pdf_url TEXT DEFAULT '/cv_justine_ornella.pdf',
    created_at TIMESTAMPTZ DEFAULT now()
);

-- Enable RLS for profile
ALTER TABLE public.profile ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public Read Access to profile"
    ON public.profile FOR SELECT
    USING (true);

CREATE POLICY "Admin Write Access to profile"
    ON public.profile FOR ALL
    USING (auth.role() = 'authenticated');

-- Seed Profile
INSERT INTO public.profile (name, title, bio, philosophie, philosophie_subtitle, hero_image_url, instagram_url, linkedin_url, whatsapp_url, email)
VALUES (
    'Bella Messina Justine Ornella',
    'Entrepreneuriat · Communication Digitale · Design Graphique · Modèle Photo',
    'Entrepreneure créative basée à Yaoundé, Cameroun. Communication · Design · Gestion de projets.',
    'Créativité, polyvalence et recherche de solutions concrètes.',
    'À la croisée de l''entrepreneuriat, de la communication, du digital, de la culture et de la création de projets — avec une approche ancrée dans les réalités locales camerounaises et une vision internationale.',
    '/images/photo_2026-08-17_22-06-44.jpg',
    'https://www.instagram.com/',
    'https://www.linkedin.com/',
    'https://wa.me/237651086308',
    'hello@justineornella.com'
) ON CONFLICT DO NOTHING;


-- 2. CV Entries Table
CREATE TABLE IF NOT EXISTS public.cv_entries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    category TEXT NOT NULL CHECK (category IN ('experience', 'formation')),
    period TEXT NOT NULL,
    title TEXT NOT NULL,
    institution TEXT NOT NULL,
    description TEXT NOT NULL,
    order_index INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT now()
);

-- Enable RLS for cv_entries
ALTER TABLE public.cv_entries ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public Read Access to cv_entries"
    ON public.cv_entries FOR SELECT
    USING (true);

CREATE POLICY "Admin Write Access to cv_entries"
    ON public.cv_entries FOR ALL
    USING (auth.role() = 'authenticated');

-- Seed CV Entries
INSERT INTO public.cv_entries (category, period, title, institution, description, order_index)
VALUES 
('experience', '2025 — PRÉSENT', 'Co-Gestionnaire', 'FIND A JOB · YAOUNDÉ, CAMEROUN', 'Co-gestion d''une plateforme innovante facilitant la mise en relation entre chercheurs d''emploi et recruteurs. Diffusion ciblée d''offres d''emplois et de stages, orientation professionnelle, partenariats internationaux (Suisse, France).', 0),
('experience', '2024 — EN COURS', 'Freelance — Créatrice & Designer', 'JOKER · YAOUNDÉ, CAMEROUN', 'Prestations en création visuelle (affiches, flyers, visuels RS, identités visuelles), communication digitale, rédaction, accompagnement de projets, événementiel. Portraits au stylo. Hôtesse lors d''événements (marché de Noël Titanium, Bastos — décembre 2025 pour Shopping by Violette : accueil, vente, encaissement).', 1),
('experience', '2026', 'Finaliste Miss Scoops CEC-A', 'CONCOURS MISS SCOOPS CEC-A — 2ÈME ÉDITION · CAMEROUN', 'Participation à la deuxième édition du concours Miss Scoops CEC-A en tant que finaliste.', 2),
('formation', 'En cours', 'Formation continue', 'Arabe (Yaoundé, Cameroun)', 'Apprentissage de l''arabe (débutant)', 0),
('formation', 'Parcours académique', 'Communication & Marketing', 'Yaoundé, Cameroun', 'Études supérieures en communication d''entreprise et marketing digital.', 1)
ON CONFLICT DO NOTHING;


-- 3. CV Skills Table
CREATE TABLE IF NOT EXISTS public.cv_skills (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    skill_name TEXT NOT NULL,
    category TEXT NOT NULL CHECK (category IN ('tool', 'expertise')),
    order_index INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT now()
);

-- Enable RLS for cv_skills
ALTER TABLE public.cv_skills ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public Read Access to cv_skills"
    ON public.cv_skills FOR SELECT
    USING (true);

CREATE POLICY "Admin Write Access to cv_skills"
    ON public.cv_skills FOR ALL
    USING (auth.role() = 'authenticated');

-- Seed CV Skills
INSERT INTO public.cv_skills (skill_name, category, order_index)
VALUES 
('Canva', 'tool', 0),
('Suite Adobe', 'tool', 1),
('Office 365', 'tool', 2),
('Réseaux sociaux', 'tool', 3),
('Communication digitale', 'expertise', 0),
('Design graphique', 'expertise', 1),
('Rédaction & storytelling', 'expertise', 2),
('Gestion de projets', 'expertise', 3),
('Entrepreneuriat', 'expertise', 4),
('Événementiel', 'expertise', 5),
('Portraits au stylo', 'expertise', 6)
ON CONFLICT DO NOTHING;


-- 4. Services Table
CREATE TABLE IF NOT EXISTS public.services (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    icon TEXT NOT NULL,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    order_index INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT now()
);

-- Enable RLS for services
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public Read Access to services"
    ON public.services FOR SELECT
    USING (true);

CREATE POLICY "Admin Write Access to services"
    ON public.services FOR ALL
    USING (auth.role() = 'authenticated');

-- Seed Services
INSERT INTO public.services (icon, title, description, order_index)
VALUES 
('palette', 'Création Visuelle', 'Affiches, flyers, visuels réseaux sociaux, identités visuelles, moodboards, templates Canva.', 0),
('campaign', 'Communication Digitale', 'Contenu réseaux sociaux, calendriers éditoriaux, community management, campagnes de communication.', 1),
('rocket_launch', 'Accompagnement Projets', 'Conception d''idées, business plans, dossiers de partenariat, préparation de pitchs, stratégie de lancement.', 2)
ON CONFLICT DO NOTHING;


-- 5. Gallery Items Table
CREATE TABLE IF NOT EXISTS public.gallery_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    category TEXT NOT NULL CHECK (category IN ('design', 'modele')),
    title TEXT NOT NULL,
    subtitle TEXT NOT NULL,
    image_url TEXT NOT NULL,
    caption TEXT NOT NULL,
    order_index INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT now()
);

-- Enable RLS for gallery_items
ALTER TABLE public.gallery_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public Read Access to gallery_items"
    ON public.gallery_items FOR SELECT
    USING (true);

CREATE POLICY "Admin Write Access to gallery_items"
    ON public.gallery_items FOR ALL
    USING (auth.role() = 'authenticated');

-- Seed Gallery Items (using Justine Ornella real project realization images)
INSERT INTO public.gallery_items (category, title, subtitle, image_url, caption, order_index)
VALUES 
('design', 'Mockup & Identité Visuelle', 'Branding / Design Graphique', '/images/photo_2026-08-18_12-24-42.jpg', 'Conception graphique et mockup de présentation de marque — Yaoundé.', 0),
('design', 'Affiche Événementielle', 'Communication Visuelle', '/images/photo_2026-08-18_12-25-07.jpg', 'Création d''affiche pour événement culturel et promotionnel.', 1),
('design', 'Support Promotionnel & Packaging', 'Design / Branding', '/images/photo_2026-08-18_12-25-53.jpg', 'Identité de marque et supports imprimés grand format.', 2),
('design', 'Flyer & Visual Content', 'Réseaux Sociaux / Digital', '/images/photo_2026-08-18_12-26-22.jpg', 'Visuels optimisés pour les réseaux sociaux et campagnes de communication.', 3),
('design', 'Branding & Packaging Pro', 'Design Produit', '/images/photo_2026-08-18_12-27-31.jpg', 'Conception graphique sur mesure pour ligne de produits.', 4),
('design', 'Campagne de Communication', 'Direction Artistique', '/images/photo_2026-08-18_12-28-06.jpg', 'Direction artistique et supports visuels de campagne.', 5),
('modele', 'Lucky Graphic Design', 'Shoot Professionnel / Mode', '/images/photo_2026-08-17_22-06-44.jpg', 'Shoot de mode et communication pour Lucky Graphic Design, Yaoundé.', 6),
('modele', 'Portrait Éditorial Bordeaux', 'Beauté / Éditorial', '/images/photo_2026-08-17_22-06-56.jpg', 'Portrait éditorial beauté, tresses cornrows, regard intense — Yaoundé.', 7),
('modele', 'Miss Scoops CEC-A 2026', 'Finaliste / Concours · Éditorial', '/images/photo_2026-08-17_22-07-03.jpg', 'Finale Miss Scoops CEC-A 2ème édition 2026 — Justine Ornella sur scène.', 8),
('modele', 'Shooting Beauté & Beauté Naturelle', 'Portraits / Mode', '/images/photo_2026-08-18_12-32-01.jpg', 'Session photo beauté et expression portrait.', 9),
('modele', 'Campagne OrgAnnick', 'Campagne Produit / Beauté', '/images/photo_2026-08-17_22-07-08.jpg', 'Campagne photo pour la crème Unifying Complexion OrgAnnick — Yaoundé.', 10)
ON CONFLICT DO NOTHING;
