-- ============================================================================
-- 001_initial_schema.sql
-- 사주랩(SajuLab) B2B2C AI 사주 솔루션 전체 데이터베이스 스키마 및 RLS 보안 정책
-- LLM 엔진: Google Gemini 최신 모델 (gemini-3-flash-preview / gemini-3-pro-preview)
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. 가입 화이트리스트 (사전 등록 회원 및 카라반 쿠폰/기수 관리)
CREATE TABLE IF NOT EXISTS public.signup_whitelist (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email TEXT UNIQUE NOT NULL,
  tier TEXT NOT NULL DEFAULT 'standard',
  initial_points INTEGER NOT NULL DEFAULT 300000,
  cohort INTEGER NOT NULL DEFAULT 1,
  memo TEXT,
  used BOOLEAN NOT NULL DEFAULT FALSE,
  used_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. 가맹점(파트너 철학관/타로샵/1인 창업자) 테이블
CREATE TABLE IF NOT EXISTS public.merchants (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  owner_uid UUID NOT NULL,
  name TEXT NOT NULL,
  contact_phone TEXT NOT NULL,
  contact_email TEXT,
  status TEXT NOT NULL DEFAULT 'active', -- 'pending' | 'active' | 'suspended'
  tier TEXT NOT NULL DEFAULT 'caravan',
  cohort INTEGER NOT NULL DEFAULT 1,
  memo TEXT,
  gemini_model TEXT NOT NULL DEFAULT 'gemini-3-flash-preview',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. 가맹점 소속 사용자 및 약관 동의 이력
CREATE TABLE IF NOT EXISTS public.merchant_users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  merchant_id UUID NOT NULL REFERENCES public.merchants(id) ON DELETE CASCADE,
  user_id UUID NOT NULL,
  role TEXT NOT NULL DEFAULT 'owner',
  terms_agreed_at TIMESTAMPTZ,
  privacy_agreed_at TIMESTAMPTZ,
  marketing_agreed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. 포인트 지갑 및 포인트 트랜잭션 내역
CREATE TABLE IF NOT EXISTS public.point_wallets (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  merchant_id UUID UNIQUE NOT NULL REFERENCES public.merchants(id) ON DELETE CASCADE,
  balance INTEGER NOT NULL DEFAULT 300000,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.point_transactions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  merchant_id UUID NOT NULL REFERENCES public.merchants(id) ON DELETE CASCADE,
  amount INTEGER NOT NULL,
  balance_after INTEGER NOT NULL,
  type TEXT NOT NULL, -- 'grant' | 'charge' | 'use' | 'refund'
  description TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. 고객(내담자) CRM 및 만세력 스냅샷
CREATE TABLE IF NOT EXISTS public.customers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  merchant_id UUID NOT NULL REFERENCES public.merchants(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  gender TEXT NOT NULL, -- 'male' | 'female'
  calendar TEXT NOT NULL DEFAULT 'solar', -- 'solar' | 'lunar' | 'leap_lunar'
  birth_date TEXT NOT NULL, -- 'YYYY-MM-DD'
  birth_time TEXT, -- 'HH:mm' or null
  phone TEXT,
  email TEXT,
  memo TEXT,
  saju_raw JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 6. Gemini AI 프롬프트 템플릿
CREATE TABLE IF NOT EXISTS public.prompt_templates (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  merchant_id UUID REFERENCES public.merchants(id) ON DELETE CASCADE,
  category TEXT NOT NULL DEFAULT 'general',
  name TEXT NOT NULL,
  description TEXT,
  system_prompt TEXT,
  user_prompt TEXT NOT NULL,
  model TEXT NOT NULL DEFAULT 'gemini-3-flash-preview',
  sort_order INTEGER NOT NULL DEFAULT 1,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 7. 상담 상품 (종합사주, 신년운세, 궁합, 재물운 등)
CREATE TABLE IF NOT EXISTS public.products (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  merchant_id UUID REFERENCES public.merchants(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'comprehensive', -- 'comprehensive' | 'yearly' | 'compatibility' | 'wealth' | 'love' | 'career'
  price INTEGER NOT NULL DEFAULT 39000,
  point_cost INTEGER NOT NULL DEFAULT 1900,
  page_target INTEGER NOT NULL DEFAULT 100,
  prompt_ids UUID[] DEFAULT '{}',
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 8. 상담 기록 및 Gemini AI 생성 리포트
CREATE TABLE IF NOT EXISTS public.consultation_records (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  merchant_id UUID NOT NULL REFERENCES public.merchants(id) ON DELETE CASCADE,
  customer_id UUID NOT NULL REFERENCES public.customers(id) ON DELETE CASCADE,
  partner_customer_id UUID REFERENCES public.customers(id) ON DELETE SET NULL,
  product_id UUID REFERENCES public.products(id) ON DELETE SET NULL,
  title TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'completed', -- 'pending' | 'generating' | 'completed' | 'sent'
  gemini_model TEXT NOT NULL DEFAULT 'gemini-3-flash-preview',
  cover_theme TEXT NOT NULL DEFAULT 'editorial-gold',
  chapters JSONB NOT NULL DEFAULT '[]',
  counselor_note TEXT,
  share_token TEXT UNIQUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 9. 파트너 마케팅 랜딩페이지 및 상담 신청 접수
CREATE TABLE IF NOT EXISTS public.landing_pages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  merchant_id UUID NOT NULL REFERENCES public.merchants(id) ON DELETE CASCADE,
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  global_config JSONB NOT NULL DEFAULT '{}',
  sections JSONB NOT NULL DEFAULT '[]',
  views INTEGER NOT NULL DEFAULT 0,
  submissions_count INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.landing_submissions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  landing_page_id UUID NOT NULL REFERENCES public.landing_pages(id) ON DELETE CASCADE,
  merchant_id UUID NOT NULL REFERENCES public.merchants(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  birth_date TEXT NOT NULL,
  birth_time TEXT,
  calendar TEXT NOT NULL DEFAULT 'solar',
  gender TEXT NOT NULL DEFAULT 'female',
  product_name TEXT,
  question TEXT,
  status TEXT NOT NULL DEFAULT 'new',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 10. 만세력 방문/이벤트 트래킹
CREATE TABLE IF NOT EXISTS public.manse_visits (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  page TEXT NOT NULL,
  event_type TEXT NOT NULL,
  session_id TEXT,
  meta JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================================
-- Row Level Security (RLS) 정책 활성화
-- ============================================================================
ALTER TABLE public.signup_whitelist ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.merchants ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.merchant_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.point_wallets ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.point_transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.prompt_templates ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.consultation_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.landing_pages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.landing_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.manse_visits ENABLE ROW LEVEL SECURITY;

-- 기본 조회/생성 정책 (소유자 기반 격리 및 공개 리소스 허용)
CREATE POLICY "Public read prompt_templates" ON public.prompt_templates
  FOR SELECT USING (merchant_id IS NULL OR auth.uid() IN (
    SELECT user_id FROM public.merchant_users WHERE merchant_id = prompt_templates.merchant_id
  ));

CREATE POLICY "Public read landing_pages by slug" ON public.landing_pages
  FOR SELECT USING (true);

CREATE POLICY "Public insert landing_submissions" ON public.landing_submissions
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Merchant owners full access to customers" ON public.customers
  FOR ALL USING (
    merchant_id IN (SELECT merchant_id FROM public.merchant_users WHERE user_id = auth.uid())
  );

CREATE POLICY "Merchant owners full access to consultation_records" ON public.consultation_records
  FOR ALL USING (
    merchant_id IN (SELECT merchant_id FROM public.merchant_users WHERE user_id = auth.uid())
    OR share_token IS NOT NULL
  );
