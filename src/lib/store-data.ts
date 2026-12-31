// 사주연구소(SajuLab) 파트너 SaaS 통합 데이터 스토어 (src/lib/store-data.ts)
// LocalStorage 영속성 + 풍부한 초기 프리셋 + Google Gemini 최신 모델(gemini-3-flash-preview / gemini-3-pro-preview) 기본 탑재

import { computeManseData, ManseRawData } from "@/lib/manse-engine";
import { ReportChapter, GeminiModelId } from "@/lib/gemini-service";

export interface MerchantProfile {
  id: string;
  merchantName: string;
  dhacleNickname: string;
  phone: string;
  email: string;
  slug: string;
  pointBalance: number;
  geminiApiKey: string;
  defaultGeminiModel: GeminiModelId;
  createdAt: string;
}

export interface PointTransactionItem {
  id: string;
  type: "GRANT" | "TOPUP" | "CONSUME" | "REFUND";
  amount: number;
  balanceAfter: number;
  note: string;
  createdAt: string;
}

export interface CustomerItem {
  id: string;
  name: string;
  phone: string;
  email: string;
  birthDate: string;
  birthTime: string;
  calendar: "solar" | "lunar" | "leap";
  gender: "male" | "female";
  memo: string;
  tags: string[];
  raw: ManseRawData;
  createdAt: string;
}

export interface PromptTemplateItem {
  id: string;
  category: string;
  name: string;
  systemPrompt: string;
  userPrompt: string;
  modelName: GeminiModelId;
  sortOrder: number;
}

export interface ProductItem {
  id: string;
  name: string;
  category: "comprehensive" | "yearly2026" | "compatibility" | "wealth" | "career" | "persona2030";
  priceKrw: number;
  pointCost: number;
  chapterCount: number;
  description: string;
  coverTheme: "royal-navy" | "oriental-gold" | "ink-crimson" | "jade-forest" | "atelier-obsidian";
  isActive: boolean;
}

export interface ReportItem {
  id: string;
  customerId: string;
  customerName: string;
  birthDate: string;
  birthTime: string;
  calendar: "solar" | "lunar" | "leap";
  gender: "male" | "female";
  raw: ManseRawData;
  partnerName?: string;
  partnerBirthDate?: string;
  partnerBirthTime?: string;
  partnerCalendar?: "solar" | "lunar" | "leap";
  partnerGender?: "male" | "female";
  partnerRaw?: ManseRawData | null;
  productId: string;
  productName: string;
  productCategory: string;
  coverTheme: "royal-navy" | "oriental-gold" | "ink-crimson" | "jade-forest" | "atelier-obsidian";
  modelUsed: string;
  status: "COMPLETED" | "GENERATING";
  chapters: ReportChapter[];
  counselorComment: string;
  createdAt: string;
}

export interface LandingSectionConfig {
  id: string;
  type:
    | "s-hero"
    | "s-pain"
    | "s-story"
    | "s-solution"
    | "s-benefit"
    | "s-reviews"
    | "s-authority"
    | "s-steps"
    | "s-faq"
    | "s-custom";
  title: string;
  enabled: boolean;
  headline: string;
  subheadline: string;
  items: Array<{ title: string; desc: string; badge?: string }>;
}

export interface LandingPageConfig {
  slug: string;
  title: string;
  subtitle: string;
  primaryColor: string;
  accentColor: string;
  ctaButtonText: string;
  floatingBarEnabled: boolean;
  floatingBarText: string;
  kakaoChannelUrl: string;
  instagramUrl: string;
  sections: LandingSectionConfig[];
}

export interface LandingSubmissionItem {
  id: string;
  slug: string;
  applicantName: string;
  applicantPhone: string;
  birthDate: string;
  birthTime: string;
  calendar: "solar" | "lunar" | "leap";
  gender: "male" | "female";
  productName: string;
  question: string;
  status: "NEW" | "IN_PROGRESS" | "DONE";
  createdAt: string;
}

export interface NotificationLogItem {
  id: string;
  channel: "ALIMTALK" | "SMS" | "EMAIL";
  recipientName: string;
  recipientContact: string;
  reportTitle: string;
  reportId: string;
  status: "SENT";
  sentAt: string;
}

const STORAGE_KEY = "sajulab_saas_store_v1";

export const DEFAULT_PROMPT_TEMPLATES: PromptTemplateItem[] = [
  {
    id: "tpl-1",
    category: "원국총론",
    name: "01. 사주 원국(原局) 총론 및 4기둥 핵심 구조",
    systemPrompt:
      "당신은 30년 경력의 정통 명리학 대가이자 현대 심리 상담 전문가입니다. Google Gemini 3의 심층 추론으로 내담자의 사주 원국 8글자의 짜임새를 품격 있게 분석하세요.",
    userPrompt:
      "내담자 {{이름}}님의 사주팔자 원국:\n{{사주팔자}}\n\n음양오행 분포:\n{{음양오행}}\n\n연주(초년·가문), 월주(사회·직업궁), 일주(본원·배우자궁), 시주(말년·자녀·미래비전)의 유기적 흐름을 3문단 이상으로 깊이 있게 해설해 주세요.",
    modelName: "gemini-3-flash-preview",
    sortOrder: 1,
  },
  {
    id: "tpl-2",
    category: "일주심리",
    name: "02. 일주(日柱) 심층 해부와 지장간 내면 심리",
    systemPrompt:
      "당신은 일주론과 지장간 심리 분석의 권위자입니다. 내담자가 읽자마자 소름 돋을 만큼 정확한 내면의 성향과 강점을 짚어주세요.",
    userPrompt:
      "{{이름}}님의 사주팔자:\n{{사주팔자}}\n\n일간과 일지의 관계, 지장간에 암장된 기운, 12운성을 바탕으로 겉으로 드러나는 사회적 페르소나와 무의식 속 진짜 욕망을 분석해 주세요.",
    modelName: "gemini-3-flash-preview",
    sortOrder: 2,
  },
  {
    id: "tpl-3",
    category: "용신개운",
    name: "03. 음양오행 밸런스 & 조후/억부 용신(用神) 개운법",
    systemPrompt:
      "당신은 조후용신과 억부용신을 통해 실제 삶의 환경을 개선하는 개운(開運) 컨설턴트입니다.",
    userPrompt:
      "{{이름}}님의 오행 분포: {{음양오행}}\n용신 분석: {{용신}}\n\n부족한 오행을 채우고 과한 기운을 설기하는 구체적인 라이프스타일, 공간 배치, 색채, 인간관계 개운법을 제시해 주세요.",
    modelName: "gemini-3-flash-preview",
    sortOrder: 3,
  },
  {
    id: "tpl-4",
    category: "재물자산",
    name: "04. 타고난 재물그릇과 평생 자산 증식 로드맵",
    systemPrompt:
      "당신은 명리학 기반 자산관리 및 비즈니스 어드바이저입니다.",
    userPrompt:
      "{{이름}}님의 사주 원국:\n{{사주팔자}}\n용신: {{용신}}\n대운: {{대운}}\n\n식상생재(食傷生財)와 관성·인성의 연결 고리를 분석하여 현금흐름 창출 방식, 부동산/문서운, 투자 시 주의점을 구체적으로 작성해 주세요.",
    modelName: "gemini-3-pro-preview",
    sortOrder: 4,
  },
  {
    id: "tpl-5",
    category: "직업사업",
    name: "05. 천직(天職)·커리어 적성 및 1인 기업/창업 성공 전략",
    systemPrompt:
      "당신은 커리어 코치이자 사주 명리 컨설턴트입니다.",
    userPrompt:
      "{{이름}}님의 월주(사회궁)와 십성 분포를 바탕으로 직장 조직 생활과 독립 사업/프리랜서 중 어디에 더 큰 발복이 있는지, 어떤 직무에서 대체 불가능한 성과를 내는지 분석해 주세요.\n{{사주팔자}}",
    modelName: "gemini-3-flash-preview",
    sortOrder: 5,
  },
  {
    id: "tpl-6",
    category: "연애배우자",
    name: "06. 연애·결혼 인연법과 나에게 복을 주는 배우자상",
    systemPrompt:
      "당신은 인연법과 궁합 상담의 베테랑 명리학자입니다.",
    userPrompt:
      "{{이름}}님의 일지 배우자궁과 관성/재성의 흐름을 분석하여, 끌리는 이성 스타일과 실제로 내 인생에 복을 가져다주는 진정한 배우자상, 그리고 좋은 인연이 들어오는 시기를 풀이해 주세요.\n{{사주팔자}}",
    modelName: "gemini-3-flash-preview",
    sortOrder: 6,
  },
  {
    id: "tpl-7",
    category: "신살형충",
    name: "07. 귀인(貴人) 신살과 형충회합(刑沖會合) 현대적 활용법",
    systemPrompt:
      "당신은 고전 신살론을 현대 비즈니스와 인간관계에 맞게 재해석하는 전문가입니다.",
    userPrompt:
      "{{이름}}님의 신살:\n{{신살}}\n\n형충회합:\n{{형충회합}}\n\n천을귀인, 도화살, 역마살, 화개살, 양인살 등 원국에 나타난 신살과 합·충·형 작용을 어떻게 나의 무기와 매력으로 승화시킬 수 있는지 해설해 주세요.",
    modelName: "gemini-3-flash-preview",
    sortOrder: 7,
  },
  {
    id: "tpl-8",
    category: "대운흐름",
    name: "08. 10년 대운(大運) 마스터 타임라인과 인생의 전성기",
    systemPrompt:
      "당신은 인생의 거시적 주기를 읽는 대운 분석 전문가입니다.",
    userPrompt:
      "{{이름}}님의 대운 흐름:\n{{대운}}\n용신: {{용신}}\n\n초년·청년·중년·말년으로 이어지는 대운의 계절 변화를 짚어주고, 인생 최대의 황금기가 언제인지, 대운 전환기에 무엇을 준비해야 하는지 분석해 주세요.",
    modelName: "gemini-3-pro-preview",
    sortOrder: 8,
  },
  {
    id: "tpl-9",
    category: "신년운세",
    name: "09. 2026 병오년(丙午年) 세운 & 12개월 월운 핵심 지침",
    systemPrompt:
      "당신은 2026 병오년 세운과 월운의 흐름을 족집게처럼 짚어내는 명리학자입니다.",
    userPrompt:
      "{{이름}}님의 사주 원국:\n{{사주팔자}}\n용신: {{용신}}\n\n2026년 병오년(丙午年)의 강렬한 화(火) 에너지가 {{이름}}님에게 미치는 영향(재물, 이직/사업, 연애, 문서 이동)과 상·하반기 핵심 행동 강령을 정리해 주세요.",
    modelName: "gemini-3-pro-preview",
    sortOrder: 9,
  },
  {
    id: "tpl-10",
    category: "궁합특화",
    name: "10. 2인 정밀 궁합 (성격·속궁합·재물 시너지·결혼 적기)",
    systemPrompt:
      "당신은 커플·부부·동업자 궁합을 전문으로 감명하는 수석 명리 상담사입니다.",
    userPrompt:
      "내담자 {{이름}}님의 사주:\n{{사주팔자}}\n음양오행: {{음양오행}}\n용신: {{용신}}\n\n두 사람의 일간 배합, 오행 상생 보완도, 일지 배우자궁의 합충, 갈등 해결 대화법 및 함께할 때 커지는 재물 시너지를 심층 분석해 주세요.",
    modelName: "gemini-3-pro-preview",
    sortOrder: 10,
  },
];

export const DEFAULT_PRODUCTS: ProductItem[] = [
  {
    id: "prod-persona-2030",
    name: "2030 사주 × 관상 × MBTI 트리플 페르소나 분석서",
    category: "persona2030",
    priceKrw: 29000,
    pointCost: 3500,
    chapterCount: 4,
    description:
      "정밀 만세력(선천 본캐) + AI 멀티모달 동물상 관상(삼정·오관·개운 뷰티) + 16유형 MBTI(사회적 부캐) 갭 분석 & 썸/커플 3중 궁합 리포트",
    coverTheme: "oriental-gold",
    isActive: true,
  },
  {
    id: "prod-comprehensive",
    name: "프리미엄 100p 종합 사주 마스터북",
    category: "comprehensive",
    priceKrw: 49000,
    pointCost: 5000,
    chapterCount: 10,
    description:
      "타고난 원국 총론부터 일주 심리, 용신 개운법, 평생 재물운, 천직, 배우자운, 대운·세운까지 총망라한 10챕터 정밀 분석서",
    coverTheme: "royal-navy",
    isActive: true,
  },
  {
    id: "prod-yearly2026",
    name: "2026 병오년(丙午年) 신년운세 & 월운 정밀 지침서",
    category: "yearly2026",
    priceKrw: 35000,
    pointCost: 4000,
    chapterCount: 10,
    description:
      "2026년 한 해의 총운, 재물 타이밍, 이직·승진·사업 확장 적기, 12개월 월별 길흉을 집중 분석하는 신년 비책",
    coverTheme: "ink-crimson",
    isActive: true,
  },
  {
    id: "prod-compatibility",
    name: "2인 정밀 프리미엄 궁합 & 인연 분석서",
    category: "compatibility",
    priceKrw: 55000,
    pointCost: 6000,
    chapterCount: 6,
    description:
      "연인·부부·비즈니스 파트너 두 사람의 일주 기질, 오행 보완도, 속궁합, 갈등 해소법과 결혼·동업 적기를 밝히는 궁합 리포트",
    coverTheme: "oriental-gold",
    isActive: true,
  },
  {
    id: "prod-wealth",
    name: "타고난 재물그릇 & 평생 부자 대운 설계서",
    category: "wealth",
    priceKrw: 39000,
    pointCost: 4500,
    chapterCount: 10,
    description:
      "내 사주의 식상생재 구조, 현금흐름 vs 부동산 문서운, 대운별 자산 증식 타이밍을 집중 해부하는 재테크 특화 리포트",
    coverTheme: "jade-forest",
    isActive: true,
  },
];

export const DEFAULT_LANDING_CONFIG: LandingPageConfig = {
  slug: "cheongdam-saju",
  title: "청담 사주연구소 — 당신의 운명을 바꾸는 100페이지 명리 보고서",
  subtitle: "단 한 번의 분석으로 평생 소장하는 나만의 인생 나침반",
  primaryColor: "#1c1917",
  accentColor: "#b8372a",
  ctaButtonText: "내 사주 정밀 분석 신청하기",
  floatingBarEnabled: true,
  floatingBarText: "🔥 현재 2026 병오년 신년운세 & 100p 종합사주 우선 발송 접수 중",
  kakaoChannelUrl: "https://pf.kakao.com",
  instagramUrl: "https://instagram.com",
  sections: [
    {
      id: "sec-1",
      type: "s-hero",
      title: "히어로 메인 배너",
      enabled: true,
      headline: "왜 남들처럼 열심히 살아도 늘 같은 자리에서 맴돌까요?",
      subheadline:
        "내 사주 원국의 '용신(나를 돕는 오행)'과 '대운의 계절'을 알면, 인생의 브레이크가 풀리고 가장 빠른 지름길이 열립니다.",
      items: [
        { title: "누적 감명 3,800건 돌파", desc: "재구매율 94.2%의 검증된 명리 리포트", badge: "검증 완료" },
        { title: "100페이지 분량 PDF 영구 소장", desc: "전화 상담처럼 휘발되지 않는 평생 지침서", badge: "소장용" },
      ],
    },
    {
      id: "sec-2",
      type: "s-pain",
      title: "고객 공감 (Pain Point)",
      enabled: true,
      headline: "혹시 지금 이런 고민으로 밤잠을 설치고 계신가요?",
      subheadline: "인생의 중요한 갈림길에서는 막연한 위로보다 정확한 타이밍과 방향이 필요합니다.",
      items: [
        { title: "이직 vs 퇴사 vs 내 사업", desc: "지금 움직여야 할지, 아니면 조금 더 버텨야 할지 결정하기 어려운 분" },
        { title: "반복되는 연애 패턴과 결혼 시기", desc: "나에게 진짜 복을 주는 배우자상과 결혼 적기가 궁금한 분" },
        { title: "돈이 모이지 않는 재물 흐름", desc: "내 사주에 맞는 투자 방식(현금흐름 vs 문서자산)을 찾고 싶은 분" },
      ],
    },
    {
      id: "sec-3",
      type: "s-story",
      title: "상담가 스토리",
      enabled: true,
      headline: "단순한 길흉화복 예언이 아닌, '실행 가능한 운명 전략서'를 만듭니다",
      subheadline:
        "정통 자평명리학 원전 이론과 최신 Google Gemini 3 심층 추론, 그리고 수석 상담가의 정밀 검수를 결합했습니다.",
      items: [
        { title: "정밀 만세력 100% 기반", desc: "절기·진태양시(-30분)·지장간·12운성·신살을 오차 없이 반영" },
        { title: "1:1 맞춤형 코멘트 수록", desc: "내담자가 남겨주신 핵심 고민에 대해 상담가가 직접 해답을 수록" },
      ],
    },
    {
      id: "sec-4",
      type: "s-solution",
      title: "리포트 구성 소개",
      enabled: true,
      headline: "총 10개 챕터, 당신의 삶을 낱낱이 해부하는 마스터북",
      subheadline: "스마트폰 웹 뷰어와 고화질 인쇄용 PDF로 동시에 받아보실 수 있습니다.",
      items: [
        { title: "Ch 1~3. 원국 총론 · 일주 심리 · 용신 개운법", desc: "내가 어떤 사람인지, 어떤 기운을 가까이해야 운이 트이는지 명쾌하게 정의" },
        { title: "Ch 4~6. 재물그릇 · 천직 커리어 · 배우자 인연법", desc: "돈이 모이는 길목, 나에게 맞는 업(業), 평생 함께할 인연의 조건" },
        { title: "Ch 7~10. 귀인 신살 · 10년 대운 · 2026 세운 · 건강 개운", desc: "앞으로 다가올 10년 대운 타임라인과 올해 월별 세부 행동 지침" },
      ],
    },
    {
      id: "sec-5",
      type: "s-reviews",
      title: "실제 내담자 후기",
      enabled: true,
      headline: "\"진작 이 분석서를 읽었더라면 수천만 원의 시행착오를 아꼈을 텐데요\"",
      subheadline: "분석서를 받아보신 내담자분들이 직접 남겨주신 실제 후기입니다.",
      items: [
        {
          title: "이직 타이밍을 정확히 잡았습니다 (34세 직장인 김OO님)",
          desc: "\"상반기에는 문서를 잡지 말고 9월 절기 이후에 움직이라는 조언대로 준비해서 원하던 기업으로 연봉을 높여 이직했습니다!\"",
          badge: "★★★★★",
        },
        {
          title: "남편과의 갈등 원인을 단번에 이해했어요 (39세 사업가 박OO님)",
          desc: "\"2인 궁합 리포트에서 서로의 일지 충 작용과 대화법을 읽고 나서 부부 사이가 거짓말처럼 편안해졌습니다.\"",
          badge: "★★★★★",
        },
        {
          title: "1인 창업 방향성에 확신이 생겼습니다 (29세 프리랜서 최OO님)",
          desc: "\"식상생재 구조라 내 이름과 콘텐츠를 걸어야 돈이 모인다는 분석을 보고 시작한 채널이 첫 달부터 매출을 냈습니다.\"",
          badge: "★★★★★",
        },
      ],
    },
    {
      id: "sec-6",
      type: "s-steps",
      title: "신청 및 발송 절차",
      enabled: true,
      headline: "신청부터 리포트 열람까지 단 3단계로 간편하게",
      subheadline: "작성해주신 생년월일시와 고민 내용을 바탕으로 정밀 분석 후 발송됩니다.",
      items: [
        { title: "STEP 1. 생년월일시 & 핵심 고민 접수", desc: "하단 신청하기 버튼을 눌러 양력/음력 생년월일시와 궁금한 점을 남겨주세요." },
        { title: "STEP 2. 정밀 만세력 연산 & Gemini 3 심층 감명", desc: "원국 8글자·대운·세운 계산 후 수석 상담가가 10챕터 리포트를 완성합니다." },
        { title: "STEP 3. 전용 웹 리포트 링크 & PDF 발송", desc: "카카오 알림톡/문자 및 이메일로 언제든 열람·인쇄 가능한 전용 리포트가 도착합니다." },
      ],
    },
    {
      id: "sec-7",
      type: "s-faq",
      title: "자주 묻는 질문 (FAQ)",
      enabled: true,
      headline: "신청 전 궁금하신 점을 확인하세요",
      subheadline: "가장 많이 물어보시는 질문들을 정리했습니다.",
      items: [
        {
          title: "Q. 태어난 시간을 정확히 모르면 분석이 불가능한가요?",
          desc: "A. 태어난 시간을 모르셔도 년주·월주·일주 6글자(75% 비중)는 완벽하게 산출되며, 시간 미상 기준 보정 분석으로 정확도 높게 감명해 드립니다.",
        },
        {
          title: "Q. 리포트는 어떻게 받아보나요?",
          desc: "A. 신청 시 입력하신 연락처와 이메일로 전용 웹 뷰어 링크가 발송되며, 뷰어 내에서 버튼 하나로 A4 고화질 PDF 저장 및 인쇄가 가능합니다.",
        },
      ],
    },
  ],
};

export interface SaasStoreState {
  merchant: MerchantProfile;
  pointTransactions: PointTransactionItem[];
  customers: CustomerItem[];
  promptTemplates: PromptTemplateItem[];
  products: ProductItem[];
  reports: ReportItem[];
  landingConfig: LandingPageConfig;
  submissions: LandingSubmissionItem[];
  notificationLogs: NotificationLogItem[];
}

function buildInitialStore(): SaasStoreState {
  const c1Raw = computeManseData({
    birthDate: "1992-05-14",
    birthTime: "10:30",
    calendar: "solar",
    gender: "female",
  });
  const c2Raw = computeManseData({
    birthDate: "1988-11-23",
    birthTime: "14:20",
    calendar: "solar",
    gender: "male",
  });
  const c3Raw = computeManseData({
    birthDate: "1995-08-03",
    birthTime: "19:45",
    calendar: "solar",
    gender: "female",
  });

  const sampleChapters: ReportChapter[] = [
    {
      chapterNumber: 1,
      title: "제1장. 사주 원국(原局) 총론과 타고난 삶의 설계도",
      subtitle: "4주 8자의 기둥 구조와 내면의 핵심 에너지",
      content:
        "김지현님의 사주 원국은 초년과 가문의 뿌리를 상징하는 연주에서부터 사회적 성취를 관장하는 월주, 본원의 중심축인 일주, 그리고 미래 비전과 말년의 결실을 뜻하는 시주까지 네 기둥이 탄탄한 짜임새를 이루고 있습니다.\n\n특히 사회적 활동 무대를 뜻하는 월주의 기운이 일간을 힘 있게 뒷받침하여, 어떤 조직이나 시장에 들어가더라도 본인만의 고유한 영역과 전문성을 빠르게 구축하는 저력을 지니고 있습니다.\n\n초년의 다양한 경험과 탐색기를 거쳐 30대 중반 이후부터는 본인의 이름이나 전문 타이틀을 전면에 내세울 때 명예와 실질적인 재물이 함께 따라오는 대기만성형 명조입니다.",
    },
    {
      chapterNumber: 2,
      title: "제2장. 일주(日柱) 심층 해부와 진짜 나의 모습",
      subtitle: "타인이 보는 페르소나와 무의식 속 본성",
      content:
        "일주는 나라는 사람의 영혼과 배우자궁을 동시에 상징하는 가장 중요한 기둥입니다. 김지현님은 대외적으로는 온화하고 합리적이며 타인의 입장을 세심하게 배려하는 세련된 인상을 줍니다.\n\n그러나 일지 지장간 속에 암장된 에너지를 살펴보면, 한 번 마음먹은 목표는 끝까지 완수해 내는 단단한 자존감과 프로페셔널한 승부욕이 내재되어 있습니다.\n\n누군가의 지시를 수동적으로 따르기보다 스스로 판을 기획하고 주도권을 쥐었을 때 내면의 잠재력이 200% 발휘되는 전형적인 리더·전문가형 기질입니다.",
    },
    {
      chapterNumber: 3,
      title: "제3장. 음양오행(陰陽五行) 분포와 용신(用神) 개운 비책",
      subtitle: "내 삶을 도약시키는 행운의 오행과 피해야 할 기운",
      content:
        "사주 8글자의 오행 분포와 기후적 조후(調候)를 종합할 때, 김지현님의 삶을 가장 빠르게 도약시키는 핵심 용신(用神)과 희신(喜神) 에너지를 일상과 비즈니스에 적극적으로 배치해야 합니다.\n\n중요한 계약이나 이직, 사업 확장, 이사 등을 결정할 때는 용신 기운이 들어오는 시기를 최우선으로 활용하시고, 과열되기 쉬운 기신(忌神)의 시기에는 문서 검토와 컨디션 관리에 집중하는 완급 조절이 필요합니다.\n\n업무 공간을 채광이 밝고 정돈된 상태로 유지하며, 본인의 실행력을 지지해 주는 귀인과의 교류를 넓히는 것이 최고의 개운법입니다.",
    },
    {
      chapterNumber: 4,
      title: "제4장. 타고난 재물그릇의 크기와 평생 자산 증식 전략",
      subtitle: "정재·편재의 흐름과 돈이 모이는 결정적 메커니즘",
      content:
        "김지현님의 재물운은 본인의 아이디어, 기획력, 언변, 전문 기술(식상)이 자연스럽게 결과물과 현금흐름(재성)으로 이어지는 '식상생재(食傷生財)'의 길목이 열려 있습니다.\n\n단기적인 투기나 요행보다는 본인의 전문성을 시스템화하거나 브랜드화했을 때 재물의 그릇이 비약적으로 커집니다. 특히 현금 흐름이 일정 수준 모였을 때 이를 우량 문서 자산(부동산, 지적재산권, 장기 우량 자산)으로 묶어두는 전략이 평생 부를 지키는 핵심 열쇠입니다.",
    },
    {
      chapterNumber: 5,
      title: "제5장. 천직(天職)·커리어 적성과 비즈니스 성공 방정식",
      subtitle: "관성과 인성으로 본 조직 생활 vs 독립 사업 유불리",
      content:
        "월주 사회궁의 십성 배치를 보면 교육, 컨설팅, 브랜딩, 마케팅, IT·AI 활용 전문직, 혹은 사람들의 문제를 명쾌하게 해결해 주는 카운슬링 분야에서 탁월한 두각을 나타냅니다.\n\n직장 생활을 하더라도 자신만의 사이드 프로젝트나 퍼스널 브랜딩을 병행하는 것이 매우 유리하며, 향후 독립적인 1인 기업이나 대표자로서의 길을 걸을 때 사회적 명망과 고수익을 동시에 거머쥐게 됩니다.",
    },
    {
      chapterNumber: 6,
      title: "제6장. 연애·결혼 인연법과 나에게 복을 주는 배우자상",
      subtitle: "일지 배우자궁 분석과 좋은 인연을 만나는 시기",
      content:
        "일지 배우자궁에 자리한 기운을 보면, 김지현님은 외적인 조건뿐만 아니라 '대화의 밀도'와 '미래 지향적인 가치관'이 통하는 상대에게 깊은 끌림을 느낍니다.\n\n나에게 진정한 복을 가져다주는 배우자는 나의 커리어와 독립적인 영역을 존중해 주면서도, 정서적 안정감과 현실적인 경제 관념을 고루 갖춘 성숙한 파트너입니다.",
    },
    {
      chapterNumber: 7,
      title: "제7장. 귀인(貴人) 신살과 주의해야 할 형충회합(刑沖會合)",
      subtitle: "내 사주의 천을귀인·도화·역마·화개 활용법",
      content:
        "원국에 자리한 천을귀인(天乙貴人)은 결정적인 위기나 전환점마다 나를 돕는 조력자와 좋은 스승, 품격 있는 고객을 끌어당기는 최고의 길신입니다.\n\n또한 대중의 시선을 모으는 도화의 매력과 활동 무대를 넓히는 역마의 기운을 온라인 플랫폼, SNS 마케팅, 대외 강연 및 콘텐츠 활동으로 풀어나가면 큰 사회적 파급력을 발휘합니다.",
    },
    {
      chapterNumber: 8,
      title: "제8장. 10년 대운(大運) 마스터 타임라인",
      subtitle: "인생의 계절 변화와 대운 전환기 핵심 대비책",
      content:
        "10년마다 바뀌는 대운의 흐름을 살펴보면, 지난 대운이 자신의 적성을 탐색하고 내공을 다지는 준비의 계절이었다면, 현재 진입한 대운부터는 그동안 쌓아온 실력이 세상의 인정을 받고 실질적인 자산으로 치환되는 수확의 계절입니다.\n\n대운이 교차하는 시기에는 주변 인간관계와 업무 환경이 자연스럽게 재편되므로, 지나간 인연에 연연하기보다 새롭게 열리는 무대에 과감히 올라타는 결단력이 필요합니다.",
    },
    {
      chapterNumber: 9,
      title: "제9장. 2026 병오년(丙午年) 세운 & 12개월 월운 정밀 지침",
      subtitle: "올해 반드시 잡아야 할 기회와 월별 행동 강령",
      content:
        "2026년 병오년(丙午年)은 하늘과 땅에 모두 불(火)의 에너지가 타오르는 역동적인 해입니다. 김지현님에게는 숨어 있던 재능과 노력이 세상에 환하게 드러나고, 새로운 수익 파이프라인이나 계약 문서가 성사되는 기회의 해입니다.\n\n상반기(2~6월)에는 적극적인 대외 홍보와 신규 프로젝트 런칭에 힘을 쏟으시고, 하반기(8~12월)에는 늘어난 수익을 안정적인 자산으로 정착시키는 데 집중하시기 바랍니다.",
    },
    {
      chapterNumber: 10,
      title: "제10장. 체질별 건강 관리와 일상 속 맞춤 개운 루틴",
      subtitle: "오행 건강법·행운의 컬러·방위·라이프스타일 처방",
      content:
        "열정적으로 몰입할 때 신경계와 순환계의 피로가 누적될 수 있으므로, 하루 20분 이상의 산책과 충분한 수분 섭취, 그리고 숙면 루틴을 지키는 것이 운의 에너지를 맑게 유지하는 비결입니다.\n\n김지현님은 타고난 사주 원국의 잠재력이 매우 훌륭한 분입니다. 이 분석서에 담긴 용신과 대운의 나침반을 믿고 한 걸음씩 나아가신다면, 원하는 부와 명예를 반드시 이루실 것입니다.",
    },
  ];

  return {
    merchant: {
      id: "m-default-001",
      merchantName: "청담 사주연구소",
      dhacleNickname: "청담카라반마스터",
      phone: "010-8888-9999",
      email: "master@sajulab.kr",
      slug: "cheongdam-saju",
      pointBalance: 295000,
      geminiApiKey: "",
      defaultGeminiModel: "gemini-3-flash-preview",
      createdAt: "2026-10-01T09:00:00.000Z",
    },
    pointTransactions: [
      {
        id: "pt-1",
        type: "GRANT",
        amount: 300000,
        balanceAfter: 300000,
        note: "가맹점 초기 가입 축하 포인트 (300,000 P)",
        createdAt: "2026-10-01T09:00:00.000Z",
      },
      {
        id: "pt-2",
        type: "CONSUME",
        amount: -5000,
        balanceAfter: 295000,
        note: "김지현님 '프리미엄 100p 종합 사주 마스터북' Gemini 3 리포트 생성",
        createdAt: "2026-10-26T14:20:00.000Z",
      },
    ],
    customers: [
      {
        id: "cust-1",
        name: "김지현",
        phone: "010-2345-6789",
        email: "jihyun.kim@example.com",
        birthDate: "1992-05-14",
        birthTime: "10:30",
        calendar: "solar",
        gender: "female",
        memo: "올해 하반기 1인 브랜드 창업 및 이직 시기 집중 문의 (본캐 ENFJ / 부캐 ENFP)",
        tags: ["VIP", "ENFP · 여우상", "종합사주", "창업운"],
        raw: c1Raw,
        createdAt: "2026-10-25T11:00:00.000Z",
      },
      {
        id: "cust-2",
        name: "박준혁",
        phone: "010-9876-5432",
        email: "junhyuk.park@example.com",
        birthDate: "1988-11-23",
        birthTime: "14:20",
        calendar: "solar",
        gender: "male",
        memo: "2026년 부동산 매수 타이밍 및 법인 확장 운세 (본캐 ENTJ / 늑대상)",
        tags: ["ENTJ · 늑대상", "재물운", "신년운세"],
        raw: c2Raw,
        createdAt: "2026-10-26T09:30:00.000Z",
      },
      {
        id: "cust-3",
        name: "이서연",
        phone: "010-5555-7777",
        email: "seoyeon.lee@example.com",
        birthDate: "1995-08-03",
        birthTime: "19:45",
        calendar: "solar",
        gender: "female",
        memo: "결혼 전제 남자친구(1993-02-19)와의 2인 정밀 궁합 신청 (INFJ · 사슴상)",
        tags: ["INFJ · 사슴상", "2인궁합", "결혼운"],
        raw: c3Raw,
        createdAt: "2026-10-26T15:10:00.000Z",
      },
    ],
    promptTemplates: DEFAULT_PROMPT_TEMPLATES,
    products: DEFAULT_PRODUCTS,
    reports: [
      {
        id: "rep-sample-001",
        customerId: "cust-1",
        customerName: "김지현",
        birthDate: "1992-05-14",
        birthTime: "10:30",
        calendar: "solar",
        gender: "female",
        raw: c1Raw,
        productId: "prod-comprehensive",
        productName: "프리미엄 100p 종합 사주 마스터북",
        productCategory: "comprehensive",
        coverTheme: "royal-navy",
        modelUsed: "gemini-3-flash-preview",
        status: "COMPLETED",
        chapters: sampleChapters,
        counselorComment:
          "김지현님, 문의주신 1인 브랜드 창업은 올해 하반기(양력 9월 절기 이후)부터 문서운과 식상생재의 흐름이 매우 강하게 들어옵니다. 초반부터 고정비를 크게 쓰기보다 온라인 콘텐츠와 퍼스널 브랜딩으로 시작하시면 기대 이상의 빠른 수익화를 경험하실 수 있습니다.",
        createdAt: "2026-10-26T14:20:00.000Z",
      },
    ],
    landingConfig: DEFAULT_LANDING_CONFIG,
    submissions: [
      {
        id: "sub-1",
        slug: "cheongdam-saju",
        applicantName: "최유나",
        applicantPhone: "010-3344-5566",
        birthDate: "1994-03-21",
        birthTime: "08:15",
        calendar: "solar",
        gender: "female",
        productName: "프리미엄 100p 종합 사주 마스터북",
        question: "올해 이직운과 내년에 결혼할 수 있을지 배우자운이 가장 궁금합니다!",
        status: "NEW",
        createdAt: "2026-10-27T01:15:00.000Z",
      },
    ],
    notificationLogs: [
      {
        id: "noti-1",
        channel: "ALIMTALK",
        recipientName: "김지현",
        recipientContact: "010-2345-6789",
        reportTitle: "프리미엄 100p 종합 사주 마스터북",
        reportId: "rep-sample-001",
        status: "SENT",
        sentAt: "2026-10-26T14:25:00.000Z",
      },
    ],
  };
}

export function loadSaasStore(): SaasStoreState {
  if (typeof window === "undefined") {
    return buildInitialStore();
  }
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) {
      const initial = buildInitialStore();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
      return initial;
    }
    const parsed = JSON.parse(saved) as Partial<SaasStoreState>;
    const fallback = buildInitialStore();
    return {
      merchant: { ...fallback.merchant, ...(parsed.merchant || {}) },
      pointTransactions: parsed.pointTransactions || fallback.pointTransactions,
      customers: parsed.customers || fallback.customers,
      promptTemplates: parsed.promptTemplates || fallback.promptTemplates,
      products: parsed.products || fallback.products,
      reports: parsed.reports || fallback.reports,
      landingConfig: parsed.landingConfig || fallback.landingConfig,
      submissions: parsed.submissions || fallback.submissions,
      notificationLogs: parsed.notificationLogs || fallback.notificationLogs,
    };
  } catch {
    return buildInitialStore();
  }
}

export function saveSaasStore(state: SaasStoreState): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    if (state.merchant.geminiApiKey !== undefined) {
      localStorage.setItem("sajulab_gemini_api_key", state.merchant.geminiApiKey);
    }
  } catch (err) {
    console.error("스토어 저장 실패:", err);
  }
}
