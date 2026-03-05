-- Modelo de Datos: SensualXcape (Supabase PostgreSQL)
-- Cumplimiento de la Fase 1: Arquitectura y Modelado de Datos

-- Extensiones útiles
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. Tabla de Usuarios Extensiva (Se expande sobre auth.users de Supabase)
CREATE TABLE IF NOT EXISTS public.users (
  id UUID REFERENCES auth.users(id) PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  role TEXT NOT NULL DEFAULT 'USER' CHECK (role IN ('ADMIN', 'USER', 'ADVERTISER')),
  status TEXT NOT NULL DEFAULT 'ACTIVE' CHECK (status IN ('ACTIVE', 'BANNED', 'SUSPENDED')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Inventario de Espacios / Slots
CREATE TABLE IF NOT EXISTS public.slots_inventory (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL, -- Ej: "Hero Banner", "Featured Card"
  description TEXT,
  placement_key TEXT UNIQUE NOT NULL, -- Ej: "home_hero_1"
  base_price DECIMAL(10, 2) NOT NULL,
  currency TEXT DEFAULT 'USD',
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Listings / Espacios Alquilados (El alquiler en sí)
CREATE TABLE IF NOT EXISTS public.listings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES public.users(id) NOT NULL,
  slot_id UUID REFERENCES public.slots_inventory(id) NOT NULL,
  -- Flujograma de aprobación del prompt
  status TEXT NOT NULL DEFAULT 'DRAFT' CHECK (status IN ('DRAFT', 'PENDING', 'APPROVED', 'REJECTED', 'PUBLISHED', 'EXPIRED')),
  -- Payload con el contenido multimedia (JSONB para flexibilidad: image_url, text, cta_link)
  content_payload JSONB DEFAULT '{}'::jsonb,
  start_date TIMESTAMPTZ,
  end_date TIMESTAMPTZ,
  stripe_payment_intent_id TEXT, -- Referencia al MCP de Stripe
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. Logs de Moderación (Auditoría específica para contenido)
CREATE TABLE IF NOT EXISTS public.moderation_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  listing_id UUID REFERENCES public.listings(id) NOT NULL,
  admin_id UUID REFERENCES public.users(id) NOT NULL,
  action TEXT NOT NULL CHECK (action IN ('APPROVED', 'REJECTED', 'FLAGGED')),
  reason TEXT, -- Razón explícita obligatoria en caso de rechazo
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. Logs Generales de Auditoría (Trazabilidad y Seguridad)
CREATE TABLE IF NOT EXISTS public.audit_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES public.users(id), -- Null si es sistema o anon
  action_type TEXT NOT NULL, -- 'LOGIN', 'PLAN_CHANGE', 'PAYMENT_SUCCESS'
  entity_type TEXT NOT NULL, -- 'USER', 'LISTING', 'PAYMENT'
  entity_id UUID,
  metadata JSONB, -- IPs, headers anonimizados si es requerido
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ----
-- Índices para mejorar el rendimiento
CREATE INDEX idx_listings_status ON public.listings(status);
CREATE INDEX idx_listings_user_id ON public.listings(user_id);
CREATE INDEX idx_audit_created_at ON public.audit_logs(created_at);

-- ----
-- RLS (Row Level Security) - Políticas Básicas
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.slots_inventory ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.listings ENABLE ROW LEVEL SECURITY;

-- Lectura pública para slots activos
CREATE POLICY "Public slots are viewable by everyone" ON public.slots_inventory
  FOR SELECT USING (is_active = true);

-- Las listings publicadas y aprobadas se pueden ver públicamente
CREATE POLICY "Published listings are viewable by everyone" ON public.listings
  FOR SELECT USING (status = 'PUBLISHED');

-- Un usuario puede gestionar sus propias listings
CREATE POLICY "Users can manage their own listings" ON public.listings
  FOR ALL USING (auth.uid() = user_id);

-- Un Admin puede ver y editar todo (asumiremos que se validará `role = 'ADMIN'`)
-- Esta política la controlaremos con triggers o edge functions.
