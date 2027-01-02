// src/lib/saju-mbti-knowledge.ts
// GYEOL | 결 — 고전 명리학 5대 원전 × 현대 MBTI(인지기능·융 심리유형론) 통합 데이터베이스

export interface SajuClassicRef {
  title: string;
  source: string;
  axis: string;
  insight: string;
}

export const SAJU_CLASSICS_DB: SajuClassicRef[] = [
  {
    title: "격국(格局) · 성취 구조",
    source: "《자평진전(子平眞詮)》",
    axis: "월지 기준 사회적 역할 & 직업 적성",
    insight: "월령(태어난 달의 기운)에서 어떤 그릇이 서는지 읽으면, 단순한 성격을 넘어 커리어에서 가장 큰 성과를 내는 구조와 협업 방식을 파악할 수 있습니다.",
  },
  {
    title: "억부(抑扶) · 중화(中和)",
    source: "《적천수(滴天髓)》",
    axis: "원국의 강약 균형 & 에너지 완급 조절",
    insight: "강한 기운은 부드럽게 덜어내고 부족한 기운은 채워 중화를 이룰 때, 번아웃과 시행착오가 줄고 대운의 파도를 안정적으로 탈 수 있습니다.",
  },
  {
    title: "조후(調候) · 계절 균형",
    source: "《궁통보감(窮通寶鑑)》",
    axis: "한난조습(寒暖燥濕) & 환경·컨디션 처방",
    insight: "겨울생의 온기(火), 여름생의 수기(水)처럼 생명의 온도를 맞추는 요소가 곧 일상에서 나를 살리는 컬러·공간·휴식 루틴과 직결됩니다.",
  },
  {
    title: "십성(十星) · 신살(神殺) 발현",
    source: "《연해자평(淵海子平)》 · 《삼명통회(三命通會)》",
    axis: "비겁·식상·재성·관성·인성 & 관계·타이밍",
    insight: "십성의 분포는 현대 심리학의 동기 구조(자율·표현·성취·규범·사유)와 정밀하게 대응해 현재 처한 인간관계와 선택의 패턴을 선명히 드러냅니다.",
  },
];

export const SAJU_METHODOLOGY_BADGES = [
  "《자평진전·적천수·궁통보감》",
  "윤달 · 진태양시 보정 지원",
  "MBTI 인지기능 3축 교차",
];

export interface IlganProfile {
  stem: string;
  hanja: string;
  element: "wood" | "fire" | "earth" | "metal" | "water";
  metaphor: string;
  coreStrength: string;
  blindSpot: string;
  mbtiResonance: string;
  growthRitual: string;
}

export const ILGAN_PROFILE_DB: IlganProfile[] = [
  {
    stem: "갑목",
    hanja: "甲木",
    element: "wood",
    metaphor: "큰 나무 · 개척하는 줄기",
    coreStrength: "정직한 추진력, 처음 판을 여는 리더십, 흔들림 없는 원칙",
    blindSpot: "융통성이 늦어 혼자 모든 책임을 떠안고 지치기 쉬움",
    mbtiResonance: "ENTJ / INFJ(원칙 중심형)",
    growthRitual: "큰 결정 전 24시간 여백을 두고 타인의 의견을 한 줄씩 기록하기",
  },
  {
    stem: "을목",
    hanja: "乙木",
    element: "wood",
    metaphor: "유연한 덩굴 · 생명력 있는 꽃",
    coreStrength: "탁월한 적응력, 섬세한 공감·협상력, 어떤 환경에서도 살아남는 끈기",
    blindSpot: "주변 시선을 많이 신경 써서 내 우선순위가 뒤로 밀림",
    mbtiResonance: "ENFP / ISFJ(관계 조화형)",
    growthRitual: "하루에 한 번 ‘내가 먼저 원하는 것’을 문장으로 소리 내어 말하기",
  },
  {
    stem: "병화",
    hanja: "丙火",
    element: "fire",
    metaphor: "정오의 태양 · 밝히는 빛",
    coreStrength: "숨기지 않는 진정성, 압도적인 존재감, 분위기를 살리는 전달력",
    blindSpot: "속도가 너무 빨라 디테일·지출·체력 안배가 흐트러짐",
    mbtiResonance: "ENFJ / ESTP(확산·표현형)",
    growthRitual: "중요한 아이디어는 당일 실행하지 말고 체크리스트 3줄 정리 후 착수",
  },
  {
    stem: "정화",
    hanja: "丁火",
    element: "fire",
    metaphor: "은은한 촛불 · 집중하는 불꽃",
    coreStrength: "한 분야를 끝까지 파고드는 몰입력, 따뜻한 배려, 섬세한 심미안",
    blindSpot: "감정을 속으로 삭이다가 한순간에 크게 식어버리는 패턴",
    mbtiResonance: "INFJ / ISFP(깊은 몰입형)",
    growthRitual: "서운함이 쌓이기 전 ‘요청 1문장’으로 차분히 표현하는 습관 들이기",
  },
  {
    stem: "무토",
    hanja: "戊土",
    element: "earth",
    metaphor: "큰 산 · 품어주는 대지",
    coreStrength: "묵직한 신뢰감, 위기에서 흔들리지 않는 중심, 자산과 사람을 모으는 힘",
    blindSpot: "변화 타이밍이 느려 이미 지나간 기회를 붙들기 쉬움",
    mbtiResonance: "ISTJ / INTJ(중심·구조형)",
    growthRitual: "분기마다 한 번씩 ‘그만둘 일 1가지’를 비워 새로운 흐름 만들기",
  },
  {
    stem: "기토",
    hanja: "己土",
    element: "earth",
    metaphor: "비옥한 정원 · 키워내는 흙",
    coreStrength: "실속 있는 관리 능력, 사람과 아이디어를 다듬어 완성시키는 디테일",
    blindSpot: "걱정과 시뮬레이션이 많아 실행 직전에 멈추기 쉬움",
    mbtiResonance: "ISFJ / ISTP(실용·완성형)",
    growthRitual: "완벽 100% 대신 70% 초안으로 먼저 공유하고 다듬어 가기",
  },
  {
    stem: "경금",
    hanja: "庚金",
    element: "metal",
    metaphor: "원석과 대검 · 결단하는 쇠",
    coreStrength: "명확한 판단력, 불의를 참지 않는 추진력, 문제를 단번에 해결하는 힘",
    blindSpot: "직설적인 말투가 의도보다 차갑게 들려 오해를 살 수 있음",
    mbtiResonance: "ESTJ / INTJ(결단·실행형)",
    growthRitual: "결론을 말하기 전 상대의 노력을 인정하는 한 문장을 먼저 건네기",
  },
  {
    stem: "신금",
    hanja: "辛金",
    element: "metal",
    metaphor: "제련된 보석 · 빛나는 예민함",
    coreStrength: "예리한 직관과 완성도, 브랜드 감각, 소수의 진짜 가치를 알아보는 눈",
    blindSpot: "스스로와 타인에게 기준이 높아 쉽게 피로하고 날카로워짐",
    mbtiResonance: "INTP / INFJ(정교·심미형)",
    growthRitual: "하루 10분은 평가·비교를 끄고 몸을 이완하는 호흡·산책 시간 갖기",
  },
  {
    stem: "임수",
    hanja: "壬水",
    element: "water",
    metaphor: "넓은 바다 · 흐르는 큰 물",
    coreStrength: "스케일이 큰 시야, 뛰어난 기획·흡수력, 어디에나 스며드는 유연함",
    blindSpot: "방향을 하나로 좁히기 어려워 에너지가 사방으로 흩어짐",
    mbtiResonance: "ENTP / ENFP(확장·통찰형)",
    growthRitual: "이번 달 가장 중요한 목표 1개만 책상 앞에 적어두고 나머지 보류",
  },
  {
    stem: "계수",
    hanja: "癸水",
    element: "water",
    metaphor: "맑은 샘물 · 스며드는 지혜",
    coreStrength: "눈에 보이지 않는 맥락을 읽는 통찰력, 차분한 설득력, 섬세한 분석력",
    blindSpot: "생각이 깊어질수록 현실과 거리를 두고 혼자 지치기 쉬움",
    mbtiResonance: "INFJ / INTP(통찰·분석형)",
    growthRitual: "머릿속 생각이 복잡할 때 5분 걷기 또는 손글씨 3줄로 현실에 고정하기",
  },
];

export const TRIPLE_SYNTHESIS_PROMPT_BLOCK = `
[GYEOL | 결 — 사주(고전 명리) × 관상 × MBTI(인지기능) 3축 통합 데이터베이스 지침]
아래 4대 고전 명리학 원전과 현대 성격심리학 이론을 반드시 결합해, 내담자가 "지금 내 위치·성향·현실 고민을 정확히 알고 있다"고 느낄 수 있는 전문가 수준의 통찰을 작성하세요.

1. 고전 명리학 해석 프레임 (과장·공포 표현 금지, 구조와 타이밍 중심):
   - 《자평진전(子平眞詮)》: 월지·격국 기준으로 커리어에서 가장 큰 성과를 내는 역할과 환경 제시
   - 《적천수(滴天髓)》: 원국의 강약(억부·중화)을 바탕으로 에너지가 소모되는 지점과 보완할 오행 설명
   - 《궁통보감(窮通寶鑑)》: 계절(한난조습·조후용신)에 맞는 일상 환경·컬러·컨디션 회복 전략 처방
   - 《연해자평》·《삼명통회》: 십성(비겁·식상·재성·관성·인성)과 신살을 현대인의 행동 패턴으로 번역

2. MBTI & 현대 심리학 교차 (Carl Jung 인지기능 · Big Five):
   - 사주 일간·십성에서 읽히는 '선천 본캐(타고난 기질)'와 사용자가 입력한 '현실 MBTI(사회적 부캐)'의 일치·충돌 지점을 구체적으로 설명
   - 특히 '열심히 사는데 왜 자꾸 지치는지'를 인지기능(Ni/Ne·Si/Se·Ti/Te·Fi/Fe)과 십성 충돌로 명쾌하게 해석

3. 3축 통합 결론 공식 (사주 40% × 관상 30% × MBTI 30%):
   - ① 현재 위치 진단: 지금 인생·커리어·관계에서 어떤 국면에 서 있는지 한 문장으로 요약
   - ② 강점과 주의 패턴: 타고난 무기 2가지 + 무의식중에 반복하는 실수 1가지
   - ③ 바로 쓰는 현실 조언: 오늘부터 적용할 수 있는 말투·표정·환경·의사결정 타이밍 3가지
`.trim();
