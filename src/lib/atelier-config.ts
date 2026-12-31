// src/lib/atelier-config.ts
// 사관M Atelier (SGM Private Atelier) — 초프리미엄 하이티켓 포지셔닝 & 하이브리드 보안 라우터 설정

import { FaceFeatureInput, MbtiType, PersonaTripleAnalysis } from "@/lib/face-mbti-engine";

export interface AtelierTier {
  id: "screening" | "dossier" | "executive" | "concierge";
  code: string;
  name: string;
  subtitle: string;
  priceLabel: string;
  priceValue: number;
  billingCycle: string;
  target: string;
  turnaround: string;
  badge?: string;
  deliverables: string[];
  stackNote: string;
}

export const ATELIER_TIERS: AtelierTier[] = [
  {
    id: "screening",
    code: "TIER 00",
    name: "Private Screening",
    subtitle: "3축 정체성 정합성 프리뷰",
    priceLabel: "₩49,000",
    priceValue: 49000,
    billingCycle: "1회 · 선별제",
    target: "사관M Atelier를 처음 경험하는 2030",
    turnaround: "24시간 이내",
    deliverables: [
      "사주 본캐 vs 현실 MBTI 정합성 진단 스코어",
      "관상 삼정·오관 핵심 인상 아우라 요약",
      "부족 오행(용신) 기반 퍼스널 컬러 1줄 처방",
      "상위 티어 전환 시 ₩49,000 전액 크레딧 차감",
    ],
    stackNote: "ZERA Pico(익명화) + Gemini Flash(초안) · 원가 ~300원",
  },
  {
    id: "dossier",
    code: "TIER 01",
    name: "Signature Dossier",
    subtitle: "개인 맞춤형 100p 인생 전략 북",
    priceLabel: "₩290,000",
    priceValue: 290000,
    billingCycle: "1회 · 마스터 감수",
    target: "이직·독립·브랜딩 전환기의 2030 전문직/크리에이터",
    turnaround: "영업일 2~3일",
    badge: "SIGNATURE",
    deliverables: [
      "정밀 만세력(진태양시·지장간·대운·세운) 10년 전략 지도",
      "관상(인상 아키텍처) + 개운 스타일링·퍼스널 이미지 보드",
      "본캐(선천 사주) × 부캐(MBTI) 내면 충돌 및 멘탈 처방전",
      "12개월 의사결정 타이밍 캘린더 & A4 인쇄용 디지털 북",
    ],
    stackNote: "AKAR 격리 금고 + Gemini Pro(고급 집필) + OPCT 모바일 검수",
  },
  {
    id: "executive",
    code: "TIER 02",
    name: "Executive & Couple Architecture",
    subtitle: "창업가 전략 · VIP 커플 3중 궁합",
    priceLabel: "₩790,000",
    priceValue: 790000,
    billingCycle: "1회 · 1:1 세션 포함",
    target: "창업가·고소득 전문직·결혼 준비 VIP 커플",
    turnaround: "영업일 3~5일",
    deliverables: [
      "Signature Dossier 전체 + 1:1 프라이빗 세션 60분",
      "사주(40%) × 관상(30%) × MBTI(30%) 3중 궁합/파트너십 진단",
      "투자·계약·런칭·결혼 등 핵심 일정별 최적 타이밍 리포트",
      "세션 녹취 요약 & 실행 로드맵(AKAR 장기 기억 등록)",
    ],
    stackNote: "사무실 PC 지휘 + 집 PC AKAR 금고 + ELDO 프라이빗 전달",
  },
  {
    id: "concierge",
    code: "TIER 03",
    name: "Private Concierge Retainer",
    subtitle: "연간 전속 라이프·커리어 어드바이저",
    priceLabel: "₩190,000",
    priceValue: 190000,
    billingCycle: "월 구독 · 분기 단위",
    target: "지속적인 의사결정 파트너가 필요한 VIP 고객",
    turnaround: "매월 1일 자동 브리핑",
    badge: "MEMBERSHIP",
    deliverables: [
      "VIP 전용 AKAR 격리 기억 룸 (과거 고민·결정 누적 학습)",
      "매월 초 월운 × 컨디션 기반 『이달의 전략 브리핑 1장』",
      "중요 미팅·계약·소개팅 전 우선 타이밍 Q&A (월 4회)",
      "분기별 이미지·스타일링 미세 조정 가이드",
    ],
    stackNote: "OPCT 월간 루틴 + AKAR 새벽 03:30 AutoDream 기억 강화",
  },
];

export interface AtelierPreset {
  id: string;
  label: string;
  role: string;
  name: string;
  birthDate: string;
  birthTime: string;
  calendar: "solar" | "lunar" | "leap";
  gender: "female" | "male";
  actualMbti: MbtiType;
  concern: string;
  faceFeatures: FaceFeatureInput;
}

export const ATELIER_PRESETS: AtelierPreset[] = [
  {
    id: "founder",
    label: "1인 창업가 · 브랜드 디렉터",
    role: "Founder · 30대 초반",
    name: "서연우",
    birthDate: "1995-09-12",
    birthTime: "10:20",
    calendar: "solar",
    gender: "female",
    actualMbti: "ENTJ",
    concern: "하반기 신규 브랜드 런칭 타이밍과 공동창업자 파트너십 방향을 결정하고 싶습니다.",
    faceFeatures: {
      faceShape: "oval",
      eyeType: "long_slanted",
      noseType: "high_straight",
      mouthType: "neat_defined",
      browType: "straight_clean",
    },
  },
  {
    id: "pivot",
    label: "외국계 직장인 · 커리어 피벗",
    role: "Senior PM · 20대 후반",
    name: "강지훈",
    birthDate: "1997-04-03",
    birthTime: "19:45",
    calendar: "solar",
    gender: "male",
    actualMbti: "INTJ",
    concern: "대기업 이직과 독립 컨설팅 사이에서 내년 상반기에 어느 쪽이 유리한지 고민 중입니다.",
    faceFeatures: {
      faceShape: "slender",
      eyeType: "deep_calm",
      noseType: "noble_aquiline",
      mouthType: "neat_defined",
      browType: "bold_dark",
    },
  },
  {
    id: "couple",
    label: "VIP 커플 · 결혼 준비",
    role: "Architect · 30대 초반",
    name: "윤서하",
    birthDate: "1994-12-28",
    birthTime: "07:15",
    calendar: "solar",
    gender: "female",
    actualMbti: "INFJ",
    concern: "올해 말 결혼 일정의 조화와 두 사람의 재무·생활 스타일 균형점을 설계하고 싶습니다.",
    faceFeatures: {
      faceShape: "heart",
      eyeType: "clear_big",
      noseType: "round_fleshy",
      mouthType: "upward_corners",
      browType: "soft_arch",
    },
  },
];

export interface AnonymizedCloudPayload {
  clientToken: string;
  genderLabel: string;
  pillarsText: string;
  dayMaster: string;
  dominantElement: string;
  lackingElement: string;
  yongsin: string;
  innateMbti: MbtiType;
  actualMbti: MbtiType;
  syncRate: number;
  animalType: string;
  scores: {
    overall: number;
    charm: number;
    wealth: number;
    career: number;
  };
  concernCategory: string;
  strippedFields: string[];
}

/**
 * 로컬 보안 경계(ZERA Pico + AKAR) 역할 시뮬레이터:
 * 실명·생년월일·출생시간·얼굴 사진 원본을 클라우드 LLM 호출 전 제거하고
 * 해석에 필요한 익명화된 구조적 특성(토큰)만 반환합니다.
 */
export function anonymizeForCloudAI(
  analysis: PersonaTripleAnalysis,
  concernText: string,
  clientCode = "CLIENT-ATELIER-01"
): AnonymizedCloudPayload {
  const safeConcern = concernText
    .replace(/[가-힣]{2,4}(?=\s*(님|대표|팀장|선생|씨))/g, "[인물]")
    .replace(/01[0-9]-?\d{3,4}-?\d{4}/g, "[연락처]")
    .replace(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g, "[이메일]");

  return {
    clientToken: clientCode,
    genderLabel: analysis.profile.gender === "female" ? "여성" : "남성",
    pillarsText: analysis.sajuSummary.pillarsText,
    dayMaster: `${analysis.sajuSummary.dayPillar} (${analysis.sajuSummary.dayMasterName})`,
    dominantElement: analysis.sajuSummary.dominantElement,
    lackingElement: analysis.sajuSummary.lackingElement,
    yongsin: analysis.sajuSummary.yongsin,
    innateMbti: analysis.innateMbti.type,
    actualMbti: analysis.mbtiGap.actualMbti,
    syncRate: analysis.mbtiGap.syncRate,
    animalType: analysis.faceReading.animalType,
    scores: {
      overall: analysis.faceReading.overallScore,
      charm: analysis.faceReading.charmIndex,
      wealth: analysis.faceReading.wealthIndex,
      career: analysis.faceReading.careerIndex,
    },
    concernCategory: safeConcern.slice(0, 120) || "커리어 및 대운 타이밍 전략",
    strippedFields: [
      `실명 제거 (${analysis.profile.name} → ${clientCode})`,
      "생년월일시 원본 제거 (명식 구조만 전달)",
      analysis.profile.hasPhoto ? "얼굴 사진 원본 로컬 금고 격리" : "사진 없음 (관상 특징 코드만 전달)",
      "연락처·이메일 패턴 마스킹",
    ],
  };
}

export const DUAL_PC_BLUEPRINT = [
  {
    node: "사무실 PC · YJLee",
    spec: "Win 10 · i5-7500 · 12GB · GT 730",
    role: "Thin Control Desk (가벼운 지휘소)",
    tools: ["OPCT OS", "ELDO Browser", "AKAR(규칙/톤)", "Gemini 3 Pro API"],
    policy: "로컬 LLM 미설치 — 개발·기획·VIP 검수·콘텐츠 발행에 집중",
  },
  {
    node: "집 PC · DESKTOP-LGSU9ET",
    spec: "Win 11 Pro · i5-8500 · 16GB · 여유 720GB",
    role: "Private Vault & Local Worker (보안 금고)",
    tools: ["OPCT OS", "ZERA 5.3 Pico (2.6GB)", "AKAR VIP 금고", "야간 루틴"],
    policy: "실명·원본 사진·장기 기억 격리 보관 및 야간 배치·익명화 전담",
  },
  {
    node: "매출 안착 후 확장 노드",
    spec: "Mac mini M6 32GB (또는 집 PC RTX 3060 12GB)",
    role: "Full-Local Flagship Server",
    tools: ["ZERA 5.3 Omni / Air-12", "100% 로컬 관상 Vision"],
    policy: "VIP 10건 이상 판매 후 번 돈으로 투자 (초기 하드웨어 지출 0원)",
  },
];
