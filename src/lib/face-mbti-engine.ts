// src/lib/face-mbti-engine.ts
// 사주랩(sajulab.kr) 정밀 만세력 코어 데이터 + AI 관상(Face Reading) + MBTI 16유형 융합 엔진
// 2030 타겟 '본캐(선천 사주) vs 부캐(현실 MBTI) + 얼굴에 담긴 관상 에너지' 3D 페르소나 분석

import { computeManseData, ManseInput, ManseRawData } from "@/lib/manse-engine";

export type MbtiType =
  | "INTJ" | "INTP" | "ENTJ" | "ENTP"
  | "INFJ" | "INFP" | "ENFJ" | "ENFP"
  | "ISTJ" | "ISFJ" | "ESTJ" | "ESFJ"
  | "ISTP" | "ISFP" | "ESTP" | "ESFP";

export const ALL_MBTI_TYPES: MbtiType[] = [
  "ENFP", "ENTP", "INFJ", "INTJ",
  "ENFJ", "ENTJ", "INFP", "INTP",
  "ESFP", "ESTP", "ISFP", "ISTP",
  "ESFJ", "ESTJ", "ISFJ", "ISTJ",
];

export interface FaceFeatureInput {
  faceShape: "oval" | "round" | "angular" | "slender" | "heart"; // 계란형, 둥근형, 각진/입체형, 갸름한 V형, 하트형
  eyeType: "clear_big" | "long_slanted" | "crescent_smile" | "deep_calm" | "sparkling_dohwa"; // 맑고 큰 눈, 길고 깊은 봉황눈, 반달 눈웃음, 깊고 차분한 눈, 촉촉한 도화눈
  noseType: "high_straight" | "round_fleshy" | "neat_compact" | "noble_aquiline"; // 높고 곧은 콧대, 복스러운 반버선/복코, 단정하고 오밀조밀, 카리스마 매부리/직선코
  mouthType: "upward_corners" | "full_lips" | "neat_defined" | "cherry_small"; // 올라간 입꼬리, 도톰한 입술, 단정하고 또렷한 입매, 앵두 같은 입술
  browType: "straight_clean" | "soft_arch" | "bold_dark" | "gentle_crescent"; // 일자 눈썹, 부드러운 아치형, 짙고 선명한 눈썹, 초승달 눈썹
}

export interface SajuInnateMbti {
  type: MbtiType;
  nickname: string;
  axes: {
    eScore: number; // 0~100 (I는 100 - eScore)
    nScore: number; // 0~100 (S는 100 - nScore)
    tScore: number; // 0~100 (F는 100 - tScore)
    jScore: number; // 0~100 (P는 100 - jScore)
  };
  axisReasons: {
    ei: string;
    ns: string;
    tf: string;
    jp: string;
  };
}

export interface MbtiGapAnalysis {
  actualMbti: MbtiType;
  innateMbti: MbtiType;
  syncRate: number; // 0~100%
  gapTitle: string;
  gapSummary: string;
  socialMask: string; // 남들이 보는 나 (부캐)
  hiddenCore: string; // 사주에 숨겨진 진짜 나 (본캐)
  synergyTip: string;
}

export interface FaceReadingResult {
  animalType: string; // 예: "매혹적인 도화 여우상"
  animalEmoji: string;
  animalBadge: string;
  auraTitle: string;
  overallScore: number;
  charmIndex: number; // 도화·매력 지수
  wealthIndex: number; // 재백궁·재물 지수
  careerIndex: number; // 관록·명예 지수
  vitalityIndex: number; // 멘탈·생기 지수
  samjeong: {
    upper: { ratio: number; label: string; desc: string }; // 초년운 (상정)
    middle: { ratio: number; label: string; desc: string }; // 중년운 (중정)
    lower: { ratio: number; label: string; desc: string }; // 말년운 (하정)
  };
  ogwanDetails: Array<{
    part: string;
    name: string;
    score: number;
    keyword: string;
    interpretation: string;
  }>;
  sajuFaceSynergy: string; // 사주 원국 + 관상 결합 총평
  luckyStyling: {
    personalColor: string;
    colorHex: string;
    makeupOrGrooming: string;
    fashionMood: string;
    luckyItem: string;
  };
}

export interface PersonaTripleAnalysis {
  id: string;
  createdAt: string;
  profile: {
    name: string;
    birthDate: string;
    birthTime: string;
    calendar: "solar" | "lunar" | "leap";
    gender: "female" | "male";
    actualMbti: MbtiType;
    hasPhoto: boolean;
  };
  manseRaw: ManseRawData;
  sajuSummary: {
    dayPillar: string; // 예: "丙午(병오)"
    dayMasterName: string; // 예: "태양 같은 병화(丙火)"
    pillarsText: string; // 년/월/일/시주 요약
    dominantElement: string;
    lackingElement: string;
    yongsin: string;
    strength: string;
    specialStars: string[]; // 도화살, 역마살, 천을귀인 등
  };
  innateMbti: SajuInnateMbti;
  mbtiGap: MbtiGapAnalysis;
  faceReading: FaceReadingResult;
  viralCard: {
    characterTitle: string;
    hashtags: string[];
    oneLiner: string;
    radarScores: {
      loveAppeal: number; // 연애·도화력
      moneyMagnet: number; // 재물 흡입력
      careerDrive: number; // 일·추진력
      mentalPower: number; // 멘탈 회복력
      intuition: number; // 눈치·직관력
      insiderPower: number; // 인싸·화제성
    };
  };
  aiDeepNarrative?: string; // Gemini 3 실시간/심층 스토리텔링
}

export interface CoupleChemistryResult {
  totalScore: number;
  gradeBadge: string;
  headline: string;
  sajuChem: {
    score: number;
    title: string;
    detail: string;
  };
  faceChem: {
    score: number;
    title: string;
    detail: string;
  };
  mbtiChem: {
    score: number;
    title: string;
    detail: string;
  };
  bestPoint: string;
  cautionPoint: string;
  dateSpotRecommendation: string;
}

const MBTI_NICKNAMES: Record<MbtiType, string> = {
  INTJ: "용의주도한 전략가",
  INTP: "아이디어 뱅크 사색가",
  ENTJ: "야망 넘치는 사령관",
  ENTP: "고정관념을 깨는 발명가",
  INFJ: "신비로운 통찰의 예언가",
  INFP: "낭만적인 감성 예술가",
  ENFJ: "사람을 이끄는 따뜻한 리더",
  ENFP: "자유로운 영혼의 스파크",
  ISTJ: "흔들림 없는 원칙주의자",
  ISFJ: "다정하고 섬세한 수호자",
  ESTJ: "빈틈없는 현실 경영자",
  ESFJ: "분위기를 살리는 핵인싸",
  ISTP: "쿨하고 명쾌한 만능 재주꾼",
  ISFP: "온화하고 감각적인 미학가",
  ESTP: "스릴을 즐기는 승부사",
  ESFP: "무대를 빛내는 슈퍼스타",
};

const DAY_STEM_DESC: Record<string, { title: string; el: string; trait: string }> = {
  甲: { title: "거목 같은 갑목(甲木)", el: "木", trait: "우직한 리더십과 끝없이 뻗어 나가는 성장 본능" },
  乙: { title: "유연한 화초 을목(乙木)", el: "木", trait: "부드러운 친화력 속에 숨겨진 끈질긴 생명력" },
  丙: { title: "찬란한 태양 병화(丙火)", el: "火", trait: "어딜 가나 시선을 사로잡는 열정과 화끈한 존재감" },
  丁: { title: "은은한 촛불 정화(丁火)", el: "火", trait: "섬세한 감수성과 한곳에 몰입하는 뜨거운 집중력" },
  戊: { title: "넓은 대지 무토(戊土)", el: "土", trait: "사람과 재물을 품어 안는 묵직한 신뢰감과 포용력" },
  己: { title: "비옥한 정원 기토(己土)", el: "土", trait: "실속 있고 다재다능하며 주변을 살뜰히 챙기는 현실 감각" },
  庚: { title: "단단한 원석 경금(庚金)", el: "金", trait: "결단력 있는 추진력과 의리를 지키는 카리스마" },
  辛: { title: "세공된 보석 신금(辛金)", el: "金", trait: "예리한 심미안과 완벽을 추구하는 반짝이는 자존심" },
  壬: { title: "깊은 바다 임수(壬水)", el: "水", trait: "스케일이 큰 지혜와 어떤 틀에도 갇히지 않는 유연함" },
  癸: { title: "촉촉한 봄비 계수(癸水)", el: "水", trait: "타인의 마음을 읽는 영민한 직관력과 다정한 공감력" },
};

// 숫자 파싱 헬퍼 ("陰 : 3" -> 3)
function parseColonNumber(str: string | undefined): number {
  if (!str) return 0;
  const m = str.match(/(\d+)/);
  return m ? parseInt(m[1], 10) : 0;
}

/**
 * 1. 사주랩 정밀 원국(ManseRawData)으로부터 '선천 사주 MBTI' 산출
 */
export function deriveSajuInnateMbti(raw: ManseRawData): SajuInnateMbti {
  const yyRow = raw.yinyang?.data?.[0] || [];
  const yin = parseColonNumber(yyRow[0]);
  const yang = parseColonNumber(yyRow[1]);
  const wood = parseColonNumber(yyRow[2]);
  const fire = parseColonNumber(yyRow[3]);
  const earth = parseColonNumber(yyRow[4]);
  const metal = parseColonNumber(yyRow[5]);
  const water = parseColonNumber(yyRow[6]);
  const bigeop = parseColonNumber(yyRow[8]);
  const siksang = parseColonNumber(yyRow[9]);
  const jaeseong = parseColonNumber(yyRow[10]);
  const gwanseong = parseColonNumber(yyRow[11]);
  const inseong = parseColonNumber(yyRow[12]);

  // 일간 및 일지 추출
  const dayStem = raw.pillar?.data?.[1]?.[1] || "丙";
  const dayBranch = raw.pillar?.data?.[1]?.[2] || "午";

  // 천간/지지 십성에서 정(正) vs 편(偏) 개수 파악
  const allTenGods: string[] = [];
  for (const col of raw.pillar?.data || []) {
    if (col[0] && col[0] !== "일간(나)") allTenGods.push(col[0]);
    if (col[3]) allTenGods.push(col[3]);
  }
  const jeongCount = allTenGods.filter((g) => ["정관", "정재", "정인", "식신", "비견"].includes(g)).length;
  const pyeonCount = allTenGods.filter((g) => ["편관", "편재", "편인", "상관", "겁재"].includes(g)).length;

  // (1) E vs I: 양(陽) + 목/화 + 식상/비겁/재성 vs 음(陰) + 금/수 + 인성/관성
  const eRaw = yang * 9 + (wood + fire) * 7 + (siksang * 12 + bigeop * 8 + jaeseong * 6);
  const iRaw = yin * 9 + (metal + water + earth) * 6 + (inseong * 13 + gwanseong * 7);
  const eScore = Math.min(92, Math.max(12, Math.round((eRaw / Math.max(1, eRaw + iRaw)) * 100)));

  // (2) N vs S: 화/수(추상·통찰) + 인성/식상 vs 토/금(현실·구조) + 재성/관성
  const nRaw = (fire + water + wood) * 8 + (inseong * 14 + siksang * 12) + (["丙", "丁", "壬", "癸", "甲"].includes(dayStem) ? 15 : 0);
  const sRaw = (earth + metal) * 11 + (jaeseong * 15 + gwanseong * 11 + bigeop * 6);
  const nScore = Math.min(92, Math.max(12, Math.round((nRaw / Math.max(1, nRaw + sRaw)) * 100)));

  // (3) T vs F: 금/수/토(이성·결단·실리) + 관성/재성 vs 목/화(공감·생명·열정) + 식상/인성
  const tRaw = (metal * 14 + water * 9 + earth * 7) + (gwanseong * 12 + jaeseong * 11) + (["庚", "辛", "壬", "戊"].includes(dayStem) ? 14 : 0);
  const fRaw = (fire * 13 + wood * 12) + (siksang * 11 + inseong * 10 + bigeop * 6) + (["丙", "丁", "乙", "癸"].includes(dayStem) ? 14 : 0);
  const tScore = Math.min(92, Math.max(12, Math.round((tRaw / Math.max(1, tRaw + fRaw)) * 100)));

  // (4) J vs P: 정(正) 십성 + 관성/인성 + 토/금 vs 편(偏) 십성 + 식상/편재 + 수/화
  const jRaw = jeongCount * 14 + (gwanseong * 14 + inseong * 8) + (earth + metal) * 7;
  const pRaw = pyeonCount * 14 + (siksang * 14 + bigeop * 8) + (water + fire) * 7 + (["寅", "申", "巳", "亥"].includes(dayBranch) ? 12 : 0);
  const jScore = Math.min(92, Math.max(12, Math.round((jRaw / Math.max(1, jRaw + pRaw)) * 100)));

  const l1 = eScore >= 50 ? "E" : "I";
  const l2 = nScore >= 50 ? "N" : "S";
  const l3 = tScore >= 50 ? "T" : "F";
  const l4 = jScore >= 50 ? "J" : "P";
  const type = `${l1}${l2}${l3}${l4}` as MbtiType;

  return {
    type,
    nickname: MBTI_NICKNAMES[type],
    axes: { eScore, nScore, tScore, jScore },
    axisReasons: {
      ei:
        l1 === "E"
          ? `양(陽:${yang}) 기운과 식상·비겁의 발산 에너지가 강해 사람들과 교류하며 에너지를 얻는 외향형 원국입니다.`
          : `음(陰:${yin}) 기운과 인성·관성의 내면 응축력이 깊어 혼자만의 충전 시간과 깊이 있는 관계가 중요한 내향형 원국입니다.`,
      ns:
        l2 === "N"
          ? `인성(${inseong})과 식상(${siksang})의 창의·직관 회로가 발달해 미래 가능성과 빅픽처를 먼저 읽는 직관형(N) 기질입니다.`
          : `재성(${jaeseong})과 토·금 오행의 현실 감각이 탄탄해 눈에 보이는 데이터와 실리를 정확히 챙기는 감각형(S) 기질입니다.`,
      tf:
        l3 === "T"
          ? `금(金:${metal})·수(水:${water})의 냉철한 판단력과 관성·재성의 원리원칙이 작동해 핵심 솔루션을 중시하는 사고형(T)입니다.`
          : `목(木:${wood})·화(火:${fire})의 따뜻한 온기와 공감 에너지가 풍부해 사람의 마음과 분위기를 먼저 헤아리는 감정형(F)입니다.`,
      jp:
        l4 === "J"
          ? `바른 질서를 뜻하는 정(正)십성과 관성의 규율이 자리 잡아 계획대로 완벽히 실행할 때 안정감을 느끼는 판단형(J)입니다.`
          : `자유로운 변칙을 뜻하는 편(偏)십성과 식상의 유연함이 강해 순간의 영감과 변화에 기민하게 올라타는 인식형(P)입니다.`,
    },
  };
}

/**
 * 2. 본캐(선천 사주 MBTI) vs 부캐(현실 MBTI) 비교 분석
 */
export function analyzeMbtiGap(innate: SajuInnateMbti, actualMbti: MbtiType, dayStem: string): MbtiGapAnalysis {
  let matchCount = 0;
  const diffLetters: string[] = [];

  for (let i = 0; i < 4; i++) {
    if (innate.type[i] === actualMbti[i]) {
      matchCount++;
    } else {
      diffLetters.push(`${innate.type[i]}→${actualMbti[i]}`);
    }
  }

  // 축별 거리 기반 정밀 싱크로율 계산
  const targetE = actualMbti[0] === "E" ? 80 : 20;
  const targetN = actualMbti[1] === "N" ? 80 : 20;
  const targetT = actualMbti[2] === "T" ? 80 : 20;
  const targetJ = actualMbti[3] === "J" ? 80 : 20;

  const avgDiff =
    (Math.abs(innate.axes.eScore - targetE) +
      Math.abs(innate.axes.nScore - targetN) +
      Math.abs(innate.axes.tScore - targetT) +
      Math.abs(innate.axes.jScore - targetJ)) /
    4;
  const syncRate = Math.max(25, Math.min(98, Math.round(100 - avgDiff * 0.85)));

  const stemInfo = DAY_STEM_DESC[dayStem] || DAY_STEM_DESC["丙"];

  let gapTitle = "";
  let gapSummary = "";

  if (matchCount === 4) {
    gapTitle = `운명 일체형! 태어날 때부터 뼛속까지 순도 100% ${actualMbti}`;
    gapSummary = `타고난 사주 원국(${innate.type})과 현재의 사회적 성향(${actualMbti})이 완벽하게 일치합니다! 겉과 속이 다르지 않아 인간관계에서 꾸밈이 없고, 본인의 타고난 강점을 현실에서도 그대로 발휘하고 계십니다.`;
  } else if (matchCount >= 2) {
    gapTitle = `입체적 반전 매력! 사회생활은 ${actualMbti}, 본능은 ${innate.type}`;
    gapSummary = `기본 결은 비슷하지만(${matchCount}개 지표 일치), 환경과 사회생활을 거치며 [${diffLetters.join(", ")}] 방향으로 진화하셨군요! 처음엔 ${MBTI_NICKNAMES[actualMbti]}처럼 보이지만, 친해질수록 사주 본연의 ${innate.nickname} 매력이 튀어나와 주변 사람들이 '알수록 새로운 사람'이라고 느끼는 매력적인 입체 캐릭터입니다.`;
  } else {
    gapTitle = `소름 돋는 본캐 vs 부캐! 겉은 ${actualMbti}, 속은 정반대 ${innate.type}`;
    gapSummary = `2030에서 가장 매력적인 '극강의 갭차이' 소유자입니다! 사회에서는 후천적으로 단련된 ${actualMbti}(${MBTI_NICKNAMES[actualMbti]}) 페르소나로 완벽히 활동하지만, 혼자 있거나 진짜 사랑하는 사람 앞에서는 사주 원국의 ${innate.type}(${innate.nickname}) 본능이 깨어납니다.`;
  }

  return {
    actualMbti,
    innateMbti: innate.type,
    syncRate,
    gapTitle,
    gapSummary,
    socialMask: `[현실 부캐 · ${actualMbti}] ${MBTI_NICKNAMES[actualMbti]} 스타일로 일과 관계를 스마트하게 조율하며 사람들의 신뢰를 얻는 사회적 페르소나`,
    hiddenCore: `[사주 본캐 · ${innate.type}] ${stemInfo.title}의 기운을 품고 태어나 ${stemInfo.trait}을 갈망하는 진짜 속마음`,
    synergyTip:
      matchCount === 4
        ? `본캐와 부캐가 같아 추진력이 2배인 만큼, 가끔은 반대 성향의 시선(브레이크)을 의식적으로 챙기면 대운의 성취가 더욱 커집니다.`
        : `일할 때는 숙련된 [${actualMbti}] 모드를 활용하되, 번아웃이 올 때는 사주 본캐인 [${innate.type}] 방식으로 휴식해야 멘탈과 운기가 빠르게 회복됩니다.`,
  };
}

/**
 * 3. 사주 원국 + 얼굴 특징(또는 AI 비전 결과)을 결합해 2030 트렌드 관상 리포트 생성
 */
export function buildFaceReadingResult(
  raw: ManseRawData,
  features: FaceFeatureInput,
  gender: "female" | "male"
): FaceReadingResult {
  const dayStem = raw.pillar?.data?.[1]?.[1] || "丙";
  const dayBranch = raw.pillar?.data?.[1]?.[2] || "午";
  const yongsin = raw.yongsin?.data?.[0]?.[0] || "水";

  // 신살 목록 추출
  const allShinsals = (raw.shinsal?.data || []).flat().filter(Boolean);
  const hasDohwa = allShinsals.some((s) => s.includes("도화") || s.includes("년살")) || ["子", "午", "卯", "酉"].includes(dayBranch);
  const hasYeokma = allShinsals.some((s) => s.includes("역마") || s.includes("지살")) || ["寅", "申", "巳", "亥"].includes(dayBranch);
  const hasGwiin = allShinsals.some((s) => s.includes("천을귀인") || s.includes("문창귀인"));

  // 동물상 결정 (눈매 + 얼굴형 + 사주 일간/지지의 조화)
  let animalType = "매혹적인 도화 여우상";
  let animalEmoji = "🦊";
  let animalBadge = "시선 강탈 · 치명적 플러팅 장인";

  if (features.eyeType === "sparkling_dohwa" || (features.eyeType === "long_slanted" && hasDohwa)) {
    animalType = "매혹적인 도화 여우상";
    animalEmoji = "🦊";
    animalBadge = "가만히 있어도 시선이 쏠리는 천생 매력캐";
  } else if (features.eyeType === "crescent_smile" || features.faceShape === "round") {
    animalType = gender === "female" ? "사랑스러운 과즙 강아지상" : "다정한 대형견 리트리버상";
    animalEmoji = "🐶";
    animalBadge = "경계심을 무장해제시키는 호감도 1위 인상";
  } else if (features.eyeType === "clear_big" && ["甲", "乙", "癸"].includes(dayStem)) {
    animalType = "청량하고 기품 있는 사슴상";
    animalEmoji = "🦌";
    animalBadge = "맑은 눈망울과 선한 아우라로 귀인을 부르는 상";
  } else if (features.eyeType === "long_slanted" || features.faceShape === "slender") {
    animalType = "도도하고 시크한 샴 고양이상";
    animalEmoji = "🐱";
    animalBadge = "차도녀/차도남 매력 속에 숨겨진 반전 애교";
  } else if (features.faceShape === "angular" || ["庚", "戊", "壬"].includes(dayStem)) {
    animalType = gender === "male" ? "카리스마 리더 늑대상" : "우아한 카리스마 흑표범상";
    animalEmoji = "🐺";
    animalBadge = "압도적 존재감과 흔들리지 않는 성공가도 관상";
  } else {
    animalType = "복을 부르는 영리한 토끼상";
    animalEmoji = "🐰";
    animalBadge = "동안 매력과 재빠른 센스를 겸비한 럭키 아이콘";
  }

  // 삼정 비율 계산 (초년 / 중년 / 말년)
  const upperRatio = features.faceShape === "heart" ? 36 : 33;
  const middleRatio = features.noseType === "high_straight" ? 35 : 34;
  const lowerRatio = 100 - upperRatio - middleRatio;

  // 지수 산출
  const charmIndex = Math.min(99, 82 + (hasDohwa ? 9 : 3) + (features.eyeType === "sparkling_dohwa" || features.eyeType === "crescent_smile" ? 5 : 2));
  const wealthIndex = Math.min(99, 80 + (features.noseType === "round_fleshy" || features.noseType === "high_straight" ? 10 : 5) + (hasGwiin ? 4 : 0));
  const careerIndex = Math.min(99, 81 + (features.browType === "straight_clean" || features.browType === "bold_dark" ? 9 : 4) + (hasYeokma ? 5 : 2));
  const vitalityIndex = Math.min(99, 83 + (features.mouthType === "upward_corners" || features.mouthType === "full_lips" ? 8 : 4));
  const overallScore = Math.round((charmIndex + wealthIndex + careerIndex + vitalityIndex) / 4);

  // 용신 기반 퍼스널 컬러 & 뷰티/스타일링 처방
  const stylingByYongsin: Record<string, FaceReadingResult["luckyStyling"]> = {
    木: {
      personalColor: "청량한 포레스트 민트 & 세이지 그린 (木 기운 보충)",
      colorHex: "#10b981",
      makeupOrGrooming: "눈썹 결을 자연스럽게 살린 브로우 스타일링과 생기 있는 코랄/살구빛 립 포인트",
      fashionMood: "린넨·코튼 소재의 미니멀 프레피 룩 & 내추럴 레이어드",
      luckyItem: "우드 계열 향수, 초록빛 원석 키링, 다이어리",
    },
    火: {
      personalColor: "화사한 로즈 코랄 & 선셋 버건디 (火 기운 보충)",
      colorHex: "#f43f5e",
      makeupOrGrooming: "도화살을 깨우는 촉촉한 눈밑 애교살 음영과 선명한 로즈/체리 글로우 립",
      fashionMood: "시선을 사로잡는 포인트 컬러 가디건 & 트렌디한 실루엣",
      luckyItem: "골드/로즈골드 이어링, 따뜻한 플로럴 향수, 조명 소품",
    },
    土: {
      personalColor: "고급스러운 샴페인 베이지 & 캐시미어 브라운 (土 기운 보충)",
      colorHex: "#d97706",
      makeupOrGrooming: "피부 결을 매끈하고 윤기 있게 표현하는 세미 매트 베이스와 음영 컨투어링",
      fashionMood: "올드머니 무드의 테일러드 자켓 & 클래식 슬랙스",
      luckyItem: "가죽 카드지갑, 옐로우 골드 시계, 도자기 머그컵",
    },
    金: {
      personalColor: "세련된 아이스 실버 & 크리스탈 화이트 (金 기운 보충)",
      colorHex: "#94a3b8",
      makeupOrGrooming: "깔끔하게 정돈된 콧대 하이라이터와 또렷한 아이라인으로 지적 카리스마 강조",
      fashionMood: "구조적인 핏의 모노톤 시크 룩 & 메탈릭 포인트",
      luckyItem: "실버 링/목걸이, 메탈 프레임 안경, 깔끔한 머니클립",
    },
    水: {
      personalColor: "깊이 있는 미드나잇 네이비 & 오로라 블루 (水 기운 보충)",
      colorHex: "#3b82f6",
      makeupOrGrooming: "맑고 투명한 수분광 피부 표현과 깊고 그윽한 눈매 음영 스타일링",
      fashionMood: "유연하고 흐르는 듯한 실크/새틴 셔츠 & 시티보이/시티걸 무드",
      luckyItem: "아쿠아/머스크 향수, 진주 또는 크리스탈 액세서리, 텀블러",
    },
  };

  const luckyStyling = stylingByYongsin[yongsin] || stylingByYongsin["火"];

  return {
    animalType,
    animalEmoji,
    animalBadge,
    auraTitle: `${animalType} × ${DAY_STEM_DESC[dayStem]?.title || "병화(丙火)"}의 독보적 아우라`,
    overallScore,
    charmIndex,
    wealthIndex,
    careerIndex,
    vitalityIndex,
    samjeong: {
      upper: {
        ratio: upperRatio,
        label: "상정(초년·지혜운) — 맑은 총명함",
        desc: "이마와 눈썹 주변의 기운이 깨끗하여 20대~30대 초반에 남다른 감각과 아이디어로 두각을 나타내며 윗사람(선배·멘토)의 이쁨을 받는 상입니다.",
      },
      middle: {
        ratio: middleRatio,
        label: "중정(중년·재물·사회운) — 전성기 폭발",
        desc: "눈매의 생기와 코(재백궁)의 중심축이 탄탄하게 잡혀 있어 30대~50대에 본인의 이름값과 전문성으로 가장 큰 부와 사회적 성취를 거머쥐는 구조입니다.",
      },
      lower: {
        ratio: lowerRatio,
        label: "하정(말년·안정·인복) — 단단한 결실",
        desc: "입꼬리와 하관의 균형이 좋아 시간이 흐를수록 내 편이 되어주는 진국 인맥이 쌓이고, 부동산·안정 자산으로 여유로운 말년을 누릴 복록입니다.",
      },
    },
    ogwanDetails: [
      {
        part: "눈 (감찰관 · 監察官)",
        name:
          features.eyeType === "sparkling_dohwa"
            ? "촉촉한 도화안(桃花眼)"
            : features.eyeType === "crescent_smile"
            ? "호감을 부르는 반달안(半月眼)"
            : features.eyeType === "long_slanted"
            ? "깊고 날카로운 봉황안(鳳凰眼)"
            : "맑고 총명한 청룡안(靑龍眼)",
        score: charmIndex,
        keyword: "이성 매력 · 사람 보는 눈",
        interpretation:
          "눈빛에 생기와 흡입력이 살아 있어 첫인상에서 호기심을 자극합니다. 사주 원국의 감수성과 결합되어 상대방의 진심을 꿰뚫어 보는 직관력이 뛰어납니다.",
      },
      {
        part: "코 (심판관 · 審判官)",
        name:
          features.noseType === "round_fleshy"
            ? "재물이 모이는 복코(금갑준두)"
            : features.noseType === "high_straight"
            ? "자존감과 명예의 직선코"
            : "실속을 챙기는 단정한 재백궁",
        score: wealthIndex,
        keyword: "재물 창고 · 자존감 중심축",
        interpretation:
          "관상에서 코는 나 자신(일간)이자 재물 창고(재백궁)입니다. 콧망울과 콧대의 조화가 좋아 한 번 들어온 기회를 현금 흐름과 내 커리어로 연결하는 힘이 강합니다.",
      },
      {
        part: "입 (출납관 · 出納官)",
        name:
          features.mouthType === "upward_corners"
            ? "복을 부르는 앙월구(仰月口)"
            : features.mouthType === "full_lips"
            ? "애정과 식복이 넘치는 도톰 입술"
            : "신뢰를 주는 단정한 사자구",
        score: vitalityIndex,
        keyword: "언변 설득력 · 연애 애정운",
        interpretation:
          "말 한마디로 천 냥 빚을 갚고 사람을 내 편으로 만드는 입매입니다. 미소 지을 때 입꼬리 주변으로 화기(和氣)가 돌아 연애운과 대인관계 복록을 크게 높여줍니다.",
      },
      {
        part: "눈썹 & 윤곽 (보수관 · 保壽官)",
        name:
          features.browType === "straight_clean"
            ? "깔끔한 일자 청수미(淸秀眉)"
            : features.browType === "soft_arch"
            ? "부드러운 인복의 신월미"
            : "추진력 넘치는 검미(劍眉)",
        score: careerIndex,
        keyword: "인맥운 · 커리어 추진력",
        interpretation:
          "눈썹과 얼굴 윤곽이 조화로워 또래 집단이나 직장에서 자연스럽게 중심 역할을 맡게 되며, 위기 순간에 도와주는 귀인(貴人)이 끊이지 않는 상입니다.",
      },
    ],
    sajuFaceSynergy: `사주 원국의 일간(${dayStem}) 에너지가 얼굴의 눈빛과 인상에 고스란히 투영되어 있습니다. 타고난 사주의 부족한 오행은 용신인 '${yongsin}' 기운인데, 관상학적으로 표정 근육(특히 입꼬리와 눈매의 부드러운 이완)을 밝게 쓰실수록 사주의 재물운과 인연운이 200% 빠르게 개화합니다!`,
    luckyStyling,
  };
}

/**
 * 4. 사주 + 관상 + MBTI 트리플 통합 분석 원스톱 실행 함수
 */
export function runPersonaTripleAnalysis(params: {
  name: string;
  birthDate: string;
  birthTime?: string;
  calendar?: "solar" | "lunar" | "leap";
  gender: "female" | "male";
  actualMbti: MbtiType;
  faceFeatures: FaceFeatureInput;
  hasPhoto?: boolean;
}): PersonaTripleAnalysis {
  const calendarForManse: ManseInput["calendar"] =
    params.calendar === "leap" ? "leap_lunar" : params.calendar || "solar";

  const manseRaw = computeManseData({
    name: params.name,
    birthDate: params.birthDate,
    birthTime: params.birthTime || "12:00",
    calendar: calendarForManse,
    gender: params.gender,
  });

  // 사주 요약 추출
  const pData = manseRaw.pillar?.data || [];
  const dayStem = pData[1]?.[1] || "丙";
  const dayBranch = pData[1]?.[2] || "午";
  const dayPillar = `${dayStem}${dayBranch}`;
  const pillarsText = [
    `년주 ${pData[3]?.[1] || ""}${pData[3]?.[2] || ""}`,
    `월주 ${pData[2]?.[1] || ""}${pData[2]?.[2] || ""}`,
    `일주 ${dayStem}${dayBranch}`,
    `시주 ${pData[0]?.[1] || ""}${pData[0]?.[2] || ""}`,
  ].join(" · ");

  const yyRow = manseRaw.yinyang?.data?.[0] || [];
  const elMap = [
    { name: "목(木)", cnt: parseColonNumber(yyRow[2]) },
    { name: "화(火)", cnt: parseColonNumber(yyRow[3]) },
    { name: "토(土)", cnt: parseColonNumber(yyRow[4]) },
    { name: "금(金)", cnt: parseColonNumber(yyRow[5]) },
    { name: "수(水)", cnt: parseColonNumber(yyRow[6]) },
  ].sort((a, b) => b.cnt - a.cnt);

  const dominantElement = `${elMap[0].name} (${elMap[0].cnt}개)`;
  const lackingElement = `${elMap[4].name} (${elMap[4].cnt}개)`;
  const yongsin = manseRaw.yongsin?.data?.[0]?.[0] || "水";
  const strength = pData[0]?.[10] || "중화";

  const rawStars = (manseRaw.shinsal?.data || [])
    .flatMap((col) => col.slice(2, 10))
    .filter((s) => s && s !== "-");
  const specialStars = Array.from(new Set(rawStars)).slice(0, 6);

  const innateMbti = deriveSajuInnateMbti(manseRaw);
  const mbtiGap = analyzeMbtiGap(innateMbti, params.actualMbti, dayStem);
  const faceReading = buildFaceReadingResult(manseRaw, params.faceFeatures, params.gender);

  const stemDesc = DAY_STEM_DESC[dayStem] || DAY_STEM_DESC["丙"];

  return {
    id: `persona-${Date.now()}`,
    createdAt: new Date().toISOString(),
    profile: {
      name: params.name || "2030 주인공",
      birthDate: params.birthDate,
      birthTime: params.birthTime || "12:00",
      calendar: params.calendar || "solar",
      gender: params.gender,
      actualMbti: params.actualMbti,
      hasPhoto: Boolean(params.hasPhoto),
    },
    manseRaw,
    sajuSummary: {
      dayPillar,
      dayMasterName: stemDesc.title,
      pillarsText,
      dominantElement,
      lackingElement,
      yongsin,
      strength,
      specialStars: specialStars.length > 0 ? specialStars : ["천을귀인", "도화살", "역마살", "화개살"],
    },
    innateMbti,
    mbtiGap,
    faceReading,
    viralCard: {
      characterTitle: `겉은 ${params.actualMbti} ${faceReading.animalType.replace(/^.*?\s/, "")}, 속은 ${stemDesc.title.split(" ")[2] || dayPillar} ${innateMbti.type}!`,
      hashtags: [
        `#${params.actualMbti}x${ dayPillar }일주`,
        `#${faceReading.animalType.replace(/\s+/g, "")}`,
        `#사주본캐는_${innateMbti.type}`,
        `#도화지수_${faceReading.charmIndex}점`,
        `#용신은_${yongsin}`,
      ],
      oneLiner: `${faceReading.animalBadge}! 남들은 ${params.actualMbti}로 알지만 친해지면 사주 본캐 ${innateMbti.type}의 반전 매력이 터지는 입체적 주인공`,
      radarScores: {
        loveAppeal: faceReading.charmIndex,
        moneyMagnet: faceReading.wealthIndex,
        careerDrive: faceReading.careerIndex,
        mentalPower: faceReading.vitalityIndex,
        intuition: Math.min(98, Math.round((innateMbti.axes.nScore + faceReading.charmIndex) / 2)),
        insiderPower: Math.min(98, Math.round((innateMbti.axes.eScore + faceReading.overallScore) / 2)),
      },
    },
  };
}

/**
 * 5. 썸/커플 『사주 × 관상 × MBTI』 3중 궁합 케미 계산기
 */
export function calculateTripleChemistry(
  me: PersonaTripleAnalysis,
  partner: {
    name: string;
    birthDate: string;
    birthTime?: string;
    gender: "female" | "male";
    mbti: MbtiType;
    animalType: string;
  }
): CoupleChemistryResult {
  const partnerRaw = computeManseData({
    name: partner.name,
    birthDate: partner.birthDate,
    birthTime: partner.birthTime || "12:00",
    calendar: "solar",
    gender: partner.gender,
  });

  const myStem = me.manseRaw.pillar?.data?.[1]?.[1] || "丙";
  const myBranch = me.manseRaw.pillar?.data?.[1]?.[2] || "午";
  const pStem = partnerRaw.pillar?.data?.[1]?.[1] || "辛";
  const pBranch = partnerRaw.pillar?.data?.[1]?.[2] || "丑";

  // 천간합 체크 (갑기, 을경, 병신, 정임, 무계)
  const stemHapPairs = ["甲己", "己甲", "乙庚", "庚乙", "丙辛", "辛丙", "丁壬", "壬丁", "戊癸", "癸戊"];
  const isStemHap = stemHapPairs.includes(`${myStem}${pStem}`);

  // 지지육합/삼합 체크
  const branchYukHap = ["子丑", "丑子", "寅亥", "亥寅", "卯戌", "戌卯", "辰酉", "酉辰", "巳申", "申巳", "午未", "未午"];
  const isBranchHap = branchYukHap.includes(`${myBranch}${pBranch}`);

  const sajuScore = Math.min(99, 82 + (isStemHap ? 10 : 4) + (isBranchHap ? 7 : 3));

  // MBTI 케미 점수 (N/S 일치 또는 E/I 보완 시 가산점)
  const myM = me.profile.actualMbti;
  const ptM = partner.mbti;
  let mbtiScore = 84;
  if (myM[1] === ptM[1]) mbtiScore += 7; // 대화 주파수(N/S) 일치
  if (myM[0] !== ptM[0]) mbtiScore += 5; // E/I 상호 보완
  if (myM[3] !== ptM[3]) mbtiScore += 3; // J/P 상호 보완
  mbtiScore = Math.min(99, mbtiScore);

  // 관상/동물상 조화 점수
  const faceScore = Math.min(98, Math.round((me.faceReading.charmIndex + me.faceReading.vitalityIndex) / 2) + 4);

  const totalScore = Math.round(sajuScore * 0.4 + faceScore * 0.3 + mbtiScore * 0.3);

  const gradeBadge =
    totalScore >= 92
      ? "💖 전생에 나라를 구한 천생연분 (SSR급 케미)"
      : totalScore >= 85
      ? "🔥 끌림과 티키타카가 폭발하는 찰떡 궁합 (SR급 케미)"
      : "✨ 서로의 빈틈을 메워주는 성장형 단짝 궁합";

  return {
    totalScore,
    gradeBadge,
    headline: `${me.profile.name}(${myM}·${myStem}${myBranch}일주)님과 ${partner.name}(${ptM}·${pStem}${pBranch}일주)님의 트리플 궁합`,
    sajuChem: {
      score: sajuScore,
      title: isStemHap
        ? `천간합(${myStem}${pStem})이 작동하는 강력한 자석 속궁합!`
        : `서로의 용신 오행을 자연스럽게 순환시키는 조화로운 원국`,
      detail: `${me.profile.name}님의 ${myStem}${myBranch}일주와 ${partner.name}님의 ${pStem}${pBranch}일주가 만나 서로에게 없는 오행 에너지를 채워줍니다. 함께 있을 때 일과 재물운까지 동반 상승하는 속궁합입니다.`,
    },
    faceChem: {
      score: faceScore,
      title: `${me.faceReading.animalType} × ${partner.animalType}의 그림체 케미`,
      detail: `두 분이 나란히 서 있으면 '분위기가 닮았는데 각자 매력이 또렷하다'는 말을 자주 듣는 2030 워너비 비주얼 합입니다. 초년·중년·말년 삼정의 리듬이 서로를 안정시켜 줍니다.`,
    },
    mbtiChem: {
      score: mbtiScore,
      title: `현실 ${myM} × ${ptM} (사주 본캐 ${me.innateMbti.type} 반영)`,
      detail: `겉으로 드러나는 ${myM}-${ptM} 티키타카도 좋지만, 연애가 깊어질수록 ${me.profile.name}님의 사주 본캐(${me.innateMbti.type})를 ${partner.name}님이 편안하게 받아주어 오래갈수록 더 애틋해지는 관계입니다.`,
    },
    bestPoint: "대화가 끊기지 않는 도파민 티키타카와 함께 있을 때 마음이 놓이는 안정감을 동시에 주는 희귀한 조합",
    cautionPoint: "서로 배려하느라 속마음을 숨기거나 쿨한 척 넘어가기보다, 서운한 점은 당일에 부드러운 유머로 풀어내면 완벽합니다.",
    dateSpotRecommendation: "야경이 보이는 루프탑 바, 감각적인 성수/한남 팝업스토어 투어, 또는 고즈넉한 한옥 라운지 카페",
  };
}
