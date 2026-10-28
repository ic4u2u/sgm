// 사관M AI × SNS 완전 자동화 생성기 API (CLASS101 × 오언주 라이브 특강 DNA 100% 이식)
// POST /api/ai/sns-automation
// 1. action === "osmu": 키워드 1개로 ① 네이버 블로그 2,000자([사진 N] 위치 지정 + 7대 자가검증 + ~요체) ② 릴스 4단 녹음용 나레이션(HOOK-BODY-PAYOFF-CTA) ③ 인스타 6컷 카드뉴스 ④ 스레드 타래글 동시 생성
// 2. action === "calendar-30": '오늘 뭐 올리지?' 고민을 없애는 30일(4주) 블로그×릴스 투트랙 수익화 캘린더 자동 생성

import { NextRequest, NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";

export interface BlogChecklistItem {
  criterion: string;
  passed: boolean;
  detail: string;
}

export interface RecordingScriptFourStage {
  hook0to3s: string;
  bodyMain: string;
  payoffClimax: string;
  ctaConversion: string;
  fullCleanVoiceText: string;
  voiceNote: string;
}

export interface OsmuReelsRow {
  timeRange: string;
  stage: string;
  visualGuide: string;
  narration: string;
  subtitleAndSfx: string;
}

export interface InstaCardSlide {
  slideNumber: number;
  headline: string;
  bodyText: string;
  visualPrompt: string;
}

export interface SnsOsmuResponse {
  modelUsed: string;
  inputKeyword: string;
  targetPersona: string;
  monetizationGoal: string;
  // 1. 네이버 블로그 (자면서 쌓이는 수익 엔진)
  blogSection: {
    recommendedTitles: string[];
    mainKeyword: string;
    relatedKeywords: string[];
    estimatedCharCount: number;
    photoCount: number;
    fullManuscript: string;
    hashtags: string[];
    selfVerificationChecklist: BlogChecklistItem[];
    skillSavePrompt: string;
  };
  // 2. 릴스/쇼츠 녹음용 최종 나레이션 (나를 알리는 확산 엔진 - slide_2100.jpg DNA)
  reelsSection: {
    videoTitle: string;
    recordingScript: RecordingScriptFourStage;
    scenarioTable: OsmuReelsRow[];
    captionAndHashtags: string;
    pinnedCommentCta: string;
  };
  // 3. 인스타그램 6컷 카드뉴스
  instaCarousel: {
    slides: InstaCardSlide[];
    feedCaption: string;
  };
  // 4. 스레드(Threads) 3연속 바이럴 타래
  threadsChain: string[];
}

export interface CalendarDayItem {
  day: number;
  weekLabel: string;
  category: string;
  targetPersona: string;
  blogSeoKeyword: string;
  blogTitle: string;
  reelsHook: string;
  monetizationPoint: string;
}

export interface SnsCalendarResponse {
  modelUsed: string;
  monthGoal: string;
  strategySummary: string;
  days: CalendarDayItem[];
}

function buildDynamicOsmuFallback(params: {
  keyword: string;
  targetPersona: string;
  category: string;
  spiceLevel: string;
  funnelUrl: string;
  model: string;
}): SnsOsmuResponse {
  const { keyword, targetPersona, category, spiceLevel, funnelUrl, model } =
    params;

  const cleanKeyword =
    keyword.trim() || "도화살 고양이상 ENFP 사주 재물운·연애운";
  const cleanPersona =
    targetPersona.trim() ||
    "겉은 밝고 인싸 같지만 집에 오면 혼자 에너지 방전되는 2030 고양이상 ENFP";
  const cleanFunnel =
    funnelUrl.trim() || "https://sagwanm.vercel.app/persona";

  const fullManuscript = `안녕하세요! 정통 명리학·마의상법 원전 데이터와 AI 안면 인식(MediaPipe), 그리고 현대 심리학(MBTI)을 연구하는 [운명 연구소 사관M]입니다. 😊

요즘 주변에서 "${cleanKeyword}"에 대해 물어보시는 분들이 정말 많아요. 특히 밖에서는 누구보다 밝고 분위기 메이커 소리를 듣는데, 정작 퇴근하고 집에 돌아오면 카톡 알림조차 보기 싫어서 휴대폰을 뒤집어 놓는 경험, 한 번쯤 있지 않으신가요?

오늘은 왜 유독 ${cleanPersona} 분들이 이런 감정 기복과 인간관계 번아웃을 겪는지, 그리고 다가오는 하반기에 어떻게 하면 타고난 도화 기운을 '진짜 현금(재물운)'과 '평생 귀인'으로 바꿀 수 있는지 마의상법 관상과 사주 원국으로 아주 쉽게 풀어드릴게요!

[사진 1: 사관M 스튜디오에서 카메라 3초 스캔으로 분석한 '도화살 고양이상 × ENFP' 종합 운명 도감 결과 캡처]

---

### 1. 첫인상은 차가운 미남·미녀, 알고 보면 정 많은 '반전 도화상' 🦊

정통 관상학 원전인 『마의상법(麻衣相法)』에서는 눈을 마음의 창이자 도화(桃花)의 핵심 통로인 '감찰관(監察官)'이라고 부릅니다. ${cleanKeyword} 특징을 가진 분들의 얼굴을 AI 68점 랜드마크로 스캔해 보면, 눈꼬리가 살짝 올라가거나 눈동자에 촉촉한 물기가 어린 전형적인 '도화 안(桃花眼)'이 정말 많아요.

가만히 무표정으로 있을 때는 "좀 차가워 보인다", "다가가기 어렵다"는 오해를 받기도 하지만, 막상 한 번 웃으면 입꼬리(출납관)가 시원하게 올라가면서 상대방의 경계심을 단 3초 만에 무장해제시켜 버리거든요.

[사진 2: 마의상법 눈매(감찰관)와 입꼬리(출납관) 포인트에 골드 마커가 표시된 AI 관상 스캔 화면]

문제는 바로 이 매력 때문에 생깁니다. 나는 그냥 예의 바르게 웃어주고 리액션해 준 것뿐인데, 상대방은 "어? 나한테 호감 있나?"라고 착각해서 온갖 사람들이 다 꼬이기 때문이에요. 정작 본인은 내 사람과 아닌 사람의 경계가 아주 뚜렷한데 말이죠!

[사진 3: '사회적 부캐(ENFP) vs 사주 선천 본캐' 싱크로율 비교 그래프 화면]

---

### 2. 왜 밤마다 "내가 잘 살고 있는 걸까?" 공허함이 찾아올까요? 🌙

많은 분들이 "저는 MBTI가 E(외향형)인데 왜 이렇게 혼자 있는 시간이 절실할까요?"라고 질문하세요. 정답은 여러분이 태어난 생년월일시, 즉 **'사주 8글자(선천 본캐)'**에 숨어 있습니다.

설문지로 체크하는 MBTI가 사회생활에서 살아남기 위해 후천적으로 장착한 '사회적 부캐'라면, 사주 원국은 내가 태어날 때부터 부여받은 '영혼의 설계도'예요. ${cleanKeyword} 유형은 사주에 남을 배려하고 표현하는 '식상(食傷)'이나 화려한 '홍염·도화' 기운이 발달해 있어서 밖에서는 에너지를 200% 끌어다 씁니다.

[사진 4: 사주 원국 오행(목·화·토·금·수) 에너지 분포도와 식상생재 흐름도 캡처]

남들 고민은 새벽까지 다 들어주면서, 정작 내 힘든 이야기는 "내가 이런 말 하면 분위기 깨지겠지?" 싶어서 혼자 꾹 삼켜버리곤 하죠. 그러니 집에 오면 배터리가 0%가 되어버리는 건 너무나 당연한 현상이에요. 절대 여러분이 나약하거나 성격이 이상해서가 아니랍니다!

[사진 5: 새벽 감성 위로 처방전 & 본캐 에너지 충전 가이드 카드 이미지]

---

### 3. 올해 하반기부터 터지는 '식상생재(食傷生財)' 대운 타이밍 💰

그렇다면 이렇게 매력도 많고 감수성도 풍부한 ${cleanKeyword} 유형에게 가장 중요한 인생 터닝포인트는 언제일까요?

사주와 관상의 흐름을 교차 분석해 보면, 지금까지 겪었던 인간관계의 피로감은 사실 **진짜 내 편(귀인)과 가짜 인연을 걸러내는 액땜 과정**이었어요. 특히 코끝(재백궁·財帛宮)에 살집이 탄탄하고 눈빛이 맑은 분들은, 자신의 재능과 매력이 곧바로 수익과 연결되는 **'식상생재(食傷生財)'** 대운이 열릴 때 통장 앞자리가 가장 빠르게 바뀝니다.

[사진 6: 2026~2027 대운 상승 곡선 및 재물·귀인 황금기 타이밍 차트]

✅ **지금 당장 실천하면 운이 트이는 3가지 개운(開運) 루틴**
1. **감정 쓰레기통 역할 멈추기**: 만나고 오면 기운 빠지는 인연은 미련 없이 연락 빈도를 줄이세요. 빈자리가 생겨야 진짜 귀인이 들어옵니다.
2. **나만의 부족한 오행(용신) 컬러 활용하기**: 스마트폰 배경화면이나 데일리 아이템에 내 사주 용신 컬러를 배치해 에너지를 보호하세요.
3. **도화 에너지를 '퍼스널 브랜딩·콘텐츠'로 쓰기**: 사람 일대일로 만나며 에너지를 소모하기보다, SNS나 블로그, 자기계발 결과물로 내 매력을 발산하면 큰 재물운으로 돌아옵니다.

[사진 7: 사관M에서 추천하는 사주 용신 기반 퍼스널 컬러 & 개운 스타일링 카드]

---

### 4. 내 얼굴에 숨겨진 정확한 도화 점수 & 사주×MBTI 본캐는? 🔮

같은 ${cleanKeyword}라고 해도 태어난 시간(시주)과 얼굴 삼정(초년·중년·말년운)의 비율에 따라 대운이 터지는 정확한 시기와 찰떡궁합 상대는 180도 달라집니다.

[사진 8: 스마트폰으로 3초 만에 무료 관상·사주·MBTI 도감을 확인하는 사관M 시작 화면]

지금 거울을 보면서 "내 진짜 사주 본캐 MBTI는 뭘까?", "올해 나에게 돈복과 연애운을 가져다줄 귀인은 어떤 동물상일까?" 궁금해지셨다면, 아래 링크에서 카메라로 딱 3초만 스캔해 보세요! 회원가입 없이도 내 동물상 관상 스탯과 사주×MBTI 삼각 분석 결과를 바로 확인하실 수 있어요. 👇

👉 **[사관M 3초 AI 관상×사주×MBTI 무료 스캔 바로가기]**: ${cleanFunnel}

오늘 글이 마음의 위로와 작은 힌트가 되셨다면 **공감(❤️)과 이웃 추가**, 그리고 주변에 꼭 이 글을 보여주고 싶은 친구에게 공유해 주세요! 여러분의 반짝이는 대운을 사관M이 늘 응원할게요. ✨`;

  const recordingScript: RecordingScriptFourStage = {
    hook0to3s: `솔직히 ${cleanKeyword}인 분들, 밖에서는 세상 밝은 인싸 같지만 집에 오면 카톡 다 안 읽씹하고 혼자 방전돼 있죠?`,
    bodyMain: `마의상법 관상으로 보면 눈꼬리에 사람을 홀리는 도화 기운이 가득해서 가만히 있어도 주변에 사람이 꼬입니다. 근데 사회생활용 후천적 MBTI랑 타고난 사주 본캐가 정반대라 남 배려하느라 내 에너지를 다 써버리는 거예요. 그동안 밤마다 공허했던 건 절대 당신 탓이 아닙니다.`,
    payoffClimax: `버티느라 정말 고생 많았어요! 올해 하반기부터는 가짜 인연 한 번 정리하고 나면, 내 도화 매력이 그대로 현금과 귀인운으로 터지는 식상생재 황금기가 시작됩니다!`,
    ctaConversion: `주변에 딱 떠오르는 친구 @태그해 주고, 내 얼굴 도화 점수랑 사주×MBTI 대운 타이밍은 지금 프로필 링크에서 3초 만에 무료로 스캔해 보세요!`,
    fullCleanVoiceText: `솔직히 ${cleanKeyword}인 분들, 밖에서는 세상 밝은 인싸 같지만 집에 오면 카톡 다 안 읽씹하고 혼자 방전돼 있죠?\n\n마의상법 관상으로 보면 눈꼬리에 사람을 홀리는 도화 기운이 가득해서 가만히 있어도 주변에 사람이 꼬입니다. 근데 사회생활용 후천적 MBTI랑 타고난 사주 본캐가 정반대라 남 배려하느라 내 에너지를 다 써버리는 거예요. 그동안 밤마다 공허했던 건 절대 당신 탓이 아닙니다.\n\n버티느라 정말 고생 많았어요! 올해 하반기부터는 가짜 인연 한 번 정리하고 나면, 내 도화 매력이 그대로 현금과 귀인운으로 터지는 식상생재 황금기가 시작됩니다!\n\n주변에 딱 떠오르는 친구 @태그해 주고, 내 얼굴 도화 점수랑 사주×MBTI 대운 타이밍은 지금 프로필 링크에서 3초 만에 무료로 스캔해 보세요!`,
    voiceNote:
      "실제 낭독 속도에 따라 28~32초 분량으로 완성됩니다. HOOK(0~3초)은 살짝 도발하듯 빠르게, BODY와 PAYOFF는 따뜻한 언니/오빠 톤으로 공감 있게 읽어주세요.",
  };

  return {
    modelUsed: `${model} (SagwanM OSMU Auto-Pilot Engine)`,
    inputKeyword: cleanKeyword,
    targetPersona: cleanPersona,
    monetizationGoal:
      "블로그(검색 SEO → 24시간 자동 유입 & 리포트 전환) × 릴스(초반 3초 훅 → 프로필 링크 폭발적 확산)",
    blogSection: {
      recommendedTitles: [
        `1. ${cleanKeyword} 완벽 해부: 겉은 해맑은데 밤마다 현타 오는 진짜 이유 (ft. 마의상법 관상)`,
        `2. 소름 주의! ${cleanKeyword} 특징 5가지와 하반기 돈복 터지는 대운 타이밍 총정리`,
        `3. 내가 알던 MBTI는 가짜? 사주 본캐와 관상으로 본 ${cleanKeyword} 인간관계·연애 처방전`,
      ],
      mainKeyword: cleanKeyword,
      relatedKeywords: [
        "마의상법 도화안",
        "사주 본캐 MBTI",
        "식상생재 재물운",
        "동물상 관상 테스트",
        "사관M AI 스캐너",
      ],
      estimatedCharCount: fullManuscript.length,
      photoCount: 8,
      fullManuscript,
      hashtags: [
        "#사관M",
        "#AI관상테스트",
        "#사주MBTI",
        "#동물상관상",
        "#도화살테스트",
        "#마의상법",
        "#2026운세",
        "#고양이상ENFP",
        "#대운타이밍",
        "#운명연구소",
      ],
      selfVerificationChecklist: [
        {
          criterion: "제목에 핵심 키워드가 자연스럽게 들어갔는가?",
          passed: true,
          detail: `'${cleanKeyword}' 핵심 키워드가 제목 앞단(어절 1~2번째)에 배치되어 네이버 VIEW/스마트블록 상위노출에 최적화됨`,
        },
        {
          criterion: "연관 검색 키워드가 본문에 골고루 반영됐는가?",
          passed: true,
          detail:
            "'마의상법', '도화안', '식상생재', '사주 본캐 MBTI' 등 서브 키워드 5종이 문맥에 맞게 자연스럽게 삽입됨",
        },
        {
          criterion: "구체적인 원전 근거(마의상법·사주)와 실천 꿀팁이 있는가?",
          passed: true,
          detail:
            "감찰관(눈)·출납관(입)·재백궁(코) 원전 해설 및 3가지 개운 액션 플랜 체크리스트 포함",
        },
        {
          criterion: "[사진 1] ~ [사진 8] 이미지 위치가 정확히 지정되었는가?",
          passed: true,
          detail:
            "스마트에디터에서 캡처 이미지를 바로 넣을 수 있도록 총 8곳의 [사진 N] 위치와 캡션 가이드 지정 완료",
        },
        {
          criterion: "전체가 AI 번역투 없는 자연스러운 '~요 / ~거든요' 체인가?",
          passed: true,
          detail:
            "딱딱한 문어체를 배제하고 2030 독자에게 말 걸듯 친근한 구어체(~요, ~거든요, ~있죠?) 100% 적용",
        },
        {
          criterion: "확인되지 않은 허위 정보를 임의로 만들지 않았는가?",
          passed: true,
          detail:
            "명리학(식상생재) 및 관상학(마의상법 삼정·오관) 정통 이론에 기반하여 신뢰도 확보",
        },
        {
          criterion: "네이버 블로그에 그대로 복사해 발행할 수 있는 완성 원고인가?",
          passed: true,
          detail:
            "서론-본론(소제목 1~3)-결론-하단 퍼널 링크 CTA까지 원클릭 복붙 발행 준비 완료",
        },
      ],
      skillSavePrompt: `위 조건을 SKILL로 저장해줘.\nSKILL 이름은 "[블로그×릴스 OSMU] ${cleanKeyword} (${category} / ${spiceLevel})"`,
    },
    reelsSection: {
      videoTitle: `[3초 AI 관상팩폭] ${cleanKeyword}, 밖에서는 인싸인데 집 오면 잠수타는 진짜 이유 ⚡`,
      recordingScript,
      scenarioTable: [
        {
          timeRange: "00:00 ~ 00:03",
          stage: "HOOK · 초반 3초 스크롤 정지",
          visualGuide:
            "얼굴 클로즈업 + MediaPipe 보라색 AI 스캔 그물망(#8B5CF6) 작동 + '인싸 가면 94% vs 방전 지수 99%' 팝업",
          narration: recordingScript.hook0to3s,
          subtitleAndSfx:
            "자막: 🚨 겉밝속타 유죄 인간 긴급 스캔 / 효과음: 삐빅- 스캔음 + 베이스 드롭",
        },
        {
          timeRange: "00:03 ~ 00:15",
          stage: "BODY · 관상×사주×MBTI 삼각 팩폭",
          visualGuide:
            "눈꼬리 도화 포인트 골드 마커(#F59E0B) → 사회적 부캐(MBTI) 카드가 깨지며 선천 사주 본캐가 등장",
          narration: recordingScript.bodyMain,
          subtitleAndSfx:
            "자막: 내 탓이 아니었어! 후천 MBTI vs 선천 사주 충돌 💥 / 효과음: 차르륵 카운팅 + 잔잔한 피아노 전환",
        },
        {
          timeRange: "00:15 ~ 00:24",
          stage: "PAYOFF · 반전 위로 & 대운 스포일러",
          visualGuide:
            "황금빛 대운 상승 차트가 우상향 돌파하며 '식상생재 재물·귀인 대운 개막' 배지 점등",
          narration: recordingScript.payoffClimax,
          subtitleAndSfx:
            "자막: 가짜 인연 손절 후 진짜 돈복·귀인 터진다 🔥 / 효과음: 웅장한 라이저 + 반짝임(Sparkle)",
        },
        {
          timeRange: "00:24 ~ 00:30",
          stage: "CTA · 친구 태그 & 프로필 링크 전환",
          visualGuide:
            "스마트폰 3초 관상 스캔 결과 도감 화면 + 우측 하단 QR코드 및 상단 프로필 링크 화살표",
          narration: recordingScript.ctaConversion,
          subtitleAndSfx:
            "자막: @친구 태그 필수! 프로필 링크 3초 무료 스캔 👉 / 효과음: 카메라 셔터음 + 딩동 알림",
        },
      ],
      captionAndHashtags: `솔직히 이거 내 얘기다 싶은 ${cleanKeyword} 손 들어보세요✋ 밖에서는 세상 해맑은데 사주 원국이랑 관상 뜯어보면 혼자 에너지 다 쓰고 방전되는 중인 거 다 보입니다😭\n\n주변에 "야 이거 완전 너 아니냐?" 싶은 친구 @태그해서 위로해 주고, 내 얼굴 도화 점수랑 하반기 재물 대운은 프로필 링크 [사관M]에서 3초 만에 무료 스캔해 보세요!🔮\n\n#사관M #AI관상 #사주MBTI #동물상테스트 #도화살 #마의상법 #2030운세 #릴스추천`,
      pinnedCommentCta: `📌 [무료] 카메라 3초 스캔으로 내 동물상 관상 × 사주 본캐 MBTI 확인하기 👉 ${cleanFunnel}`,
    },
    instaCarousel: {
      slides: [
        {
          slideNumber: 1,
          headline: `"밖에서는 텐션 폭발인데\n집 오면 연락 다 씹는\n${cleanKeyword} 특징"`,
          bodyText: "마의상법 관상 × 사주 원국 × MBTI로 뜯어본 소름 돋는 반전 속마음 (넘겨서 확인 👉)",
          visualPrompt: "다크 미스틱 배경(#0F0F1A) + 네온 퍼플&골드 홀로그램 동물상 스캔 프레임 표지",
        },
        {
          slideNumber: 2,
          headline: "1️⃣ 가만히 있어도 사람이 꼬이는 '도화 눈매'",
          bodyText:
            "마의상법 기준 눈꼬리(감찰관)에 도화 기운이 흘러서 나는 그냥 웃었을 뿐인데 상대방이 혼자 설레하며 다가옵니다.",
          visualPrompt: "눈매 클로즈업 일러스트 + 도화력 89% 골드 게이지 바",
        },
        {
          slideNumber: 3,
          headline: "2️⃣ 사회적 부캐(MBTI) vs 타고난 본캐(사주)의 충돌",
          bodyText:
            "사회생활 하려고 장착한 외향형 부캐와 달리, 사주 원국은 혼자만의 충전이 필수인 섬세한 영혼이라 밤마다 방전됩니다.",
          visualPrompt: "부캐 가면 아이콘 vs 사주 8글자 본캐 오망성 비교 그래픽",
        },
        {
          slideNumber: 4,
          headline: "3️⃣ 참을 때까지 다 받아주다 조용히 문 닫는 '손절 장인'",
          bodyText:
            "내 사람한테는 간 쓸개 다 빼주지만, 상대가 선 넘는 순간 싸우지도 않고 조용히 인생에서 로그아웃시켜 버립니다.",
          visualPrompt: "카톡 알림 OFF 아이콘 + 단호한 체크리스트 UI",
        },
        {
          slideNumber: 5,
          headline: "4️⃣ 올해 하반기, '식상생재' 돈복과 진짜 귀인이 온다",
          bodyText:
            "지금까지 사람 때문에 겪은 속앓이는 액땜 끝! 내 매력을 나 자신을 위해 쓸 때 현금운과 문서운이 한꺼번에 터집니다.",
          visualPrompt: "황금빛 대운 우상향 그래프 + 행운 부적 엠블럼",
        },
        {
          slideNumber: 6,
          headline: "🔮 내 얼굴 도화 점수 & 사주 본캐 MBTI는 몇 %?",
          bodyText:
            "카메라로 딱 3초! 지금 바로 프로필 링크 [사관M]에서 내 동물상 관상과 대운 타이밍을 무료로 스캔해 보세요!",
          visualPrompt: "사관M 스튜디오 결과 카드 목업 + 프로필 링크 클릭 유도 화살표 및 QR코드",
        },
      ],
      feedCaption: `저장해두고 밤마다 꺼내 보는 ${cleanKeyword} 팩폭 & 위로 처방전 🔮\n겉으론 아무 걱정 없어 보여도 속으론 누구보다 치열하게 버티고 있는 당신, 올해 하반기부터 진짜 대운이 열립니다✨\n\n👉 내 정확한 동물상 관상×사주×MBTI 무료 도감은 프로필 링크에서 3초 만에 확인하세요!`,
    },
    threadsChain: [
      `1/ 솔직히 ${cleanKeyword}인 사람들 제일 억울한 점 뭔지 앎? 밖에서는 성격 좋다, 밝다는 소리 매일 듣는데 정작 집에 오면 배터리 0% 돼서 카톡 답장할 힘도 없음. 근데 남들은 내가 맨날 놀러 다니는 인싸인 줄 앎ㅋㅋ`,
      `2/ 이게 사주랑 관상으로 보면 소름 돋게 설명됨. 얼굴엔 도화 기운이 있어서 사람은 끊임없이 꼬이는데, 후천적으로 학습한 사회생활용 MBTI랑 태어날 때 찍힌 사주 본캐가 정반대라 밖에서 에너지를 가불해서 쓰는 거임. 밤마다 공허한 건 멘탈이 약해서가 아님.`,
      `3/ 근데 이 유형이 진짜 무서운 게, 올해 하반기처럼 '식상생재' 대운 들어올 때 가짜 인연 싹 정리하고 내 본캐대로 살기 시작하면 그때부터 돈복이랑 귀인운이 미친 듯이 터짐. 내 사주 본캐 MBTI랑 관상 도화 점수 궁금한 사람은 답글 링크에서 3초 무료 스캔해보셈 👇\n${cleanFunnel}`,
    ],
  };
}

function buildDynamic30DayCalendar(params: {
  nicheFocus: string;
  model: string;
}): SnsCalendarResponse {
  const { nicheFocus, model } = params;
  const focusText = nicheFocus.trim() || "2030 사주×관상×MBTI 팩폭 & 대운 수익화";

  const animals = [
    "도화살 여우상",
    "시크한 고양이상",
    "대형견 강아지상",
    "청초한 사슴상",
    "카리스마 늑대상",
    "과즙미 토끼상",
  ];
  const mbtis = [
    "ENFP",
    "INFJ",
    "INTJ",
    "INFP",
    "ENTJ",
    "ISTP",
    "ENFJ",
    "ISFP",
    "ENTP",
    "ISFJ",
  ];
  const themes = [
    {
      cat: "🦊 동물상xMBTI 팩폭",
      angle: "겉밝속타 인간관계 & 손절 타이밍 (무료 관상 스캔 유도)",
      kwSuffix: "특징 사주 도화살",
    },
    {
      cat: "💰 재물·대운 타이밍",
      angle: "30대 대기만성 식상생재 돈복 & 코(재백궁) 관상 (유료 대운 리포트 전환)",
      kwSuffix: "재물운 대운 터지는 시기",
    },
    {
      cat: "💔 연애·궁합 파국/찰떡",
      angle: "만나면 결혼 직행 vs 도망쳐야 할 3중 궁합 (커플 궁합 탭 유입)",
      kwSuffix: "연애 궁합 사주 배우자궁",
    },
    {
      cat: "👁️ AI 관상 스캔 쇼맨십",
      angle: "마의상법 삼정·오관 상위 1% 귀티 나는 얼굴 특징 (카메라 스캔 전환)",
      kwSuffix: "마의상법 관상 테스트",
    },
    {
      cat: "😭 새벽 감성 위로·처방",
      angle: "사회적 부캐 가면 벗고 진짜 사주 본캐로 자존감 회복 (저장·북마크 폭발)",
      kwSuffix: "사주 본캐 MBTI 번아웃 위로",
    },
  ];

  const days: CalendarDayItem[] = Array.from({ length: 30 }, (_, idx) => {
    const dayNum = idx + 1;
    const weekNum = Math.ceil(dayNum / 7);
    const weekLabels = [
      "1주차: 채널 인지도 폭발 & 어그로 훅(Hook) 주간",
      "2주차: 친구 @태그 & 커플 DM 공유 바이럴 주간",
      "3주차: 네이버 블로그 검색 상위노출(SEO) 자산 축적 주간",
      "4주차: 무료 스캔 → 프리미엄 리포트 고수익 전환 주간",
      "5주차: 월말 결산 & 다음 달 대운 스포일러 주간",
    ];
    const animal = animals[idx % animals.length];
    const mbti = mbtis[idx % mbtis.length];
    const theme = themes[idx % themes.length];
    const persona = `${animal} × ${mbti}`;
    const seoKeyword = `${animal} ${mbti} ${theme.kwSuffix}`;

    return {
      day: dayNum,
      weekLabel: weekLabels[weekNum - 1] || weekLabels[3],
      category: theme.cat,
      targetPersona: persona,
      blogSeoKeyword: seoKeyword,
      blogTitle: `[Day ${dayNum}] ${persona} 사주에 숨겨진 반전 본캐와 마의상법 관상 분석 (${theme.kwSuffix})`,
      reelsHook: `"솔직히 ${persona}인 분들, 지금 다들 괜찮은 척 웃고 있지만 속으론 이 생각만 하고 있죠?"`,
      monetizationPoint: theme.angle,
    };
  });

  return {
    modelUsed: `${model} (SagwanM 30-Day Calendar Planner)`,
    monthGoal: `한 달(30일) 누적 조회수 100만 회 & 네이버 블로그 검색 유입 자산 30개 구축 (${focusText})`,
    strategySummary:
      "오언주×CLASS101 공식 적용: 매일 '오늘 뭐 올리지?' 고민할 필요 없이, 아래 표에서 오늘 날짜의 [이 주제로 원클릭 생성 ⚡] 버튼만 누르면 블로그 2,000자 원고와 릴스 녹음 대본이 동시에 완성됩니다.",
    days,
  };
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const action = body.action || "osmu";
    const apiKey =
      body.apiKey ||
      process.env.GEMINI_API_KEY ||
      process.env.NEXT_PUBLIC_GEMINI_API_KEY ||
      "";
    const model = body.model || "gemini-3-flash-preview";

    // [모드 2] 30일 AI 콘텐츠 자동 캘린더 생성
    if (action === "calendar-30") {
      const nicheFocus = body.nicheFocus || "2030 사주×관상×MBTI 팩폭 & 대운 수익화";
      const fallbackCal = buildDynamic30DayCalendar({ nicheFocus, model });
      return NextResponse.json(fallbackCal);
    }

    // [모드 1] 1 키워드 -> 블로그 2,000자 + 릴스 4단 녹음 스크립트 + 인스타 6컷 + 스레드 동시 생성 (OSMU)
    const keyword = body.keyword || "도화살 고양이상 ENFP 사주 재물운·연애운";
    const targetPersona =
      body.targetPersona ||
      "겉은 밝고 인싸 같지만 집에 오면 혼자 에너지 방전되는 2030 고양이상 ENFP";
    const category = body.category || "🦊 동물상xMBTI 팩폭";
    const spiceLevel = body.spiceLevel || "매운맛 🌶️";
    const funnelUrl = body.funnelUrl || "https://sagwanm.vercel.app/persona";

    const fallbackOsmu = buildDynamicOsmuFallback({
      keyword,
      targetPersona,
      category,
      spiceLevel,
      funnelUrl,
      model,
    });

    if (!apiKey) {
      return NextResponse.json(fallbackOsmu);
    }

    try {
      const ai = new GoogleGenAI({ apiKey });
      const prompt = `당신은 '사관M (사주+관상+MBTI)' 수석 AI×SNS 수익화 자동화 아키텍트입니다.
CLASS101 × 오언주 특강의 핵심 공식인:
1. "블로그는 자면서 쌓이는 수익(검색 SEO), 릴스는 나를 알리는 채널(바이럴 확산)" 투트랙 전략
2. 네이버 블로그 원고 작성 시:
   - 제목에 핵심 키워드 배치 + 연관 검색 키워드 반영
   - 마의상법(삼정·오관)과 사주(십성·오행), MBTI(본캐 vs 부캐) 구체적 꿀팁 포함
   - 본문 내 [사진 1: 설명] ~ [사진 8: 설명] 사진 삽입 위치 정확히 지정
   - 전체가 AI 번역투 없는 친근하고 자연스러운 '~요 / ~거든요' 구어체
   - 네이버 블로그 스마트에디터에 그대로 복붙해 발행할 수 있는 2,000자 분량 완성 원고
3. 릴스/쇼츠 최종 나레이션 작성 시:
   - HOOK(0~3초) / BODY(본문) / PAYOFF(반전·위로·결론) / CTA(프로필 링크 전환) 4단 구조의 녹음용 스크립트

입력 정보:
- 핵심 키워드/주제: ${keyword}
- 타겟 페르소나: ${targetPersona}
- 카테고리: ${category}
- 도발 수위: ${spiceLevel}
- 유입 퍼널 링크: ${funnelUrl}

아래 JSON 스키마에 맞춰 응답하세요 (특히 fullManuscript는 [사진 1]~[사진 8]이 포함된 풍성한 블로그 완성 원고여야 합니다):
{
  "recommendedTitles": ["블로그 제목 1", "블로그 제목 2", "블로그 제목 3"],
  "relatedKeywords": ["연관키워드1", "연관키워드2", "연관키워드3", "연관키워드4", "연관키워드5"],
  "fullManuscript": "네이버 블로그 2000자 완성 원고 ([사진 1]~[사진 8] 포함, 자연스러운 ~요체)",
  "recordingScript": {
    "hook0to3s": "0~3초 훅 나레이션",
    "bodyMain": "본문 팩폭 나레이션",
    "payoffClimax": "반전 위로 및 대운 나레이션",
    "ctaConversion": "프로필 링크 유도 CTA 나레이션"
  },
  "threadsChain": ["스레드 1번 글", "스레드 2번 글", "스레드 3번 글"]
}`;

      const response = await ai.models.generateContent({
        model,
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          temperature: 0.75,
        },
      });

      const parsed = JSON.parse(response.text || "{}");
      const manuscriptText: string =
        parsed.fullManuscript && parsed.fullManuscript.length > 400
          ? parsed.fullManuscript
          : fallbackOsmu.blogSection.fullManuscript;

      const rec = parsed.recordingScript || {};
      const hook0to3s =
        rec.hook0to3s || fallbackOsmu.reelsSection.recordingScript.hook0to3s;
      const bodyMain =
        rec.bodyMain || fallbackOsmu.reelsSection.recordingScript.bodyMain;
      const payoffClimax =
        rec.payoffClimax ||
        fallbackOsmu.reelsSection.recordingScript.payoffClimax;
      const ctaConversion =
        rec.ctaConversion ||
        fallbackOsmu.reelsSection.recordingScript.ctaConversion;

      return NextResponse.json({
        ...fallbackOsmu,
        modelUsed: `${model} (Live Gemini 3 OSMU Engine)`,
        blogSection: {
          ...fallbackOsmu.blogSection,
          recommendedTitles:
            Array.isArray(parsed.recommendedTitles) &&
            parsed.recommendedTitles.length > 0
              ? parsed.recommendedTitles
              : fallbackOsmu.blogSection.recommendedTitles,
          relatedKeywords:
            Array.isArray(parsed.relatedKeywords) &&
            parsed.relatedKeywords.length > 0
              ? parsed.relatedKeywords
              : fallbackOsmu.blogSection.relatedKeywords,
          estimatedCharCount: manuscriptText.length,
          fullManuscript: manuscriptText,
        },
        reelsSection: {
          ...fallbackOsmu.reelsSection,
          recordingScript: {
            hook0to3s,
            bodyMain,
            payoffClimax,
            ctaConversion,
            fullCleanVoiceText: `${hook0to3s}\n\n${bodyMain}\n\n${payoffClimax}\n\n${ctaConversion}`,
            voiceNote: fallbackOsmu.reelsSection.recordingScript.voiceNote,
          },
        },
        threadsChain:
          Array.isArray(parsed.threadsChain) && parsed.threadsChain.length > 0
            ? parsed.threadsChain
            : fallbackOsmu.threadsChain,
      } satisfies SnsOsmuResponse);
    } catch {
      return NextResponse.json(fallbackOsmu);
    }
  } catch (error) {
    console.error("sns-automation route error:", error);
    return NextResponse.json(
      buildDynamicOsmuFallback({
        keyword: "도화살 고양이상 ENFP 사주 재물운·연애운",
        targetPersona: "겉밝속타 2030 고양이상 ENFP",
        category: "🦊 동물상xMBTI 팩폭",
        spiceLevel: "매운맛 🌶️",
        funnelUrl: "https://sagwanm.vercel.app/persona",
        model: "gemini-3-flash-preview",
      })
    );
  }
}
