// SensualXcape — Supabase Migration Script
const SUPABASE_URL = 'https://tcxfeoukeurvgapdfkuq.supabase.co';
const SERVICE_ROLE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRjeGZlb3VrZXVydmdhcGRma3VxIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2NzQxMTE4OCwiZXhwIjoyMDgyOTg3MTg4fQ.5BqiViCkvKwQvXqwl9xypGNebRz0kqnGoP8rqiZcj9M';
const PROJECT_REF = 'tcxfeoukeurvgapdfkuq';

const statements = [
    `CREATE EXTENSION IF NOT EXISTS "uuid-ossp"`,
    `CREATE TABLE IF NOT EXISTS public.users (
    id UUID REFERENCES auth.users(id) PRIMARY KEY,
    email TEXT UNIQUE NOT NULL,
    role TEXT NOT NULL DEFAULT 'USER' CHECK (role IN ('ADMIN', 'USER', 'ADVERTISER')),
    status TEXT NOT NULL DEFAULT 'ACTIVE' CHECK (status IN ('ACTIVE', 'BANNED', 'SUSPENDED')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`,
    `CREATE TABLE IF NOT EXISTS public.slots_inventory (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    description TEXT,
    placement_key TEXT UNIQUE NOT NULL,
    base_price DECIMAL(10, 2) NOT NULL,
    currency TEXT DEFAULT 'USD',
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`,
    `CREATE TABLE IF NOT EXISTS public.listings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES public.users(id) NOT NULL,
    slot_id UUID REFERENCES public.slots_inventory(id) NOT NULL,
    status TEXT NOT NULL DEFAULT 'DRAFT' CHECK (status IN ('DRAFT','PENDING','APPROVED','REJECTED','PUBLISHED','EXPIRED')),
    content_payload JSONB DEFAULT '{}'::jsonb,
    start_date TIMESTAMPTZ,
    end_date TIMESTAMPTZ,
    stripe_payment_intent_id TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`,
    `CREATE TABLE IF NOT EXISTS public.moderation_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    listing_id UUID REFERENCES public.listings(id) NOT NULL,
    admin_id UUID REFERENCES public.users(id) NOT NULL,
    action TEXT NOT NULL CHECK (action IN ('APPROVED','REJECTED','FLAGGED')),
    reason TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`,
    `CREATE TABLE IF NOT EXISTS public.audit_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES public.users(id),
    action_type TEXT NOT NULL,
    entity_type TEXT NOT NULL,
    entity_id UUID,
    metadata JSONB,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`,
    `CREATE INDEX IF NOT EXISTS idx_listings_status ON public.listings(status)`,
    `CREATE INDEX IF NOT EXISTS idx_listings_user_id ON public.listings(user_id)`,
    `CREATE INDEX IF NOT EXISTS idx_audit_created_at ON public.audit_logs(created_at)`,
    `ALTER TABLE public.users ENABLE ROW LEVEL SECURITY`,
    `ALTER TABLE public.slots_inventory ENABLE ROW LEVEL SECURITY`,
    `ALTER TABLE public.listings ENABLE ROW LEVEL SECURITY`,
    `DO $$ BEGIN IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename='slots_inventory' AND policyname='Public slots are viewable by everyone') THEN CREATE POLICY "Public slots are viewable by everyone" ON public.slots_inventory FOR SELECT USING (is_active = true); END IF; END $$`,
    `DO $$ BEGIN IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename='listings' AND policyname='Published listings are viewable by everyone') THEN CREATE POLICY "Published listings are viewable by everyone" ON public.listings FOR SELECT USING (status = 'PUBLISHED'); END IF; END $$`,
    `DO $$ BEGIN IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename='listings' AND policyname='Users can manage their own listings') THEN CREATE POLICY "Users can manage their own listings" ON public.listings FOR ALL USING (auth.uid() = user_id); END IF; END $$`
];

async function runSQL(sql) {
    const res = await fetch(`https://api.supabase.com/v1/projects/${PROJECT_REF}/database/query`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${SERVICE_ROLE_KEY}`,
        },
        body: JSON.stringify({ query: sql }),
    });
    const text = await res.text();
    return { ok: res.ok, status: res.status, body: text };
}

console.log('🗄️  SensualXcape — Supabase Migration\n');
let passed = 0, failed = 0;

for (let i = 0; i < statements.length; i++) {
    const sql = statements[i].trim();
    const label = sql.split('\n')[0].substring(0, 70);
    const result = await runSQL(sql);
    if (result.ok || result.body.includes('already exists')) {
        console.log(`✅ [${i + 1}/${statements.length}] ${label}`);
        passed++;
    } else {
        console.log(`❌ [${i + 1}/${statements.length}] ${label}`);
        console.log(`   Error: ${result.body.substring(0, 300)}`);
        failed++;
    }
}

console.log(`\n✅ ${passed} passed | ❌ ${failed} failed`);
if (failed === 0) console.log('🎉 All tables created successfully!');
