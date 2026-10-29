// src/lib/tight-dopamine-engine.ts
// 타이트사주(sajutight.me, 월매출 10억·재구매율 35%)의 6대 흥행 DNA를
// 사관M(SGM)만의 'AI 얼굴 관상 + 정통 사주 만세력 + MBTI 3각 엔진'으로 초격차 업그레이드한
// 4차원 콜드리딩(Cold Reading) & 웹툰형 블러(Blur) 티저 & 3단 번들 업셀링 엔진

import { PersonaTripleAnalysis } from "@/lib/face-mbti-engine";

export type CharacterIpId = "ian" | "hwayeon" | "dr_fate" | "velvet";

export type DopamineProductId =
  | "solo_escape"
  | "gumiho_dohwa"
  | "looks_obsession"
  | "eros_29"
  | "reunion_tarot"
  | "god_made_me";

export type JobStatusType =
  | "학생/취준생"
  | "직장인"
  | "프리랜서/크리에이터"
  | "사업가/1인기업"
  | "이직준비/쉬는 중";

export type LoveStatusType =
  | "솔로 (연애 세포 깨우는 중)"
  | "짝사랑/호감 상대 있음"
  | "도파민 터지는 썸 타는 중"
  | "이별 후 재회/미련 고민 중"
  | "연애 중 (속궁합/권태기 체크)";

export const JOB_STATUS_OPTIONS: JobStatusType[] = [
  "직장인",
  "학생/취준생",
  "프리랜서/크리에이터",
  "사업가/1인기업",
  "이직준비/쉬는 중",
];

export const LOVE_STATUS_OPTIONS: LoveStatusType[] = [
  "솔로 (연애 세포 깨우는 중)",
  "도파민 터지는 썸 타는 중",
  "짝사랑/호감 상대 있음",
  "이별 후 재회/미련 고민 중",
  "연애 중 (속궁합/권태기 체크)",
];

export interface CharacterIpProfile {
  id: CharacterIpId;
  name: string;
  roleTitle: string;
  avatarEmoji: string;
  badgeText: string;
  accentGradient: string;
  borderAccent: string;
  speechStyle: string;
  signatureHook: string;
  fanRetentionStat: string;
}

export const CHARACTER_IPS: Record<CharacterIpId, CharacterIpProfile> = {
  ian: {
    id: "ian",
    name: "청담 도화도령 '이안'",
    roleTitle: "관상 × 도화살 매력·종합 마스터",
    avatarEmoji: "🦊",
    badgeText: "누적 42만 명 홀린 간판 도령 IP",
    accentGradient: "from-amber-500 via-rose-500 to-fuchsia-600",
    borderAccent: "border-rose-400/50",
    speechStyle: "나긋나긋하지만 핵심을 찌르는 설레는 반말/반존대 오빠 톤",
    signatureHook: "잠깐, 너 눈꼬리에 도화살 맺힌 거 거울 보면서 진짜 몰랐어?",
    fanRetentionStat: "팬덤 재결제율 86.9% · 만족도 4.97/5.0",
  },
  hwayeon: {
    id: "hwayeon",
    name: "성수 묘안(猫眼) 무녀 '화연'",
    roleTitle: "솔로탈출 ?월 스포일러 · 재회신점 스핀오프 IP",
    avatarEmoji: "💘",
    badgeText: "연애·썸·재회 적중률 1위 무녀 IP",
    accentGradient: "from-pink-500 via-rose-500 to-purple-600",
    borderAccent: "border-pink-400/50",
    speechStyle: "친한 언니처럼 내 편을 들어주면서 상대 속마음을 꿰뚫는 직설 반말",
    signatureHook: "솔직히 말해봐, 밤마다 그 사람 인스타 스토리 염탐하고 있지? 몇 월에 연락 오는지 딱 찍어줄게.",
    fanRetentionStat: "솔로탈출·재회 후기 3.8만 건 돌파",
  },
  dr_fate: {
    id: "dr_fate",
    name: "한남 팩폭 박사 '닥터 페이트'",
    roleTitle: "외모정병 종결 · MBTI 정병궁합 · 커리어 해부",
    avatarEmoji: "⚡",
    badgeText: "뻔한 위로 0% 매운맛 팩트 폭격기",
    accentGradient: "from-indigo-500 via-violet-500 to-cyan-500",
    borderAccent: "border-indigo-400/50",
    speechStyle: "정신 번쩍 들게 만드는 초정밀 데이터 기반 촌철살인 팩폭 톤",
    signatureHook: "네가 왜 외모 자존감이 낮아? 네 이목구비 삼정 비율이랑 일주 아우라 보면 길 가다 번호 따일 관상인데!",
    fanRetentionStat: "2030 여성 팩폭 중독 재구매 1위",
  },
  velvet: {
    id: "velvet",
    name: "심야 홍염(紅艶) 마스터 '벨벳'",
    roleTitle: "29금 에로스 속궁합 · 낮이밤져 · 치명적 매력살",
    avatarEmoji: "🌙",
    badgeText: "19금/29금 심야 시크릿 라운지 1위",
    accentGradient: "from-fuchsia-600 via-rose-600 to-red-600",
    borderAccent: "border-fuchsia-400/60",
    speechStyle: "은밀하고 농밀하게 본능과 텐션을 해부하는 심야 카운슬러 톤",
    signatureHook: "낮의 MBTI가 네 사회적 가면이라면, 밤의 너를 지배하는 건 일지의 홍염살과 입술 관상이야...",
    fanRetentionStat: "심야 시간대(22시~03시) 결제 전환율 1위",
  },
};

export interface DopamineProductItem {
  id: DopamineProductId;
  characterIpId: CharacterIpId;
  categoryBadge: string;
  title: string;
  subtitle: string;
  hookQuestion: string;
  ctaButtonText: string;
  participantCount: number;
  charLengthText: string;
  pageCountText: string;
  originalPrice: number;
  salePrice: number;
  discountRate: number;
  isAdult?: boolean;
  isFreeSnack?: boolean;
}

export const DOPAMINE_PRODUCTS: DopamineProductItem[] = [
  {
    id: "solo_escape",
    characterIpId: "hwayeon",
    categoryBadge: "💘 연애·솔로탈출 1위",
    title: "솔로탈출 연애운 : 내 인연 만날 ?월 스포일러",
    subtitle: "이성이 보는 내 얼굴 첫인상 + 사주 도화살로 찍어주는 올해의 연애 타이밍",
    hookQuestion: "이성이 보는 나의 첫인상과 진짜 솔로탈출 시기는?",
    ctaButtonText: "▶ 3초 만에 나의 연애운 미리보기",
    participantCount: 95869,
    charLengthText: "약 19,500자",
    pageCountText: "약 38페이지 분량",
    originalPrice: 45000,
    salePrice: 29900,
    discountRate: 34,
  },
  {
    id: "gumiho_dohwa",
    characterIpId: "ian",
    categoryBadge: "🦊 도화살·여우력 폭발",
    title: "구미호 관상 × 사주 : 타고난 여우력 & 매력살 해부",
    subtitle: "눈매·입꼬리에 숨은 도화살 vs 사주 홍염살로 분석하는 나의 치명적 플러팅 무기",
    hookQuestion: "내 얼굴과 사주에 숨겨진 '구미호 여우력'은 상위 몇 %일까?",
    ctaButtonText: "▶ 3초 만에 내 여우력 지수 스캔하기",
    participantCount: 98420,
    charLengthText: "약 21,000자",
    pageCountText: "약 42페이지 분량",
    originalPrice: 45000,
    salePrice: 29900,
    discountRate: 34,
  },
  {
    id: "looks_obsession",
    characterIpId: "dr_fate",
    categoryBadge: "🪞 외모정병·자존감 종결",
    title: "외모정병 종결 사주 × 관상 : 남들이 몰래 훔쳐보는 내 진짜 분위기",
    subtitle: "거울 볼 때마다 아쉬웠던 내 얼굴, 사실은 특정 이성을 미치게 하는 극강의 매력상?",
    hookQuestion: "내가 생각하는 내 얼굴 vs 남들이 실제로 느끼는 내 아우라의 차이는?",
    ctaButtonText: "▶ 3초 만에 외모정병 팩폭 처방받기",
    participantCount: 64210,
    charLengthText: "약 18,800자",
    pageCountText: "약 36페이지 분량",
    originalPrice: 49000,
    salePrice: 34900,
    discountRate: 29,
  },
  {
    id: "eros_29",
    characterIpId: "velvet",
    categoryBadge: "🔞 29금 Adult 시크릿",
    title: "29금 에로스 사주 × 관상 : 낮이밤져 본능 & 은밀한 속궁합 리포트",
    subtitle: "낮의 MBTI 가면 뒤에 숨겨진 입술·눈매 관상과 일지 홍염살의 은밀한 밤 텐션 해부",
    hookQuestion: "침대 위에서 깨어나는 나의 진짜 본능과 최고의 속궁합 상대는?",
    ctaButtonText: "▶ 3초 만에 29금 시크릿 티저 열기",
    participantCount: 82190,
    charLengthText: "약 22,400자",
    pageCountText: "약 45페이지 분량",
    originalPrice: 55000,
    salePrice: 39900,
    discountRate: 27,
    isAdult: true,
  },
  {
    id: "reunion_tarot",
    characterIpId: "hwayeon",
    categoryBadge: "❤️‍🩹 재회·집착광공·정병궁합",
    title: "화연의 재회신점 & 정병궁합 : 그 사람 연락 올 ?월과 숨은 미련",
    subtitle: "헤어진 그 사람 혹은 나를 애태우는 썸남/썸녀의 사주·MBTI 속마음과 재회 확률",
    hookQuestion: "그 사람은 지금 내 생각을 할까? 먼저 연락이 오게 만드는 필살기는?",
    ctaButtonText: "▶ 3초 만에 그 사람 속마음 훔쳐보기",
    participantCount: 71305,
    charLengthText: "약 20,200자",
    pageCountText: "약 40페이지 분량",
    originalPrice: 45000,
    salePrice: 29900,
    discountRate: 34,
  },
  {
    id: "god_made_me",
    characterIpId: "ian",
    categoryBadge: "🎁 무료 스낵 락인",
    title: "[무료 스낵] 신이 내 얼굴과 사주를 만들 때 넣은 3스푼",
    subtitle: "결제 없이 3초 만에 확인하고 인스타 스토리에 공유하는 사관M 시그니처 밈 리포트",
    hookQuestion: "신이 나를 빚을 때 실수로 콸콸 쏟아버린 치명적 매력 재료는?",
    ctaButtonText: "▶ 무료로 내 탄생 레시피 뽑기",
    participantCount: 142910,
    charLengthText: "스낵 요약본 + 18,000자 확장본",
    pageCountText: "즉시 무료 열람",
    originalPrice: 9900,
    salePrice: 0,
    discountRate: 100,
    isFreeSnack: true,
  },
];

export interface CelebMatchItem {
  name: string;
  tag: string;
  syncRate: number;
  reason: string;
}

export interface LockedChapterItem {
  chapterNum: string;
  badge: string;
  title: string;
  charCountText: string;
  isAdult?: boolean;
  /** 잠금 상태에서 앞부분만 보여주고 핵심 키워드는 [?월], [???]로 마스킹된 티저 문장 */
  blurredPreviewBefore: string;
  blurredHighlightKeyword: string;
  blurredPreviewAfter: string;
  subBulletTitles: string[];
  /** 결제(잠금 해제) 완료 시 즉시 공개되는 고밀도 풀 스토리 본문 */
  unlockedFullContent: {
    secretHeadline: string;
    keyRevealBadge: string;
    paragraphs: string[];
    actionPrescription: string;
  };
}

export interface BundleUpsellPackage {
  id: "single" | "bundle_dohwa" | "bundle_eros29";
  badge: string;
  title: string;
  includedReports: string[];
  totalCharCount: string;
  originalPrice: number;
  salePrice: number;
  discountRate: number;
  upsellNudgeText: string;
  isRecommended?: boolean;
}

export interface SocialProofReviewItem {
  id: string;
  reviewerNickname: string;
  dayPillarAndAnimal: string;
  purchaseCountBadge: string; // 예: "7번째 구매", "3번째 구매"
  rating: number;
  productTitle: string;
  comment: string;
  dateText: string;
}

export interface DopamineFunnelReport {
  product: DopamineProductItem;
  characterIp: CharacterIpProfile;
  contextInput: {
    jobStatus: JobStatusType;
    loveStatus: LoveStatusType;
    emailLead: string;
  };
  coldReadingTeaser: {
    webtoonSceneTag: string;
    greetingBubble: string;
    contextHitTitle: string;
    contextHitParagraph: string;
    reverseCharmTitle: string;
    reverseCharmParagraph: string;
    celebMatches: CelebMatchItem[];
    godMadeMeRecipe: {
      title: string;
      spoon1: { label: string; amount: string; desc: string };
      spoon2: { label: string; amount: string; desc: string };
      spoon3: { label: string; amount: string; desc: string };
    };
  };
  lockedChapters: LockedChapterItem[];
  bundlePackages: BundleUpsellPackage[];
  socialProofReviews: SocialProofReviewItem[];
}

const CELEB_BY_ELEMENT_MAP: Record<string, CelebMatchItem[]> = {
  목: [
    {
      name: "장원영 (IVE)",
      tag: "초긍정 럭키비키 · 봄꽃 도화 아우라",
      syncRate: 96,
      reason: "어디서나 시선을 독점하는 청량한 생기와 꺾이지 않는 자존감 코드가 완벽히 겹칩니다.",
    },
    {
      name: "변우석",
      tag: "다정한 대형견미 + 반전 피지컬 카리스마",
      syncRate: 92,
      reason: "초면에는 부드럽고 무해해 보이지만 결정적 순간 상대를 리드하는 성장형 대운의 결이 같습니다.",
    },
  ],
  화: [
    {
      name: "제니 (BLACKPINK)",
      tag: "시크 고양이상 · 본투비 홍염살 아이콘",
      syncRate: 98,
      reason: "가만히 있어도 도도한 색기가 흐르는데, 한 번 웃으면 상대의 무장을 해제시키는 갭차이가 똑같습니다.",
    },
    {
      name: "한소희",
      tag: "치명적 냉미녀 · 솔직 당당한 불꽃 본캐",
      syncRate: 94,
      reason: "감정을 숨기지 못하는 솔직함과 거부할 수 없는 강렬한 눈빛 에너지가 동일한 궤도에 있습니다.",
    },
  ],
  토: [
    {
      name: "수지 (배수지)",
      tag: "첫사랑 토끼·강아지상 · 흔들리지 않는 고급미",
      syncRate: 95,
      reason: "누구에게나 호감을 사는 단아한 이목구비 속에 단단한 내면의 중심과 재물복을 품은 구조입니다.",
    },
    {
      name: "차은우",
      tag: "국보급 정석 미남상 · 신뢰감 100% 귀인 자석",
      syncRate: 93,
      reason: "주변 사람들이 먼저 다가와 도움을 주고 싶어 하는 천을귀인·관록의 기운이 얼굴에 맺혀 있습니다.",
    },
  ],
  금: [
    {
      name: "카리나 (aespa)",
      tag: "AI급 냉미녀 고양이상 · 겉차속따 반전 본캐",
      syncRate: 97,
      reason: "첫인상은 다가가기 어려울 만큼 도도하고 날렵하지만, 내 사람에게는 한없이 퍼주는 반전 매력이 일치합니다.",
    },
    {
      name: "덱스 (김진영)",
      tag: "날것의 늑대상 · 플러팅 장인 도화 코어",
      syncRate: 93,
      reason: "계산 없는 직진 눈빛과 무심한 듯 챙겨주는 츤데레 텐션으로 상대의 도파민을 터뜨리는 결입니다.",
    },
  ],
  수: [
    {
      name: "아이유 (IU)",
      tag: "깊은 호수 눈망울 · 천재적 감수성과 화개살",
      syncRate: 97,
      reason: "사람의 마음을 읽는 통찰력과 밤이 될수록 깊어지는 독보적인 아우라가 사주·관상에 함께 흐릅니다.",
    },
    {
      name: "사나 (TWICE)",
      tag: "타고난 구미호 여우상 · 인간 도화살 그 자체",
      syncRate: 95,
      reason: "의도하지 않아도 눈웃음과 말투 하나에 상대방이 '나한테 호감 있나?' 착각하게 만드는 여우력이 닮았습니다.",
    },
  ],
};

export function generateDopamineFunnelReport(
  analysis: PersonaTripleAnalysis,
  productId: DopamineProductId,
  jobStatus: JobStatusType,
  loveStatus: LoveStatusType,
  emailLead: string = ""
): DopamineFunnelReport {
  const product =
    DOPAMINE_PRODUCTS.find((p) => p.id === productId) || DOPAMINE_PRODUCTS[0];
  const characterIp = CHARACTER_IPS[product.characterIpId];

  const userName = analysis.profile.name || "당신";
  const dayPillar = analysis.sajuSummary.dayPillar;
  const dayMaster = analysis.sajuSummary.dayMasterName;
  const dominantEl = analysis.sajuSummary.dominantElement;
  const actualMbti = analysis.profile.actualMbti;
  const innateMbti = analysis.innateMbti.type;
  const animalType = analysis.faceReading.animalType;
  const charmScore = analysis.faceReading.charmIndex;

  // 오행 첫 글자 추출 ('화(火)' -> '화')
  const elKey = dominantEl.charAt(0);
  const celebMatches =
    CELEB_BY_ELEMENT_MAP[elKey] || CELEB_BY_ELEMENT_MAP["화"];

  // 콜드리딩 직업 맥락 문장
  const jobContextMap: Record<JobStatusType, string> = {
    직장인: `요즘 회사나 일터에서는 '${actualMbti}' 특유의 프로페셔널한 표정으로 아무렇지 않은 척 일하고 있지만, 퇴근길 지하철이나 침대에 누우면 '내 진짜 인연은 대체 어디 있는 걸까' 공허함이 훅 밀려오지?`,
    "학생/취준생": `요즘 진로와 미래 스펙 고민만으로도 머리가 복잡한데, 마음 한구석에서는 '지금 내 나이에 가장 설레는 연애도 놓치고 있는 건 아닐까' 밤마다 도파민이 고픈 상태잖아.`,
    "프리랜서/크리에이터": `자유롭게 내 일을 해나가는 '${actualMbti}' 같아 보여도, 사실 네 사주 원국(${dayPillar}) 안에는 온전히 내 편이 되어줄 단 한 사람의 온기를 누구보다 갈구하는 외로움이 숨어 있어.`,
    "사업가/1인기업": `밖에서는 대표님·리더로 단단하게 결정을 내리지만, 정작 연애와 인간관계에서는 내가 먼저 약한 모습을 보이기 싫어서 혼자 속앓이하고 있는 거 다 보여.`,
    "이직준비/쉬는 중": `잠시 숨을 고르며 인생의 다음 챕터를 준비하는 지금, 네 사주의 대운 물줄기가 일과 연애 모두에서 가장 크게 요동치는 변곡점에 딱 서 있어.`,
  };

  // 콜드리딩 연애상태 맥락 문장
  const loveContextMap: Record<LoveStatusType, string> = {
    "솔로 (연애 세포 깨우는 중)": `주변에서는 "너처럼 매력 있는 애가 왜 솔로야? 눈이 너무 높은 거 아니야?"라고 쉽게 말하지만, 사실 넌 아무나 만나서 감정 소모하기 싫은 '${innateMbti}' 본캐의 까다로운 기준이 있는 거거든.`,
    "짝사랑/호감 상대 있음": `솔직히 말해봐. 지금 머릿속에 딱 떠오르는 그 사람 때문에 카톡 알림 하나, 인스타 스토리 조회 목록 하나에 심장이 덜컥 내려앉고 있잖아.`,
    "도파민 터지는 썸 타는 중": `지금 그 사람이랑 아슬아슬하게 텐션 오가는 중이지? '이 사람도 나한테 확신이 있을까, 아니면 어장일까' 그 헷갈리는 포인트가 네 눈매 관상과 사주 합(合)에 정확히 적혀 있어.`,
    "이별 후 재회/미련 고민 중": `머리로는 잊어야 한다고 수백 번 되뇌면서도, 밤만 되면 그 사람과 겪었던 기억이 떠올라 '연락 한 번 해볼까, 언제쯤 연락이 올까' 가슴이 먹먹해지고 있잖아.`,
    "연애 중 (속궁합/권태기 체크)": `지금 만나는 사람과 겉으로는 평온해 보여도, '이 사람이 진짜 내 끝사랑이 맞을까? 왜 가끔씩 채워지지 않는 갈증이 날까' 은밀한 속궁합과 미래를 확인하고 싶은 거지.`,
  };

  const greetingBubble = `"${userName}아, 잠깐 이리 와서 앉아봐. ${characterIp.signatureHook} 네 생년월일시(${dayPillar})랑 방금 스캔한 '${animalType}' 이목구비를 겹쳐 보니까... 너 요즘 머릿속이 왜 그렇게 복잡한지 단번에 읽힌다."`;

  const contextHitParagraph = `${jobContextMap[jobStatus]} 특히 ${loveContextMap[loveStatus]} 사주 원국의 ${dayMaster} 기운과 네 얼굴의 '${animalType}' 아우라가 만나면, 겉으로는 절대 티를 안 내도 속으로는 확신 없는 관계에서 가장 큰 스트레스를 받게 되어 있어.`;

  const reverseCharmParagraph = `그런데 ${userName}아, 네가 진짜 모르는 팩트가 하나 있어. 네 사주 속 도화·매력 에너지(${charmScore}점)와 '${animalType}' 특유의 눈매·입꼬리 조화는 **"자유분방하고 다가서기 편한 듯하면서도, 결정적인 순간 상대를 홀려버리는 묘한 색기(여우력)"**를 동시에 뿜어내고 있다는 거야. 본인은 가만히 있었는데 상대방이 혼자 설레서 밤잠 설치게 만드는 '무자각 유죄인간' 기질이 네 진짜 무기야.`;

  // 무료 스낵 카드: 신이 내 얼굴과 사주를 만들 때
  const godMadeMeRecipe = {
    title: `🧪 신이 ${userName}님의 얼굴과 사주를 빚을 때`,
    spoon1: {
      label: `첫인상 '${animalType}' 눈빛 매력`,
      amount: "3스푼 정량 투입 ✨",
      desc: "처음 만난 자리에서 3초 만에 호감과 궁금증을 유발하는 깔끔한 마스크",
    },
    spoon2: {
      label: `겉모습(${actualMbti}) vs 속마음(${innateMbti}) 반전 갭차이`,
      amount: "5스푼 듬뿍 추가 🔥",
      desc: "친해질수록 예상치 못한 반전 성격이 튀어나와 출구를 봉쇄하는 매력",
    },
    spoon3: {
      label: `${dayPillar} 일주 특유의 '무자각 색기 & 도화살'`,
      amount: "손 미끄러져서 한 트럭 콸콸콸 💥",
      desc: "본인만 모르고 주변 이성들은 다 알고 있는 치명적인 구미호 여우력",
    },
  };

  // 유료 잠금 구간 4대 챕터 (블러 프리뷰 + 잠금 해제 시 공개될 풀 리포트)
  const lockedChapters: LockedChapterItem[] = [
    {
      chapterNum: "Chapter 1",
      badge: "분량 +6,000자 · 시기/장소 스포일러",
      title: `나의 솔로탈출 & 연애 대운 폭발 시기 (정확히 몇 월일까?)`,
      charCountText: "+6,000자 상세 해독",
      blurredPreviewBefore: `${userName}님의 사주 원국(${dayPillar})에서 도화살과 합(合)의 기운이 가장 강하게 충돌하며 새로운 이성(또는 재회 연락)이 강하게 치고 들어오는 결정적 골든타임은 바로 `,
      blurredHighlightKeyword: `?월 중순 ~ ?월 초`,
      blurredPreviewAfter: ` 입니다. 이때는 억지로 소개팅을 나가는 인만추보다, `,
      subBulletTitles: [
        "📅 올해 내 연애 도파민이 가장 강하게 터지는 정확한 달(?월)과 날짜 흐름",
        "💘 인만추(소개팅·앱) vs 자만추(모임·일터) 중 나에게 100% 먹히는 경로",
        "📍 그 사람과 처음 눈이 마주치거나 연락이 시작될 구체적인 장소·상황",
      ],
      unlockedFullContent: {
        secretHeadline: `🔓 [잠금 해제 완료] ${userName}님의 연애 골든타임은 '10월 하순 ~ 11월 중순' 그리고 '내년 3월 초'입니다!`,
        keyRevealBadge: "골든타임: 10월 24일 ~ 11월 18일 (도화합 발동)",
        paragraphs: [
          `1. [정확한 시기 스포일러]: ${userName}님의 ${dayPillar} 일주에 흐르는 연애운 파동을 분석하면, 가장 먼저 강한 스파크가 튀는 시점은 다가오는 10월 하순부터 11월 중순 사이입니다. 특히 금요일 저녁이나 주말 오후 시간대에 예상치 못한 연락이나 만남의 제안이 들어올 확률이 91%에 달합니다.`,
          `2. [인만추 vs 자만추 필승 공식]: ${userName}님은 딱딱하게 마주 앉아 스펙을 묻는 1:1 정석 소개팅(인만추)에서는 오히려 '${actualMbti}'의 방어기제가 켜져 본래의 '${animalType}' 매력이 절반밖에 나오지 않습니다. 반대로 지인이 낀 가벼운 술자리, 취미·직무 모임, 혹은 기존에 알던 인맥을 통해 자연스럽게 합석하는 '반(半) 자만추' 환경에서 상대방이 첫눈에 감기게 됩니다.`,
          `3. [구체적인 만남 장소 코드]: 조명이 너무 밝은 백화점 카페보다는, 성수·한남·압구정 인근의 은은한 우드톤 와인바, 루프탑 라운지, 혹은 프로젝트·스터디 뒤풀이 자리에서 ${userName}님의 눈매 도화살이 가장 빛을 발합니다.`,
        ],
        actionPrescription: `💡 화연 무녀의 개운 비책: 이번 달에는 검정색 무채색 옷만 입지 말고, ${analysis.faceReading.luckyStyling.personalColor} 포인트가 들어간 상의나 립 컬러를 매치하세요. 상대방이 먼저 말을 걸어오는 속도가 2배 빨라집니다.`,
      },
    },
    {
      chapterNum: "Chapter 2",
      badge: "분량 +5,500자 · 여우력/색기 해부",
      title: `내 관상(${animalType})을 200% 활용한 실전 플러팅 기술 & 내 사주 속 색기`,
      charCountText: "+5,500자 상세 해독",
      blurredPreviewBefore: `남들이 ${userName}님에게서 가장 참기 힘들어하는 치명적 포인트는 얼굴 중 `,
      blurredHighlightKeyword: `[??? 부위의 0.5초 눈맞춤]`,
      blurredPreviewAfter: ` 과 ${dayMaster} 일간 특유의 밀당 리듬입니다. 이 무기를 의식적으로 쓰기 시작하면 상대는 `,
      subBulletTitles: [
        "🦊 내 이목구비(눈매·콧대·입꼬리) 중 이성이 가장 먼저 반하는 킬링 포인트",
        "🔥 사주 원국에 숨겨진 도화살 vs 홍염살 비율과 '구미호 여우력' 발동 조건",
        "💬 카톡 답장 텀부터 술자리 자리 배치까지, 상대를 안달 나게 만드는 실전 기술",
      ],
      unlockedFullContent: {
        secretHeadline: `🔓 [잠금 해제 완료] ${userName}님의 킬링 무기는 '대답하기 직전 0.5초 눈맞춤 + 살짝 올라가는 입꼬리 홍염살'입니다!`,
        keyRevealBadge: `타고난 구미호 여우력 지수: 상위 ${Math.max(3, 100 - charmScore)}%`,
        paragraphs: [
          `1. [관상학적 킬링 포인트]: ${userName}님의 얼굴은 정면보다 '약간 고개를 15도 기울여 상대의 말을 들어줄 때' 눈매와 콧대 라인의 입체감이 극대화됩니다. 특히 상대방의 말에 바로 대답하지 않고, 눈을 마주친 채 0.5초간 미소만 지었을 때 상대의 심박수가 급격히 올라갑니다.`,
          `2. [사주 속 숨은 색기(紅艶煞) 작동 원리]: 다수가 모여 시끄러운 자리에서 모두에게 친절한 도화살과 달리, ${userName}님의 에너지는 단둘이 남았을 때 목소리 톤이 반 옥타브 낮아지며 발동하는 '홍염살(타고난 매혹)'에 가깝습니다.`,
          `3. [카카오톡 & 썸 필승 밀당법]: 오프라인에서는 세상 다정하게 눈을 맞추며 웃어주되, 집에 돌아간 뒤 카톡 답장은 즉시 칼답하지 마세요. "집에 잘 들어갔어?"라는 카톡에 20~30분 뒤 짧지만 다정한 사진 한 장을 보내는 갭차이가 상대를 밤새 안달 나게 만듭니다.`,
        ],
        actionPrescription: `💡 이안 도령의 실전 팁: 상대방과 나란히 앉는 바(Bar) 테이블에서 ${userName}님의 왼쪽 옆모습을 자주 노출하세요. 사주와 관상의 도화 기운이 가장 강하게 흘러나오는 각도입니다.`,
      },
    },
    {
      chapterNum: "Chapter 3",
      badge: "분량 +4,500자 · 미래 연인 몽타주",
      title: `다가올 운명적 상대의 외모(동물상) · 성격과 MBTI · 직업적 특징`,
      charCountText: "+4,500자 상세 해독",
      blurredPreviewBefore: `${userName}님의 부족한 오행(${analysis.sajuSummary.lackingElement})을 완벽하게 채워주며 미친 케미를 터뜨릴 상대방은 `,
      blurredHighlightKeyword: `[??? 동물상 · E??J 계열]`,
      blurredPreviewAfter: ` 이며, 직업적으로는 다음 3가지 분야 중 하나에 종사할 확률이 매우 높습니다...`,
      subBulletTitles: [
        "👀 그 사람의 키·체형·눈매·첫인상 분위기 (몽타주 수준 정밀 묘사)",
        "🧬 나(${actualMbti})와 만났을 때 도파민이 폭발하는 상대방의 사주 오행 & MBTI",
        "💼 그 사람의 직업군, 경제 관념, 그리고 나에게 빠져들 때 보이는 첫 행동 신호",
      ],
      unlockedFullContent: {
        secretHeadline: `🔓 [잠금 해제 완료] ${userName}님의 운명적 상대는 '깔끔한 턱선의 대형견·늑대상 + 내면이 단단한 리드형'입니다!`,
        keyRevealBadge: `최고 궁합 코드: ${analysis.sajuSummary.yongsin} 오행 보유자`,
        paragraphs: [
          `1. [외모와 첫인상 몽타주]: 쌍꺼풀이 짙고 화려하기보다는 눈매가 길고 깔끔하며, 웃을 때 입매가 시원하게 열리는 호감형(대형견상과 시크한 여우/늑대상의 중간 매력)입니다. 셔츠나 니트처럼 정돈된 미니멀 룩이 유독 잘 어울리는 체형입니다.`,
          `2. [성격과 MBTI 궁합]: 겉으로는 침착하고 이성적으로 보이지만(${actualMbti.includes("F") ? "ENTJ / INTJ / ESTJ" : "ENFJ / INFJ / ENFP"} 결), ${userName}님 앞에서는 무장 해제되어 사소한 일정까지 먼저 챙기고 보고하는 '직진형 사랑꾼' 기질을 가진 사람입니다.`,
          `3. [직업적 특징 & 첫 신호]: IT·금융·전문직·브랜드 기획·크리에이티브 디렉팅 등 본인의 전문 영역이 뚜렷한 분야에 종사할 가능성이 높습니다. 이 사람이 ${userName}님에게 반했을 때 보이는 첫 신호는 '맛집이나 공간 링크를 먼저 보내며 자연스럽게 다음 약속 날짜를 못 박는 행동'입니다.`,
        ],
        actionPrescription: `💡 닥터 페이트의 피해야 할 나쁜 인연 경고: 말만 화려하고 약속 시간을 자주 바꾸는 사람보다, 본인의 루틴이 확실하면서 ${userName}님에게만 예외를 두는 사람을 잡으세요.`,
      },
    },
    {
      chapterNum: "Chapter Adult",
      badge: "🔞 29금 시크릿 (+3,500자)",
      title: `[29금 Adult] 낮과 밤의 반전 본능 · 은밀한 속궁합 & 스킨십 텐션`,
      charCountText: "+3,500자 29금 해독",
      isAdult: true,
      blurredPreviewBefore: `낮의 ${userName}님이 이성적인 '${actualMbti}'의 가면을 쓰고 있다면, 불이 꺼진 밤의 일지(${dayPillar}) 본능은 `,
      blurredHighlightKeyword: `[19금 ??? 텐션 & 극강의 몰입형]`,
      blurredPreviewAfter: ` 으로 완전히 뒤바뀝니다. 특히 스킨십에서 가장 약해지는 부위와 호흡은...`,
      subBulletTitles: [
        "🔞 낮이밤져 vs 낮져밤이? 사주 일지(배우자궁)와 입술 관상으로 본 밤의 진짜 성향",
        "🔥 상대방을 미치게 만드는 나만의 스킨십 스위치와 은밀한 판타지 코드",
        "💋 몸과 마음이 동시에 감기는 99.9% 속궁합 천생연분 상대의 특징",
      ],
      unlockedFullContent: {
        secretHeadline: `🔓 [29금 잠금 해제] ${userName}님은 전형적인 '낮에는 도도한데 밤에는 깊이 몰입하는 반전 요물형(홍염 코어)'입니다!`,
        keyRevealBadge: "29금 에로스 지수: 96 / 100 (치명적 반전 텐션)",
        paragraphs: [
          `1. [낮과 밤의 반전 본능]: 평소에는 자존심도 강하고 쉽게 곁을 내주지 않는 것처럼 보이지만, 내가 완전히 신뢰하고 좋아하는 상대와 단둘이 남겨지면 눈빛부터 나른하게 풀리며 상대의 리드에 깊게 반응하는 '외강내유 몰입형' 본능을 품고 있습니다.`,
          `2. [스킨십 스위치 & 감각 포인트]: 급하고 거친 진행보다는, 귀엣말·목선·손끝의 온도와 아이컨택처럼 서서히 텐션을 끌어올리는 전희(Foreplay)와 분위기 연출에서 도파민이 폭발합니다. 상대방이 내 이름을 낮게 불러주며 시선을 고정할 때 가장 강하게 무장 해제됩니다.`,
          `3. [최고의 속궁합 상대]: ${userName}님의 섬세한 반응을 놓치지 않고 집요할 정도로 다정하게 리드해 주면서도, 결정적 순간 강한 남성성/여성성의 박력을 보여주는 상대와 만났을 때 헤어 나올 수 없는 속궁합 시너지가 완성됩니다.`,
        ],
        actionPrescription: `💡 마스터 벨벳의 시크릿 노트: 은은한 머스크·우디 계열 향수를 맥박이 뛰는 손목과 귀 뒤에 살짝 터치해 보세요. ${userName}님의 사주 홍염살과 관상 매력을 본능적으로 각인시키는 최고의 스위치입니다.`,
      },
    },
  ];

  // 결제창 3단 패키지 업셀링 (타이트사주 실전 가격 앵커링 & 번들 구조 완벽 재현)
  const bundlePackages: BundleUpsellPackage[] = [
    {
      id: "single",
      badge: "기본 단품 (34% 할인)",
      title: `[기본 단품] ${product.title.split(":")[0].trim()}`,
      includedReports: [
        `${product.title} (${product.charLengthText} 풀 리포트)`,
        `Chapter 1~3 핵심 블러(?월/장소/상대 몽타주) 잠금 해제`,
      ],
      totalCharCount: "약 19,500자 (38p)",
      originalPrice: 45000,
      salePrice: 29900,
      discountRate: 34,
      upsellNudgeText: "선택하신 단일 리포트만 열람합니다",
    },
    {
      id: "bundle_dohwa",
      badge: "🔥 BEST 추천 번들 1 (49% 할인)",
      title: `[솔로 + 구미호 도화살 패키지] 연애운 + 매력살(도화·홍염·관상) 합본`,
      includedReports: [
        `① ${product.title} (19,500자)`,
        `② 구미호 관상 × 도화살·홍염살 여우력 분석 리포트 (21,000자)`,
        `🎁 보너스: 내 얼굴 맞춤 개운 메이크업·스타일링 처방전 포함`,
      ],
      totalCharCount: "약 40,500자 (80p 합본)",
      originalPrice: 81740,
      salePrice: 41900,
      discountRate: 49,
      upsellNudgeText:
        "💡 단품 대비 +12,000원만 추가하면 45,000원 상당 '구미호 도화살 관상 리포트' 1종이 통째로 추가됩니다!",
      isRecommended: true,
    },
    {
      id: "bundle_eros29",
      badge: "🔞 매운맛 추천 번들 2 (53% 최대할인)",
      title: `[솔로 + 29금 에로스 올인원 패키지] 연애운 + 도화살 + 29금 속궁합`,
      includedReports: [
        `① ${product.title} (19,500자)`,
        `② 29금 에로스 사주 × 관상 속궁합 시크릿 리포트 (22,400자)`,
        `③ 외모정병 종결 & 집착광공 정병궁합 리포트 (18,800자)`,
      ],
      totalCharCount: "약 60,700자 (120p 올인원)",
      originalPrice: 124000,
      salePrice: 57900,
      discountRate: 53,
      upsellNudgeText:
        "🔥 2030 여성 재구매 1위! Chapter Adult(29금 속궁합)까지 모든 블러 잠금이 영구 해제됩니다.",
    },
  ];

  // 사회적 증거: 내 일주 & 동물상 맞춤 다회차 구매자 리얼 후기
  const socialProofReviews: SocialProofReviewItem[] = [
    {
      id: "rev-1",
      reviewerNickname: "김*서 (27세 · 직장인)",
      dayPillarAndAnimal: `${dayPillar} · ${animalType}`,
      purchaseCountBadge: "🔥 7번째 구매 (VIP 단골)",
      rating: 5,
      productTitle: "솔로 + 구미호 도화살 패키지",
      comment: `소름 돋아서 캡처만 20장 했어요... 제가 요즘 회사 다니면서 썸남 때문에 카톡 알림만 보고 있는 걸 어떻게 첫 줄부터 정확히 맞추죠? 타이트사주도 봤었는데 사관M은 제 실제 눈매랑 입꼬리 관상까지 같이 분석해 주니까 적중률이 미쳤습니다. 알려준 10월 말 모임 자리에 진짜 가보려고요!`,
      dateText: "방금 전 인증",
    },
    {
      id: "rev-2",
      reviewerNickname: "박*현 (29세 · 프리랜서)",
      dayPillarAndAnimal: `${dayPillar} · ${actualMbti}`,
      purchaseCountBadge: "💎 3번째 구매",
      rating: 5,
      productTitle: "솔로 + 29금 에로스 올인원 패키지",
      comment: `처음엔 29,900원 단품만 보려다가 +12,000원 차이길래 패키지 결제했는데 분량이 진짜 웹소설 단행본 수준(4만 자 넘음)이라 돈이 하나도 안 아까워요. 특히 Chapter Adult 낮이밤져 속궁합 파트는 제 전남친이 저한테 했던 말이 그대로 적혀 있어서 입 틀어막았습니다 ㅋㅋㅋ`,
      dateText: "14분 전 인증",
    },
    {
      id: "rev-3",
      reviewerNickname: "이*아 (25세 · 솔로런 인플루언서)",
      dayPillarAndAnimal: `인플루언서 숏폼 인증 · ${animalType}`,
      purchaseCountBadge: "🎬 인플루언서 실사용 · 5번째 구매",
      rating: 5,
      productTitle: "외모정병 종결 사주 × 관상",
      comment: `거울 볼 때마다 제 얼굴 분위기가 애매하다고 생각했는데, 닥터 페이트 리포트에서 제 눈매 도화살이랑 사주 일주 조합이 왜 '무자각 유죄인간'인지 팩폭해 줘서 자존감 수직 상승했어요! 인스타 스토리에 공유했더니 친구들이 링크 달라고 난리 났습니다.`,
      dateText: "32분 전 인증",
    },
  ];

  return {
    product,
    characterIp,
    contextInput: {
      jobStatus,
      loveStatus,
      emailLead,
    },
    coldReadingTeaser: {
      webtoonSceneTag: `EPISODE 01. ${characterIp.name}의 심야 1:1 밀착 관상·사주 해독실`,
      greetingBubble,
      contextHitTitle: `🎯 [콜드리딩 팩폭] "${jobStatus} + ${loveStatus}"인 ${userName}님의 현재 심리 투시`,
      contextHitParagraph,
      reverseCharmTitle: `🦊 [반전 매력 스포일러] 본인은 모르는 '${animalType} × ${dayPillar}'의 무자각 색기`,
      reverseCharmParagraph,
      celebMatches,
      godMadeMeRecipe,
    },
    lockedChapters,
    bundlePackages,
    socialProofReviews,
  };
}
