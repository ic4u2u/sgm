# 🔮 사관M (SGM: Saju × Gwansang × MBTI)

> **정통 명리학·관상학 원전(`마의상법`·`연해자평`) × 최신 멀티모달 AI(`Gemini 3`) × 현대 심리학(`MBTI`)을 융합한 2030 타겟 차세대 운명·페르소나 SaaS 및 숏폼 마케팅 자동화 플랫폼**

[![Next.js](https://img.shields.io/badge/Next.js-15.2_(App_Router)-000000?style=for-the-badge&logo=next.dot.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.0-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.0-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Google Gemini](https://img.shields.io/badge/Google_Gemini_3-Multimodal_AI-8E75B2?style=for-the-badge&logo=googlegemini&logoColor=white)](https://ai.google.dev/)
[![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL_%2B_RLS-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)](https://supabase.com/)

---

## 🌟 1. 프로젝트 소개 (Overview)

**사관M(SGM)**은 뻔하고 두루뭉술한 기존 운세 서비스의 한계를 넘어, 자신의 진짜 모습과 미래 타이밍이 궁금한 **2030 MZ세대**를 위해 탄생한 **트리플 하이브리드 운명 스캐너 SaaS**입니다.

1. **🧬 사주(Saju — 타고난 본캐)**: 정밀 만세력(진태양시·절기·지장간·십성·신살)을 기반으로 태어날 때 부여받은 **선천적 기질(본캐 MBTI)**과 인생의 대운 타이밍을 계산합니다.
2. **🦊 관상(Gwansang — 얼굴에 드러난 기운)**: 정통 관상학 원전(『마의상법』 삼정·오관론)과 AI 비전(Vision) 분석을 결합하여 **2030 동물상 아키타입(여우상·늑대상·사슴상·토끼상 등 10종)**과 부족한 오행을 채우는 **개운(開運) 뷰티·퍼스널 컬러**를 처방합니다.
3. **🎭 MBTI(사회적 부캐)**: 현재 사회생활을 하며 만들어진 **후천적 성격(실제 MBTI)**과 **타고난 사주 본캐 사이의 갭(Gap)**을 분석하여, 남들에게는 밝아 보이지만 밤마다 찾아오는 공허함과 번아웃의 진짜 원인을 짚어주고 따뜻한 위로와 솔루션을 건넵니다.

또한, 1달 만에 100만 조회수와 폭발적인 서비스 유입을 달성할 수 있도록 **인스타그램 릴스 & 유튜브 쇼츠 전용 AI 훅·대본 자동 생성 스튜디오(`/admin/reels-generator`)**를 기본 내장하고 있습니다.

---

## 🏗️ 2. 시스템 아키텍처 (System Architecture)

```mermaid
flowchart TD
    subgraph ViralEngine["🎬 AI 숏폼 마케팅 자동화 스튜디오 (/admin/reels-generator)"]
        Hook15to5["⚡ 모드 1: 15-to-5 훅 & 30초 대본 생성기\n(15개 브레인스토밍 → 상위 5개 엄선 & Vrew/CapCut 테이블)"]
        Benchmark["🎬 모드 2: 떡상 쇼츠 벤치마킹 마스터\n(릴리스 AI 대본 4단계 해부 표 + 킬러 포인트 3가지)"]
        SkillBot["🤖 모드 3: 1분 대본 자동화 Skill 봇\n(MBTI·관상·팩폭 3요소 한 줄 입력 → 60초 풀 대본)"]
        ReelsAPI["POST /api/ai/reels-generator"]
    end

    subgraph CoreStudio["✨ 2030 사주 × 관상 × MBTI 트리플 스튜디오 (/persona)"]
        PersonaUI["/persona : 인터랙티브 페르소나 스튜디오\n(운명 도감 카드 / 본캐vs부캐 / AI 관상·개운뷰티 / 3중 궁합)"]
        FaceMbtiEngine["src/lib/face-mbti-engine.ts\n(선천 MBTI 역산 + 동물상 10종 + 삼정/오관 + 3중 궁합 엔진)"]
        PersonaAPI["POST /api/ai/persona-analyze\n(Gemini 3 Multimodal Vision + 통합 스토리텔링)"]
    end

    subgraph ManseAndSaaS["🧭 정통 만세력 & 파트너 B2B2C SaaS"]
        Manse["/manse : 정밀 만세력 계산기 (진태양시·대운·세운·지장간)"]
        ManseEngine["src/lib/manse-engine.ts (lunar-javascript 코어)"]
        Dashboard["/dashboard : 8대 통합 관리 파트너 워크스페이스"]
        Store["/s/[slug] : 상담가·크리에이터 전용 입점 스토어"]
        Report["/report/[id] : 100p급 고서(古書) 리포트 뷰어 & A4 PDF 인쇄"]
    end

    Hook15to5 --> ReelsAPI
    Benchmark --> ReelsAPI
    SkillBot --> ReelsAPI
    PersonaUI --> FaceMbtiEngine
    PersonaUI --> PersonaAPI
    PersonaUI --> Report
    Manse --> ManseEngine
    Manse --> PersonaUI
    Dashboard --> PersonaUI
    Dashboard --> Report
```

---

## ✨ 3. 핵심 기능 상세 (Key Features)

### ① 2030 『사주 × 관상 × MBTI』 트리플 스튜디오 (`/persona`)
- **사주 선천(本캐) MBTI 역산 알고리즘 (`deriveSajuInnateMbti`)**:
  - 4주 8자의 음양 비율, 오행 분포(목·화·토·금·수), 십성(비겁·식상·재성·관성·인성) 세력을 정밀 계산하여 타고난 선천 MBTI(`E/I`, `N/S`, `T/F`, `J/P` 퍼센티지 및 명리학적 근거)를 도출합니다.
- **본캐(사주) vs 부캐(실제 MBTI) 입체 갭 분석 (`analyzeMbtiGap`)**:
  - 예: *"사주 본캐는 야망 넘치는 `ENTJ`인데 사회생활 부캐는 평화주의 `INFP`로 살아가며 겪는 내면의 충돌과 멘탈 케어 처방전"* 제공
- **AI 동물상 관상 & 개운(開運) 뷰티 큐레이션 (`buildFaceReadingResult`)**:
  - 셀카 사진 업로드(Gemini 3 Multimodal Vision) 또는 5대 이목구비(눈매·눈썹·코·입꼬리·얼굴형) 선택을 통해 **10종 동물상 아키타입** 매칭
  - **삼정(초년·중년·말년운) 밸런스** 및 **오관(재물·관록·애정·건강) 점수** 산출
  - 사주 용신(부족한 오행)을 보완하는 **퍼스널 컬러, 메이크업 포인트, 헤어스타일, OOTD 아이템** 추천
- **썸/커플 3중 궁합 계산기 (`calculateTripleChemistry`)**:
  - `사주 오행·일간 궁합(40%)` + `얼굴 합·관상 조화(30%)` + `MBTI 케미(30%)`를 결합한 입체 궁합 리포트
- **원클릭 리포트 저장 & PDF 출력**:
  - 분석 결과를 즉시 파트너 SaaS 스토어에 저장하고 `/report/[id]` 고서 뷰어에서 열람 및 A4 PDF로 인쇄할 수 있습니다.

---

### ② 사관M 전용 숏폼(릴스/쇼츠) 훅 & 시나리오 생성기 (`/admin/reels-generator`)
> **디자인 테마**: 눈의 피로를 줄이고 몰입도를 극대화하는 사관M 전용 **`Mystic Dark`** 테마 (`#0F0F1A` 배경 / `#1A1A2E` 카드 / `#8B5CF6` 네온 퍼플 & `#F59E0B` 골드 포인트)

1. **⚡ 모드 1: 15-to-5 훅 & 30초 대본 생성기**
   - **5단 인터랙티브 폼**: 타겟/주제, 핵심 팩폭 키워드, 콘텐츠 카테고리 5종(`🦊 동물상xMBTI 팩폭`, `💰 재물·대운 타이밍`, `💔 연애·궁합 파국/찰떡`, `👁️ AI 관상 스캔 쇼맨십`, `😭 새벽 감성 위로·처방`), 도발 수위(`순한맛 🌿`, `중간맛 🔥`, `매운맛 🌶️`), 참고 스타일 8종 다중 선택
   - **15개 생성 후 상위 5개 엄선 (`15-to-5 Filtering`)**: AI가 내부적으로 15개의 첫 3초 훅을 브레인스토밍한 뒤 스크롤 정지율이 가장 높은 **Top 5 훅**만 엄선하여 출력합니다.
   - **30초 촬영/편집용 시나리오 테이블**: 각 훅을 펼치면 Vrew·CapCut 편집에 바로 쓸 수 있는 구간별 시간, AI 스캔 화면 연출, 내레이션 대사, 자막/효과음, 프로필 링크 CTA 테이블과 **[대본 복사하기 📋]** 버튼을 제공합니다.
2. **🎬 모드 2: 떡상 쇼츠 벤치마킹 마스터 (릴리스 AI 연동)**
   - 유튜브/인스타 인기 쇼츠에서 추출한 스크립트를 붙여넣으면 **① 4단계 구조 해부 표(`훅 Hook` · `전개` · `몰입/공감` · `콜투액션 CTA`)**, **② 떡상 이유 분석**, **③ 사관M 접목 킬러 포인트 3가지(`AI 얼굴 스캔` + `사주×MBTI 팩폭`)**, **④ 사관M 버전 30초 리메이크 대본**을 즉시 생성합니다.
3. **🤖 모드 3: 1분 대본 자동화 Skill 봇 (3요소 원샷)**
   - `"타겟: INFP, 관상: 토끼상, 팩폭: 혼자 있는 건 좋은데 외로운 건 싫어함"`처럼 **단 한 줄(또는 3가지 항목)**만 입력하면 **6단계 1분(60초) 풀 시나리오(어투 코칭 + 구어체 내레이션 + 화면·자막 연출 + 효과음/BGM 지시사항)**를 자동 생성합니다.
   - 제미나이(Gem)나 챗GPT(Custom Instruction)에 그대로 복사해 넣을 수 있는 **[복붙용 Skill 지시문 전체 복사 📋]** 기능을 함께 제공합니다.

---

### ③ 정밀 만세력 엔진 (`/manse`) & 파트너 B2B2C 대시보드 (`/dashboard`)
- **정밀 명리 계산 (`src/lib/manse-engine.ts`)**:
  - 출생지 경도 기반 진태양시 보정, 절기 기준 연주/월주 산출, 지장간(초기·중기·정기), 십성, 12운성, 12신살·길성(천을귀인·문창귀인·도화살·역마살·화개살·백호대살·괴강살 등), 대운·세운·월운 흐름 완벽 구현
- **파트너 통합 대시보드 (`/dashboard`)**:
  - 고객 명단 관리, 리포트 생성/열람, AI 상담 코파일럿, SNS 바이럴 마케팅 원고 생성기, 상담 예약 CRM, 스토어 브랜딩(`/s/[slug]`), 포인트/정산 관리 등 8대 모듈 탑재
- **무중단 하이브리드 폴백 아키텍처**:
  - 외부 API 키(`GEMINI_API_KEY`)나 DB 연결이 없는 로컬 데모 환경에서도 모든 AI 분석·대본 생성·리포트 열람이 100% 작동하도록 정밀 폴백(Fallback) 엔진과 로컬 스토리지 동기화가 기본 내장되어 있습니다.

---

## 🗺️ 4. 주요 페이지 라우트 안내 (Routes)

| 경로 (URL) | 페이지 명칭 | 핵심 기능 설명 |
| :--- | :--- | :--- |
| `/` | 루트 엔트리 | `/manse` 정밀 만세력 메인 화면으로 자동 연결 |
| **`/persona`** | **2030 트리플 페르소나 스튜디오** | **사주(본캐) × AI 동물상 관상 × MBTI(부캐) 통합 분석 및 3중 궁합 스튜디오** |
| **`/admin/reels-generator`** | **사관M 숏폼 훅 & 대본 스튜디오** | **15-to-5 훅 생성기 / 릴리스 AI 벤치마킹 마스터 / 1분 대본 자동화 Skill 봇** |
| `/manse` | 정통 고밀도 만세력 | 진태양시 보정 4주 8자 원국표, 대운·세운·월운, 오행 차트, Gemini 3 실시간 총평 |
| `/dashboard` | 파트너 SaaS 어드민 | 8대 통합 관리 워크스페이스 (고객 관리, 리포트 발행, 마케팅, 스토어 설정 등) |
| `/report/[id]` | 100p 고서 리포트 뷰어 | 목차 기반 심층 운세/페르소나 리포트 열람 및 A4 고해상도 PDF 인쇄 |
| `/s/[slug]` | 파트너 입점 스토어 | 상담가별 고유 URL 브랜딩 랜딩 페이지 및 실시간 상담 접수 폼 |
| `/caravan` | 브랜드 쇼케이스 | 에디토리얼 스타일 브랜드 스토리 및 제품 투어 쇼케이스 |
| `/login`, `/signup` | 인증 센터 | 파트너 로그인, 회원가입, 초기 무료 포인트 지급 온보딩(`/onboarding`) |

---

## 📂 5. 프로젝트 디렉토리 구조 (Folder Structure)

```text
SGM/
├── public/
│   └── manse/                        # 브랜드 로고 및 투어 미디어 에셋
├── src/
│   ├── app/
│   │   ├── admin/
│   │   │   └── reels-generator/      # ⚡ 사관M 릴스/쇼츠 훅·벤치마킹·Skill 봇 스튜디오 UI
│   │   ├── api/
│   │   │   ├── ai/
│   │   │   │   ├── generate-report/  # 심층 리포트 생성 API
│   │   │   │   ├── interpret/        # 만세력 실시간 AI 통변 API
│   │   │   │   ├── marketing/        # SNS 마케팅 원고 생성 API
│   │   │   │   ├── persona-analyze/  # 🦊 사주×관상(Vision)×MBTI 멀티모달 통합 분석 API
│   │   │   │   └── reels-generator/  # 🎬 15-to-5 훅·벤치마킹·1분 Skill 봇 생성 API
│   │   │   ├── manse/                # 만세력 원국 계산 및 트래킹 API
│   │   │   └── onboarding/           # 파트너 초기 포인트 지급 API
│   │   ├── caravan/                  # 브랜드 쇼케이스 페이지
│   │   ├── dashboard/                # 파트너 SaaS 8대 통합 대시보드
│   │   ├── manse/                    # 정밀 만세력 계산기 페이지
│   │   ├── persona/                  # ✨ 2030 사주×관상×MBTI 트리플 스튜디오 페이지
│   │   ├── report/[id]/              # 100p 고서 리포트 뷰어 & A4 PDF 인쇄 페이지
│   │   ├── s/[slug]/                 # 파트너별 전용 입점 스토어 페이지
│   │   └── (auth & legal pages)      # login, signup, onboarding, terms, privacy
│   ├── components/
│   │   └── manse/                    # 만세력 인터랙티브 원국표 및 입력 폼 컴포넌트
│   ├── lib/
│   │   ├── face-mbti-engine.ts       # 🧬 사주 선천 MBTI 역산 + 동물상 10종 + 삼정/오관 + 3중 궁합 엔진
│   │   ├── gemini-service.ts         # 🤖 Google Gemini 3 SDK (@google/genai) 통합 서비스 및 폴백 엔진
│   │   ├── manse-engine.ts           # 🧭 정통 만세력 4주 8자·지장간·대운·신살 계산 코어 엔진
│   │   └── store-data.ts             # 파트너 SaaS 상태 관리 및 시드(Mock) 데이터 스토어
│   └── types/
│       └── lunar-javascript.d.ts     # 천문/절기 라이브러리 타입 선언
├── supabase/
│   └── migrations/
│       └── 001_initial_schema.sql    # 🗄️ PostgreSQL 스키마 및 RLS(Row Level Security) 보안 정책
├── package.json
└── tsconfig.json
```

---

## ⚡ 6. 설치 및 실행 방법 (Getting Started)

### 1) 저장소 클론 및 패키지 설치

```bash
git clone https://github.com/ic4u2u/sgm.git
cd sgm
npm install
```

### 2) 환경변수 설정 (`.env.local`)

프로젝트 루트에 `.env.local` 파일을 생성하고 아래 환경변수를 설정합니다.
*(※ API 키를 설정하지 않아도 내장된 스마트 폴백 엔진으로 모든 UI와 시나리오 생성 기능을 즉시 테스트하실 수 있습니다.)*

```env
# Google Gemini 3 API Key (Google AI Studio에서 발급)
GEMINI_API_KEY=your_gemini_api_key_here

# 선택: 기본 Gemini 모델 지정 (기본값: gemini-3-flash-preview)
GEMINI_MODEL=gemini-3-flash-preview
GEMINI_PRO_MODEL=gemini-3-pro-preview

# 선택: Supabase 연동 시 설정
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 3) 로컬 개발 서버 실행

```bash
npm run dev
```

브라우저에서 아래 주소로 접속하여 각 스튜디오를 즉시 체험하실 수 있습니다:
- **정밀 만세력**: [http://localhost:3000/manse](http://localhost:3000/manse)
- **2030 사주×관상×MBTI 스튜디오**: [http://localhost:3000/persona](http://localhost:3000/persona)
- **사관M 릴스/쇼츠 훅 & 대본 생성기**: [http://localhost:3000/admin/reels-generator](http://localhost:3000/admin/reels-generator)
- **파트너 SaaS 대시보드**: [http://localhost:3000/dashboard](http://localhost:3000/dashboard)

### 4) 타입 검증 및 프로덕션 빌드 테스트

```bash
# TypeScript 컴파일 무결성 검사
npx tsc --noEmit

# 프로덕션 빌드 검증
npm run build
```

---

## 🛡️ 7. 데이터베이스 형상 관리 및 보안 (Database & Security)

- 모든 SQL 마이그레이션 파일은 `supabase/migrations/` 디렉토리에서 순번(`001_initial_schema.sql`)으로 관리됩니다.
- 모든 테이블(`profiles`, `stores`, `customers`, `reports`, `consultations`, `point_transactions`, `marketing_posts`)에는 **RLS(Row Level Security, 행 단위 보안)** 정책이 기본 적용되어 있어 파트너 간 데이터 격리를 보장합니다.
- 민감한 API Key(`.env`, `.env.local`)는 클라이언트 번들에 노출되지 않도록 Next.js 서버 라우트 핸들러(`src/app/api/**`) 내부에서만 안전하게 호출됩니다.

---

## 📄 라이선스 (License)

Copyright © **SagwanM (사관M 운명 연구소)**. All rights reserved.
