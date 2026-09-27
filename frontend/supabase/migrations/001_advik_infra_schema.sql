-- ADVIK INFRA Supabase migration
-- Source of truth: existing ADVIK INFRA app data and project records
-- Public content access is intentionally limited to read-only access for active/public data.
-- No public UPDATE or DELETE access is granted for protected tables.
-- No service-role secret or credentials are included in this file.

CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TABLE IF NOT EXISTS public.company_info (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL DEFAULT 'M/s. ADVIK INFRA',
  category TEXT,
  established INTEGER,
  tagline TEXT,
  nature_of_business TEXT,
  description TEXT,
  vision TEXT,
  mission TEXT,
  msme_registered TEXT,
  pan_india TEXT,
  location TEXT,
  registered_office TEXT,
  email TEXT,
  email_secondary TEXT,
  phone TEXT,
  phone_secondary TEXT,
  website_1 TEXT,
  website_2 TEXT,
  future_outlook TEXT,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.services (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  short_description TEXT,
  description TEXT,
  icon TEXT,
  bullets JSONB NOT NULL DEFAULT '[]'::jsonb,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  client_name TEXT,
  project_name TEXT NOT NULL,
  scope_of_work TEXT,
  location TEXT,
  year TEXT,
  project_value TEXT,
  executed_value TEXT,
  description TEXT,
  category TEXT,
  is_featured BOOLEAN NOT NULL DEFAULT FALSE,
  is_ongoing BOOLEAN NOT NULL DEFAULT FALSE,
  image_url TEXT,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.equipment (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  category TEXT NOT NULL,
  name TEXT NOT NULL,
  quantity TEXT NOT NULL,
  icon TEXT,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.gallery (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  image_url TEXT NOT NULL,
  alt_text TEXT,
  display_order INTEGER NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.contact_submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  company TEXT,
  message TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_company_info_active
  ON public.company_info (is_active);

CREATE INDEX IF NOT EXISTS idx_services_active
  ON public.services (is_active);

CREATE INDEX IF NOT EXISTS idx_projects_slug
  ON public.projects (slug);

CREATE INDEX IF NOT EXISTS idx_projects_active_featured
  ON public.projects (is_active, is_featured);

CREATE INDEX IF NOT EXISTS idx_equipment_active_category
  ON public.equipment (is_active, category);

CREATE INDEX IF NOT EXISTS idx_gallery_active_order
  ON public.gallery (is_active, display_order);

CREATE TRIGGER company_info_set_updated_at
BEFORE UPDATE ON public.company_info
FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TRIGGER services_set_updated_at
BEFORE UPDATE ON public.services
FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TRIGGER projects_set_updated_at
BEFORE UPDATE ON public.projects
FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TRIGGER equipment_set_updated_at
BEFORE UPDATE ON public.equipment
FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TRIGGER gallery_set_updated_at
BEFORE UPDATE ON public.gallery
FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TRIGGER contact_submissions_set_updated_at
BEFORE UPDATE ON public.contact_submissions
FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

ALTER TABLE public.company_info ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.equipment ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.gallery ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_submissions ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Company info is publicly readable" ON public.company_info;
DROP POLICY IF EXISTS "Services are publicly readable" ON public.services;
DROP POLICY IF EXISTS "Projects are publicly readable" ON public.projects;
DROP POLICY IF EXISTS "Equipment is publicly readable" ON public.equipment;
DROP POLICY IF EXISTS "Gallery is publicly readable" ON public.gallery;
DROP POLICY IF EXISTS "Contact submissions can be inserted publicly" ON public.contact_submissions;
DROP POLICY IF EXISTS "No public updates on company info" ON public.company_info;
DROP POLICY IF EXISTS "No public updates on services" ON public.services;
DROP POLICY IF EXISTS "No public updates on projects" ON public.projects;
DROP POLICY IF EXISTS "No public updates on equipment" ON public.equipment;
DROP POLICY IF EXISTS "No public updates on gallery" ON public.gallery;
DROP POLICY IF EXISTS "No public updates on contact submissions" ON public.contact_submissions;
DROP POLICY IF EXISTS "No public deletes on company info" ON public.company_info;
DROP POLICY IF EXISTS "No public deletes on services" ON public.services;
DROP POLICY IF EXISTS "No public deletes on projects" ON public.projects;
DROP POLICY IF EXISTS "No public deletes on equipment" ON public.equipment;
DROP POLICY IF EXISTS "No public deletes on gallery" ON public.gallery;
DROP POLICY IF EXISTS "No public deletes on contact submissions" ON public.contact_submissions;

CREATE POLICY "Company info is publicly readable"
ON public.company_info
FOR SELECT
USING (is_active = TRUE);

CREATE POLICY "Services are publicly readable"
ON public.services
FOR SELECT
USING (is_active = TRUE);

CREATE POLICY "Projects are publicly readable"
ON public.projects
FOR SELECT
USING (is_active = TRUE);

CREATE POLICY "Equipment is publicly readable"
ON public.equipment
FOR SELECT
USING (is_active = TRUE);

CREATE POLICY "Gallery is publicly readable"
ON public.gallery
FOR SELECT
USING (is_active = TRUE);

CREATE POLICY "Contact submissions can be inserted publicly"
ON public.contact_submissions
FOR INSERT
WITH CHECK (TRUE);

CREATE POLICY "No public updates on company info"
ON public.company_info
FOR UPDATE
USING (FALSE)
WITH CHECK (FALSE);

CREATE POLICY "No public updates on services"
ON public.services
FOR UPDATE
USING (FALSE)
WITH CHECK (FALSE);

CREATE POLICY "No public updates on projects"
ON public.projects
FOR UPDATE
USING (FALSE)
WITH CHECK (FALSE);

CREATE POLICY "No public updates on equipment"
ON public.equipment
FOR UPDATE
USING (FALSE)
WITH CHECK (FALSE);

CREATE POLICY "No public updates on gallery"
ON public.gallery
FOR UPDATE
USING (FALSE)
WITH CHECK (FALSE);

CREATE POLICY "No public updates on contact submissions"
ON public.contact_submissions
FOR UPDATE
USING (FALSE)
WITH CHECK (FALSE);

CREATE POLICY "No public deletes on company info"
ON public.company_info
FOR DELETE
USING (FALSE);

CREATE POLICY "No public deletes on services"
ON public.services
FOR DELETE
USING (FALSE);

CREATE POLICY "No public deletes on projects"
ON public.projects
FOR DELETE
USING (FALSE);

CREATE POLICY "No public deletes on equipment"
ON public.equipment
FOR DELETE
USING (FALSE);

CREATE POLICY "No public deletes on gallery"
ON public.gallery
FOR DELETE
USING (FALSE);

CREATE POLICY "No public deletes on contact submissions"
ON public.contact_submissions
FOR DELETE
USING (FALSE);

INSERT INTO public.company_info (
  name,
  category,
  established,
  tagline,
  nature_of_business,
  description,
  vision,
  mission,
  msme_registered,
  pan_india,
  location,
  registered_office,
  email,
  email_secondary,
  phone,
  phone_secondary,
  website_1,
  website_2,
  future_outlook,
  is_active,
  created_at,
  updated_at
) VALUES (
  'M/s. ADVIK INFRA',
  'Civil Engineering & Infrastructure',
  2017,
  'Building Reliability Through Quality & Performance',
  'M/s. ADVIK INFRA is a civil and infrastructure contracting firm engaged in the execution of industrial, commercial, residential and power sector projects.',
  'The firm specializes in construction and erection of structural, architectural and civil works for reputed public sector undertakings and private clients. The organization has earned a reputation for timely completion, adherence to safety standards, and high-quality workmanship in projects involving erection and industrial civil construction.',
  'To be a trusted infrastructure partner known for excellence, integrity, and innovation.',
  'To deliver high-quality, cost-effective, and sustainable construction solutions while fostering long-term relationships with clients, employees, and stakeholders.',
  'MSME Registered Enterprise',
  'PAN-India Operational Capability',
  'India',
  'FLAT NO.401/A, 6-3-853/1, MERIDIAN PLAZA, AMEERPET, HYDERABAD - 500016, Telangana, India.',
  'advikinfra68@gmail.com',
  'projectsadvik@gmail.com',
  '+91 98666 66120',
  '+91 97423 45555',
  'www.adhvikinfra.com',
  'www.adhvikinfra.in',
  'Advik Infra aims to expand its operational capabilities in specialized infrastructure projects, while adopting advanced technologies and sustainable practices to enhance efficiency and quality.',
  TRUE,
  NOW(),
  NOW()
);

INSERT INTO public.services (
  title,
  short_description,
  description,
  icon,
  bullets,
  is_active,
  created_at,
  updated_at
) VALUES
  (
    'Civil & Structural Works',
    'Civil and structural execution for industrial, commercial and infrastructure facilities.',
    'Execution of civil, structural, and allied works in support of industrial and infrastructure projects.',
    'Building2',
    '["Foundations and structural works","Concrete and masonry execution","Site supervision and quality control"]'::jsonb,
    TRUE,
    NOW(),
    NOW()
  ),
  (
    'Power & Utility Infrastructure',
    'Reliable scope delivery for power and utility environments.',
    'Support services for utility and power infrastructure with emphasis on safe, time-bound delivery.',
    'Road',
    '["Plant support systems","Drainage and site works","Utility infrastructure development"]'::jsonb,
    TRUE,
    NOW(),
    NOW()
  ),
  (
    'Industrial Construction',
    'Execution for production-focused industrial environments.',
    'Infrastructure and civil works that support operational continuity and production efficiency.',
    'HardHat',
    '["Industrial civil works","Utility & equipment support","Execution planning and coordination"]'::jsonb,
    TRUE,
    NOW(),
    NOW()
  ),
  (
    'Residential & Commercial Works',
    'Quality-focused construction services for built environments.',
    'Residential and commercial built-up works with attention to finish quality and project discipline.',
    'Landmark',
    '["Structural works","Architectural finishing","Project delivery and handover"]'::jsonb,
    TRUE,
    NOW(),
    NOW()
  );

INSERT INTO public.projects (
  slug,
  client_name,
  project_name,
  scope_of_work,
  location,
  year,
  project_value,
  executed_value,
  description,
  category,
  is_featured,
  is_ongoing,
  image_url,
  is_active,
  created_at,
  updated_at
) VALUES
  (
    'coal-handling-plant-chp-civil-architectural-works',
    'NTPC Ltd.',
    'Coal Handling Plant (CHP) – Civil & Architectural Works',
    'Execution of comprehensive civil and architectural works for the Coal Handling Plant, including levelling and grading works for CHP, AHP, LHP, GHP, and FGD areas.',
    'Talcher Thermal Power Plant, NTPC Ltd., Talcher, Angul, Odisha',
    '2023–Ongoing',
    '₹120 Crore (Excluding Steel & Concrete)',
    '₹97 Crore Up to May-2026',
    'The scope comprised Track Hopper, Transfer Points, Conveyor Structures, MCC Buildings, Coal Water Run-Off System, Crusher House, Stacker-cum-Reclaimer Foundations, Coal Shed, Pump House, Internal Roads, Drainage Systems, and associated infrastructure facilities.',
    'Power Plants',
    TRUE,
    TRUE,
    'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1200&q=80',
    TRUE,
    NOW(),
    NOW()
  ),
  (
    'ash-handling-plant-ahp-civil-architectural-works',
    'NTPC Ltd.',
    'Ash Handling Plant (AHP) – Civil & Architectural Works',
    'Construction of civil and architectural works for the Ash Handling Plant, including MCC Buildings, Ash Silos, Pump House, Compressor House, Internal Roads, and Drainage Networks.',
    'Talcher Thermal Power Plant, NTPC Ltd., Talcher, Angul, Odisha',
    '2023–Ongoing',
    '₹34 Crore (Excluding Steel & Concrete)',
    'Ongoing delivery under NTPC standards',
    'Executed in compliance with NTPC standards and project specifications for allied ash handling infrastructure and support structures.',
    'Power Plants',
    TRUE,
    TRUE,
    'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80',
    TRUE,
    NOW(),
    NOW()
  ),
  (
    'residential-development-project',
    'Advik Infra',
    'Residential Development Project',
    'Construction of a premium residential building equipped with modern amenities.',
    'Hyderabad, Telangana',
    '2022–2024',
    '₹6.5 Crore',
    '₹6.5 Crore',
    'Built-up area approximately 12,339 sq. ft. designed and executed with a focus on quality, functionality, and contemporary architectural standards.',
    'Residential Buildings',
    TRUE,
    FALSE,
    'https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=1200&q=80',
    TRUE,
    NOW(),
    NOW()
  ),
  (
    'bhel-ntpc-ttps-stage-iii-2x660-mw-talcher-ahp',
    'BHEL',
    'NTPC TTPS (Stage-III, 2x660 MW, Talcher)',
    'Civil & Architecture Works of AHP Package',
    'Talcher, Angul, Odisha',
    '2023–Ongoing',
    '₹34 Cr',
    NULL,
    'Civil and architecture package for ash handling plant infrastructure in the thermal power complex.',
    'Power Plants',
    FALSE,
    TRUE,
    'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1200&q=80',
    TRUE,
    NOW(),
    NOW()
  ),
  (
    'bhel-ntpc-ttps-stage-iii-2x660-mw-talcher-chp',
    'BHEL',
    'NTPC TTPS (Stage-III, 2x660 MW, Talcher)',
    'Civil & Architecture Works of CHP Package',
    'Talcher, Angul, Odisha',
    '2023–Ongoing',
    '₹120 Cr',
    NULL,
    'CHP civil and architectural package for large-scale power generation infrastructure.',
    'Power Plants',
    FALSE,
    TRUE,
    'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1200&q=80',
    TRUE,
    NOW(),
    NOW()
  ),
  (
    'advik-residential-building-1',
    'ADVIK INFRA',
    'Residential Building',
    'Civil & Architecture',
    'India',
    '2022-2023',
    '₹3.8 Cr',
    NULL,
    'Residential construction project with civil and architectural scope executed to quality standards.',
    'Residential Buildings',
    FALSE,
    FALSE,
    'https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=1200&q=80',
    TRUE,
    NOW(),
    NOW()
  ),
  (
    'advik-residential-building-2',
    'ADVIK INFRA',
    'Residential Building',
    'Civil & Architecture',
    'India',
    '2022-2024',
    '₹6.5 Cr',
    NULL,
    'Residential building execution with focus on modern amenities and structural quality.',
    'Residential Buildings',
    FALSE,
    FALSE,
    'https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=1200&q=80',
    TRUE,
    NOW(),
    NOW()
  ),
  (
    'manikanta-residential-building',
    'M/s. Manikanta Constructions',
    'Residential Building',
    'Civil & Architecture',
    'India',
    '2025-2026',
    '₹2.04 Cr',
    NULL,
    'Civil and architectural residential building project completed with strong discipline and schedule focus.',
    'Residential Buildings',
    FALSE,
    FALSE,
    'https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=1200&q=80',
    TRUE,
    NOW(),
    NOW()
  ),
  (
    'south-central-railway-cess-repair-works',
    'M/s. VVR Projects',
    'South Central Railway',
    'Secunderabad to Dhone Section Cess Repair Works',
    'Secunderabad to Dhone Section',
    '2025-Ongoing',
    '₹9.92 Cr',
    NULL,
    'Track support and repair works for railway infrastructure continuity and maintenance.',
    'Civil Construction Works',
    FALSE,
    TRUE,
    'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80',
    TRUE,
    NOW(),
    NOW()
  ),
  (
    'pile-driving-and-foundation',
    'Smart Waves Technologies Pvt. Ltd',
    'Pile Driving and Foundation',
    'Piling & Civil Foundation',
    'India',
    '2025',
    '₹2.1 Cr',
    NULL,
    'Foundation execution and piling work for a technology facility with civil foundation requirements.',
    'Industrial Infrastructure',
    FALSE,
    FALSE,
    'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80',
    TRUE,
    NOW(),
    NOW()
  ),
  (
    'nwda-daudhan-dam-project',
    'Kishor Infrastructures Pvt. Ltd.',
    'NWDA Daudhan Dam Project, M.P',
    'Area Grading Works at Silon Village for Daudhan Dam Project',
    'Silon Village, M.P.',
    '2025-2026',
    '₹2.21 Cr',
    NULL,
    'Area grading and site preparation works for dam-related infrastructure development.',
    'Civil Construction Works',
    FALSE,
    TRUE,
    'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80',
    TRUE,
    NOW(),
    NOW()
  ),
  (
    'apcpdcl-distribution-infrastructure',
    'Srinivasa Infra',
    'APCPDCL',
    'Development of Distribution Infrastructure',
    'Andhra Pradesh',
    '2025-2026',
    '₹1.46 Cr',
    NULL,
    'Distribution infrastructure development for power utility projects.',
    'Power Plants',
    FALSE,
    TRUE,
    'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1200&q=80',
    TRUE,
    NOW(),
    NOW()
  ),
  (
    'kadakola-substation-civil-works',
    'Srinivasa Infra',
    'KPTCL',
    'Civil Works for Establishing 2X500 MVA, 400/220 KV Sub Station at Kadakola in Mysuru',
    'Kadakola, Mysuru',
    '2025',
    '₹1.21 Cr',
    NULL,
    'Civil works for high-voltage sub-station construction and infrastructure support.',
    'Power Plants',
    FALSE,
    FALSE,
    'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1200&q=80',
    TRUE,
    NOW(),
    NOW()
  ),
  (
    'nhpc-teesta-iii-hydro-project',
    'Suryodaya Infra Projects (I) Pvt Ltd.',
    'NHPC Teesta III Hydro Project',
    'River Dredging, Removal of RBM Material & Removal of Muck Materials',
    'Teesta III Hydro Project',
    '2025-2026',
    '₹3.71 Cr',
    NULL,
    'Hydro-project civil work involving dredging and removal of riverbed and muck materials.',
    'Civil Construction Works',
    FALSE,
    TRUE,
    'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80',
    TRUE,
    NOW(),
    NOW()
  );

INSERT INTO public.equipment (
  category,
  name,
  quantity,
  icon,
  is_active,
  created_at,
  updated_at
) VALUES
  ('Plant & Machinery', '100 TPH Mobile Crusher', 'Qty 1', 'Truck', TRUE, NOW(), NOW()),
  ('Plant & Machinery', 'Farana Crane', 'Qty 2', 'Building2', TRUE, NOW(), NOW()),
  ('Plant & Machinery', 'Loader with Backhoe', 'Qty 2', 'HardHat', TRUE, NOW(), NOW()),
  ('Plant & Machinery', 'Tower Crane', 'Qty 1', 'Building2', TRUE, NOW(), NOW()),
  ('Plant & Machinery', 'Trailer', 'Qty 1', 'Truck', TRUE, NOW(), NOW()),
  ('Plant & Machinery', 'Excavator (210)', 'Qty 4', 'HardHat', TRUE, NOW(), NOW()),
  ('Plant & Machinery', 'Rock Breaker', 'Qty 2', 'Wrench', TRUE, NOW(), NOW()),
  ('Plant & Machinery', 'Truck (LMDT)', 'Qty 1', 'Truck', TRUE, NOW(), NOW()),
  ('Plant & Machinery', 'Dumper Truck (HCV)', 'Qty 5', 'Truck', TRUE, NOW(), NOW()),
  ('Plant & Machinery', 'Transit Mixer Truck', 'Qty 5', 'Truck', TRUE, NOW(), NOW()),
  ('Plant & Machinery', 'Concrete Boom Placer', 'Qty 1', 'Factory', TRUE, NOW(), NOW()),
  ('Plant & Machinery', 'Concrete Pump (100 M)', 'Qty 1', 'Factory', TRUE, NOW(), NOW()),
  ('Plant & Machinery', 'Vibratory Roller', 'Qty 2', 'Wrench', TRUE, NOW(), NOW()),
  ('Plant & Machinery', 'Diesel Tanker with Dispenser', 'Qty 1', 'Fuel', TRUE, NOW(), NOW()),
  ('Plant & Machinery', 'Pick-up Truck', 'Qty 2', 'Truck', TRUE, NOW(), NOW()),
  ('Plant & Machinery', 'Bolero/LMV', 'Qty 3', 'Truck', TRUE, NOW(), NOW()),
  ('Plant & Machinery', 'Diesel Generators', 'Qty 2', 'Factory', TRUE, NOW(), NOW()),
  ('Tools & Tackles', 'Bar Bending Machine', 'Qty 6', 'Wrench', TRUE, NOW(), NOW()),
  ('Tools & Tackles', 'Bar Cutting Machine', 'Qty 6', 'Wrench', TRUE, NOW(), NOW()),
  ('Tools & Tackles', 'Scaffolding (Cuplocks, Ledgers, Jacks, etc.)', '800 MT', 'Building2', TRUE, NOW(), NOW()),
  ('Tools & Tackles', 'De-watering Pumps (Diesel, Petrol & Electrical)', 'Qty 18', 'Droplets', TRUE, NOW(), NOW()),
  ('Tools & Tackles', 'Survey Equipment (Total Station)', 'Qty 3', 'Compass', TRUE, NOW(), NOW());

INSERT INTO public.gallery (
  image_url,
  alt_text,
  display_order,
  is_active,
  created_at,
  updated_at
) VALUES
  ('https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=900&q=80', 'Project site', 1, TRUE, NOW(), NOW()),
  ('https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=900&q=80', 'Project site', 2, TRUE, NOW(), NOW()),
  ('https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=900&q=80', 'Project site', 3, TRUE, NOW(), NOW()),
  ('https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=900&q=80', 'Project site', 4, TRUE, NOW(), NOW());
