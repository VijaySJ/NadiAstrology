-- ==============================================================================
-- Agasthiyar Nadi Online: Initial PostgreSQL Schema for Supabase
-- ==============================================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. Consultation Inquiries Table (Private & Protected)
CREATE TABLE IF NOT EXISTS public.consultation_inquiries (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    full_name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    preferred_contact TEXT NOT NULL DEFAULT 'whatsapp',
    consultation_type TEXT NOT NULL,
    preferred_date DATE,
    time_zone TEXT NOT NULL,
    gender_for_thumbprint TEXT,
    message TEXT,
    status TEXT NOT NULL DEFAULT 'pending_review',
    archival_notes TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- Enable Row Level Security (RLS)
ALTER TABLE public.consultation_inquiries ENABLE ROW LEVEL SECURITY;

-- Policy: Only authenticated service role or admins can view customer inquiries
CREATE POLICY "Admins have full access to consultation inquiries"
    ON public.consultation_inquiries
    FOR ALL
    TO authenticated
    USING (auth.jwt() ->> 'role' = 'service_role' OR auth.jwt() ->> 'email' LIKE '%@agasthiyarnadionline.com');

-- Policy: Anonymous public can only INSERT new inquiries (cannot read back existing inquiries)
CREATE POLICY "Public can submit consultation inquiries"
    ON public.consultation_inquiries
    FOR INSERT
    TO anon
    WITH CHECK (true);


-- 2. General Contact Messages Table
CREATE TABLE IF NOT EXISTS public.contact_messages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    full_name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT,
    subject TEXT NOT NULL,
    message TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'unread',
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins have full access to contact messages"
    ON public.contact_messages
    FOR ALL
    TO authenticated
    USING (auth.jwt() ->> 'role' = 'service_role' OR auth.jwt() ->> 'email' LIKE '%@agasthiyarnadionline.com');

CREATE POLICY "Public can submit contact messages"
    ON public.contact_messages
    FOR INSERT
    TO anon
    WITH CHECK (true);


-- 3. Content Articles Cache Table (Public Read)
CREATE TABLE IF NOT EXISTS public.content_articles (
    slug TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    category TEXT NOT NULL,
    excerpt TEXT NOT NULL,
    read_time TEXT NOT NULL,
    published_at DATE NOT NULL DEFAULT CURRENT_DATE,
    is_published BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

ALTER TABLE public.content_articles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can view published articles"
    ON public.content_articles
    FOR SELECT
    TO anon, authenticated
    USING (is_published = true);

-- Sample Seed Data for Content Articles
INSERT INTO public.content_articles (slug, title, category, excerpt, read_time, published_at, is_published)
VALUES
    ('origin-history-of-nadi-astrology', 'The Heritage of Tamil Palm-Leaf Manuscripts & Sage Agasthiyar', 'Heritage & History', 'Explore the fascinating history of Tamil palm-leaf manuscripts and Sage Agasthiyar.', '7 min read', '2025-01-15', true),
    ('understanding-nadi-chapters-kandams', 'Guide to the 16 Traditional Kandams (Chapters) of Nadi Astrology', 'Consultation Guide', 'A complete structural breakdown of the 16 traditional Kandams.', '9 min read', '2025-02-10', true),
    ('thumb-impression-leaf-identification', 'How Seeker Identification Works: The Thumbprint & Verification Process', 'Consultation Guide', 'Demystifying the rigorous yes-or-no question protocol used by traditional readers.', '6 min read', '2025-03-05', true)
ON CONFLICT (slug) DO NOTHING;
