// src/lib/gyeol-digital-catalog.ts
// GYEOL | 결 — 100% 디지털 · 무재고 · 초고마진 모바일 퍼스트 랜딩 카탈로그

export type GyeolTierId =
  | "amulet"
  | "screening"
  | "signature"
  | "executive"
  | "concierge";

export interface GyeolDigitalTier {
  id: GyeolTierId;
  code: string;
  name: string;
  subtitle: string;
  price: number;
  billing: string;
  turnaround: string;
  badge?: string;
  highlight?: boolean;
  includes: string[];
}

export const GYEOL_DIGITAL_TIERS: GyeolDigitalTier[] = [
  {
    id: "amulet",
    code: "ENTRY",
    name: "디지털 결 부적",
    subtitle: "커피 한 잔 가격의 용신 맞춤 잠금화면 · 워치 페이스",
    price: 5900,
    billing: "1회 · 즉시 전달",
    turnaround: "자동 생성",
    includes: [
      "9:16 고화질 잠금화면 & 홈 배경 2종",
      "내 부족 오행(용신) 컬러 · 3줄 처방",
      "SNS 스토리 공유용 미니 카드",
    ],
  },
  {
    id: "screening",
    code: "LIGHT",
    name: "라이트 3축 진단",
    subtitle: "사주 × 관상 × MBTI 핵심 요약 + 1분 음성",
    price: 19000,
    billing: "1회 · 상위 결제 시 전액 차감",
    turnaround: "24시간 이내",
    includes: [
      "사주 본캐 vs MBTI 부캐 정합성 점수",
      "관상 첫인상 핵심 요약 & 보완 컬러",
      "1분 음성 요약 + 디지털 결 부적 1종",
    ],
  },
  {
    id: "signature",
    code: "SIGNATURE",
    name: "시그니처 결 리포트",
    subtitle: "심층 웹북 · A4 인쇄 PDF · 5분 풀 음성 브리핑",
    price: 79000,
    billing: "1회 · 마스터 최종 감수",
    turnaround: "영업일 1~2일",
    badge: "BEST · 가장 많이 선택",
    highlight: true,
    includes: [
      "사주 × 관상 × MBTI 교차 전략 웹북 (/report)",
      "셀프 인쇄용 고화질 A4 PDF + 포켓 결 카드",
      "출퇴근길에 듣는 5분 맞춤형 음성 브리핑",
      "디지털 결 부적 2종 + 12개월 타이밍 달력",
    ],
  },
  {
    id: "executive",
    code: "PREMIUM",
    name: "프리미엄 궁합 & 세션",
    subtitle: "3중 궁합 + 1:1 온라인/음성 상담 30분",
    price: 159000,
    billing: "1회 · 비대면 프라이빗",
    turnaround: "영업일 2~3일",
    includes: [
      "시그니처 결 리포트 전체 구성 포함",
      "사주(40%) × 관상(30%) × MBTI(30%) 3중 궁합",
      "1:1 온라인·음성 맞춤 상담 30분",
      "상담 핵심 요약 + 실행 체크리스트",
    ],
  },
  {
    id: "concierge",
    code: "MEMBERSHIP",
    name: "월간 결 컨시어지",
    subtitle: "매월 1일 음성 · 카톡 3줄 · 새 디지털 부적",
    price: 39000,
    billing: "월 구독 · 언제든 해지",
    turnaround: "매월 1일 자동 발송",
    badge: "구독 인기",
    includes: [
      "고객 전용 장기 기억 룸 (지난 고민 누적)",
      "매월 초 3분 음성 브리핑 + 카톡 핵심 3줄",
      "이달의 기운을 담은 새 디지털 결 부적",
      "중요 약속·미팅 전 Q&A 월 2회",
    ],
  },
];

export interface GyeolOrderBump {
  id: string;
  title: string;
  desc: string;
  price: number;
  tag: string;
}

export const GYEOL_ORDER_BUMPS: GyeolOrderBump[] = [
  {
    id: "amulet-pack",
    title: "디지털 결 부적 풀팩",
    desc: "잠금화면 + 워치 + 태블릿/PC 배경화면",
    price: 5900,
    tag: "즉시 다운로드",
  },
  {
    id: "voice-5m",
    title: "5분 맞춤형 음성 브리핑",
    desc: "글 대신 이어폰으로 듣는 나만의 오디오",
    price: 9900,
    tag: "인기 옵션",
  },
  {
    id: "mini-match",
    title: "상대방 1인 3축 미니 궁합",
    desc: "연인 · 배우자 · 동업자와의 호흡 포인트",
    price: 14900,
    tag: "커플·동업",
  },
];

export interface GyeolMatrixTab {
  id: "saju_mbti" | "saju_face" | "triple_timing";
  label: string;
  badge: string;
  question: string;
  oldWay: string;
  gyeolWay: string;
  metricLabel: string;
  metricValue: string;
}

export const GYEOL_MATRIX_TABS: GyeolMatrixTab[] = [
  {
    id: "saju_mbti",
    label: "사주 × MBTI",
    badge: "내면 갭 해부",
    question: "왜 남들보다 열심히 사는데 계속 지칠까?",
    oldWay: "“올해 운이 안 좋네요. 조심하세요.” (막연한 공포)",
    gyeolWay:
      "타고난 사주 본캐(예: INFJ)와 사회생활 부캐(예: ENTJ)의 충돌 지점을 찾아 번아웃을 끊는 휴식·업무 리듬을 설계합니다.",
    metricLabel: "본캐·부캐 정합성",
    metricValue: "75%",
  },
  {
    id: "saju_face",
    label: "사주 × 관상",
    badge: "개운 이미지",
    question: "어떻게 하면 신뢰와 기회가 자연스럽게 붙을까?",
    oldWay: "“눈이 좋고 코가 복스럽네요.” (단순 칭찬)",
    gyeolWay:
      "사주에 부족한 오행(용신)을 표정·퍼스널 컬러·헤어·디지털 결 부적 컬러로 채워 첫인상 에너지를 완성합니다.",
    metricLabel: "아우라 보완 지수",
    metricValue: "+34%",
  },
  {
    id: "triple_timing",
    label: "3축 타이밍·궁합",
    badge: "결정 전략",
    question: "이 선택·이 사람, 지금 밀어붙여도 될까?",
    oldWay: "“궁합이 82점입니다.” (근거 없는 숫자)",
    gyeolWay:
      "사주(40%) · 관상(30%) · MBTI(30%)를 교차해 이직·창업·결혼 전 실패 확률을 줄이는 시기와 대화 전략을 제시합니다.",
    metricLabel: "결정 확신도",
    metricValue: "92%",
  },
];

export interface OhaengAmuletStyle {
  id: "wood" | "fire" | "earth" | "metal" | "water";
  hanja: string;
  label: string;
  keyword: string;
  energyName: string;
  sealTag: string;
  affirmation: string;
  bgGradient: string;
  canvasBg: string;
  accent: string;
  accentSoft: string;
  ring: string;
  auraBg: string;
}

export const OHAENG_AMULET_STYLES: OhaengAmuletStyle[] = [
  {
    id: "earth",
    hanja: "土",
    label: "토 · 중심",
    keyword: "안정 · 자산 · 균형",
    energyName: "황금의 기운이 중심으로 모입니다",
    sealTag: "CENTER · WEALTH",
    affirmation: "흔들리지 않는 나의 중심이 귀한 기회를 모은다.",
    bgGradient: "from-[#22170D] via-[#0E0A07] to-[#2B1D0F]",
    canvasBg:
      "radial-gradient(circle at 50% 44%, rgba(223,188,133,0.28) 0%, rgba(168,125,68,0.12) 34%, rgba(14,10,7,0.96) 72%), linear-gradient(180deg, #21160B 0%, #0B0806 52%, #26190C 100%)",
    accent: "#E2C28D",
    accentSoft: "#C8A97E",
    ring: "rgba(226, 194, 141, 0.55)",
    auraBg: "rgba(218, 178, 112, 0.34)",
  },
  {
    id: "metal",
    hanja: "金",
    label: "금 · 결단",
    keyword: "재물 · 커리어 · 선명함",
    energyName: "맑은 백금의 기운이 선명히 스며듭니다",
    sealTag: "CLARITY · FORTUNE",
    affirmation: "불필요한 것을 덜어낼수록 본질과 재물이 빛난다.",
    bgGradient: "from-[#1A202A] via-[#0B0E14] to-[#242C39]",
    canvasBg:
      "radial-gradient(circle at 50% 44%, rgba(226,234,244,0.28) 0%, rgba(154,174,199,0.13) 34%, rgba(10,13,18,0.97) 72%), linear-gradient(180deg, #171E28 0%, #080A0F 52%, #1E2734 100%)",
    accent: "#E6EEF7",
    accentSoft: "#BAC8DA",
    ring: "rgba(230, 238, 247, 0.55)",
    auraBg: "rgba(205, 220, 238, 0.32)",
  },
  {
    id: "water",
    hanja: "水",
    label: "수 · 지혜",
    keyword: "소통 · 통찰 · 귀인",
    energyName: "깊은 청수의 기운이 유연하게 흐릅니다",
    sealTag: "FLOW · BENEFACTOR",
    affirmation: "깊이 흐르는 나의 지혜가 귀인과 제 길을 부른다.",
    bgGradient: "from-[#0D2140] via-[#070E1B] to-[#132C52]",
    canvasBg:
      "radial-gradient(circle at 50% 44%, rgba(132,193,245,0.3) 0%, rgba(58,118,184,0.16) 36%, rgba(6,13,26,0.97) 74%), linear-gradient(180deg, #0D203D 0%, #060B16 52%, #112A4F 100%)",
    accent: "#9DD0F8",
    accentSoft: "#6EAEE6",
    ring: "rgba(157, 208, 248, 0.58)",
    auraBg: "rgba(105, 174, 238, 0.34)",
  },
  {
    id: "fire",
    hanja: "火",
    label: "화 · 매력",
    keyword: "도화 · 존재감 · 브랜딩",
    energyName: "따뜻한 홍금의 기운이 환하게 피어오릅니다",
    sealTag: "RADIANCE · AURA",
    affirmation: "내 고유한 온도가 사람과 빛나는 기회를 당긴다.",
    bgGradient: "from-[#351118] via-[#12070A] to-[#40151C]",
    canvasBg:
      "radial-gradient(circle at 50% 44%, rgba(242,155,130,0.32) 0%, rgba(196,86,78,0.16) 36%, rgba(18,7,10,0.97) 74%), linear-gradient(180deg, #331017 0%, #100608 52%, #3D141B 100%)",
    accent: "#F4B09A",
    accentSoft: "#E08974",
    ring: "rgba(244, 176, 154, 0.58)",
    auraBg: "rgba(232, 128, 106, 0.36)",
  },
  {
    id: "wood",
    hanja: "木",
    label: "목 · 성장",
    keyword: "시작 · 실행 · 확장",
    energyName: "싱그러운 청옥의 생기가 위로 뻗어오릅니다",
    sealTag: "GROWTH · VITALITY",
    affirmation: "오늘 심은 결심이 다음 계절의 울창한 숲이 된다.",
    bgGradient: "from-[#0D2B21] via-[#07120E] to-[#12362A]",
    canvasBg:
      "radial-gradient(circle at 50% 44%, rgba(126,214,176,0.3) 0%, rgba(56,142,108,0.15) 36%, rgba(6,16,12,0.97) 74%), linear-gradient(180deg, #0D2920 0%, #06100C 52%, #113428 100%)",
    accent: "#90DFBC",
    accentSoft: "#63BE98",
    ring: "rgba(144, 223, 188, 0.58)",
    auraBg: "rgba(102, 200, 158, 0.34)",
  },
];

export const GYEOL_FAQ_ITEMS = [
  {
    q: "실물 배송 없이도 소장할 수 있나요?",
    a: "네. 웹북(/report) 평생 열람은 물론 인쇄소에 바로 맡길 수 있는 고화질 A4 PDF와 포켓 결 카드, 스마트폰 잠금화면용 디지털 결 부적을 모두 제공합니다. 택배 대기·파손 걱정 없이 빠르게 받아보실 수 있습니다.",
  },
  {
    q: "얼굴 사진이나 개인정보가 외부에 유출되지 않나요?",
    a: "GYEOL | 결은 Zero-Leak 익명화 원칙을 따릅니다. 실명·연락처·생년월일 원본은 고객 코드(예: VIP-XXXX)로 마스킹 처리되어 외부 AI 모델로 전달되지 않습니다.",
  },
  {
    q: "일반 사주 앱과 정확히 무엇이 다른가요?",
    a: "사주만 단편적으로 보지 않고 타고난 결(사주), 드러난 결(관상), 마음의 결(MBTI) 3가지를 동시에 교차 분석합니다. 또한 긴 글만 주지 않고 5분 맞춤형 음성 브리핑과 디지털 결 부적까지 한 번에 제공합니다.",
  },
  {
    q: "₩19,000 라이트 3축 진단을 먼저 해봐도 되나요?",
    a: "물론입니다. 먼저 부담 없이 경험하신 뒤 시그니처 결 리포트(₩79,000) 이상으로 업그레이드하시면 앞서 결제하신 ₩19,000을 전액 차감해 드립니다.",
  },
];

export interface GyeolChipOption {
  id: string;
  label: string;
  desc: string;
  elementHint: OhaengAmuletStyle["id"];
}

export const GYEOL_IMPRESSION_OPTIONS: GyeolChipOption[] = [
  { id: "calm", label: "차분하고 단정한", desc: "신중하고 믿음직한 분위기", elementHint: "earth" },
  { id: "warm", label: "부드럽고 다정한", desc: "편안하게 말을 걸게 되는 인상", elementHint: "wood" },
  { id: "sharp", label: "또렷하고 신뢰감 있는", desc: "일 잘할 것 같은 선명한 인상", elementHint: "metal" },
  { id: "deep", label: "신비롭고 깊이 있는", desc: "생각이 깊고 매력적인 분위기", elementHint: "water" },
  { id: "bright", label: "밝고 에너지 넘치는", desc: "주변을 환하게 만드는 인상", elementHint: "fire" },
  { id: "chic", label: "깔끔하고 세련된", desc: "도회적이고 감각적인 분위기", elementHint: "metal" },
];

export interface GyeolConcernOption extends GyeolChipOption {
  truthLine: string;
  comfortLine: string;
  hopeLine: string;
}

export const GYEOL_CONCERN_OPTIONS: GyeolConcernOption[] = [
  {
    id: "career",
    label: "이직 · 커리어",
    desc: "움직일 시기와 강점 찾기",
    elementHint: "metal",
    truthLine: "일 자체가 힘든 게 아니라, 맞지 않는 역할에서 혼자 너무 오래 버틴 것이 문제입니다.",
    comfortLine: "지금 지친 건 능력이 부족해서가 아니에요. 당신의 그릇과 자리가 잠시 어긋났을 뿐입니다.",
    hopeLine: "다가오는 분기엔 무리한 도약보다 내 강점이 빛나는 포지션과 이동 타이밍을 먼저 좁히면 길이 열립니다.",
  },
  {
    id: "love",
    label: "연애 · 결혼",
    desc: "잘 맞는 인연과 대화법",
    elementHint: "fire",
    truthLine: "좋은 사람이 없는 게 아니라, 늘 내가 먼저 맞춰주고 상처받는 패턴을 반복하고 있어요.",
    comfortLine: "마음이 깊어서 생기는 고민입니다. 조금 서툴렀던 건 사랑에 진심이었다는 증거예요.",
    hopeLine: "내 부족한 오행을 채워주는 상대의 결을 알면, 억지 노력 없이도 편안한 인연을 만날 수 있습니다.",
  },
  {
    id: "wealth",
    label: "재물 · 투자",
    desc: "돈이 모이는 흐름과 습관",
    elementHint: "earth",
    truthLine: "돈이 안 벌리는 게 아니라, 불안할 때 내린 성급한 결정이 수익을 깎고 있습니다.",
    comfortLine: "열심히 살아오신 흔적은 분명합니다. 지금은 방향만 살짝 틀어주면 자산이 모이는 구간이에요.",
    hopeLine: "지출·투자에서 딱 하나만 멈추고 나에게 맞는 축적 리듬을 잡으면 하반기 흐름이 훨씬 단단해집니다.",
  },
  {
    id: "relation",
    label: "인간관계",
    desc: "나를 지키는 거리와 귀인",
    elementHint: "water",
    truthLine: "사람에게 지치는 이유는, 거절하지 못하고 선 밖의 감정까지 떠안기 때문입니다.",
    comfortLine: "다정함이 죄는 아닙니다. 다만 이제는 그 다정함의 1순위를 나에게 돌려줄 때예요.",
    hopeLine: "나와 주파수가 맞는 귀인의 특징을 알면, 가까이 둘 사람과 거리를 둘 사람이 한눈에 정리됩니다.",
  },
  {
    id: "self",
    label: "나 자신 찾기",
    desc: "번아웃 해소와 본캐 회복",
    elementHint: "wood",
    truthLine: "남들보다 열심히 사는데 공허한 건, 내 본캐가 아니라 사회용 부캐로만 살고 있어서예요.",
    comfortLine: "방향을 잃은 게 아니라, 진짜 나의 결을 찾을 준비가 막 끝난 시점입니다.",
    hopeLine: "사주·관상·MBTI가 만나는 지점에서 다시 설레는 나만의 속도를 찾으실 수 있습니다.",
  },
];
