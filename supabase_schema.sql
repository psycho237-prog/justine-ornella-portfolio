-- Create tables for Bella Messina Justine Ornella Portfolio

-- 1. Profile Table
CREATE TABLE IF NOT EXISTS public.profile (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL DEFAULT 'Bella Messina Justine Ornella',
    title TEXT NOT NULL DEFAULT 'Entrepreneure, Créative, Modèle Photo',
    bio TEXT NOT NULL DEFAULT 'Entrepreneure créative basée à Yaoundé, Cameroun. Communication · Design · Gestion de projets.',
    philosophie TEXT NOT NULL DEFAULT 'Créativité, polyvalence et recherche de solutions concrètes.',
    philosophie_subtitle TEXT NOT NULL DEFAULT 'À la croisée de l''entrepreneuriat, de la communication, du digital, de la culture et de la création de projets — avec une approche ancrée dans les réalités locales camerounaises et une vision internationale.',
    hero_image_url TEXT NOT NULL DEFAULT 'https://lh3.googleusercontent.com/aida/AP1WRLsWVY7aSbH23hOv19cO7UOs86vwaAGjM3TENIoR5IJPEknUZwUlj691wUsc6xji-GCnSX1nc9Vhli_lMGDD3_TlIr0u3xGbOSZHB1WI0a3pLumGnKhkbJ4K9E77aFB5hqWGnFlDWgrwTFMYU5u1N7L0wrU32KNuE_YavNDy0BIJ0Xzoa88nE0vnTlaFJlWGG1AFLghwOzIYJmp4WdDSCfpL5ae96_w5tWoAEZuXSFL11nF5Um95BZrJZfZJ',
    instagram_url TEXT DEFAULT '#',
    linkedin_url TEXT DEFAULT '#',
    whatsapp_url TEXT DEFAULT '#',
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
INSERT INTO public.profile (name, title, bio, philosophie, philosophie_subtitle, instagram_url, linkedin_url, email)
VALUES (
    'Bella Messina Justine Ornella',
    'Entrepreneuriat · Communication Digitale · Design Graphique · Modèle Photo',
    'Entrepreneure créative basée à Yaoundé, Cameroun. Communication · Design · Gestion de projets.',
    'Créativité, polyvalence et recherche de solutions concrètes.',
    'À la croisée de l''entrepreneuriat, de la communication, du digital, de la culture et de la création de projets — avec une approche ancrée dans les réalités locales camerounaises et une vision internationale.',
    'https://www.instagram.com/',
    'https://www.linkedin.com/',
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

-- Seed Gallery Items (using premium verified links)
INSERT INTO public.gallery_items (category, title, subtitle, image_url, caption, order_index)
VALUES 
('design', 'Identité Visuelle Aura', 'Système de Marque / UI', 'https://lh3.googleusercontent.com/aida/AP1WRLskCMkyD_nt8D4ct_-GQBmKCQOHJ-Bslpk72aNKwInHpn6XKjIAZ5uwFH3jlnWlMQZr1jei5NSf6QOqW7B9DDI9hk3nlVLvU6YdQ37oTAUbdud0htFYBJLhaj4DoBbXIc5QuPZ5jMNOpiT7NLJIDTkbiCwxXocnHZstRyZz8V5wrQTRQ7YPyF0-Vwgez_5QxFSKgOZgv74n4Yid_gqyWYR52i6y_cN7AgLMxSN9U8HvciIHDo1rT23eEj30', 'Une collection de pièces de portfolio de design graphique.', 0),
('design', 'Systèmes de Grille', 'Affiches brutalistes', 'https://lh3.googleusercontent.com/aida-public/AB6AXuAWOxg1DdfaWJjnQwOF95Ngc484NKgs0YFUmqpZDIkNYiuXKj2q9i1xJQ_OurlpMBErS6qzIj2BJRjyLt3mTdlcqPqruIwFgQuiSnJwZPt5mJDtyIrvDvFT6TLykvbWSXO03GqR8cldX7C2zRsDUFnqW4FGB6Q5XVOhwUlf4TFlxJh86AFIPhnaO4wN-tM994riaREAj_sBHWT92gcUbRPr7RHv8eETvb95BaLUIOP0iGEG9Ydcdr0ypA', 'Un design d''affiche minimaliste avec une typographie brutaliste audacieuse en blanc pur sur un fond anthracite.', 1),
('design', 'Emballage Noir', 'Produit de Luxe', 'https://lh3.googleusercontent.com/aida-public/AB6AXuDThqnB-DEkqLMl3S4JnVHcCRde7tNb8Tr83Ms7Qus_CrIn3RwSkoFNcfGkGQpCRlGqhwE7vV3qGhH_aYHsOBOEAHJUBdGODIJDRrzlQbKp-jcvvFsmzarObqlh2E7Bv1Ain6QR-bR_am-FUibwBg2v5CwJkTj0VcrjU5rS_BkTdt8bgSeXQ6Llkw0Y2-yamF-g1shZ16sTK7FQYB4hDIXm9TzDK0RR0Mazsu2J_NTNW9sO7N1uvsy3Yg', 'Un design d''emballage élégant pour un produit cosmétique de luxe.', 2),
('modele', 'Vance AW24', 'Éditorial / Mode', 'https://lh3.googleusercontent.com/aida/AP1WRLu7ZCa6vC5LJY4KByKT96qCCQi_2nWlIcix9E3EZ1VQFUoNKPo1TfLBEtl0MLlJY6lvmlu-4NlIGLBqcjuYXMfoimjeXwYLz0NnZUlPYrWxUYSZkkxjcjxOrZ2d_7p95JwxU9zi1zMI7T2RSFpdwd17XOGHMOu21Ii2g7ZuOd5kMycNFtat-FhhxDyIETmlomE1Qqn28csz3Zpm.jpg', 'Portfolio de photos de modélisation de mode éditoriale.', 0),
('modele', 'Obscura', 'Beauté / Campagne', 'https://lh3.googleusercontent.com/aida-public/AB6AXuBQXzQunuBds8v7yR1imvBG_yKgNe41vhEHTC5X2QSOp7AZtKQGvmWsaaIdkxIYFJHX0UREaHELQWPf2F_xWCRI1EpAtiAJhyjJWULvj2YtipjBmlT5YsS83KVpd8ifBZMyeHij5GN-HG8fRSc6IzJisHngkZ53hIEDRiJQqJ5RB-AnRhn7qyWUgXRsz2BiqMtkVCtw8GDso96vHNMq9ctXEBy3gXXN6ZqrzSKvjoVDfvS0FOLScjAH7g', 'Photo de beauté en gros plan d''un mannequin avec des pommettes saillantes et des cheveux foncés lissés en arrière.', 1),
('modele', 'Miss Scoops CEC-A', 'Éditorial / Finale 2026', 'https://lh3.googleusercontent.com/aida-public/AB6AXuDswu016UqWSvMGpkIz7k33wdcgMcp2g40W23fJgE8p2YIzbXTHp2yLMtzwIiQiKDUn2IxtKNbcv2JmwA495dL-JtnpmCFLMIUcuFJC80gwhtlsOEdrYNg9YirK3vCdkxLfh188IM4Eqfbg4GPJZDABxfl6a1gsPDbAtA2H2Oy6fGTNhJTlHt2H0f0tZ0tFO3FQ5Xth5yXGJEzjY8uPpKf_tSkXDJrwyGTNZSHE5SBXpymiurGs1Lq4kA', 'Une photo de mode éditoriale à haut contraste, avec le modèle habillé en noir et orange brutaliste.', 2)
ON CONFLICT DO NOTHING;
