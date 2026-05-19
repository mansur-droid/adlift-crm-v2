-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- Client Submissions Table (Google Form responses only)
-- ============================================

-- Create table if it doesn't exist
CREATE TABLE IF NOT EXISTS client_submissions (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY
);

-- Add columns if they don't exist
ALTER TABLE client_submissions ADD COLUMN IF NOT EXISTS full_name TEXT NOT NULL DEFAULT '';
ALTER TABLE client_submissions ADD COLUMN IF NOT EXISTS email TEXT NOT NULL DEFAULT '';
ALTER TABLE client_submissions ADD COLUMN IF NOT EXISTS phone TEXT;
ALTER TABLE client_submissions ADD COLUMN IF NOT EXISTS working_with_buyer_clients TEXT;
ALTER TABLE client_submissions ADD COLUMN IF NOT EXISTS buyer_lead_generation TEXT;
ALTER TABLE client_submissions ADD COLUMN IF NOT EXISTS open_to_prequalified_appointments TEXT;
ALTER TABLE client_submissions ADD COLUMN IF NOT EXISTS preferred_client_type TEXT;
ALTER TABLE client_submissions ADD COLUMN IF NOT EXISTS internal_notes TEXT;
ALTER TABLE client_submissions ADD COLUMN IF NOT EXISTS assigned_ad_specialist UUID;
ALTER TABLE client_submissions ADD COLUMN IF NOT EXISTS status TEXT DEFAULT 'new';
ALTER TABLE client_submissions ADD COLUMN IF NOT EXISTS created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW();

-- Add foreign key constraint
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.table_constraints 
        WHERE constraint_name = 'client_submissions_assigned_ad_specialist_fkey'
    ) THEN
        ALTER TABLE client_submissions 
        ADD CONSTRAINT client_submissions_assigned_ad_specialist_fkey 
        FOREIGN KEY (assigned_ad_specialist) REFERENCES freelancers(id) ON DELETE SET NULL;
    END IF;
END $$;

-- ============================================
-- Leads Table (Cold calling, CSV imports, outbound lists)
-- ============================================

-- Create table if it doesn't exist
CREATE TABLE IF NOT EXISTS leads (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY
);

-- Add columns if they don't exist
ALTER TABLE leads ADD COLUMN IF NOT EXISTS full_name TEXT NOT NULL DEFAULT '';
ALTER TABLE leads ADD COLUMN IF NOT EXISTS email TEXT;
ALTER TABLE leads ADD COLUMN IF NOT EXISTS phone TEXT;
ALTER TABLE leads ADD COLUMN IF NOT EXISTS city TEXT;
ALTER TABLE leads ADD COLUMN IF NOT EXISTS state TEXT;
ALTER TABLE leads ADD COLUMN IF NOT EXISTS source TEXT;
ALTER TABLE leads ADD COLUMN IF NOT EXISTS batch_name TEXT;
ALTER TABLE leads ADD COLUMN IF NOT EXISTS stage TEXT DEFAULT 'new';
ALTER TABLE leads ADD COLUMN IF NOT EXISTS status TEXT DEFAULT 'active';
ALTER TABLE leads ADD COLUMN IF NOT EXISTS notes TEXT;
ALTER TABLE leads ADD COLUMN IF NOT EXISTS created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW();

-- ============================================
-- Freelancers Table (Advertising specialists only)
-- ============================================

-- Create table if it doesn't exist
CREATE TABLE IF NOT EXISTS freelancers (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY
);

-- Add columns if they don't exist
ALTER TABLE freelancers ADD COLUMN IF NOT EXISTS name TEXT NOT NULL DEFAULT '';
ALTER TABLE freelancers ADD COLUMN IF NOT EXISTS email TEXT NOT NULL DEFAULT '';
ALTER TABLE freelancers ADD COLUMN IF NOT EXISTS role TEXT DEFAULT 'advertising_specialist';
ALTER TABLE freelancers ADD COLUMN IF NOT EXISTS status TEXT DEFAULT 'active';
ALTER TABLE freelancers ADD COLUMN IF NOT EXISTS assigned_submissions_count INTEGER DEFAULT 0;
ALTER TABLE freelancers ADD COLUMN IF NOT EXISTS created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW();

-- ============================================
-- Cold Call Stats Table
-- ============================================

-- Create table if it doesn't exist
CREATE TABLE IF NOT EXISTS cold_call_stats (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY
);

-- Add columns if they don't exist
ALTER TABLE cold_call_stats ADD COLUMN IF NOT EXISTS date DATE NOT NULL DEFAULT CURRENT_DATE;
ALTER TABLE cold_call_stats ADD COLUMN IF NOT EXISTS dials INTEGER DEFAULT 0;
ALTER TABLE cold_call_stats ADD COLUMN IF NOT EXISTS pickups INTEGER DEFAULT 0;
ALTER TABLE cold_call_stats ADD COLUMN IF NOT EXISTS conversations INTEGER DEFAULT 0;
ALTER TABLE cold_call_stats ADD COLUMN IF NOT EXISTS pitches INTEGER DEFAULT 0;
ALTER TABLE cold_call_stats ADD COLUMN IF NOT EXISTS resonations INTEGER DEFAULT 0;
ALTER TABLE cold_call_stats ADD COLUMN IF NOT EXISTS appointments_set INTEGER DEFAULT 0;
ALTER TABLE cold_call_stats ADD COLUMN IF NOT EXISTS created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW();

-- ============================================
-- Indexes for performance
-- ============================================

CREATE INDEX IF NOT EXISTS idx_client_submissions_status ON client_submissions(status);
CREATE INDEX IF NOT EXISTS idx_client_submissions_assigned ON client_submissions(assigned_ad_specialist);
CREATE INDEX IF NOT EXISTS idx_leads_stage ON leads(stage);
CREATE INDEX IF NOT EXISTS idx_leads_status ON leads(status);
CREATE INDEX IF NOT EXISTS idx_leads_batch ON leads(batch_name);
CREATE INDEX IF NOT EXISTS idx_freelancers_status ON freelancers(status);
CREATE INDEX IF NOT EXISTS idx_cold_call_stats_date ON cold_call_stats(date);

-- ============================================
-- Row Level Security (RLS) Policies
-- ============================================

-- Enable RLS on all tables
ALTER TABLE client_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE freelancers ENABLE ROW LEVEL SECURITY;
ALTER TABLE cold_call_stats ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist
DROP POLICY IF EXISTS "Enable all access on client_submissions" ON client_submissions;
DROP POLICY IF EXISTS "Enable all access on leads" ON leads;
DROP POLICY IF EXISTS "Enable all access on freelancers" ON freelancers;
DROP POLICY IF EXISTS "Enable all access on cold_call_stats" ON cold_call_stats;

-- Allow all operations (adjust for production)
CREATE POLICY "Enable all access on client_submissions" ON client_submissions FOR ALL USING (true);
CREATE POLICY "Enable all access on leads" ON leads FOR ALL USING (true);
CREATE POLICY "Enable all access on freelancers" ON freelancers FOR ALL USING (true);
CREATE POLICY "Enable all access on cold_call_stats" ON cold_call_stats FOR ALL USING (true);
