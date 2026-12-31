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
    subtitle: "용신 맞춤형 스마트폰 잠금화면 · 워치 페이스",
    price: 15000,
    billing: "1회 · 즉시 전달",
    turnaround: "자동 생성",
    includes: [
      "9:16 고화질 잠금화면 & 홈 배경 2종",
      "내 용신(부족 오행) 컬러 · 키워드 3줄 처방",
      "인스타그램 스토리 공유용 미니 카드",
    ],
  },
  {
    id: "screening",
    code: "TIER 00",
    name: "Private Screening",
    subtitle: "3축 정합성 프리뷰 + 1분 음성 요약",
    price: 49000,
    billing: "1회 · 상위 결제 시 전액 차감",
    turnaround: "24시간 이내",
    includes: [
      "사주 본캐 vs MBTI 부캐 정합성 점수",
      "관상 인상 핵심 요약 & 보완 컬러 처방",
      "1분 음성 요약 + 디지털 결 부적 1종",
    ],
  },
  {
    id: "signature",
    code: "TIER 01",
    name: "Signature Dossier",
    subtitle: "100p급 웹북 · 인쇄 PDF · 5분 풀 음성 브리핑",
    price: 290000,
    billing: "1회 · 마스터 최종 감수",
    turnaround: "영업일 2~3일",
    badge: "BEST · 주력",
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
    code: "TIER 02",
    name: "Executive & Couple",
    subtitle: "3중 궁합 + 1:1 온라인/음성 세션 40분",
    price: 690000,
    billing: "1회 · 비대면 프라이빗",
    turnaround: "영업일 3~5일",
    includes: [
      "Signature Dossier 전체 구성 포함",
      "사주(40%) × 관상(30%) × MBTI(30%) 3중 궁합",
      "1:1 온라인·음성 전략 세션 40분 (택배 없음)",
      "세션 핵심 요약 + 실행 체크리스트",
    ],
  },
  {
    id: "concierge",
    code: "TIER 03",
    name: "Monthly Concierge",
    subtitle: "매월 1일 음성 · 카톡 3줄 · 새 디지털 부적",
    price: 190000,
    billing: "월 구독 · 언제든 해지",
    turnaround: "매월 1일 자동 발송",
    badge: "MEMBERSHIP",
    includes: [
      "AKAR 고객 전용 장기 기억 룸 (이력 누적)",
      "매월 초 3분 음성 브리핑 + 카톡 핵심 3줄",
      "이달의 기운을 담은 새 디지털 결 부적",
      "중요 미팅·계약·약속 전 Q&A 4회",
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
    desc: "잠금화면 + 애플워치 + 태블릿/PC 배경화면",
    price: 15000,
    tag: "즉시 다운로드",
  },
  {
    id: "voice-5m",
    title: "5분 맞춤형 음성 브리핑",
    desc: "글 대신 이어폰으로 듣는 나만의 1:1 오디오",
    price: 19000,
    tag: "인기 옵션",
  },
  {
    id: "mini-match",
    title: "상대방 1인 3축 미니 궁합",
    desc: "연인 · 배우자 · 동업자와의 호흡/갈등 포인트",
    price: 29000,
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
  affirmation: string;
  bgGradient: string;
  accent: string;
  ring: string;
}

export const OHAENG_AMULET_STYLES: OhaengAmuletStyle[] = [
  {
    id: "earth",
    hanja: "土",
    label: "토 · 중심",
    keyword: "안정 · 자산 · 균형",
    affirmation: "흔들리지 않는 나의 중심이 기회를 모은다.",
    bgGradient: "from-[#17130E] via-[#0B0B0D] to-[#1A1510]",
    accent: "#C8A97E",
    ring: "rgba(200, 169, 126, 0.45)",
  },
  {
    id: "metal",
    hanja: "金",
    label: "금 · 결단",
    keyword: "재물 · 커리어 · 선명함",
    affirmation: "불필요한 것을 덜어낼수록 본질이 빛난다.",
    bgGradient: "from-[#14171C] via-[#0A0C0F] to-[#1B1F26]",
    accent: "#D6DCE4",
    ring: "rgba(214, 220, 228, 0.45)",
  },
  {
    id: "water",
    hanja: "水",
    label: "수 · 지혜",
    keyword: "소통 · 통찰 · 귀인",
    affirmation: "깊이 흐르는 생각은 반드시 제 길을 찾는다.",
    bgGradient: "from-[#0C1524] via-[#080B12] to-[#101C30]",
    accent: "#9AB4D6",
    ring: "rgba(154, 180, 214, 0.45)",
  },
  {
    id: "fire",
    hanja: "火",
    label: "화 · 매력",
    keyword: "도화 · 존재감 · 브랜딩",
    affirmation: "내 고유한 온도가 사람을 끌어당긴다.",
    bgGradient: "from-[#211014] via-[#0D090A] to-[#261318]",
    accent: "#D9A49A",
    ring: "rgba(217, 164, 154, 0.45)",
  },
  {
    id: "wood",
    hanja: "木",
    label: "목 · 성장",
    keyword: "시작 · 실행 · 확장",
    affirmation: "오늘 심은 결심이 다음 계절의 숲이 된다.",
    bgGradient: "from-[#0E1B16] via-[#080C0A] to-[#11221B]",
    accent: "#9BC4AE",
    ring: "rgba(155, 196, 174, 0.45)",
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
    q: "₩49,000 Private Screening을 먼저 해봐도 되나요?",
    a: "물론입니다. 먼저 가볍게 경험하신 뒤 Signature Dossier(₩290,000) 이상으로 업그레이드하시면 앞서 결제하신 ₩49,000을 전액 차감해 드립니다.",
  },
];
