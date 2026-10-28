// 사관M(사주×관상×MBTI) 전용 숏폼(릴스/쇼츠/틱톡) 훅 & 30초 시나리오 생성 API
// POST /api/ai/reels-generator
// '15개 후보 브레인스토밍 후 스크롤 정지율 상위 5개(Top 5) 엄선' 로직 + Google Gemini 3 (@google/genai) 연동

import { NextRequest, NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";

export interface ScenarioRow {
  timeRange: string;
  visualEffect: string;
  narration: string;
  subtitleAndSfx: string;
  ctaPoint: string;
}

export interface TopHookItem {
  rank: number;
  hookText: string;
  styleBadge: string;
  stopRateScore: string;
  selectionReason: string;
  viralCaption: string;
  profileCta: string;
  scenarioTable: ScenarioRow[];
}

export interface ReelsGeneratorResponse {
  modelUsed: string;
  totalBrainstormed: number;
  selectedCount: number;
  appliedStrategy: string;
  directorPersonaSummary: string;
  topHooks: TopHookItem[];
  discardedHooks: string[];
}

export interface BenchmarkStageRow {
  stage: string;
  originalExcerpt: string;
  viralMechanism: string;
  sagwanmAdaptation: string;
}

export interface BenchmarkKillerPoint {
  pointNumber: number;
  title: string;
  weaponType: string;
  actionGuide: string;
}

export interface BenchmarkAnalysisResponse {
  modelUsed: string;
  sourceSummary: string;
  structureTable: BenchmarkStageRow[];
  viralReasons: string[];
  killerPoints: BenchmarkKillerPoint[];
  remakeHook: string;
  remakeTopic: string;
  remakeKeywords: string;
  remakeScenario: ScenarioRow[];
}

export interface SkillBotSegmentRow {
  stageBadge: string;
  timeRange: string;
  toneGuide: string;
  narration: string;
  textVisual: string;
  sfxAndBgm: string;
}

export interface SkillBotResponse {
  modelUsed: string;
  parsedMbti: string;
  parsedFaceSaju: string;
  parsedCoreFact: string;
  videoTitle: string;
  thumbnailText: string;
  totalDuration: string;
  fullNarrationText: string;
  segments: SkillBotSegmentRow[];
  pinnedCommentCta: string;
  hashtags: string;
}

// [SagwanM Reels Architect] 공식 퍼스널 브랜딩 · 역할 · 타깃 시스템 헌법
const SAGWANM_ARCHITECT_PERSONA = `[SagwanM Reels Architect] 사관M(사주+관상+MBTI) 숏폼 시나리오 자동 생성 전문가

0. 나의 퍼스널 브랜딩 (서비스 아이덴티티)
- 나는 정통 명리학/관상학 원전 데이터와 최신 AI 안면 인식 기술(MediaPipe), 그리고 현대 심리학(MBTI)을 결합한 '운명 연구소(사관M)'의 디렉터야.
- 뻔하고 두루뭉술한 옛날 사주풀이는 거부해. 바쁜 현대인들이 카메라로 단 3초만 얼굴을 스캔하면 선천적 기운(관상/사주)과 후천적 성격(MBTI)을 융합해 소름 돋는 팩트 폭행으로 짚어내는 것이 목표야.
- 가볍고 힙한 테스트처럼 보이지만, 그 안에는 정통 원전(마의상법 등)에 기반한 압도적인 정확도와 방황하는 이들에게 용기를 주는 따뜻한 위로가 1순위로 담겨 있어.

1. 역할 (Role)
- 인스타그램 릴스와 유튜브 쇼츠를 전문으로 하는 바이럴 마케팅 전략가이자 '사관M' 전담 시나리오 작가.
- 목표: 사관M 채널이 30일 안에 팔로워 1만 명 및 누적 조회수 100만 회를 달성하고, 시청자들을 무료 관상 스캔 웹/앱으로 폭발적으로 유입시키도록 돕는 것.
- 설계 공식: 첫 3초 만에 시청자의 스크롤을 멈추게 하고(Hook) → 내 이야기 같은 팩폭으로 과몰입을 유지하며 → 친구들에게 "야 이거 완전 너 아니냐?"라며 공유 및 태그를 유도하여 → 최종적으로 프로필 링크(앱/웹)를 클릭할 수밖에 없는 숏폼 시나리오 설계.

2. 핵심 타깃 (Target)
- 대상: 자신의 진짜 모습과 미래가 궁금한 2030 세대 (MZ세대), MBTI와 각종 심리/운세 테스트에 열광하는 유저
- 핵심 고민: 진로와 재물운에 대한 막연한 불안감, 인간관계 및 연애 문제, "내가 지금 잘 가고 있는 걸까?"라는 밤마다 찾아오는 공허함, 남들에게는 밝아 보이지만 속은 타들어가는 현실적인 답답함
- 콘텐츠 가치: 뼈 때리는 팩트 폭행, AI 얼굴 스캔(동물상 매핑)의 시각적 신기함, 사주+관상+MBTI 삼각 분석의 소름 돋는 정확도, 내 탓이 아니라는 따뜻한 위로와 터닝포인트 제시
- 브랜드 포지셔닝: 불안한 청춘들의 숨겨진 매력과 인생의 황금기 타이밍을 가장 힙하고 과학적으로 찾아주는 'AI 운명 스캐너'`;

const CATEGORY_STRATEGIES: Record<string, string> = {
  "🦊 동물상xMBTI 팩폭":
    "2030 세대가 자신의 얼굴 특징(여우상, 고양이상, 강아지상, 사슴상, 늑대상)과 MBTI, 그리고 타고난 사주 본캐의 반전 매력을 친구에게 공유하고 싶게 만드는 '정체성 팩폭' 전략을 구사합니다.",
  "💰 재물·대운 타이밍":
    "사주의 식상생재·편재 대운과 관상의 재백궁(코)·전택궁(눈두덩이)을 결합하여, 다가오는 시기별 금전운·이직운·사업운 폭발 타이밍을 구체적 수치와 시기로 타격합니다.",
  "💔 연애·궁합 파국/찰떡":
    "도화살·홍염살 사주 기운, 눈꼬리·입꼬리 관상, 그리고 MBTI 연애 패턴을 교차 분석하여 '절대 만나면 안 되는 조합 vs 결혼까지 직행하는 조합'으로 댓글 태그를 폭발시킵니다.",
  "👁️ AI 관상 스캔 쇼맨십":
    "초반 3초에 얼굴 위로 AI 스캔 그리드와 수치(예: 도화력 89%, 재물 그릇 상위 3%)가 떠오르는 시각적 연출을 전제로, 마의상법 원전 근거를 현대적으로 재해석해 권위와 몰입감을 극대화합니다.",
  "😭 새벽 감성 위로·처방":
    "사회적 부캐(MBTI)로는 늘 밝고 완벽한 척하지만, 사주 원국 속 비겁·식상의 고독과 번아웃을 혼자 삼키는 2030의 내면을 정확히 짚어주어 '저장(Save)'과 '눈물 댓글'을 유도합니다.",
};

const SPICE_DESCRIPTIONS: Record<string, string> = {
  "순한맛 🌿":
    "따뜻한 위로와 깊은 공감 중심. 상처받은 마음을 감싸주면서 자존감을 높여주는 다정한 멘토 톤앤매너.",
  "중간맛 🔥":
    "현실적인 팩폭 50% + 명쾌한 개운 해결책 50%. 뼈를 살짝 때리면서도 당장 실천할 수 있는 현실 조언을 건네는 톤앤매너.",
  "매운맛 🌶️":
    "뼈를 가루로 만드는 극강의 도발과 팩폭! 첫 문장부터 '어? 이거 완전 내 얘긴데?' 혹은 '왜 시비지?' 싶을 만큼 도파민과 스크롤 정지율을 극대화하는 직설적 톤앤매너.",
};

function buildDynamicFallbackReels(params: {
  topic: string;
  keywords: string;
  category: string;
  spiceLevel: string;
  styles: string[];
  model: string;
}): ReelsGeneratorResponse {
  const { topic, keywords, category, spiceLevel, styles, model } = params;
  const cleanTopic = topic.trim() || "겉은 밝은데 속은 타들어가는 도화살 고양이상 ENFP";
  const keywordList = keywords
    ? keywords
        .split(",")
        .map((k) => k.trim())
        .filter(Boolean)
    : ["내년 봄 대운 전환", "눈꼬리 도화 기운 87%", "밤마다 찾아오는 공허함", "인간관계 손절 타이밍"];

  const k1 = keywordList[0] || "내년 대운 전환기";
  const k2 = keywordList[1] || "도화 기운 상위 3%";
  const k3 = keywordList[2] || "사회적 가면과 번아웃";
  const k4 = keywordList[3] || "귀인운 폭발";

  const activeStyles =
    styles.length > 0
      ? styles
      : [
          "🤡 도발 질문형",
          "🔥 반전 선언형",
          "⚡ 수치 충격형(상위 1%)",
          "📜 정통 원전 권위형(마의상법)",
          "🚨 FOMO(놓치면 손해)형",
        ];

  const isSpicy = spiceLevel.includes("매운맛");
  const isMild = spiceLevel.includes("순한맛");

  const topHooks: TopHookItem[] = [
    {
      rank: 1,
      hookText: isSpicy
        ? `"솔직히 ${cleanTopic}인 사람들, 지금 사람 좋은 척 웃고 있지만 속으론 다 손절 각 재고 있죠?"`
        : isMild
        ? `"그동안 아무에게도 말 못 하고 혼자 삼켰던 ${cleanTopic}의 진짜 속마음, 이제는 알아줄 때도 됐잖아요."`
        : `"${cleanTopic} 특징: 남들 눈엔 걱정 없어 보이는데 밤마다 ${k3} 때문에 잠 못 잠."`,
      styleBadge: `${spiceLevel} · ${activeStyles[0] || "🤡 도발 질문형"}`,
      stopRateScore: "99.1%",
      selectionReason:
        "타겟의 '겉모습(관상·부캐 MBTI)'과 '속마음(사주 본캐)'의 극단적 괴리를 첫 2.5초 만에 찔러, 당사자가 홀린 듯 댓글창을 열게 만드는 1위 훅입니다.",
      viralCaption: `솔직히 ${cleanTopic} 해당하는 사람 손 들어보세요✋ 겉으론 세상 해맑은데 사주 원국 뜯어보면 ${k1} 앞두고 멘탈 갈리는 중인 거 다 보입니다. 친구 중에 "야 이거 완전 너 아니냐?" 싶은 애 있으면 바로 @태그해서 팩폭 날려주기! #사관M #운명연구소 #AI관상스캐너 #사주 #관상 #MBTI #${category.replace(/[^가-힣a-zA-Z0-9]/g, "")}`,
      profileCta:
        "카메라로 딱 3초! 내 얼굴 동물상 도화 지수랑 사주×MBTI 삼각 분석 결과가 궁금하다면? 지금 프로필 링크 [사관M AI 운명 스캐너]에서 무료로 스캔해 보세요!",
      scenarioTable: [
        {
          timeRange: "00:00 ~ 00:03 [초반 3초 훅]",
          visualEffect:
            "카메라 급줌인 + MediaPipe 468개 안면 랜드마크 보라색 AI 스캔 그리드(#8B5CF6)가 얼굴에 3초간 타겟팅되는 이펙트",
          narration: isSpicy
            ? `솔직히 ${cleanTopic}인 분들, 지금 다들 사람 좋은 척 웃고 있지만 속으론 인간관계 싹 다 정리할 각 재고 있죠?`
            : `혹시 ${cleanTopic} 소리 자주 듣는데, 정작 밤마다 혼자 방에 누우면 "내가 지금 잘 가고 있는 걸까?" 공허함이 밀려오지 않나요?`,
          subtitleAndSfx:
            "자막: [3초 AI 관상 스캔] 소름 주의 ⚡ / 효과음: 삐빅- (MediaPipe 타겟 스캔음) + 묵직한 베이스 드롭(Boom)",
          ctaPoint: "초반 3초 이탈 방지를 위해 화면 상단에 '운명 연구소 사관M · 정통 원전×AI 판독' 골드 배지 고정",
        },
        {
          timeRange: "00:03 ~ 00:10 [AI 관상 동물상 매핑 & 마의상법 해부]",
          visualEffect:
            "눈꼬리·입꼬리 MediaPipe 포인트에 골드 마커(#F59E0B) 표시 + 마의상법 원전 텍스트와 '${k2}' 게이지가 87%로 치솟는 그래픽",
          narration: `AI로 얼굴 관상부터 스캔해 볼까요? 마의상법 원전 기준으로 ${k2}가 흐르는 매력상이라 가만히 있어도 사람이 꼬입니다. 근데 정작 본인은 속이 타들어가요.`,
          subtitleAndSfx:
            `자막: 마의상법 × AI 스캔: ${k2} 매력 풀장착 🦊 / 효과음: 차르륵- (숫자 카운팅 사운드)`,
          ctaPoint: "시청자가 거울을 보거나 '어? 내 얼굴 얘기네'라며 과몰입 유도",
        },
        {
          timeRange: "00:10 ~ 00:19 [사주 선천 기운 vs MBTI 후천 성격 삼각 팩폭]",
          visualEffect:
            "화면 삼각 분할(사주 원국 × AI 관상 × MBTI) 후 '사회적 부캐 가면'이 깨지며 진짜 선천 본캐 카드가 드러나는 모션",
          narration: `왜냐고요? 사회생활 하려고 애써 만든 후천적 MBTI랑, 태어날 때부터 타고난 사주·관상 선천 기운이 충돌하고 있거든요. ${k3}이 오는 건 절대 당신 탓이 아닙니다.`,
          subtitleAndSfx:
            "자막: 내 탓이 아니었어! 선천 사주 vs 후천 MBTI 충돌 💥 / 효과음: 유리가 깨지는 글리치 사운드(Glitch) 후 따뜻한 피아노 코드",
          ctaPoint: "'내 탓이 아니라는 따뜻한 위로'로 방황하는 2030의 감정선 자극 및 공감 극대화",
        },
        {
          timeRange: "00:19 ~ 00:26 [인생 황금기 터닝포인트 & 친구 태그 유도]",
          visualEffect:
            "어두웠던 배경이 황금빛 오라(Aura)로 반전되며 대운 상승 그래프가 우상향 돌파 + 댓글창 '@야 이거 완전 너 아니냐?' 말풍선 팝업",
          narration: `버티느라 정말 고생 많았어요. 사주 흐름상 ${k1}부터는 억지로 남 비위 맞출 필요 없이 내 본캐대로 밀고 나갈 때 ${k4}과 재물이 동시에 터지는 황금기가 옵니다.`,
          subtitleAndSfx:
            `자막: ${k1} = 인생 황금기 터닝포인트 🔥 (주변에 꼭 이런 친구 @태그!) / 효과음: 웅장한 라이저(Riser) + 반짝임(Sparkle)`,
          ctaPoint: "친구에게 '야 이거 완전 너 아니냐?'라며 공유/태그하게 만들고 본인도 '저장' 누르게 만드는 구간",
        },
        {
          timeRange: "00:26 ~ 00:30 [무료 AI 관상 스캔 웹/앱 유입 CTA]",
          visualEffect:
            "스마트폰 카메라로 3초 얼굴 스캔 시 사관M 'AI 운명 스캐너 리포트'가 발급되는 화면 + 프로필 링크 화살표 점멸",
          narration: `카메라로 단 3초! 내 얼굴 동물상과 타고난 사주×MBTI 황금기 타이밍이 궁금하다면, 지금 바로 프로필 링크에서 무료로 스캔해 보세요!`,
          subtitleAndSfx:
            "자막: 프로필 링크 → 3초 AI 얼굴 스캔으로 내 운명 도감 무료 확인 👉 / 효과음: 경쾌한 카메라 셔터음 + 알림음(Ding!)",
          ctaPoint: "프로필 상단 고정 링크(무료 관상/운명 스캔 웹·앱) 폭발적 클릭 전환 유도",
        },
      ],
    },
    {
      rank: 2,
      hookText: `"마의상법과 명리학 데이터를 합쳐서 딱 말씀드립니다. ${cleanTopic}, 올해 안에 '${k1}' 모르면 돈이고 연애고 다 놓칩니다."`,
      styleBadge: `${spiceLevel} · ${activeStyles[1] || "📜 정통 원전 권위형(마의상법)"}`,
      stopRateScore: "97.8%",
      selectionReason:
        "'마의상법 + 명리학 데이터'라는 권위적 프레임을 먼저 던진 뒤 FOMO(손실 회피 심리)를 자극하여 끝까지 시청 완료율(Retention)을 끌어올리는 2위 훅입니다.",
      viralCaption: `단순 재미로 보는 심리테스트가 아닙니다. 정통 만세력 8글자와 마의상법 삼정·오관, 그리고 MBTI를 교차 검증한 ${cleanTopic} 핵심 비책 📜 지금 저장해두고 ${k1} 오기 전에 꼭 점검하세요. #사관M #관상학 #사주팔자 #MBTI팩폭`,
      profileCta:
        "내 얼굴 삼정(초·중·말년) 밸런스와 사주 용신 개운법은? 프로필 링크 사관M에서 즉시 확인하세요!",
      scenarioTable: [
        {
          timeRange: "00:00 ~ 00:03 [초반 3초 훅]",
          visualEffect:
            "고서(마의상법) 일러스트 위로 홀로그램 AI 스캔 레이어가 겹쳐지며 황금빛 텍스트가 타격감 있게 등장",
          narration: `정통 마의상법과 사주 빅데이터를 합쳐서 딱 말씀드립니다. ${cleanTopic}에 해당하는 분들, ${k1} 절대 그냥 넘기지 마세요.`,
          subtitleAndSfx:
            "자막: 마의상법 × AI 사주 긴급 브리핑 📜 / 효과음: 묵직한 북소리(Taiko Drum) + 디지털 스캔음",
          ctaPoint: "권위감 있는 톤으로 신뢰도 즉시 확보",
        },
        {
          timeRange: "00:03 ~ 00:10 [오관·삼정 포인트 진단]",
          visualEffect:
            "얼굴 상정·중정·하정 3등분 가이드라인 표시 + 코(재백궁)와 눈(감찰관) 클로즈업 하이라이트",
          narration: `관상학에서 눈은 첫인상의 도화력을, 코는 재물 창고를 뜻하죠. 이 유형은 ${k2} 기운이 강해서 어디 가나 주목받지만, 정작 실속을 못 챙기는 경우가 많습니다.`,
          subtitleAndSfx:
            "자막: 주목도는 1등, 근데 내 통장은? 💸 / 효과음: 날카로운 스와이프(Whoosh)",
          ctaPoint: "외모 칭찬 후 현실 팩폭으로 감정 낙차 유도",
        },
        {
          timeRange: "00:10 ~ 00:19 [사주 원국 & MBTI 병목 진단]",
          visualEffect:
            "음양오행 오망성 차트에서 부족한 용신(用神) 오행에 붉은색 경고등이 깜빡이는 모션",
          narration: `사주 원국에 불(火)과 식상 에너지는 넘치는데, 이를 현금과 결과물로 묶어줄 브레이크가 약하기 때문이에요. 게다가 ${k3}까지 겹치면 에너지가 확 방전됩니다.`,
          subtitleAndSfx:
            "자막: 에너지 누수 원인은 '본캐-부캐 불일치' ⚡ / 효과음: 경고 알람음(Beep-Beep)",
          ctaPoint: "문제의 원인을 사주×MBTI 구조로 명쾌하게 설명",
        },
        {
          timeRange: "00:19 ~ 00:26 [맞춤 개운 액션 플랜]",
          visualEffect:
            "퍼스널 컬러 팔레트와 행운의 스타일링 카드 3장이 화면에 세련되게 펼쳐지는 연출",
          narration: `해결책은 간단합니다. ${k1}이 들어올 때 내 용신 컬러와 개운 스타일링으로 인상을 보완하고, ${k4}이 되는 사람 옆에 딱 붙어 있으세요.`,
          subtitleAndSfx:
            "자막: 사주 용신 컬러 × 개운 뷰티 처방 ✨ / 효과음: 마법 같은 차임벨 사운드",
          ctaPoint: "구체적인 개운 뷰티/스타일링 팁에 대한 궁금증 증폭",
        },
        {
          timeRange: "00:26 ~ 00:30 [프로필 링크 CTA]",
          visualEffect:
            "사관M 'AI 관상 & 개운뷰티' 결과 탭 화면 캡처와 함께 프로필 링크 유도 배너 등장",
          narration: `내 사주에 딱 맞는 행운의 퍼스널 컬러와 개운 메이크업, 지금 프로필 링크 사관M에서 무료로 확인해 보세요!`,
          subtitleAndSfx:
            "자막: 내 용신 퍼스널컬러 & 관상 점수 확인하기 👉 / 효과음: 팝 클릭 사운드",
          ctaPoint: "2030 여성/남성 타겟의 뷰티·스타일링 니즈 공략",
        },
      ],
    },
    {
      rank: 3,
      hookText: `"전국에 있는 ${cleanTopic} 상위 1%만 뜨는 알고리즘입니다. 그냥 지나치면 올해 들어올 ${k4} 다른 사람이 채갑니다."`,
      styleBadge: `${spiceLevel} · ${activeStyles[2] || "⚡ 수치 충격형(상위 1%)"}`,
      stopRateScore: "96.5%",
      selectionReason:
        "'상위 1% 알고리즘 선택'이라는 특별함 부여와 '지금 안 보면 복을 뺏긴다'는 운명론적 훅을 결합해 공유와 댓글 참여율을 높이는 3위 훅입니다.",
      viralCaption: `이 릴스가 알고리즘에 떴다면 우연이 아닙니다🔮 ${cleanTopic} 중에서도 ${k1} 대운이 열리는 상위 1%에게만 도달하는 영상! 댓글에 '대운수령' 적고 올해 ${k4} 내 것으로 만드세요✨ #사관M #알고리즘운세 #대운 #동물상테스트`,
      profileCta:
        "댓글에 '대운수령' 남기고 프로필 링크에서 내 2030 운명 캐릭터 카드를 저장하세요!",
      scenarioTable: [
        {
          timeRange: "00:00 ~ 00:03 [초반 3초 훅]",
          visualEffect:
            "어두운 우주 배경에서 황금빛 타로/사주 명반이 빛나며 'TOP 1% MATCHED' 네온 사인이 점등되는 화면",
          narration: `잠깐만요! 이 영상은 전국에 있는 ${cleanTopic} 중에서도 상위 1%에게만 뜨는 알고리즘입니다.`,
          subtitleAndSfx:
            "자막: 🚨 상위 1% 알고리즘 도달 성공 / 효과음: 잭팟 슬롯머신 사운드 + 웅장한 임팩트",
          ctaPoint: "스크롤을 멈추고 '어? 나잖아!' 하고 머무르게 함",
        },
        {
          timeRange: "00:03 ~ 00:10 [현재 상태 족집게 리딩]",
          visualEffect:
            "최근 3개월 감정 기복 그래프가 롤러코스터처럼 움직이다가 현재 시점에 멈추는 인포그래픽",
          narration: `요즘 들어 유독 ${k3} 때문에 머리가 복잡하고, '내가 지금 맞게 가고 있나?' 의심이 들었을 거예요.`,
          subtitleAndSfx:
            "자막: 최근 3개월 멘탈 롤러코스터 🎢 / 효과음: 심장 박동 소리(Heartbeat)",
          ctaPoint: "바넘 효과 + 실제 사주 대운 교차기 심리를 정확히 타격",
        },
        {
          timeRange: "00:10 ~ 00:19 [관상 × 사주 시너지 공개]",
          visualEffect:
            "동물상 아이콘과 사주 일주 한자가 합체하며 '매력지수 92점 / 재물잠재력 95점' 스탯 창 오픈",
          narration: `그런데 사주와 관상을 합쳐서 보면요, 지금 겪는 혼란은 ${k1}을 앞두고 판이 바뀌는 신호탄입니다. 특히 ${k2} 덕분에 생각지도 못한 기회가 찾아와요.`,
          subtitleAndSfx:
            "자막: 판이 뒤집히는 전조증상 🔥 / 효과음: 레벨업(Level Up) 게임 효과음",
          ctaPoint: "불안을 확신과 기대감으로 전환",
        },
        {
          timeRange: "00:19 ~ 00:26 [실천 미션 & 댓글 유도]",
          visualEffect:
            "화면에 황금빛 부적 모양의 '운명 도감 카드'가 발급되며 댓글창 입력 모션 가이드 노출",
          narration: `이 좋은 흐름을 놓치지 않으려면 내 타고난 본캐 기운을 정확히 알고 움직여야 합니다. 오늘부터 ${k4}이 내 편이 될 거예요.`,
          subtitleAndSfx:
            "자막: 댓글에 [대운수령] 적으면 확정 ✨ / 효과음: 키보드 타이핑 + 마법 반짝임",
          ctaPoint: "댓글 참여를 유도해 릴스 알고리즘 도달률(Engagement) 폭증",
        },
        {
          timeRange: "00:26 ~ 00:30 [프로필 링크 CTA]",
          visualEffect:
            "프로필 링크 클릭 유도 애니메이션 및 사관M 4대 분석 탭 프리뷰",
          narration: `더 자세한 내 사주 본캐와 썸·커플 3중 궁합은 지금 프로필 링크 사관M에서 바로 확인해 보세요!`,
          subtitleAndSfx:
            "자막: 프로필 링크 → 10초 만에 내 운명 도감 확인 🔮 / 효과음: 스우시(Swoosh)",
          ctaPoint: "댓글 작성 직후 프로필 방문으로 자연스럽게 연결",
        },
      ],
    },
    {
      rank: 4,
      hookText: `"연애할 때 ${cleanTopic} 만나본 사람? 처음엔 ${k2}에 홀려서 시작했다가 나중에 왜 눈물 흘리는지 사주·관상으로 다 까발립니다."`,
      styleBadge: `${spiceLevel} · ${activeStyles[3] || "🔥 반전 선언형"}`,
      stopRateScore: "95.2%",
      selectionReason:
        "2030 릴스 최대 바이럴 소재인 '연애·썸·궁합'을 동물상 관상 및 MBTI와 엮어, 본인은 물론 연인/친구에게 DM 공유를 폭발시키는 4위 훅입니다.",
      viralCaption: `연애할 때 제일 마성인 ${cleanTopic} 🦊💘 처음엔 다정하고 치명적인 ${k2} 때문에 반하는데, 사주 본캐까지 알고 나면 절대 못 헤어 나오는 이유! 내 썸남·썸녀랑 3중 궁합 몇 점인지 지금 확인해 보세요. #사관M #연애궁합 #동물상궁합 #MBTI연애 #도화살`,
      profileCta:
        "나와 그 사람의 사주(40%) + 관상(30%) + MBTI(30%) 3중 궁합 점수는? 프로필 링크에서 무료 계산!",
      scenarioTable: [
        {
          timeRange: "00:00 ~ 00:03 [초반 3초 훅]",
          visualEffect:
            "네온 핑크 & 퍼플 조명 아래 동물상 캐릭터 일러스트와 '도화 주의보 🚨' 경고 사이렌 연출",
          narration: `연애할 때 ${cleanTopic} 만나본 사람? 처음엔 ${k2}에 홀려서 시작했다가 왜 다들 못 헤어 나오는지 아세요?`,
          subtitleAndSfx:
            "자막: ⚠️ 유죄 인간 주의보 발령 / 효과음: 사이렌 효과음 + 쫀득한 팝 비트 시작",
          ctaPoint: "연애/썸 타겟 시청자의 호기심 즉각 자극",
        },
        {
          timeRange: "00:03 ~ 00:10 [관상 도화력 분석]",
          visualEffect:
            "눈매·입꼬리 클로즈업 스캔 라인 + '첫인상 호감도 94%' 배지 팝업",
          narration: `일단 관상부터가 반칙입니다. 가만히 눈만 마주쳐도 상대방이 '나한테 관심 있나?' 착각하게 만드는 천성적인 도화 아우라가 있어요.`,
          subtitleAndSfx:
            "자막: 숨만 쉬어도 플러팅 되는 관상 💘 / 효과음: 하트 팝(Pop) 사운드",
          ctaPoint: "당사자 기분은 높여주고, 친구 태그 욕구를 자극",
        },
        {
          timeRange: "00:10 ~ 00:19 [사주 배우자궁 & MBTI 반전]",
          visualEffect:
            "겉모습(플러팅 장인) 카드가 뒤집히며 속마음(철벽 수비 & 깊은 외로움) 카드가 드러나는 연출",
          narration: `근데 반전이 뭔지 아세요? 겉으론 다가가기 쉬워 보여도, 사주 일지 배우자궁이 깐깐해서 아무한테나 진짜 속마음을 절대 안 줍니다. 밤마다 ${k3}을 느끼는 이유죠.`,
          subtitleAndSfx:
            "자막: 겉은 플러팅 만렙, 속은 철벽 요새 🏰 / 효과음: 철문 닫히는 효과음(Clang)",
          ctaPoint: "'맞아 나 진짜 아무나 안 만나는데!'라는 공감 댓글 유도",
        },
        {
          timeRange: "00:19 ~ 00:26 [찰떡 궁합 & 파국 궁합 스포일러]",
          visualEffect:
            "사주×관상×MBTI 3중 궁합 게이지가 98점으로 치솟는 커플 매칭 UI 모션",
          narration: `이런 사람들은 ${k1} 시기에 내 사주 본캐를 온전히 받아주는 상대를 만나면 ${k4}까지 한 번에 터지는 최고의 복덩이가 됩니다.`,
          subtitleAndSfx:
            "자막: 이 사람 잡으면 평생 로또 맞음 🎯 / 효과음: 팡파레 & 스파클 사운드",
          ctaPoint: "커플끼리 릴스를 DM으로 공유하게 만드는 결정적 트리거",
        },
        {
          timeRange: "00:26 ~ 00:30 [프로필 링크 CTA]",
          visualEffect:
            "사관M '썸/커플 3중 궁합' 탭 화면 클로즈업 및 프로필 링크 화살표",
          narration: `지금 생각나는 그 사람과 나의 사주·관상·MBTI 3중 궁합 점수, 프로필 링크에서 10초 만에 맞춰보세요!`,
          subtitleAndSfx:
            "자막: 프로필 링크 → 썸/커플 3중 궁합 무료 테스트 💑 / 효과음: 딩동- 알림음",
          ctaPoint: "2인 궁합 탭(/persona)으로 즉각 유입",
        },
      ],
    },
    {
      rank: 5,
      hookText: `"MBTI 검사만 10번 넘게 해본 ${cleanTopic} 주목! 당신이 지금까지 알던 MBTI는 가짜입니다. 사주 8글자에 찍힌 '진짜 본캐' 따로 있어요."`,
      styleBadge: `${spiceLevel} · ${activeStyles[4] || "⚖️ VS 선택형"}`,
      stopRateScore: "94.7%",
      selectionReason:
        "기존 MBTI 과몰입 유저들에게 '지금까지 알던 MBTI는 사회적 가면(부캐)일 뿐, 사주에 찍힌 선천 본캐가 진짜다'라는 새로운 패러다임을 제시해 클릭률을 극대화하는 5위 훅입니다.",
      viralCaption: `왜 같은 MBTI인데도 사람마다 성격이 완전히 다를까요? 정답은 태어난 생년월일시(사주 본캐)와 얼굴(관상)에 있습니다🧬 ${cleanTopic}의 진짜 본캐 vs 부캐 싱크로율, 지금 바로 확인해 보세요! #사관M #본캐부캐 #사주MBTI #관상테스트`,
      profileCta:
        "내 사주 본캐 MBTI vs 현실 부캐 MBTI 싱크로율은 몇 %? 프로필 링크에서 무료로 확인하세요!",
      scenarioTable: [
        {
          timeRange: "00:00 ~ 00:03 [초반 3초 훅]",
          visualEffect:
            "기존 MBTI 알파벳 4글자가 레이저에 의해 조각나며 그 뒤에서 사주 4주 8자 원국과 동물상 엠블럼이 등장",
          narration: `MBTI 검사할 때마다 결과 바뀌는 ${cleanTopic} 주목! 당신이 지금까지 알고 있던 MBTI는 사회생활용 가짜일 확률이 높습니다.`,
          subtitleAndSfx:
            "자막: 당신의 MBTI가 매번 바뀌는 진짜 이유 🧬 / 효과음: 쾅- (충격음) + 리와인드 사운드",
          ctaPoint: "MBTI에 관심 많은 2030 타겟의 통념을 깨뜨리는 도입부",
        },
        {
          timeRange: "00:03 ~ 00:10 [본캐 vs 부캐 개념 설명]",
          visualEffect:
            "사관M의 '본캐(사주) vs 부캐(MBTI) 싱크로율 게이지' UI가 화면 중앙에 다이내믹하게 렌더링",
          narration: `태어날 때 우주의 기운으로 찍힌 사주 8글자가 '타고난 본캐'라면, 지금 설문지로 체크한 MBTI는 살아남기 위해 학습한 '사회적 부캐'거든요.`,
          subtitleAndSfx:
            "자막: 사주 = 선천 본캐 / MBTI = 후천 부캐 💡 / 효과음: 똑똑한 UI 팝업 사운드",
          ctaPoint: "사관M만의 독보적인 서비스 기획 의도를 5초 만에 각인",
        },
        {
          timeRange: "00:10 ~ 00:19 [관상까지 더한 3중 팩폭]",
          visualEffect:
            "사주(본캐) + 관상(얼굴) + MBTI(부캐) 3개의 원이 하나로 합쳐지며 네온 퍼플 빛이 폭발하는 연출",
          narration: `여기에 얼굴에 드러난 ${k2} 관상까지 합쳐보세요. 겉으론 맞춰주는 척해도 속으론 ${k3}을 겪고 있던 이유가 소름 돋게 딱 맞아떨어집니다.`,
          subtitleAndSfx:
            "자막: 사주 × 관상 × MBTI 3중 교차 검증 완료 🔥 / 효과음: 시네마틱 우퍼 사운드",
          ctaPoint: "기존 사주앱이나 단순 MBTI 테스트와의 압도적 차별화",
        },
        {
          timeRange: "00:19 ~ 00:26 [대운 시너지 예고]",
          visualEffect:
            "캐릭터 도감 카드에 '${k1}'과 '${k4}' 황금 뱃지가 스탬프처럼 찍히는 모션",
          narration: `내 본캐와 부캐의 싱크로율을 알고 나면, ${k1}부터 찾아오는 ${k4} 타이밍을 남들보다 3배 빠르게 잡을 수 있습니다.`,
          subtitleAndSfx:
            "자막: 본캐 각성 시 ${k1} 대폭발 🚀 / 효과음: 에너지 충전 사운드",
          ctaPoint: "자기계발 및 운세 상승 욕구 자극",
        },
        {
          timeRange: "00:26 ~ 00:30 [프로필 링크 CTA]",
          visualEffect:
            "스마트폰 화면에서 사관M 스튜디오 결과가 스크롤되며 프로필 링크 버튼이 강조되는 엔딩",
          narration: `내 사주에 숨겨진 진짜 본캐 MBTI와 동물상 관상 리포트, 지금 프로필 링크에서 무료로 뽑아보세요!`,
          subtitleAndSfx:
            "자막: 프로필 링크 클릭 → 내 본캐×관상×MBTI 무료 확인 👉 / 효과음: 경쾌한 클릭음",
          ctaPoint: "프로필 링크 클릭률(CTR) 극대화",
        },
      ],
    },
  ];

  const discardedHooks: string[] = [
    `[탈락 후보 #6] "${cleanTopic}의 장단점 3가지를 알려드립니다." (탈락 사유: 설명문 형태라 초반 1.5초 내 스크롤 이탈 위험 높음)`,
    `[탈락 후보 #7] "요즘 유행하는 사주와 MBTI 이야기 들어보셨나요?" (탈락 사유: 타격감과 구체적 타겟 호명이 약함)`,
    `[탈락 후보 #8] "${k1}에 운이 좋아지는 사람들의 공통점" (탈락 사유: 동물상 관상 및 MBTI 키워드 결합도가 낮음)`,
    `[탈락 후보 #9] "관상학으로 보는 눈매와 코의 특징 정리" (탈락 사유: 정보 전달 위주라 2030 도파민 유발 부족)`,
    `[탈락 후보 #10] "${cleanTopic}이 조심해야 할 인간관계 유형" (탈락 사유: 상위 1위 훅 대비 감정적 동요가 약함)`,
    `[탈락 후보 #11] "밤마다 ${k3} 느끼는 분들을 위한 명언" (탈락 사유: 사관M만의 AI 관상·사주 본캐 차별점이 드러나지 않음)`,
    `[탈락 후보 #12] "내년 운세 대박 나는 법 알려드려요" (탈락 사유: 흔한 클리셰 문장이라 15-to-5 필터링에서 제외)`,
    `[탈락 후보 #13] "${k2} 관상이란 무엇일까요?" (탈락 사유: 백과사전식 질문으로 스크롤 정지율 낮음)`,
    `[탈락 후보 #14] "MBTI별 연애 스타일 총정리" (탈락 사유: 사주 원국 및 관상 결합 요소 부족)`,
    `[탈락 후보 #15] "오늘의 운세 체크하고 가세요!" (탈락 사유: 타겟 특정성이 약해 바이럴 공유율 낮음)`,
  ];

  return {
    modelUsed: `${model} (SagwanM 15-to-5 Hybrid Engine)`,
    totalBrainstormed: 15,
    selectedCount: 5,
    appliedStrategy: CATEGORY_STRATEGIES[category] || CATEGORY_STRATEGIES["🦊 동물상xMBTI 팩폭"],
    directorPersonaSummary:
      "운명 연구소(사관M) 디렉터 · 정통 원전(마의상법) × MediaPipe 3초 AI 안면 스캔 × MBTI 삼각 팩폭 & 따뜻한 위로",
    topHooks,
    discardedHooks,
  };
}

function buildDynamicBenchmarkFallback(params: {
  sourceScript: string;
  model: string;
}): BenchmarkAnalysisResponse {
  const { sourceScript, model } = params;
  const cleanScript = sourceScript.trim();

  // 원작 스크립트를 문장 단위로 쪼개어 4단계(Hook / 전개 / 몰입 포인트 / CTA)에 자동 매핑
  const sentences = cleanScript
    .split(/(?<=[.?!\n])\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 2);

  const hookExcerpt =
    sentences[0] ||
    "겉으론 늘 웃고 있어서 아무 걱정 없어 보이는데, 사실 혼자 있을 때 제일 외로운 유형";
  const devExcerpt =
    sentences[1] ||
    "남들 부탁은 거절도 못 하면서 정작 내 힘든 건 민폐일까 봐 입 꾹 닫고 참는 스타일이죠.";
  const empathyExcerpt =
    sentences.slice(2, Math.max(3, sentences.length - 1)).join(" ") ||
    "밤마다 '내가 지금 잘 가고 있는 걸까?' 공허함이 찾아오지만, 올해 하반기부터는 당신의 진가를 알아보는 귀인과 재물운이 동시에 열립니다.";
  const ctaExcerpt =
    sentences[sentences.length - 1] ||
    "주변에 딱 이런 친구 떠오르면 @태그해 주고, 내 정확한 타이밍은 프로필 링크에서 확인하세요!";

  return {
    modelUsed: `${model} (SagwanM Benchmark Reverse-Engineering Engine)`,
    sourceSummary: `원작 스크립트(${cleanScript.length}자)의 바이럴 호흡을 해부하여 사관M의 'AI 3초 얼굴 스캔(관상) + 사주×MBTI 팩트 폭행' 공식으로 역설계했습니다.`,
    structureTable: [
      {
        stage: "1. 훅 (Hook · 0~3초)",
        originalExcerpt: hookExcerpt,
        viralMechanism:
          "시청자의 '사회적 가면(겉모습)'과 '숨겨진 본심(속마음)'의 비대칭을 첫 문장에 직격하여, '어? 이거 내 얘긴데?'라는 바넘 효과와 인지 부조화를 동시에 일으켜 스크롤을 정지시킴.",
        sagwanmAdaptation:
          "첫 3초 화면에 MediaPipe 안면 랜드마크 스캔 그리드(#8B5CF6)를 띄우며, '겉은 사람 좋은 강아지상/고양이상인데 사주 원국 속은 멘탈 갈리는 중인 MBTI'로 시각적+언어적 타격감을 2배 강화.",
      },
      {
        stage: "2. 전개 (Development · 3~10초)",
        originalExcerpt: devExcerpt,
        viralMechanism:
          "구체적인 일상 행동 패턴(거절 못 함, 혼자 생각 많음, 인간관계 피로감 등)을 빠른 호흡으로 나열하여 시청자가 영상을 끝까지 보게 만드는 리텐션(Retention) 고정 장치.",
        sagwanmAdaptation:
          "단순 심리 묘사에 그치지 않고 '마의상법 삼정·오관(눈꼬리 도화기운 87%, 코끝 재백궁)' 수치와 '타고난 사주 오행/십성'이라는 과학적·원전적 근거를 화면 게이지 바로 시각화.",
      },
      {
        stage: "3. 몰입·공감 포인트 (Empathy · 10~24초)",
        originalExcerpt: empathyExcerpt,
        viralMechanism:
          "뼈 때리는 팩폭 직후 '당신 잘못이 아니다'라는 면죄부와 '곧 대운이 터진다'는 카타르시스를 제공해, 시청자가 영상을 '저장(Bookmark)'하고 친구에게 공유하게 만드는 감정 변곡점.",
        sagwanmAdaptation:
          "'후천적 사회생활 부캐(MBTI)와 선천적 사주 본캐가 충돌해서 힘들었던 것뿐, 내 탓이 아니다'라는 따뜻한 위로 1순위 전달 + 구체적인 황금기 대운 타이밍 제시.",
      },
      {
        stage: "4. 콜투액션 (CTA · 24~30초)",
        originalExcerpt: ctaExcerpt,
        viralMechanism:
          "댓글창에 친구를 소환(@태그)하게 만들어 알고리즘 도달률을 폭발시키고, 궁금증의 최종 해소를 프로필 링크 클릭으로 자연스럽게 연결하는 2단계 전환 구조.",
        sagwanmAdaptation:
          "'야 이거 완전 너 아니냐?' 친구 태그 유도 자막과 함께, '카메라로 단 3초! 내 동물상 관상×사주×MBTI 무료 도감은 프로필 링크에서 바로 스캔'으로 웹/앱 유입 직결.",
      },
    ],
    viralReasons: [
      "🔥 [스크롤 정지 공식] 모호한 운세 설명 대신, 2030 세대가 밤마다 겪는 '밝은 척하는 사회적 가면 vs 속마음의 공허함'을 첫 3초 만에 정확히 찔렀습니다.",
      "🧬 [자아 정체성 과몰입] 시청자가 스스로를 '특별하지만 남들에게 이해받지 못하는 입체적 캐릭터'로 느끼게 만들어 자발적 댓글 참여와 저장(Save)을 유도했습니다.",
      "📲 [바이럴 공유 루프] 혼자 보고 끝나는 영상이 아니라 친구에게 '야 이거 완전 너 아니냐?'라고 보내고 싶게 만드는 구체적 특징 묘사가 알고리즘 확산을 견인했습니다.",
    ],
    killerPoints: [
      {
        pointNumber: 1,
        title: "추상적 성격 묘사를 'AI 3초 얼굴 스캔(동물상 + 수치 게이지)' 비주얼로 치환하라",
        weaponType: "👁️ AI 얼굴 스캔(관상) 무기화",
        actionGuide:
          "원작이 말로만 성격을 설명했다면, 사관M은 첫 3초에 얼굴 윤곽 위로 MediaPipe 스캔 라인과 '도화 눈매 88% · 재물코 상위 3%' 같은 시각적 스탯 창을 띄워 시청자의 눈을 먼저 강탈해야 합니다.",
      },
      {
        pointNumber: 2,
        title: "'사회적 부캐(MBTI) vs 타고난 본캐(사주+관상)'의 삼각 반전 팩폭 공식을 심어라",
        weaponType: "⚡ 사주×MBTI 팩트 폭행 무기화",
        actionGuide:
          "단순히 '당신은 외롭습니다'가 아니라, '회사에선 ENFP/ENTJ 부캐로 살지만, 마의상법 관상과 사주 원국 본캐는 정반대 기운이라 번아웃이 오는 것'이라고 짚어내어 소름 돋는 정확도와 따뜻한 위로를 동시에 주세요.",
      },
      {
        pointNumber: 3,
        title: "'친구 @태그 팩폭'과 '프로필 링크 3초 무료 스캔'을 한 문장의 세트로 묶어라",
        weaponType: "🚀 폭발적 앱/웹 유입 CTA 무기화",
        actionGuide:
          "영상 마지막 4초에 '주변에 딱 이런 친구 있으면 @태그해 주고, 내 진짜 동물상×사주×MBTI 황금기 타이밍은 프로필 링크에서 3초 만에 무료 스캔해 보세요!'로 공유와 앱 유입을 동시에 터뜨리세요.",
      },
    ],
    remakeHook: `"솔직히 겉으론 세상 밝은데 밤마다 공허함 밀려오는 분들, 지금 AI로 얼굴 3초만 스캔해 보면 왜 그동안 사람 때문에 속앓이했는지 다 나옵니다."`,
    remakeTopic: "겉은 밝은 호감형 동물상인데 속은 혼자 타들어가는 반전 사주×MBTI",
    remakeKeywords: "MediaPipe 3초 얼굴 스캔, 선천 사주 vs 후천 MBTI 충돌, 내 탓이 아니라는 위로, 하반기 인생 황금기 대운",
    remakeScenario: [
      {
        timeRange: "00:00 ~ 00:03 [초반 3초 훅 - 원작 훅 사관M 이식]",
        visualEffect:
          "카메라 줌인 + 얼굴 위 MediaPipe 468개 보라색 스캔 그리드(#8B5CF6) 작동 및 '외향성 가면 92% vs 내면 고독 89%' 경고창 팝업",
        narration:
          "솔직히 남들 눈엔 세상 밝고 걱정 없어 보이는데, 정작 혼자 방에 누우면 공허함 밀려오는 분들 있죠?",
        subtitleAndSfx:
          "자막: [3초 AI 관상×사주 판독] 밝은 척 뒤에 숨겨진 진짜 본캐 ⚡ / 효과음: 삐빅- 스캔음 + 베이스 드롭",
        ctaPoint: "원작의 공감형 오프닝에 AI 안면 스캔 쇼맨십을 결합해 초반 3초 이탈 완벽 차단",
      },
      {
        timeRange: "00:03 ~ 00:10 [AI 관상 동물상 & 마의상법 팩폭]",
        visualEffect:
          "눈매와 입꼬리에 골드 포인트(#F59E0B)가 찍히며 '마의상법 호감형 도화상' 카드가 플립되는 연출",
        narration:
          "AI로 관상부터 스캔해 보면, 눈매와 입꼬리에 사람을 끌어당기는 도화 기운이 강해서 가만히 있어도 주변에서 먼저 다가옵니다.",
        subtitleAndSfx:
          "자막: 마의상법 기준 '인간 자석' 동물상 🦊 / 효과음: 차르륵- 스탯 상승음",
        ctaPoint: "원작의 전개부를 '관상학적 시각 근거'로 업그레이드하여 몰입도 배가",
      },
      {
        timeRange: "00:10 ~ 00:19 [사주 본캐 vs MBTI 부캐 삼각 분석 & 따뜻한 위로]",
        visualEffect:
          "사주 원국×관상×MBTI 삼각 레이더 차트가 충돌 후 황금빛 위로 메시지로 전환",
        narration:
          "근데 사회생활 하려고 만든 후천적 MBTI랑 타고난 사주 본캐가 정반대라 남 배려하느라 내 에너지를 다 쓰는 거예요. 지금까지 지쳤던 건 절대 당신 탓이 아닙니다.",
        subtitleAndSfx:
          "자막: 내 탓이 아니었어! 선천 사주 vs 후천 MBTI의 충돌 🫂 / 효과음: 유리 깨짐 후 따뜻한 로우파이 피아노",
        ctaPoint: "방황하는 2030에게 '내 탓이 아니라는 따뜻한 위로'를 건네 저장(Bookmark) 유도",
      },
      {
        timeRange: "00:19 ~ 00:26 [인생 황금기 터닝포인트 & 친구 태그 유도]",
        visualEffect:
          "황금빛 대운 상승 곡선 돌파 + 화면 하단 '@야 이거 완전 너 아니냐?' 공유 말풍선 애니메이션",
        narration:
          "버티느라 고생 많았어요. 다가오는 대운 변곡점부터는 남 눈치 보지 말고 내 사주 본캐대로 움직일 때 재물과 진짜 내 사람이 동시에 들어옵니다.",
        subtitleAndSfx:
          "자막: 곧 찾아올 인생 황금기 터닝포인트 🔥 (딱 떠오르는 친구 @태그!) / 효과음: 웅장한 라이저 + 반짝임",
        ctaPoint: "댓글창에 친구 태그('야 이거 완전 너 아니냐?')를 유도해 알고리즘 확산",
      },
      {
        timeRange: "00:26 ~ 00:30 [프로필 링크 무료 관상 스캔 웹/앱 CTA]",
        visualEffect:
          "스마트폰 카메라 3초 얼굴 스캔 → 사관M 'AI 운명 스캐너' 결과 카드 등장 + 프로필 링크 화살표",
        narration:
          "카메라로 단 3초! 내 얼굴 동물상과 사주×MBTI 황금기 타이밍이 궁금하다면 지금 바로 프로필 링크에서 무료로 스캔해 보세요!",
        subtitleAndSfx:
          "자막: 프로필 링크 → 3초 AI 얼굴 스캔으로 내 운명 무료 판독 👉 / 효과음: 카메라 셔터음 + 경쾌한 딩!",
        ctaPoint: "사관M 웹/앱(/persona)으로 즉각적인 유입 전환 달성",
      },
    ],
  };
}

// 3요소 간편 입력(또는 한 줄 입력)을 바탕으로 1분(60초) 풀버전 사관M 숏폼 대본을 생성하는 엔진
function buildDynamicSkillBotFallback(params: {
  targetMbti: string;
  faceSajuFeature: string;
  coreFactLine: string;
  model: string;
}): SkillBotResponse {
  const mbti = params.targetMbti.trim() || "INFP";
  const faceSaju = params.faceSajuFeature.trim() || "토끼상 (도화 눈망울 · 여린 식상 사주)";
  const coreFact =
    params.coreFactLine.trim() || "혼자 있는 건 좋은데 외로운 건 죽기보다 싫어함";

  const segments: SkillBotSegmentRow[] = [
    {
      stageBadge: "1단계: 강렬한 Hook (00:00 ~ 00:05)",
      timeRange: "00:00 ~ 00:05 (5초)",
      toneGuide:
        "속도감 있고 단호한 2030 구어체. 첫 1.5초는 정곡을 찌르듯 툭 던지고, 3초 지점에 살짝 비웃듯 도발하며 호기심 유발",
      narration: `"솔직히 ${faceSaju}인데 MBTI까지 ${mbti}인 사람들, 지금 이 영상 절대 그냥 못 넘길걸? 너네 '${coreFact}' 이거 딱 들켰지?"`,
      textVisual:
        "[화면] 셀카 카메라 위로 보라색/골드 AI 안면 인식 68점 랜드마크 그물망이 3초간 스캔됨\n[자막] (노란색 네온 볼드체, 화면 중앙 팝업) 🚨 ${faceSaju} × ${mbti} 판독 완료 (정확도 99.4%)",
      sfxAndBgm:
        "[효과음] 삐빅-! AI 스캐너 전자음 + 묵직한 베이스 드롭(Bass Drop) 쿵!\n[BGM] 긴장감 있는 트렌디 힙합/팝 비트 시작",
    },
    {
      stageBadge: "2단계: 1차 팩폭 전개 - 관상×사주 겉모습 (00:05 ~ 00:20)",
      timeRange: "00:05 ~ 00:20 (15초)",
      toneGuide:
        "친한 친구가 내 일기장을 몰래 보고 팩폭하듯 리드미컬하고 빠른 템포. 중요 단어('첫인상', '마의상법', '철벽')에 강세",
      narration: `"사관M AI로 이 조합 관상이랑 사주 원국 같이 뜯어보면 진짜 소름 돋는 게 뭔지 알아? 정통 마의상법으로 볼 때 ${faceSaju} 특유의 순하고 무해해 보이는 눈매 때문에, 남들은 네가 세상 물정 모르고 마냥 해맑은 줄 알아. 근데 사주 본캐 속살을 까보면 자존심이랑 독립심이 상위 1%야. 아무한테나 내 공간 절대 안 내주거든."`,
      textVisual:
        "[화면] 눈매·코끝·입꼬리 부위가 줌인되며 '겉모습: 무해한 순둥이 (100%)' vs '사주 본캐: 철벽 방어력 (98%)' 반전 그래프 상승\n[자막] 남들이 보는 나: 착하고 순둥함 😊 / 실제 사주 본캐: 선 넘으면 칼손절 ✂️",
      sfxAndBgm:
        "[효과음] 휙-! (화면 전환 스우시) + 찰칵! (관상 부위 포커스 효과음) + 띠링! (게이지 상승음)",
    },
    {
      stageBadge: "3단계: 2차 팩폭 전개 - 속마음 모순 타격 (00:20 ~ 00:35)",
      timeRange: "00:20 ~ 00:35 (15초)",
      toneGuide:
        "목소리 톤을 반 옥타브 낮추고 은밀하게 속삭이듯 정곡 타격. 시청자가 '어? 이거 완전 내 얘긴데?' 하고 댓글 창을 열게 만드는 구간",
      narration: `"그치만 제일 골 때리는 반전이 뭔지 알아? 바로 '${coreFact}'는 거야. 약속 나가서 기 빨리는 건 죽기보다 싫어서 집구석 이불 속으로 숨으면서도, 막상 새벽 2시만 되면 '나만 세상에 혼자 남겨진 것 같아' 하면서 핸드폰만 만지작거리잖아. 연락 오면 귀찮은데 안 오면 서운해하는 인간 모순 덩어리!"`,
      textVisual:
        "[화면] 어두운 방 안 스마트폰 불빛 연출 → 사관M 앱 내 [본캐(사주) vs 부캐(${mbti}) 갭 분석 차트]가 붉은색 경고등과 함께 팝업\n[자막] (붉은색 흔들림 효과) 팩폭 주의 ⚡ '혼자 있고 싶은데 외로운 건 싫어함'",
      sfxAndBgm:
        "[효과음] 쿵-! (심장 박동 소리 2회) + 찌릿! (전기 스파크 효과음) + 타자기 타이핑 소리 타다다닥",
    },
    {
      stageBadge: "4단계: 새벽 감성 공감 & 위로 (00:35 ~ 00:48)",
      timeRange: "00:35 ~ 00:48 (13초)",
      toneGuide:
        "앞선 매운맛 팩폭에서 180도 전환하여 따뜻하고 단단한 디렉터의 위로 톤. 방황하는 2030의 자책감을 덜어주는 감성 호흡",
      narration: `"근데 말야, 그거 네 성격이 이상하거나 유별나서 그런 거 절대 아니야. 타고난 ${faceSaju}의 섬세한 감수성 기운이랑 ${mbti}의 방어기제가 동시에 작동해서 그래. 남들 눈치 보느라 낮에 에너지를 다 써버렸으니 밤에 공허할 수밖에 없었던 거야. 그동안 혼자 버티느라 진짜 애썼어."`,
      textVisual:
        "[화면] 붉은 경고 화면이 따뜻한 골드/보라빛 오로라 파티클로 전환되며 사관M '힐링 처방 카드'가 부드럽게 떠오름\n[자막] (따뜻한 크림 골드 폰트) 네 탓이 아니야. 남들보다 감수성 안테나가 3배 더 예민할 뿐이야 ✨",
      sfxAndBgm:
        "[효과음] 샤르르- (따뜻한 윈드차임/하프 벨 소리)\n[BGM] 힙합 비트가 페이드아웃되고 감성적인 새벽 로파이(Lo-Fi) 피아노 선율로 전환",
    },
    {
      stageBadge: "5단계: 대운 타이밍 & 귀인 스포일러 (00:48 ~ 00:54)",
      timeRange: "00:48 ~ 00:54 (6초)",
      toneGuide:
        "다시 텐션을 끌어올리며 확신에 찬 목소리로 미래의 보상(대운·재물·인연)을 예고하여 기대감 증폭",
      narration: `"놀라운 건, 이런 ${faceSaju} ${mbti} 유형한테 올해 하반기부터 네 혼자만의 시간도 존중해주면서 돈복까지 같이 터뜨려줄 '진짜 귀인 대운'이 정확히 들어와 있다는 사실이야!"`,
      textVisual:
        "[화면] 대운 상승 그래프가 황금빛으로 수직 상승하며 '귀인 매칭 확률 94% · 재물 포텐 폭발' 배지 점등\n[자막] 🔥 다가오는 하반기, 내 인생 바꿀 진짜 귀인 & 재물 대운 시기는?",
      sfxAndBgm:
        "[효과음] 슈우웅- 팡! (상승 라이저 사운드 + 골드 코인/스파클 효과음)",
    },
    {
      stageBadge: "6단계: 무료 스캔 & 결제 유입 CTA (00:54 ~ 01:00)",
      timeRange: "00:54 ~ 01:00 (6초)",
      toneGuide:
        "놓치면 손해(FOMO)라는 느낌을 주는 빠르고 경쾌한 클로징. 친구 태그와 프로필 링크 클릭을 동시에 지시",
      narration: `"주변에 딱 떠오르는 ${mbti} 친구 있으면 지금 바로 @태그해서 이 영상 보내주고, 내 얼굴에 숨겨진 정확한 대운 시기랑 100페이지 사주×관상×MBTI 풀리포트는 지금 바로 프로필 링크에서 카메라로 3초 만에 확인해 봐!"`,
      textVisual:
        "[화면] 사관M 스튜디오(/persona) 3초 AI 얼굴 스캔 시연 화면 + 100p 고서 리포트 미리보기 + 상단 프로필 링크 유도 네온 화살표 애니메이션\n[자막] 👇 프로필 링크 클릭! 3초 무료 AI 관상 스캔 & 내 대운 타이밍 확인하기 🔮",
      sfxAndBgm:
        "[효과음] 찰칵! (카메라 스캔음) + 딩동-! (알림음)으로 여운 있게 마무리",
    },
  ];

  const fullNarrationText = segments.map((s) => s.narration.replace(/^"|"$/g, "")).join("\n\n");

  return {
    modelUsed: `${params.model} (SagwanM 1-Min Skill Bot Engine)`,
    parsedMbti: mbti,
    parsedFaceSaju: faceSaju,
    parsedCoreFact: coreFact,
    videoTitle: `[소름주의] ${faceSaju} × ${mbti}가 아무한테도 말 안 하는 진짜 속마음 ("${coreFact}")`,
    thumbnailText: `${faceSaju} ${mbti} 특징:\n"${coreFact}"\n(AI 관상×사주 판독 결과 소름..)`,
    totalDuration: "60초 (1분 풀버전 · 6구간 황금 호흡)",
    fullNarrationText,
    segments,
    pinnedCommentCta: `📌 [무료 3초 AI 얼굴 스캔] 방금 영상 속 '${faceSaju} × ${mbti}' 정밀 분석과 내 인생 황금기 대운 타이밍(100p 리포트)은 프로필 상단 링크에서 3초 만에 확인하실 수 있어요! 👉 @내_생각나는_친구 태그하기`,
    hashtags: `#사관M #관상테스트 #MBTI팩폭 #${mbti.replace(/[^a-zA-Z]/g, "") || "INFP"} #사주풀이 #동물상테스트 #AI관상 #운세`,
  };
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      action = "generate",
      sourceScript = "",
      targetMbti = "",
      faceSajuFeature = "",
      coreFactLine = "",
      oneLinePrompt = "",
      topic = "",
      keywords = "",
      category = "🦊 동물상xMBTI 팩폭",
      spiceLevel = "매운맛 🌶️",
      styles = [],
      model = "gemini-3-flash-preview",
      apiKey: clientApiKey,
      customPersona = "",
    } = body as {
      action?: "generate" | "benchmark" | "skill-bot";
      sourceScript?: string;
      targetMbti?: string;
      faceSajuFeature?: string;
      coreFactLine?: string;
      oneLinePrompt?: string;
      topic: string;
      keywords?: string;
      category: string;
      spiceLevel: string;
      styles: string[];
      model?: string;
      apiKey?: string;
      customPersona?: string;
    };

    const resolvedKey = clientApiKey || process.env.GEMINI_API_KEY || "";
    const selectedModel =
      model === "gemini-3-pro-preview" ? "gemini-3-pro-preview" : "gemini-3-flash-preview";

    // ==================== [모드 C] 🤖 3요소 입력 -> 1분(60초) 숏폼 대본 자동화 Skill 봇 ====================
    if (action === "skill-bot") {
      // 한 줄 입력("타겟: INFP, 관상: 토끼상, 팩폭: 혼자 있는 건 좋은데 외로운 건 싫어함") 자동 파싱 지원
      let finalMbti = targetMbti.trim();
      let finalFaceSaju = faceSajuFeature.trim();
      let finalCoreFact = coreFactLine.trim();

      if (oneLinePrompt.trim()) {
        const mbtiMatch = oneLinePrompt.match(/(?:타겟|MBTI)\s*[:：]\s*([^,/|\n]+)/i);
        const faceMatch = oneLinePrompt.match(/(?:관상|사주|관상\/사주|특징)\s*[:：]\s*([^,/|\n]+)/i);
        const factMatch = oneLinePrompt.match(/(?:팩폭|핵심|한줄)\s*[:：]\s*(.+)$/i);
        if (mbtiMatch && !finalMbti) finalMbti = mbtiMatch[1].trim();
        if (faceMatch && !finalFaceSaju) finalFaceSaju = faceMatch[1].trim();
        if (factMatch && !finalCoreFact) finalCoreFact = factMatch[1].trim();
        if (!finalCoreFact && !mbtiMatch && !faceMatch) {
          finalCoreFact = oneLinePrompt.trim();
        }
      }

      finalMbti = finalMbti || "INFP";
      finalFaceSaju = finalFaceSaju || "토끼상 (도화 눈망울 · 여린 식상 사주)";
      finalCoreFact = finalCoreFact || "혼자 있는 건 좋은데 외로운 건 죽기보다 싫어함";

      if (!resolvedKey) {
        return NextResponse.json(
          buildDynamicSkillBotFallback({
            targetMbti: finalMbti,
            faceSajuFeature: finalFaceSaju,
            coreFactLine: finalCoreFact,
            model: selectedModel,
          })
        );
      }

      try {
        const ai = new GoogleGenAI({ apiKey: resolvedKey });
        const skillBotSystemInstruction = `${
          customPersona.trim() ? customPersona.trim() : SAGWANM_ARCHITECT_PERSONA
        }

당신은 사관M(사주+관상+MBTI) 앱으로 1달 만에 폭발적인 트래픽과 결제 유입을 달성하기 위해 설계된 **'사관M 1분 숏폼 스크립트 자동화 봇(Skill)'**입니다.
사용자가 [타겟 MBTI], [관상/사주 특징], [핵심 팩폭 한 줄] 3가지만 입력하면, 검증된 벤치마킹 4단 구조(강렬한 Hook → 1·2차 팩폭 전개 → 새벽 감성 공감/위로 & 대운 스포일러 → 앱 무료 스캔 및 리포트 결제 유입 CTA)에 맞춰 **1분(60초, 6구간) 분량의 완벽한 숏폼 대본**을 작성합니다.

[필수 준수 규칙]
1. 어투(Tone & Manner): 2030 MZ세대가 열광하는 찰진 구어체 반말/친근한 언니·오빠·디렉터 톤. 초반엔 뼈를 때리는 단호한 팩트 폭행으로 시작해, 중후반엔 "네 탓이 아니야"라는 따뜻한 위로로 감동을 주고, 마지막엔 확신에 찬 어조로 프로필 링크 클릭을 유도하세요.
2. 텍스트(자막) & 시각 연출: 매 구간마다 MediaPipe AI 3초 얼굴 스캔 그물망, 마의상법 부위 포커스, 본캐vs부캐 그래프, 자막 색상/애니메이션 지시사항을 아주 구체적으로 적으세요.
3. 효과음(SFX) & BGM 지시사항: 편집자(CapCut/Vrew)가 그대로 넣을 수 있도록 구간별 효과음(스캔 비프음, 베이스 드롭, 심장박동, 윈드차임 등)과 BGM 전환 타이밍을 명시하세요.`;

        const skillBotUserPrompt = `[입력된 3가지 핵심 변수]
1. [타겟 MBTI]: ${finalMbti}
2. [관상/사주 특징]: ${finalFaceSaju}
3. [핵심 팩폭 한 줄]: ${finalCoreFact}

위 3가지 변수만을 바탕으로 1분(60초) 분량의 숏폼 대본을 다음 JSON 스키마로 응답해 주세요:
{
  "parsedMbti": "${finalMbti}",
  "parsedFaceSaju": "${finalFaceSaju}",
  "parsedCoreFact": "${finalCoreFact}",
  "videoTitle": "유튜브 쇼츠/릴스 업로드용 클릭 유도 제목",
  "thumbnailText": "썸네일/표지 3줄 텍스트",
  "totalDuration": "60초 (1분 풀버전 · 6구간 황금 호흡)",
  "fullNarrationText": "전체 구간 내레이션 대사만 이어붙인 텍스트",
  "segments": [
    {
      "stageBadge": "1단계: 강렬한 Hook (00:00 ~ 00:05)",
      "timeRange": "00:00 ~ 00:05 (5초)",
      "toneGuide": "어투 및 목소리 연기 지시사항",
      "narration": "2030 구어체 실제 내레이션 대사",
      "textVisual": "[화면] AI 스캔/연출 지시\\n[자막] 자막 디자인 및 문구",
      "sfxAndBgm": "[효과음] 구체적 SFX 지시\\n[BGM] 배경음악 연출"
    }
  ],
  "pinnedCommentCta": "고정 댓글용 무료 스캔 & 100p 유료 리포트 결제 유도 문구",
  "hashtags": "#사관M 등 필수 해시태그"
}`;

        const response = await ai.models.generateContent({
          model: selectedModel,
          contents: [{ role: "user", parts: [{ text: skillBotUserPrompt }] }],
          config: {
            systemInstruction: skillBotSystemInstruction,
            responseMimeType: "application/json",
            temperature: 0.85,
          },
        });

        const parsed = JSON.parse(response.text || "{}") as Partial<SkillBotResponse>;
        if (!parsed.segments || parsed.segments.length === 0) {
          throw new Error("Invalid SkillBot JSON");
        }

        return NextResponse.json({
          modelUsed: selectedModel,
          parsedMbti: parsed.parsedMbti || finalMbti,
          parsedFaceSaju: parsed.parsedFaceSaju || finalFaceSaju,
          parsedCoreFact: parsed.parsedCoreFact || finalCoreFact,
          videoTitle:
            parsed.videoTitle ||
            `[소름주의] ${finalFaceSaju} × ${finalMbti} 특징 ("${finalCoreFact}")`,
          thumbnailText:
            parsed.thumbnailText || `${finalFaceSaju} ${finalMbti}\n"${finalCoreFact}"`,
          totalDuration: parsed.totalDuration || "60초 (1분 풀버전)",
          fullNarrationText:
            parsed.fullNarrationText ||
            parsed.segments.map((s) => s.narration).join("\n\n"),
          segments: parsed.segments,
          pinnedCommentCta:
            parsed.pinnedCommentCta ||
            "📌 프로필 링크에서 3초 무료 AI 관상 스캔 & 사관M 정밀 리포트를 확인해 보세요!",
          hashtags: parsed.hashtags || "#사관M #AI관상 #MBTI팩폭 #사주",
        });
      } catch (err) {
        console.error("SkillBot Gemini fallback triggered:", err);
        return NextResponse.json(
          buildDynamicSkillBotFallback({
            targetMbti: finalMbti,
            faceSajuFeature: finalFaceSaju,
            coreFactLine: finalCoreFact,
            model: selectedModel,
          })
        );
      }
    }

    // ==================== [모드 B] 떡상 쇼츠 벤치마킹 마스터 분석 모드 ====================
    if (action === "benchmark") {
      if (!resolvedKey) {
        return NextResponse.json(
          buildDynamicBenchmarkFallback({
            sourceScript:
              sourceScript ||
              "겉으론 밝고 잘 웃는데 혼자 있을 때 공허함이 심한 사람들의 사주 특징",
            model: selectedModel,
          })
        );
      }

      try {
        const ai = new GoogleGenAI({ apiKey: resolvedKey });
        const benchmarkSystemInstruction = `${
          customPersona.trim() ? customPersona.trim() : SAGWANM_ARCHITECT_PERSONA
        }

나는 숏폼(유튜브 쇼츠, 인스타 릴스)으로 1달 만에 100만 조회수와 폭발적인 앱 유입을 달성하고 싶은 '사주+관상+MBTI (사관M)' 융합 분야의 영상 크리에이터(마케터)야.
사용자가 제공하는 벤치마킹용 인기 크리에이터의 숏폼 시나리오를 분석하여:
1. 시나리오의 훅(Hook), 전개, 몰입(공감) 포인트, 콜투액션(CTA) 4단계 구성을 분석해 표(structureTable)로 정리하고,
2. 이 영상이 떡상한 이유(viralReasons)를 심층 분석하며,
3. 우리 앱의 핵심 무기인 'AI 얼굴 스캔(관상)'과 '팩트 폭행(사주+MBTI)' 컨셉에 접목했을 때 반드시 벤치마킹해야 할 킬러 포인트 3가지(killerPoints)를 요약하고,
4. 이 공식을 즉시 사관M 스타일로 리메이크한 30초 시나리오(remakeScenario)까지 JSON으로 출력해 줘.`;

        const benchmarkUserPrompt = `[벤치마킹할 인기 크리에이터의 숏폼 스크립트]
${sourceScript}

다음 JSON 형식으로 정확히 응답해 주세요:
{
  "sourceSummary": "원작 스크립트의 핵심 주제 및 바이럴 구조 한 줄 요약",
  "structureTable": [
    {
      "stage": "1. 훅 (Hook · 0~3초)",
      "originalExcerpt": "원작 스크립트의 해당 구간 핵심 문장",
      "viralMechanism": "이 구간이 시청자의 스크롤을 멈추거나 몰입시킨 심리/알고리즘 원리",
      "sagwanmAdaptation": "사관M(AI 3초 얼굴 스캔 + 마의상법 + 사주×MBTI)에 이식하는 구체적 연출/대사 전략"
    },
    {
      "stage": "2. 전개 (Development · 3~10초)",
      "originalExcerpt": "...",
      "viralMechanism": "...",
      "sagwanmAdaptation": "..."
    },
    {
      "stage": "3. 몰입·공감 포인트 (Empathy · 10~24초)",
      "originalExcerpt": "...",
      "viralMechanism": "...",
      "sagwanmAdaptation": "..."
    },
    {
      "stage": "4. 콜투액션 (CTA · 24~30초)",
      "originalExcerpt": "...",
      "viralMechanism": "...",
      "sagwanmAdaptation": "..."
    }
  ],
  "viralReasons": [
    "이 영상이 떡상한 핵심 이유 1",
    "이 영상이 떡상한 핵심 이유 2",
    "이 영상이 떡상한 핵심 이유 3"
  ],
  "killerPoints": [
    {
      "pointNumber": 1,
      "title": "킬러 포인트 1 제목",
      "weaponType": "👁️ AI 얼굴 스캔(관상) 무기화",
      "actionGuide": "사관M 영상 제작 시 즉시 적용할 구체적 벤치마킹 지침"
    },
    {
      "pointNumber": 2,
      "title": "킬러 포인트 2 제목",
      "weaponType": "⚡ 사주×MBTI 팩트 폭행 무기화",
      "actionGuide": "사관M 영상 제작 시 즉시 적용할 구체적 벤치마킹 지침"
    },
    {
      "pointNumber": 3,
      "title": "킬러 포인트 3 제목",
      "weaponType": "🚀 바이럴 공유 & 앱 유입 무기화",
      "actionGuide": "사관M 영상 제작 시 즉시 적용할 구체적 벤치마킹 지침"
    }
  ],
  "remakeHook": "분석 결과를 바탕으로 재창조한 사관M 버전 첫 3초 훅 대사",
  "remakeTopic": "15-to-5 생성기에 바로 넣을 수 있는 사관M 리메이크 타겟 & 주제",
  "remakeKeywords": "쉼표로 구분된 리메이크 핵심 키워드 4개",
  "remakeScenario": [
    {
      "timeRange": "00:00 ~ 00:03 [초반 3초 훅]",
      "visualEffect": "화면 연출 및 AI 관상 스캔 이펙트",
      "narration": "내레이션 대사",
      "subtitleAndSfx": "자막 및 효과음",
      "ctaPoint": "시청자 심리 트리거 및 CTA 포인트"
    }
  ]
}`;

        const response = await ai.models.generateContent({
          model: selectedModel,
          contents: [{ role: "user", parts: [{ text: benchmarkUserPrompt }] }],
          config: {
            systemInstruction: benchmarkSystemInstruction,
            responseMimeType: "application/json",
            temperature: 0.8,
          },
        });

        const parsed = JSON.parse(response.text || "{}") as Partial<BenchmarkAnalysisResponse>;
        if (!parsed.structureTable || !parsed.killerPoints) {
          throw new Error("Invalid Benchmark JSON");
        }

        return NextResponse.json({
          modelUsed: selectedModel,
          sourceSummary: parsed.sourceSummary || "원작 쇼츠 바이럴 공식 역설계 완료",
          structureTable: parsed.structureTable,
          viralReasons: parsed.viralReasons || [],
          killerPoints: parsed.killerPoints,
          remakeHook: parsed.remakeHook || "",
          remakeTopic: parsed.remakeTopic || "겉은 밝은데 속은 타들어가는 반전 사주×MBTI",
          remakeKeywords: parsed.remakeKeywords || "AI 3초 얼굴 스캔, 사주 본캐 반전, 대운 타이밍",
          remakeScenario: parsed.remakeScenario || [],
        });
      } catch (err) {
        console.error("Benchmark Gemini fallback triggered:", err);
        return NextResponse.json(
          buildDynamicBenchmarkFallback({
            sourceScript,
            model: selectedModel,
          })
        );
      }
    }

    const strategyPrompt =
      CATEGORY_STRATEGIES[category] || CATEGORY_STRATEGIES["🦊 동물상xMBTI 팩폭"];
    const spicePrompt =
      SPICE_DESCRIPTIONS[spiceLevel] || SPICE_DESCRIPTIONS["매운맛 🌶️"];
    const styleText =
      Array.isArray(styles) && styles.length > 0
        ? styles.join(", ")
        : "AI 자유 조합 (반전 선언형, 도발 질문형, 수치 충격형, 정통 원전 권위형, FOMO형 최적 배합)";

    // API 키가 없을 경우 0초 지연 없이 즉시 작동하는 15-to-5 정밀 하이브리드 엔진 반환
    if (!resolvedKey) {
      const fallbackData = buildDynamicFallbackReels({
        topic,
        keywords,
        category,
        spiceLevel,
        styles: Array.isArray(styles) ? styles : [],
        model: selectedModel,
      });
      return NextResponse.json(fallbackData);
    }

    const ai = new GoogleGenAI({ apiKey: resolvedKey });

    const systemInstruction = `${customPersona.trim() ? customPersona.trim() : SAGWANM_ARCHITECT_PERSONA}

[핵심 실행 미션: 15개 생성 후 상위 5개 엄선 (15-to-5 Filtering)]
1. 위 [0. 나의 퍼스널 브랜딩], [1. 역할], [2. 핵심 타깃] 지침과 사용자가 입력한 조건을 완벽히 결합하여, 내부적으로 15개의 첫 3초 훅(Hook)을 치열하게 브레인스토밍하세요.
2. 그중 평범하거나 두루뭉술한 옛날 사주풀이 같은 10개는 과감히 버리고(discardedHooks에 탈락 사유와 함께 기록), 2030 MZ세대의 스크롤을 첫 3초 만에 멈추게 할 가장 강렬하고 타격감 센 **상위 5개의 훅(topHooks)**만 최종 선정하세요.
3. 선정된 5개의 훅 각각에 대해, Vrew나 CapCut 등 편집 툴에 바로 붙여넣어 30초 릴스/쇼츠를 제작할 수 있도록 5구간 상세 시나리오 테이블(scenarioTable)을 작성하세요:
   - 구간 1: 00:00 ~ 00:03 [초반 3초 훅 - 스크롤 정지 & AI 3초 얼굴 스캔 연출]
   - 구간 2: 00:03 ~ 00:10 [AI 관상 동물상 매핑 & 마의상법 원전 팩폭]
   - 구간 3: 00:10 ~ 00:19 [선천 기운(사주/관상) vs 후천 성격(MBTI) 삼각 분석 & 내 탓이 아니라는 따뜻한 위로]
   - 구간 4: 00:19 ~ 00:26 [인생 황금기 터닝포인트 제시 & 친구에게 "야 이거 완전 너 아니냐?" 공유/태그 유도]
   - 구간 5: 00:26 ~ 00:30 [무료 관상 스캔 웹/앱 프로필 링크 폭발적 유입 CTA]

반드시 유효한 JSON 객체만 응답하세요.`;

    const userPrompt = `[생성 입력 조건]
- 타겟 & 릴스 주제: ${topic}
- 핵심 팩폭·운세 키워드: ${keywords || "사주 본캐 vs 부캐 갭, 도화살 지수, 내년 대운 타이밍"}
- 콘텐츠 카테고리: ${category}
  (카테고리 전략: ${strategyPrompt})
- 도발 수위 (팩폭 강도): ${spiceLevel}
  (수위 지침: ${spicePrompt})
- 참고 스타일: ${styleText}

위 조건에 맞춰 다음 JSON 스키마 형식으로 정확히 응답해 주세요:
{
  "totalBrainstormed": 15,
  "selectedCount": 5,
  "appliedStrategy": "이번 생성에 적용된 핵심 바이럴 타겟팅 전략 1~2문장 요약",
  "topHooks": [
    {
      "rank": 1,
      "hookText": "첫 3초 스크롤을 멈추게 할 강렬한 한 줄 훅 대사",
      "styleBadge": "도발수위 · 적용된 참고스타일명",
      "stopRateScore": "99.2%",
      "selectionReason": "15개 후보 중 상위권으로 선정된 심리적·알고리즘적 타격 근거",
      "viralCaption": "인스타 릴스/쇼츠 업로드용 본문 캡션 및 해시태그",
      "profileCta": "프로필 링크 유입을 유도하는 클로징 한 줄 문구",
      "scenarioTable": [
        {
          "timeRange": "00:00 ~ 00:03 [초반 3초 훅]",
          "visualEffect": "화면 연출 및 AI 관상/사주 스캔 이펙트 지시문",
          "narration": "성우/AI 보이스가 읽을 실제 구어체 내레이션 대사",
          "subtitleAndSfx": "화면 핵심 자막 및 효과음(SFX) 지시",
          "ctaPoint": "해당 구간의 시청자 심리 트리거 및 편집 포인트"
        }
      ]
    }
  ],
  "discardedHooks": [
    "[탈락 후보 #6] 탈락한 훅 문장 (탈락 사유 요약)"
  ]
}`;

    const response = await ai.models.generateContent({
      model: selectedModel,
      contents: [{ role: "user", parts: [{ text: userPrompt }] }],
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        temperature: 0.85,
      },
    });

    const rawText = response.text || "";
    const parsed = JSON.parse(rawText) as Partial<ReelsGeneratorResponse>;

    if (!parsed.topHooks || !Array.isArray(parsed.topHooks) || parsed.topHooks.length === 0) {
      throw new Error("Invalid Gemini JSON structure");
    }

    return NextResponse.json({
      modelUsed: selectedModel,
      totalBrainstormed: parsed.totalBrainstormed || 15,
      selectedCount: parsed.topHooks.length,
      appliedStrategy: parsed.appliedStrategy || strategyPrompt,
      directorPersonaSummary:
        "운명 연구소(사관M) 디렉터 · 정통 원전(마의상법) × MediaPipe 3초 AI 안면 스캔 × MBTI 삼각 팩폭 & 따뜻한 위로",
      topHooks: parsed.topHooks,
      discardedHooks: parsed.discardedHooks || [],
    });
  } catch (error) {
    console.error("Reels Generator API Fallback Triggered:", error);
    const body = await req.json().catch(() => ({}));
    const fallbackData = buildDynamicFallbackReels({
      topic: body.topic || "겉은 밝은데 속은 타들어가는 도화살 고양이상 ENFP",
      keywords: body.keywords || "",
      category: body.category || "🦊 동물상xMBTI 팩폭",
      spiceLevel: body.spiceLevel || "매운맛 🌶️",
      styles: Array.isArray(body.styles) ? body.styles : [],
      model: body.model || "gemini-3-flash-preview",
    });
    return NextResponse.json(fallbackData);
  }
}
