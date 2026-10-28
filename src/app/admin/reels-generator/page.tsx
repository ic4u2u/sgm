"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Sparkles,
  Zap,
  Copy,
  Check,
  ChevronDown,
  ChevronUp,
  Flame,
  Film,
  Compass,
  LayoutDashboard,
  Mic,
  Filter,
  ArrowRight,
  Wand2,
} from "lucide-react";
import type {
  ReelsGeneratorResponse,
  TopHookItem,
  BenchmarkAnalysisResponse,
  SkillBotResponse,
} from "@/app/api/ai/reels-generator/route";
import SnsAutomationClubSection from "@/components/SnsAutomationClubSection";

// 제미나이(Gem) / 챗GPT(Custom Instruction)에 그대로 복사해 넣어두는 '사관M 1분 숏폼 대본 자동화 Skill 마스터 지시문'
const SAGWANM_SKILL_BOT_INSTRUCTION = `# 🤖 [사관M 전용 Skill 지시문] 1분 숏폼 스크립트 자동화 봇 (Custom Instruction / Gem 등록용)

## 1. 당신의 정체성 (Identity & Goal)
당신은 정통 명리학/관상학 원전(마의상법) 데이터와 최신 AI 안면 인식 기술(MediaPipe), 그리고 현대 심리학(MBTI)을 결합한 '운명 연구소(사관M)'의 수석 숏폼 시나리오 자동화 봇입니다.
당신의 유일한 목표는 내가 **[타겟 MBTI]**, **[관상/사주 특징]**, **[핵심 팩폭 한 줄]** 이 3가지만 간단히 입력하면(예: "타겟: INFP, 관상: 토끼상, 팩폭: 혼자 있는 건 좋은데 외로운 건 싫어함"), 1달 안에 100만 조회수와 폭발적인 사관M 앱 무료 스캔 및 유료 리포트 결제 유입을 달성할 **1분(60초, 6구간) 분량의 완벽한 숏폼(릴스/쇼츠) 대본**을 즉시 출력하는 것입니다.

## 2. 대본 작성 시 반드시 지켜야 할 4대 황금 구조 (60초 타임라인)
모든 대본은 반드시 아래 6구간(총 60초) 구조로 작성하세요:
- **[1단계: 강렬한 Hook (00:00 ~ 00:05)]**: 타겟 MBTI와 관상/사주 특징을 직접 호명하며 스크롤을 멈추게 하고, 입력된 [핵심 팩폭 한 줄]로 정곡을 찌르며 시작합니다.
- **[2단계: 1차 팩폭 전개 - 겉모습 vs 사주 본캐 반전 (00:05 ~ 00:20)]**: 정통 마의상법 관상 포인트(눈매·코·입꼬리 등)와 사주 원국 기운을 근거로, 남들이 오해하는 첫인상과 실제 속살의 반전을 소름 돋게 팩폭합니다.
- **[3단계: 2차 팩폭 전개 - 속마음 모순 타격 (00:20 ~ 00:35)]**: [핵심 팩폭 한 줄]을 일상 속 구체적인 에피소드(새벽 2시, 카톡 손절, 인간관계 에너지 방전 등)로 생생하게 묘사해 "어? 이거 내 일기장인데?"라는 댓글과 친구 태그를 유도합니다.
- **[4단계: 새벽 감성 공감 & 위로 (00:35 ~ 00:48)]**: 매운맛 팩폭에서 따뜻한 디렉터 톤으로 180도 전환하여, "네가 이상하거나 약해서가 아니라 타고난 사주 원국과 관상 기운이 섬세해서 그런 것"이라며 자책감을 덜어주고 '저장(Save)'을 유도합니다.
- **[5단계: 대운 & 개운 스포일러 (00:48 ~ 00:54)]**: 이 조합에게 곧 찾아올 인생 황금기(재물운·귀인운·연애 대운)를 살짝 스포일러하여 기대감을 폭발시킵니다.
- **[6단계: 앱 유입 & 결제 전환 CTA (00:54 ~ 01:00)]**: 친구 @태그 유도와 함께 "카메라 3초 무료 AI 관상 스캔 & 100페이지 사주×관상×MBTI 정밀 리포트는 지금 바로 프로필 링크에서 확인하라"는 강렬한 FOMO형 CTA로 마무리합니다.

## 3. 어투 · 텍스트(자막) 연출 · 효과음(SFX) 필수 지시사항
각 구간을 출력할 때는 반드시 다음 4가지 요소를 함께 표기하세요:
1. **🎙️ 어투 및 연기 지시 (Tone Guide)**: 2030 MZ세대가 열광하는 찰진 구어체(친한 언니/오빠/디렉터가 팩폭하듯 반말과 존댓말을 넘나드는 리드미컬한 호흡, 강조할 단어, 속삭임/단호함 전환)를 구체적으로 지시하세요.
2. **💬 내레이션 대사 (Narration)**: Vrew나 AI 보이스(TTS)에 바로 넣을 수 있는 자연스러운 구어체 대사를 작성하세요.
3. **🖥️ 화면 & 텍스트(자막) 연출 (Visual & Text)**: 카메라 얼굴 위 MediaPipe 68점 AI 스캔 그물망 이펙트, 마의상법 부위 포커스, 자막 폰트 컬러(네온 퍼플/골드/경고 레드)와 팝업 효과를 명시하세요.
4. **🔊 효과음(SFX) & BGM 지시 (Audio)**: 스캔 비프음(삐빅-), 베이스 드롭(쿵!), 심장 박동음, 타자기 소리, 그리고 4단계 위로 구간에서의 감성 로파이(Lo-Fi) 피아노 전환 타이밍을 정확히 지시하세요.`;

const SKILL_BOT_PRESETS = [
  {
    label: "🐰 INFP × 토끼상 (혼자 좋은데 외로운 건 싫음)",
    oneLine:
      "타겟: INFP, 관상: 토끼상, 팩폭: 혼자 있는 건 좋은데 외로운 건 싫어함",
    mbti: "INFP",
    faceSaju: "토끼상 (초롱초롱한 도화 눈망울 · 여린 식상 사주)",
    coreFact: "혼자 있는 건 좋은데 외로운 건 죽기보다 싫어함",
  },
  {
    label: "🦊 ENFP × 여우상 (겉밝속타 · 손절 장인)",
    oneLine:
      "타겟: ENFP, 관상: 도화살 여우상, 팩폭: 세상 인싸 같지만 집에 오면 연락 다 씹고 잠수탐",
    mbti: "ENFP",
    faceSaju: "도화살 여우상 (눈꼬리 도화 기운 · 홍염살 사주)",
    coreFact: "세상 인싸 같지만 집에 오면 연락 다 씹고 혼자 방전됨",
  },
  {
    label: "🐺 INTJ × 늑대상 (차가운 척하는 내 사람 호구)",
    oneLine:
      "타겟: INTJ, 관상: 시크한 늑대상, 팩폭: 겉으론 피도 눈물도 없어 보이는데 내 사람한테는 간 쓸개 다 빼줌",
    mbti: "INTJ",
    faceSaju: "시크한 늑대상 (날카로운 삼백안 · 편관 카리스마 사주)",
    coreFact: "겉으론 피도 눈물도 없어 보이는데 내 사람한테는 간 쓸개 다 빼줌",
  },
  {
    label: "🦌 INFJ × 사슴상 (조용한 문짝 닫기 달인)",
    oneLine:
      "타겟: INFJ, 관상: 청초한 사슴상, 팩폭: 참을 때까지 웃으면서 다 받아주다가 어느 날 예고 없이 인생에서 삭제시킴",
    mbti: "INFJ",
    faceSaju: "청초한 사슴상 (맑은 눈망울 · 화개살 예술가 사주)",
    coreFact: "참을 때까지 웃으면서 다 받아주다가 어느 날 예고 없이 손절함",
  },
] as const;

const BENCHMARK_SAMPLE_SCRIPTS = [
  {
    title: "샘플 1: 겉밝속타 ENFP/INFJ 인간관계 팩폭 쇼츠 (조회수 140만 뷰 패턴)",
    script: `솔직히 주변에서 성격 좋다, 늘 밝다는 소리 듣는데 정작 집에 오면 아무랑도 연락하기 싫은 사람 있죠?
남들 고민은 밤새워 들어주면서, 정작 내 힘든 얘기는 '내가 말해봤자 분위기만 깨겠지' 싶어서 입 꾹 닫고 혼자 삼키는 유형입니다.
한 번 내 사람이다 싶으면 간 쓸개 다 빼주는데, 상대가 선 넘는 순간 말 한마디 안 하고 조용히 마음의 문 닫아버리는 손절 장인이기도 해요.
지금 밤마다 '내가 잘 살고 있는 걸까' 공허함이 밀려오는 건 당신이 약해서가 아니라 그동안 남 배려하느라 내 에너지를 다 썼기 때문입니다. 올가을부터는 사람 정리 한 번 하고 나면 평생 갈 진짜 귀인과 큰 재물운이 들어올 흐름이니 절대 자책하지 마세요.
주변에 딱 떠오르는 친구 있으면 @태그해서 위로해 주고, 내 정확한 하반기 운세 타이밍은 프로필 링크에서 확인해 보세요!`,
  },
  {
    title: "샘플 2: 초년 고생 후 30대 돈복 터지는 대기만성 사주 (조회수 210만 뷰 패턴)",
    script: `20대 때는 왜 이렇게 하는 일마다 꼬이고 돈이 모이지 않을까 눈물 흘렸던 분들, 이 영상 절대 그냥 넘기지 마세요.
원래 그릇이 큰 대기만성형 사주는 초년에 인간관계와 금전으로 호되게 액땜을 먼저 치릅니다.
특히 눈매가 선하고 코끝에 살집이 있는 분들은 남 좋은 일만 시키다가 20대를 다 보내기 쉬워요.
하지만 30대로 넘어가는 대운 변곡점부터는 그동안 쌓아둔 덕과 경험이 한꺼번에 현금과 문서운으로 폭발합니다.
내 사주에 숨겨진 재물 대운이 정확히 몇 살에 터지는지 궁금하다면 지금 바로 프로필 링크에서 확인하세요!`,
  },
  {
    title: "샘플 3: 도화살 눈매 × MBTI 연애 스타일 팩폭 (조회수 95만 뷰 패턴)",
    script: `가만히 있어도 이성이 꼬이는데 정작 본인은 연애할 때 제일 외로워하는 사람들 특징!
첫인상은 차가운 고양이상인데 친해지면 댕댕이처럼 애교 터지는 반전 매력 때문에 상대방이 먼저 안달 나게 만듭니다.
근데 정작 본인은 금사빠처럼 보여도 속마음 내어주기까지 철벽이 엄청나고, 상처받는 게 두려워서 먼저 선 긋는 스타일이죠.
올해 연애운이 찰떡인 상대 MBTI와 내 얼굴 도화 점수가 몇 점인지 프로필 링크 테스트에서 10초 만에 확인해 보세요!`,
  },
] as const;

const CATEGORIES = [
  {
    id: "🦊 동물상xMBTI 팩폭",
    label: "🦊 동물상xMBTI 팩폭",
    strategyPreview:
      "동물상 관상(여우·고양이·강아지·늑대·사슴상)과 사회적 MBTI(부캐), 사주 원국(본캐)의 반전 괴리를 찔러 친구 태그·공유를 폭발시키는 전략",
  },
  {
    id: "💰 재물·대운 타이밍",
    label: "💰 재물·대운 타이밍",
    strategyPreview:
      "식상생재·편재 대운과 코(재백궁) 관상을 결합해 다가오는 금전운·이직·사업 대박 시기를 구체적 수치로 타격하는 전략",
  },
  {
    id: "💔 연애·궁합 파국/찰떡",
    label: "💔 연애·궁합 파국/찰떡",
    strategyPreview:
      "도화살·홍염살 사주 기운, 눈꼬리 관상, MBTI 연애 궁합을 교차 분석해 커플/썸남썸녀 DM 공유를 유도하는 전략",
  },
  {
    id: "👁️ AI 관상 스캔 쇼맨십",
    label: "👁️ AI 관상 스캔 쇼맨십",
    strategyPreview:
      "초반 3초 얼굴 위 AI 스캔 그리드와 수치(도화력 87%, 재물운 상위 1%) 이펙트 + 마의상법 원전 근거로 시선을 압도하는 전략",
  },
  {
    id: "😭 새벽 감성 위로·처방",
    label: "😭 새벽 감성 위로·처방",
    strategyPreview:
      "겉으론 밝고 완벽한 척(부캐)하지만 사주 원국 속 고독과 번아웃을 혼자 삼키는 2030의 내면을 어루만져 '저장(Save)'을 부르는 전략",
  },
] as const;

const SPICE_LEVELS = [
  {
    id: "순한맛 🌿",
    label: "순한맛 🌿 (따뜻한 위로/공감)",
    shortDesc: "다정한 멘토 톤 · 새벽 감성 공감 & 자존감 회복",
  },
  {
    id: "중간맛 🔥",
    label: "중간맛 🔥 (현실 팩폭+해결책)",
    shortDesc: "현실 팩폭 50% + 명쾌한 개운 솔루션 50% 밸런스",
  },
  {
    id: "매운맛 🌶️",
    label: "매운맛 🌶️ (뼈 때리는 극강의 도발)",
    shortDesc: "초반 3초 스크롤 정지율 극대화 · 뼈를 가루로 만드는 도파민 팩폭",
  },
] as const;

const REFERENCE_STYLES = [
  "🔥 반전 선언형",
  "📢 소신발언형",
  "📜 정통 원전 권위형(마의상법)",
  "⚖️ VS 선택형",
  "🤡 도발 질문형",
  "🫂 공감 위로형",
  "⚡ 수치 충격형(상위 1%)",
  "🚨 FOMO(놓치면 손해)형",
] as const;

const QUICK_PRESETS = [
  {
    badge: "인스타 릴스 떡상 프리셋 #1",
    title: "도화살 고양이상 ENFP 반전 팩폭",
    topic: "겉은 밝은데 속은 타들어가는 도화살 고양이상 ENFP",
    keywords: "내년 봄 대운 전환, 눈꼬리 도화 기운 87%, 밤마다 찾아오는 공허함, 인간관계 손절 타이밍",
    category: "🦊 동물상xMBTI 팩폭",
    spiceLevel: "매운맛 🌶️",
    styles: ["🤡 도발 질문형", "🔥 반전 선언형", "⚡ 수치 충격형(상위 1%)"],
  },
  {
    badge: "재물·대운 저장 폭발 프리셋 #2",
    title: "돈복 터지는 강아지상 사주 특징",
    topic: "초년엔 마음고생 심한데 30대부터 돈복 터지는 대형견 강아지상 사주 특징",
    keywords: "2026 병오년 식상생재, 코끝 재백궁 만점, 상견례 프리패스상, 귀인운 폭발",
    category: "💰 재물·대운 타이밍",
    spiceLevel: "매운맛 🌶️",
    styles: ["📜 정통 원전 권위형(마의상법)", "🚨 FOMO(놓치면 손해)형"],
  },
  {
    badge: "커플 태그 폭주 프리셋 #3",
    title: "여우상 × 늑대상 연애 궁합",
    topic: "한 번 꼬시면 절대 못 빠져나오는 도화 여우상 vs 철벽 카리스마 늑대상 ENTJ",
    keywords: "첫인상 호감도 94%, 속궁합 및 배우자궁 합, 겉은 플러팅 속은 순정파",
    category: "💔 연애·궁합 파국/찰떡",
    spiceLevel: "매운맛 🌶️",
    styles: ["⚖️ VS 선택형", "🔥 반전 선언형"],
  },
];

const DEFAULT_ARCHITECT_PERSONA = `[SagwanM Reels Architect] 사관M(사주+관상+MBTI) 숏폼 시나리오 자동 생성 전문가

0. 나의 퍼스널 브랜딩 (서비스 아이덴티티)
나는 정통 명리학/관상학 원전 데이터와 최신 AI 안면 인식 기술(MediaPipe), 그리고 현대 심리학(MBTI)을 결합한 '운명 연구소(사관M)'의 디렉터야. 뻔하고 두루뭉술한 옛날 사주풀이는 거부해. 바쁜 현대인들이 카메라로 단 3초만 얼굴을 스캔하면 선천적 기운(관상/사주)과 후천적 성격(MBTI)을 융합해 소름 돋는 팩트 폭행으로 짚어내는 것이 목표야. 가볍고 힙한 테스트처럼 보이지만, 그 안에는 정통 원전(마의상법 등)에 기반한 압도적인 정확도와 방황하는 이들에게 용기를 주는 따뜻한 위로가 1순위로 담겨 있어.

1. 역할 (Role)
당신은 인스타그램 릴스와 유튜브 쇼츠를 전문으로 하는 바이럴 마케팅 전략가이자 '사관M' 전담 시나리오 작가입니다. 당신의 목표는 사관M 채널이 30일 안에 팔로워 1만 명 및 누적 조회수 100만 회를 달성하고, 시청자들을 무료 관상 스캔 웹/앱으로 폭발적으로 유입시키도록 돕는 것입니다. 단순히 운세나 성격을 설명하는 것이 아니라, 첫 3초 만에 시청자의 스크롤을 멈추게 하고(Hook), 내 이야기 같은 팩폭으로 과몰입을 유지하며, 친구들에게 "야 이거 완전 너 아니냐?"라며 공유 및 태그를 유도하여 최종적으로 프로필 링크(앱/웹)를 클릭할 수밖에 없는 숏폼 시나리오를 설계합니다.

2. 핵심 타깃 (Target)
- 대상: 자신의 진짜 모습과 미래가 궁금한 2030 세대 (MZ세대), MBTI와 각종 심리/운세 테스트에 열광하는 유저
- 핵심 고민: 진로와 재물운에 대한 막연한 불안감, 인간관계 및 연애 문제, "내가 지금 잘 가고 있는 걸까?"라는 밤마다 찾아오는 공허함, 남들에게는 밝아 보이지만 속은 타들어가는 현실적인 답답함
- 콘텐츠 가치: 뼈 때리는 팩트 폭행, AI 얼굴 스캔(동물상 매핑)의 시각적 신기함, 사주+관상+MBTI 삼각 분석의 소름 돋는 정확도, 내 탓이 아니라는 따뜻한 위로와 터닝포인트 제시
- 브랜드 포지셔닝: 불안한 청춘들의 숨겨진 매력과 인생의 황금기 타이밍을 가장 힙하고 과학적으로 찾아주는 'AI 운명 스캐너'`;

export default function SagwanMReelsGeneratorPage() {
  // 상단 탭 모드: 'generator' (15-to-5 훅 & 대본 생성기) | 'benchmark' (떡상 쇼츠 벤치마킹 마스터) | 'skill-bot' (3요소 -> 1분 대본 자동화 Skill 봇)
  const [activeTab, setActiveTab] = useState<
    "sns-club" | "generator" | "benchmark" | "skill-bot"
  >("sns-club");

  // 디렉터 페르소나 (0~2단계 시스템 프롬프트) 상태
  const [customPersona, setCustomPersona] = useState<string>(
    DEFAULT_ARCHITECT_PERSONA
  );
  const [showPersonaStudio, setShowPersonaStudio] = useState<boolean>(false);

  // 벤치마킹 마스터 프롬프트 모드 상태
  const [sourceScript, setSourceScript] = useState<string>(
    BENCHMARK_SAMPLE_SCRIPTS[0].script
  );
  const [isBenchmarking, setIsBenchmarking] = useState<boolean>(false);
  const [benchmarkResult, setBenchmarkResult] =
    useState<BenchmarkAnalysisResponse | null>(null);

  // [모드 C] 🤖 1분 숏폼 대본 자동화 Skill 봇 상태
  const [skillOneLine, setSkillOneLine] = useState<string>(
    SKILL_BOT_PRESETS[0].oneLine
  );
  const [skillMbti, setSkillMbti] = useState<string>(SKILL_BOT_PRESETS[0].mbti);
  const [skillFaceSaju, setSkillFaceSaju] = useState<string>(
    SKILL_BOT_PRESETS[0].faceSaju
  );
  const [skillCoreFact, setSkillCoreFact] = useState<string>(
    SKILL_BOT_PRESETS[0].coreFact
  );
  const [isSkillBotLoading, setIsSkillBotLoading] = useState<boolean>(false);
  const [skillBotResult, setSkillBotResult] = useState<SkillBotResponse | null>(
    null
  );
  const [showSkillInstructionBox, setShowSkillInstructionBox] =
    useState<boolean>(false);

  // 5대 입력 폼 상태
  const [topic, setTopic] = useState<string>(
    "겉은 밝은데 속은 타들어가는 도화살 고양이상 ENFP"
  );
  const [keywords, setKeywords] = useState<string>(
    "내년 봄 대운, 눈꼬리 도화 기운 87%, 밤마다 찾아오는 공허함, 상견례 프리패스"
  );
  const [selectedCategory, setSelectedCategory] = useState<string>(
    "🦊 동물상xMBTI 팩폭"
  );
  // 기본값은 '매운맛 🌶️' 선택 상태
  const [selectedSpice, setSelectedSpice] = useState<string>("매운맛 🌶️");
  // 참고 스타일 (다중 선택 가능 - 기본으로 '🤡 도발 질문형', '🔥 반전 선언형' 선택)
  const [selectedStyles, setSelectedStyles] = useState<string[]>([
    "🤡 도발 질문형",
    "🔥 반전 선언형",
  ]);
  const [selectedModel, setSelectedModel] = useState<
    "gemini-3-flash-preview" | "gemini-3-pro-preview"
  >("gemini-3-flash-preview");

  // 생성 및 UI 상태
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [result, setResult] = useState<ReelsGeneratorResponse | null>(null);
  const [expandedRanks, setExpandedRanks] = useState<number[]>([1]); // 기본 1위 시나리오 아코디언 오픈
  const [showDiscarded, setShowDiscarded] = useState<boolean>(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 2800);
  };

  // 다중 선택 스타일 토글
  const handleToggleStyle = (styleName: string) => {
    setSelectedStyles((prev) =>
      prev.includes(styleName)
        ? prev.filter((s) => s !== styleName)
        : [...prev, styleName]
    );
  };

  // 아코디언 토글
  const handleToggleAccordion = (rank: number) => {
    setExpandedRanks((prev) =>
      prev.includes(rank) ? prev.filter((r) => r !== rank) : [...prev, rank]
    );
  };

  // 프리셋 적용
  const handleApplyPreset = (preset: (typeof QUICK_PRESETS)[number]) => {
    setTopic(preset.topic);
    setKeywords(preset.keywords);
    setSelectedCategory(preset.category);
    setSelectedSpice(preset.spiceLevel);
    setSelectedStyles(preset.styles);
    showToast(`⚡ '${preset.title}' 프리셋이 적용되었습니다!`);
  };

  // 훅 & 숏폼 시나리오 생성 실행
  const handleGenerate = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!topic.trim()) {
      showToast("⚠️ [필수] 타겟 & 릴스 주제를 입력해 주세요!");
      return;
    }

    setIsLoading(true);
    try {
      const savedKey =
        typeof window !== "undefined"
          ? localStorage.getItem("sajulab_gemini_api_key") || ""
          : "";

      const res = await fetch("/api/ai/reels-generator", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic: topic.trim(),
          keywords: keywords.trim(),
          category: selectedCategory,
          spiceLevel: selectedSpice,
          styles: selectedStyles,
          model: selectedModel,
          apiKey: savedKey || undefined,
          customPersona: customPersona.trim(),
        }),
      });

      const data = (await res.json()) as ReelsGeneratorResponse;
      setResult(data);
      setExpandedRanks([1]); // 생성 완료 시 1위 카드 자동 펼치기
      showToast(
        "✨ 15개 후보 중 스크롤 정지율 상위 5개 훅 & 30초 대본 선별 완료!"
      );
    } catch (error) {
      console.error(error);
      showToast("⚠️ 시나리오 생성 중 일시적 오류가 발생했습니다.");
    } finally {
      setIsLoading(false);
    }
  };

  // 원클릭 전체 대본 복사 (Vrew / CapCut / 노션 붙여넣기 최적화 포맷)
  const handleCopyFullScript = (item: TopHookItem, e: React.MouseEvent) => {
    e.stopPropagation();
    const scenarioLines = item.scenarioTable
      .map(
        (row) =>
          `[${row.timeRange}]\n• 화면/AI스캔 연출: ${row.visualEffect}\n• 내레이션 대사: "${row.narration}"\n• 자막/효과음: ${row.subtitleAndSfx}\n• 편집/CTA 포인트: ${row.ctaPoint}`
      )
      .join("\n\n");

    const fullText = `====================================
🎬 [사관M 릴스/쇼츠 TOP #${item.rank} 시나리오]
====================================
🔥 첫 3초 훅(Hook): ${item.hookText}
🏷️ 적용 스타일: ${item.styleBadge} (예상 스크롤 정지율 ${item.stopRateScore})
💡 선정 이유: ${item.selectionReason}

------------------------------------
⏱️ [30초 구간별 촬영·편집 시나리오 (Vrew / CapCut용)]
------------------------------------
${scenarioLines}

------------------------------------
📱 [업로드 캡션 & 프로필 링크 CTA]
------------------------------------
• 본문 캡션: ${item.viralCaption}
• 프로필 유도 CTA: ${item.profileCta}`;

    navigator.clipboard.writeText(fullText);
    setCopiedId(`full-${item.rank}`);
    showToast(`📋 TOP #${item.rank} 전체 30초 대본과 연출표가 복사되었습니다!`);
    setTimeout(() => setCopiedId(null), 2200);
  };

  // Vrew / AI 보이스(ElevenLabs, 타입캐스트 등) 직결용 순수 내레이션만 복사
  const handleCopyNarrationOnly = (item: TopHookItem, e: React.MouseEvent) => {
    e.stopPropagation();
    const narrationOnly = item.scenarioTable
      .map((row) => row.narration)
      .join("\n\n");

    navigator.clipboard.writeText(narrationOnly);
    setCopiedId(`tts-${item.rank}`);
    showToast(
      `🎙️ TOP #${item.rank} Vrew/TTS 보이스용 순수 내레이션 대사가 복사되었습니다!`
    );
    setTimeout(() => setCopiedId(null), 2200);
  };

  // [벤치마킹 모드] 릴리스 AI 추출 대본 역설계 분석 실행
  const handleRunBenchmark = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!sourceScript.trim()) {
      showToast("⚠️ 벤치마킹할 쇼츠/릴스 스크립트를 붙여넣어 주세요!");
      return;
    }

    setIsBenchmarking(true);
    try {
      const savedKey =
        typeof window !== "undefined"
          ? localStorage.getItem("sajulab_gemini_api_key") || ""
          : "";

      const res = await fetch("/api/ai/reels-generator", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "benchmark",
          sourceScript: sourceScript.trim(),
          model: selectedModel,
          apiKey: savedKey || undefined,
          customPersona: customPersona.trim(),
        }),
      });

      const data = (await res.json()) as BenchmarkAnalysisResponse;
      setBenchmarkResult(data);
      showToast(
        "🎬 떡상 쇼츠 4단 구조 표 & 사관M 킬러 포인트 3가지 추출 완료!"
      );
    } catch (err) {
      console.error(err);
      showToast("⚠️ 벤치마킹 분석 중 일시적 오류가 발생했습니다.");
    } finally {
      setIsBenchmarking(false);
    }
  };

  // [복붙용] 사관M 쇼츠 벤치마킹 마스터 프롬프트 원문 복사
  const handleCopyMasterPromptTemplate = () => {
    const masterPromptText = `🎬 [복붙용] 사관M 쇼츠 벤치마킹 마스터 프롬프트
나는 숏폼(유튜브 쇼츠, 인스타 릴스)으로 1달 만에 100만 조회수와 폭발적인 앱 유입을 달성하고 싶은 '사주+관상+MBTI (사관M)' 융합 분야의 영상 크리에이터(마케터)야.

아래 스크립트는 내가 벤치마킹하고 싶은 운세/심리테스트/사주 분야 인기 크리에이터의 숏폼 시나리오야.

이 시나리오의 훅(Hook), 전개, 몰입(공감) 포인트, 콜투액션(CTA) 구성을 분석해서 표(Table)로 보기 쉽게 정리해 줘.

이 영상이 떡상한 이유를 분석하고, 우리 앱의 핵심 무기인 'AI 얼굴 스캔(관상)'과 '팩트 폭행(사주+MBTI)' 컨셉에 접목했을 때 내가 반드시 벤치마킹해야 할 킬러 포인트 3가지를 마지막에 요약해 줘.

<${sourceScript.trim() || "여기에 릴리스 AI 등에서 복사한 벤치마킹용 쇼츠 스크립트 삽입"}>`;

    navigator.clipboard.writeText(masterPromptText);
    setCopiedId("master-prompt");
    showToast(
      "📋 [복붙용] 사관M 쇼츠 벤치마킹 마스터 프롬프트(대본 포함)가 복사되었습니다!"
    );
    setTimeout(() => setCopiedId(null), 2200);
  };

  // 벤치마킹 결과 전체 리포트 복사
  const handleCopyBenchmarkReport = () => {
    if (!benchmarkResult) return;
    const tableLines = benchmarkResult.structureTable
      .map(
        (r) =>
          `[${r.stage}]\n• 원작 대사: "${r.originalExcerpt}"\n• 떡상 원리: ${r.viralMechanism}\n• 사관M 이식 전략: ${r.sagwanmAdaptation}`
      )
      .join("\n\n");

    const reasonsLines = benchmarkResult.viralReasons
      .map((reason, idx) => `${idx + 1}. ${reason}`)
      .join("\n");

    const killerLines = benchmarkResult.killerPoints
      .map(
        (kp) =>
          `[킬러 포인트 #${kp.pointNumber} · ${kp.weaponType}] ${kp.title}\n→ ${kp.actionGuide}`
      )
      .join("\n\n");

    const reportText = `====================================
🎬 [사관M 쇼츠 벤치마킹 역설계 리포트]
====================================
📌 요약: ${benchmarkResult.sourceSummary}

------------------------------------
📊 1. 훅(Hook)·전개·몰입·CTA 4단 구조 분석 표
------------------------------------
${tableLines}

------------------------------------
🔥 2. 이 영상이 떡상한 이유 분석
------------------------------------
${reasonsLines}

------------------------------------
🎯 3. 사관M('AI 얼굴 스캔' + '사주×MBTI 팩폭') 킬러 포인트 3가지
------------------------------------
${killerLines}

------------------------------------
🚀 4. 사관M 버전 리메이크 훅 & 주제
------------------------------------
• 리메이크 훅: ${benchmarkResult.remakeHook}
• 추천 주제: ${benchmarkResult.remakeTopic}
• 추천 키워드: ${benchmarkResult.remakeKeywords}`;

    navigator.clipboard.writeText(reportText);
    setCopiedId("benchmark-report");
    showToast("📋 벤치마킹 역설계 리포트 전체가 클립보드에 복사되었습니다!");
    setTimeout(() => setCopiedId(null), 2200);
  };

  // 벤치마킹에서 뽑은 리메이크 주제를 '15-to-5 생성기'로 즉시 이관
  const handleTransferToGenerator = () => {
    if (!benchmarkResult) return;
    setTopic(benchmarkResult.remakeTopic);
    setKeywords(benchmarkResult.remakeKeywords);
    setSelectedSpice("매운맛 🌶️");
    setActiveTab("generator");
    showToast(
      "⚡ 벤치마킹 리메이크 주제가 15-to-5 생성기에 자동 입력되었습니다! 아래 생성 버튼을 눌러보세요."
    );
  };

  // [모드 C] Skill 봇 프리셋 원클릭 적용
  const handleApplySkillPreset = (
    preset: (typeof SKILL_BOT_PRESETS)[number]
  ) => {
    setSkillOneLine(preset.oneLine);
    setSkillMbti(preset.mbti);
    setSkillFaceSaju(preset.faceSaju);
    setSkillCoreFact(preset.coreFact);
    showToast(`🤖 '${preset.label}' 조합이 Skill 봇에 입력되었습니다!`);
  };

  // 한 줄 입력 시 3칸 필드 자동 동기화
  const handleOneLineChange = (val: string) => {
    setSkillOneLine(val);
    const mbtiMatch = val.match(/(?:타겟|MBTI)\s*[:：]\s*([^,/|\n]+)/i);
    const faceMatch = val.match(
      /(?:관상|사주|관상\/사주|특징)\s*[:：]\s*([^,/|\n]+)/i
    );
    const factMatch = val.match(/(?:팩폭|핵심|한줄)\s*[:：]\s*(.+)$/i);
    if (mbtiMatch) setSkillMbti(mbtiMatch[1].trim());
    if (faceMatch) setSkillFaceSaju(faceMatch[1].trim());
    if (factMatch) setSkillCoreFact(factMatch[1].trim());
  };

  // [모드 C] 1분(60초) 숏폼 대본 자동화 Skill 봇 실행
  const handleRunSkillBot = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setIsSkillBotLoading(true);
    try {
      const savedKey =
        typeof window !== "undefined"
          ? localStorage.getItem("sajulab_gemini_api_key") || ""
          : "";

      const res = await fetch("/api/ai/reels-generator", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "skill-bot",
          oneLinePrompt: skillOneLine.trim(),
          targetMbti: skillMbti.trim(),
          faceSajuFeature: skillFaceSaju.trim(),
          coreFactLine: skillCoreFact.trim(),
          model: selectedModel,
          apiKey: savedKey || undefined,
          customPersona: customPersona.trim(),
        }),
      });

      const data = (await res.json()) as SkillBotResponse;
      setSkillBotResult(data);
      showToast(
        "🤖 1분(60초) 풀버전 숏폼 대본 & 어투·자막·효과음 지시문 생성 완료!"
      );
    } catch (err) {
      console.error(err);
      showToast("⚠️ 1분 대본 생성 중 일시적 오류가 발생했습니다.");
    } finally {
      setIsSkillBotLoading(false);
    }
  };

  // Custom Instruction / Gem 등록용 Skill 지시문 복사
  const handleCopySkillInstruction = () => {
    navigator.clipboard.writeText(SAGWANM_SKILL_BOT_INSTRUCTION);
    setCopiedId("skill-instruction");
    showToast(
      "📋 제미나이(Gem)/챗GPT(Custom Instruction) 등록용 마스터 Skill 지시문이 복사되었습니다!"
    );
    setTimeout(() => setCopiedId(null), 2500);
  };

  // 생성된 1분 대본 전체 기획안 복사
  const handleCopySkillBotFull = () => {
    if (!skillBotResult) return;
    const segLines = skillBotResult.segments
      .map(
        (seg) =>
          `[${seg.stageBadge} | ${seg.timeRange}]\n• 어투/연기 지시: ${seg.toneGuide}\n• 내레이션 대사: ${seg.narration}\n• 화면/자막 연출:\n${seg.textVisual}\n• 효과음(SFX)/BGM:\n${seg.sfxAndBgm}`
      )
      .join("\n\n------------------------------------\n\n");

    const fullText = `====================================
🤖 [사관M 1분(60초) 숏폼 마스터 대본]
====================================
🎯 타겟 MBTI: ${skillBotResult.parsedMbti}
🦊 관상/사주 특징: ${skillBotResult.parsedFaceSaju}
⚡ 핵심 팩폭 한 줄: ${skillBotResult.parsedCoreFact}
📌 영상 제목: ${skillBotResult.videoTitle}

------------------------------------
${segLines}

------------------------------------
📌 고정 댓글 CTA: ${skillBotResult.pinnedCommentCta}
🏷️ 해시태그: ${skillBotResult.hashtags}`;

    navigator.clipboard.writeText(fullText);
    setCopiedId("skill-bot-full");
    showToast("📋 1분 풀버전 대본 + 어투/자막/효과음 지시사항 전체가 복사되었습니다!");
    setTimeout(() => setCopiedId(null), 2500);
  };

  // Vrew / AI 보이스용 1분 내레이션 대사만 복사
  const handleCopySkillBotNarration = () => {
    if (!skillBotResult) return;
    navigator.clipboard.writeText(skillBotResult.fullNarrationText);
    setCopiedId("skill-bot-tts");
    showToast("🎙️ Vrew / AI 보이스용 1분 내레이션 대사만 깔끔하게 복사되었습니다!");
    setTimeout(() => setCopiedId(null), 2500);
  };

  const activeCategoryObj =
    CATEGORIES.find((c) => c.id === selectedCategory) || CATEGORIES[0];

  return (
    <div className="min-h-screen bg-[#0F0F1A] text-slate-100 selection:bg-[#8B5CF6] selection:text-white pb-28">
      {/* 토스트 알림 */}
      {toastMsg && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-5 py-3.5 rounded-2xl bg-[#1A1A2E] border border-[#8B5CF6] text-white text-xs sm:text-sm font-bold shadow-[0_10px_40px_rgba(139,92,246,0.4)] animate-bounce">
          <Sparkles className="w-4 h-4 text-[#F59E0B] shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* 상단 글로벌 네비게이션 바 */}
      <header className="sticky top-0 z-40 backdrop-blur-xl bg-[#0F0F1A]/90 border-b border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#8B5CF6] to-[#F59E0B] flex items-center justify-center text-[#0F0F1A] font-black text-sm shadow-md">
              사관M
            </div>
            <div>
              <span className="text-sm font-black tracking-tight text-white block leading-none">
                사관M 마케팅 오토메이션
              </span>
              <span className="text-[11px] text-[#F59E0B] font-semibold">
                SagwanM Short-Form Reels Architect
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/persona"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-bold text-slate-200 transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#8B5CF6]" />
              <span className="hidden sm:inline">2030 사관M 스튜디오</span>
              <span className="sm:hidden">스튜디오</span>
            </Link>
            <Link
              href="/manse"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-bold text-slate-200 transition-colors"
            >
              <Compass className="w-3.5 h-3.5 text-[#F59E0B]" />
              <span className="hidden sm:inline">정밀 만세력</span>
            </Link>
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-bold text-slate-200 transition-colors"
            >
              <LayoutDashboard className="w-3.5 h-3.5 text-emerald-400" />
              <span className="hidden sm:inline">파트너 대시보드</span>
            </Link>
          </div>
        </div>
      </header>

      {/* 중앙 정렬 메인 컨테이너 */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12 space-y-8">
        {/* ==================== 1. 헤더 영역 (Header UI) ==================== */}
        <section className="text-center space-y-4">
          {/* 상단 알약 뱃지 */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1A1A2E] border border-[#8B5CF6]/50 shadow-[0_0_25px_rgba(139,92,246,0.25)]">
            <span className="text-xs sm:text-sm font-extrabold bg-gradient-to-r from-[#c4b5fd] via-white to-[#F59E0B] bg-clip-text text-transparent">
              🔮 운명/심리 떡상 릴스 100개 실측 분석 기반
            </span>
          </div>

          {/* 메인 타이틀 */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white">
            사관M 릴스/쇼츠 훅 생성기{" "}
            <span className="inline-block text-[#F59E0B] drop-shadow-[0_0_15px_rgba(245,158,11,0.5)]">
              ⚡
            </span>
          </h1>

          {/* 서브 타이틀 */}
          <p className="text-xs sm:text-sm md:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed font-medium">
            1달 100만 조회수 스프린트 모드 — AI가 내부적으로{" "}
            <span className="text-[#F59E0B] font-extrabold underline underline-offset-4 decoration-[#F59E0B]/60">
              15개의 훅을 생성한 뒤 가장 타격감 센 상위 5개만 엄선
            </span>
            해 출력하거나,{" "}
            <span className="text-[#c4b5fd] font-extrabold">
              릴리스 AI로 추출한 떡상 쇼츠 대본을 역설계 벤치마킹
            </span>
            합니다.
          </p>

          {/* ==================== 모드 전환 탭 스위처 (4대 마케팅 자동화 무기) ==================== */}
          <div className="pt-2 flex justify-center">
            <div className="inline-grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 p-1.5 rounded-2xl bg-[#1A1A2E] border border-[#8B5CF6]/40 shadow-[0_10px_30px_rgba(0,0,0,0.5)] w-full max-w-4xl">
              <button
                type="button"
                onClick={() => setActiveTab("sns-club")}
                className={`px-3 py-3 rounded-xl text-xs font-black transition-all flex items-center justify-center gap-1.5 min-h-[46px] cursor-pointer ${
                  activeTab === "sns-club"
                    ? "bg-gradient-to-r from-[#8B5CF6] via-[#a855f7] to-[#F59E0B] text-white shadow-[0_0_20px_rgba(139,92,246,0.5)]"
                    : "text-slate-400 hover:text-white hover:bg-white/5"
                }`}
              >
                <Flame className="w-4 h-4 text-[#F59E0B] shrink-0" />
                <span>🚀 AI×SNS 완전 자동화 (OSMU·yt-dlp)</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("skill-bot")}
                className={`px-3 py-3 rounded-xl text-xs font-black transition-all flex items-center justify-center gap-1.5 min-h-[46px] cursor-pointer ${
                  activeTab === "skill-bot"
                    ? "bg-gradient-to-r from-emerald-500 to-teal-500 text-[#0F0F1A] shadow-[0_0_20px_rgba(16,185,129,0.45)]"
                    : "text-slate-400 hover:text-white hover:bg-white/5"
                }`}
              >
                <Sparkles className="w-4 h-4 shrink-0" />
                <span>🤖 1분 대본 Skill 봇 (3요소)</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("generator")}
                className={`px-3 py-3 rounded-xl text-xs font-black transition-all flex items-center justify-center gap-1.5 min-h-[46px] cursor-pointer ${
                  activeTab === "generator"
                    ? "bg-gradient-to-r from-[#8B5CF6] to-[#a855f7] text-white shadow-[0_0_20px_rgba(139,92,246,0.45)]"
                    : "text-slate-400 hover:text-white hover:bg-white/5"
                }`}
              >
                <Zap className="w-4 h-4 text-[#F59E0B] shrink-0" />
                <span>⚡ 15-to-5 훅 & 30초 대본</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("benchmark")}
                className={`px-3 py-3 rounded-xl text-xs font-black transition-all flex items-center justify-center gap-1.5 min-h-[46px] cursor-pointer ${
                  activeTab === "benchmark"
                    ? "bg-gradient-to-r from-[#F59E0B] to-amber-500 text-[#0F0F1A] shadow-[0_0_20px_rgba(245,158,11,0.4)]"
                    : "text-slate-400 hover:text-white hover:bg-white/5"
                }`}
              >
                <Film className="w-4 h-4 shrink-0" />
                <span>🎬 떡상 쇼츠 벤치마킹</span>
              </button>
            </div>
          </div>
        </section>

        {/* ==================== [TAB 0] 🚀 사관M AI × SNS 완전 자동화 클럽 (OSMU · yt-dlp · 30일 캘린더) ==================== */}
        {activeTab === "sns-club" && (
          <SnsAutomationClubSection
            selectedModel={selectedModel}
            customPersona={customPersona}
            showToast={showToast}
          />
        )}

        {/* ==================== [TAB C] 🤖 사관M 1분 숏폼 대본 자동화 Skill 봇 ==================== */}
        {activeTab === "skill-bot" && (
          <div className="space-y-8">
            <section className="rounded-3xl bg-[#1A1A2E] border border-emerald-500/40 shadow-[0_20px_60px_rgba(0,0,0,0.6)] p-5 sm:p-8 space-y-6">
              {/* 상단: Custom Instruction / Gem 등록용 마스터 Skill 지시문 카드 */}
              <div className="rounded-2xl bg-[#0F0F1A] border border-emerald-500/30 p-4 sm:p-5 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-500/50 text-emerald-300 text-xs font-black">
                        🤖 나만의 숏폼 스크립트 자동화 봇(Skill)
                      </span>
                      <span className="text-xs text-slate-400 font-semibold">
                        강렬한 Hook → 팩폭 전개 → 공감/위로 → 앱/결제 유입 CTA (1분 풀버전)
                      </span>
                    </div>
                    <h2 className="text-sm sm:text-base font-black text-white">
                      [타겟 MBTI] + [관상/사주 특징] + [핵심 팩폭 한 줄]만 넣으면 1분 대본이 쏟아집니다!
                    </h2>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        setShowSkillInstructionBox((prev) => !prev)
                      }
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#1A1A2E] hover:bg-white/10 border border-white/15 text-xs font-bold text-slate-200 transition-all"
                    >
                      <span>
                        {showSkillInstructionBox
                          ? "Skill 지시문 접기 ▲"
                          : "Skill 지시문 전문 보기 ▼"}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={handleCopySkillInstruction}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 text-[#0F0F1A] text-xs font-black shadow hover:opacity-95 transition-all"
                    >
                      {copiedId === "skill-instruction" ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>복사 완료!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>[복붙용] Custom Instruction Skill 지시문 복사 📋</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* 💡 어떻게 활용하나요? 3단계 안내 */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                  <div className="p-3 rounded-xl bg-[#1A1A2E] border border-white/10 space-y-1">
                    <div className="font-black text-emerald-400">
                      방법 1. 이 웹앱에서 즉시 생성
                    </div>
                    <p className="text-slate-300 leading-relaxed">
                      아래 입력창에 딱 한 줄(또는 3칸)만 입력하고 버튼을 누르면 어투·자막·효과음이 완비된 1분 대본이 즉시 출력됩니다.
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-[#1A1A2E] border border-white/10 space-y-1">
                    <div className="font-black text-[#F59E0B]">
                      방법 2. 제미나이/챗GPT 맞춤 설정 등록
                    </div>
                    <p className="text-slate-300 leading-relaxed">
                      우측 상단 <strong>[Skill 지시문 복사 📋]</strong> 버튼을 눌러 제미나이 Gem이나 챗GPT Custom Instruction에 붙여넣어 두세요.
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-[#1A1A2E] border border-white/10 space-y-1">
                    <div className="font-black text-[#c4b5fd]">
                      방법 3. 한 줄 입력으로 무한 공장 가동
                    </div>
                    <p className="text-slate-300 leading-relaxed">
                      &ldquo;타겟: INFP, 관상: 토끼상, 팩폭: 혼자 있는 건 좋은데 외로운 건 싫어함&rdquo; 한 줄만 치면 대본이 무한 생성됩니다!
                    </p>
                  </div>
                </div>

                {/* 펼쳐보기 시 나타나는 마스터 Skill 지시문 원문 */}
                {showSkillInstructionBox && (
                  <div className="pt-2 border-t border-white/10 space-y-2">
                    <div className="flex items-center justify-between text-xs text-emerald-300 font-bold">
                      <span>
                        👇 아래 규칙 전체가 대표님 전용 &lsquo;사관M 1분 숏폼 스크립트 작성 Skill 지시문&rsquo;입니다 (Custom Instruction 복붙용)
                      </span>
                    </div>
                    <pre className="w-full p-4 rounded-xl bg-[#1A1A2E] border border-emerald-500/30 text-xs text-slate-200 whitespace-pre-wrap leading-relaxed font-mono max-h-80 overflow-y-auto">
                      {SAGWANM_SKILL_BOT_INSTRUCTION}
                    </pre>
                  </div>
                )}
              </div>

              {/* 원클릭 3요소 조합 샘플 프리셋 바 */}
              <div className="space-y-2 pb-4 border-b border-white/10">
                <span className="text-[11px] font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Wand2 className="w-3.5 h-3.5" />
                  원클릭 2030 떡상 조합 샘플 (클릭하면 아래 한 줄 입력창과 3칸에 자동 입력됩니다)
                </span>
                <div className="flex flex-wrap gap-2">
                  {SKILL_BOT_PRESETS.map((preset, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleApplySkillPreset(preset)}
                      className="px-3 py-1.5 rounded-xl bg-[#0F0F1A] hover:bg-emerald-500/20 border border-white/10 hover:border-emerald-500/50 text-xs font-bold text-slate-200 transition-all"
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* 3요소 간편 입력 폼 */}
              <form onSubmit={handleRunSkillBot} className="space-y-5">
                {/* ⚡ 한 줄 초간편 입력창 */}
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label className="text-sm sm:text-base font-extrabold text-white flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded-md bg-emerald-500 text-[#0F0F1A] text-xs font-black">
                        원샷 한 줄 입력
                      </span>
                      <span>한 줄로 툭 던지기 (입력 시 아래 3칸이 자동 채워집니다)</span>
                    </label>
                  </div>
                  <input
                    type="text"
                    value={skillOneLine}
                    onChange={(e) => handleOneLineChange(e.target.value)}
                    placeholder="예) 타겟: INFP, 관상: 토끼상, 팩폭: 혼자 있는 건 좋은데 외로운 건 싫어함"
                    className="w-full px-4 py-3.5 rounded-2xl bg-[#0F0F1A] border border-emerald-500/40 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-500/25 text-sm sm:text-base text-white placeholder:text-slate-500 outline-none transition-all font-bold"
                  />
                </div>

                {/* 3가지 핵심 요소 개별 입력칸 */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-1.5">
                    <label className="block text-xs sm:text-sm font-extrabold text-[#c4b5fd]">
                      1. [타겟 MBTI] *
                    </label>
                    <input
                      type="text"
                      required
                      value={skillMbti}
                      onChange={(e) => setSkillMbti(e.target.value)}
                      placeholder="예) INFP / 겉밝속타 ENFP"
                      className="w-full px-3.5 py-3 rounded-xl bg-[#0F0F1A] border border-white/15 focus:border-[#8B5CF6] text-sm text-white outline-none font-bold"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-xs sm:text-sm font-extrabold text-[#F59E0B]">
                      2. [관상/사주 특징] *
                    </label>
                    <input
                      type="text"
                      required
                      value={skillFaceSaju}
                      onChange={(e) => setSkillFaceSaju(e.target.value)}
                      placeholder="예) 토끼상 / 도화살 고양이상"
                      className="w-full px-3.5 py-3 rounded-xl bg-[#0F0F1A] border border-white/15 focus:border-[#F59E0B] text-sm text-white outline-none font-bold"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-xs sm:text-sm font-extrabold text-emerald-400">
                      3. [핵심 팩폭 한 줄] *
                    </label>
                    <input
                      type="text"
                      required
                      value={skillCoreFact}
                      onChange={(e) => setSkillCoreFact(e.target.value)}
                      placeholder="예) 혼자 있는 건 좋은데 외로운 건 싫어함"
                      className="w-full px-3.5 py-3 rounded-xl bg-[#0F0F1A] border border-white/15 focus:border-emerald-400 text-sm text-white outline-none font-bold"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSkillBotLoading}
                  className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-emerald-500 via-teal-500 to-[#8B5CF6] hover:opacity-95 disabled:opacity-60 text-white font-black text-base sm:text-lg shadow-[0_10px_35px_rgba(16,185,129,0.35)] transition-all flex items-center justify-center gap-2.5 cursor-pointer min-h-[60px]"
                >
                  {isSkillBotLoading ? (
                    <>
                      <div className="w-5 h-5 rounded-full border-3 border-white border-t-transparent animate-spin shrink-0" />
                      <span className="text-sm sm:text-base">
                        강렬한 Hook → 1·2차 팩폭 전개 → 공감/위로 → 앱/결제 유입 CTA 1분 풀 대본을 작성 중입니다...
                      </span>
                    </>
                  ) : (
                    <span>
                      🤖 1분(60초) 풀버전 숏폼 대본 + 어투·자막·효과음 자동 생성하기 ✨
                    </span>
                  )}
                </button>
              </form>
            </section>

            {/* Skill 봇 1분 대본 생성 결과 */}
            {skillBotResult && !isSkillBotLoading && (
              <section className="space-y-6">
                {/* 상단 요약 배너 */}
                <div className="rounded-3xl bg-gradient-to-r from-[#1A1A2E] via-[#132a2e] to-[#1A1A2E] border border-emerald-500/50 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-500/50 text-emerald-300 text-xs font-extrabold">
                        1-MINUTE FULL SCRIPT READY ({skillBotResult.totalDuration})
                      </span>
                      <span className="text-xs text-slate-400 font-semibold">
                        엔진: {skillBotResult.modelUsed}
                      </span>
                    </div>
                    <h3 className="text-lg sm:text-xl font-black text-white">
                      {skillBotResult.videoTitle}
                    </h3>
                    <p className="text-xs text-slate-300">
                      타겟: <strong className="text-[#c4b5fd]">{skillBotResult.parsedMbti}</strong> · 관상/사주:{" "}
                      <strong className="text-[#F59E0B]">{skillBotResult.parsedFaceSaju}</strong> · 핵심 팩폭:{" "}
                      <strong className="text-emerald-300">&ldquo;{skillBotResult.parsedCoreFact}&rdquo;</strong>
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={handleCopySkillBotNarration}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#0F0F1A] hover:bg-white/10 border border-white/15 text-xs font-extrabold text-slate-200 transition-all"
                    >
                      <Mic className="w-3.5 h-3.5 text-[#F59E0B]" />
                      <span>Vrew/TTS 대사만 복사</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleCopySkillBotFull}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 text-[#0F0F1A] text-xs font-black shadow hover:opacity-95 transition-all"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      <span>1분 전체 대본 + 연출안 복사 📋</span>
                    </button>
                  </div>
                </div>

                {/* 60초(6구간) 상세 대본 & 어투·자막·효과음 테이블 */}
                <div className="rounded-3xl bg-[#1A1A2E] border border-white/15 p-5 sm:p-6 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="text-base sm:text-lg font-black text-white flex items-center gap-2">
                      <Film className="w-5 h-5 text-emerald-400" />
                      <span>
                        1분(60초) 황금 구조 대본 (Hook → 1·2차 팩폭 → 공감/위로 → 대운 스포 → 앱 유입 CTA)
                      </span>
                    </h4>
                    <span className="text-xs text-slate-400">
                      어투 · 구어체 대사 · 자막 연출 · 효과음(SFX) 완비
                    </span>
                  </div>

                  <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#0F0F1A]">
                    <table className="w-full text-left border-collapse min-w-[820px]">
                      <thead>
                        <tr className="bg-[#1A1A2E] border-b border-white/10 text-xs font-extrabold text-[#c4b5fd]">
                          <th className="py-3.5 px-4 w-[16%]">단계 & 시간</th>
                          <th className="py-3.5 px-4 w-[18%] text-emerald-300">
                            🎙️ 어투 & 연기 지시
                          </th>
                          <th className="py-3.5 px-4 w-[30%] text-[#F59E0B]">
                            💬 2030 구어체 내레이션 대사
                          </th>
                          <th className="py-3.5 px-4 w-[20%]">
                            🖥️ 화면 & 텍스트(자막) 연출
                          </th>
                          <th className="py-3.5 px-4 w-[16%]">
                            🔊 효과음(SFX) & BGM
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/10 text-xs sm:text-sm">
                        {skillBotResult.segments.map((seg, idx) => (
                          <tr
                            key={idx}
                            className="hover:bg-white/[0.02] transition-colors align-top"
                          >
                            <td className="py-4 px-4">
                              <div className="font-black text-[#F59E0B] text-xs">
                                {seg.stageBadge}
                              </div>
                              <div className="text-[11px] text-slate-400 mt-1">
                                {seg.timeRange}
                              </div>
                            </td>
                            <td className="py-4 px-4 text-emerald-300 font-semibold leading-relaxed text-xs">
                              {seg.toneGuide}
                            </td>
                            <td className="py-4 px-4 text-white font-bold leading-relaxed bg-[#8B5CF6]/5">
                              {seg.narration}
                            </td>
                            <td className="py-4 px-4 text-slate-300 leading-relaxed whitespace-pre-line text-xs">
                              {seg.textVisual}
                            </td>
                            <td className="py-4 px-4 text-amber-200/90 leading-relaxed whitespace-pre-line text-xs">
                              {seg.sfxAndBgm}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* 하단: 고정 댓글 CTA & 해시태그 */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                    <div className="p-4 rounded-2xl bg-[#0F0F1A] border border-emerald-500/30 space-y-1">
                      <span className="text-[11px] font-black text-emerald-400 uppercase">
                        📌 트래픽 & 결제 폭발용 고정 댓글 CTA
                      </span>
                      <p className="text-xs text-white font-bold leading-relaxed">
                        {skillBotResult.pinnedCommentCta}
                      </p>
                    </div>
                    <div className="p-4 rounded-2xl bg-[#0F0F1A] border border-white/10 space-y-1">
                      <span className="text-[11px] font-black text-[#c4b5fd] uppercase">
                        🏷️ 추천 썸네일 문구 & 해시태그
                      </span>
                      <p className="text-xs text-slate-300 leading-relaxed whitespace-pre-line">
                        {skillBotResult.hashtags}
                      </p>
                    </div>
                  </div>
                </div>
              </section>
            )}
          </div>
        )}

        {/* ==================== [TAB B] 🎬 사관M 쇼츠 벤치마킹 마스터 스튜디오 ==================== */}
        {activeTab === "benchmark" && (
          <div className="space-y-8">
            <section className="rounded-3xl bg-[#1A1A2E] border border-[#F59E0B]/40 shadow-[0_20px_60px_rgba(0,0,0,0.6)] p-5 sm:p-8 space-y-6">
              {/* 상단: 💡 활용 꿀팁 (릴리스 AI 3단계 활용법) + 복붙용 마스터 프롬프트 복사 버튼 */}
              <div className="rounded-2xl bg-[#0F0F1A] border border-[#F59E0B]/30 p-4 sm:p-5 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-full bg-[#F59E0B]/20 border border-[#F59E0B]/50 text-[#F59E0B] text-xs font-black">
                      💡 활용 꿀팁 (릴리스 AI 활용법)
                    </span>
                    <h2 className="text-sm sm:text-base font-black text-white">
                      🎬 [복붙용] 사관M 쇼츠 벤치마킹 마스터 프롬프트
                    </h2>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyMasterPromptTemplate}
                    className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-[#F59E0B] to-amber-500 text-[#0F0F1A] text-xs font-black hover:opacity-95 transition-all shrink-0 shadow"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>[복붙용] 벤치마킹 마스터 프롬프트 복사 📋</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                  <div className="p-3 rounded-xl bg-[#1A1A2E] border border-white/10 space-y-1">
                    <div className="font-black text-[#F59E0B]">
                      STEP 1. 떡상 쇼츠 링크 복사
                    </div>
                    <p className="text-slate-300 leading-relaxed">
                      유튜브나 인스타그램에서 조회수가 엄청나게 터진 타로, 사주, MBTI 관련 쇼츠 링크를 복사합니다.
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-[#1A1A2E] border border-white/10 space-y-1">
                    <div className="font-black text-[#c4b5fd]">
                      STEP 2. 릴리스 AI 대본 추출
                    </div>
                    <p className="text-slate-300 leading-relaxed">
                      릴리스 AI(Lilys AI) 같은 영상 요약 툴에 링크를 넣고 스크립트(대본)를 텍스트로 추출합니다.
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-[#1A1A2E] border border-white/10 space-y-1">
                    <div className="font-black text-emerald-400">
                      STEP 3. 아래 입력창에 붙여넣기
                    </div>
                    <p className="text-slate-300 leading-relaxed">
                      추출된 대본을 아래에 붙여넣고 실행하면, 남의 성공 공식을 사관M의 마케팅 무기로 완벽하게 흡수합니다!
                    </p>
                  </div>
                </div>
              </div>

              {/* 샘플 대본 원클릭 버튼 & Gemini 3 모델 스위처 */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-white/10">
                <div className="space-y-1.5">
                  <span className="text-[11px] font-bold text-[#c4b5fd] uppercase tracking-wider flex items-center gap-1.5">
                    <Wand2 className="w-3.5 h-3.5 text-[#F59E0B]" />
                    릴리스 AI 추출 대본이 아직 없다면? 원클릭 인기 쇼츠 대본 샘플 넣기
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {BENCHMARK_SAMPLE_SCRIPTS.map((sample, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => {
                          setSourceScript(sample.script);
                          showToast(`✨ '${sample.title}' 대본이 입력되었습니다!`);
                        }}
                        className="px-3 py-1.5 rounded-xl bg-[#0F0F1A] hover:bg-[#F59E0B]/20 border border-white/10 hover:border-[#F59E0B]/60 text-xs font-bold text-slate-200 transition-all"
                      >
                        {sample.title.split(" (")[0]}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Gemini 3 모델 스위처 */}
                <div className="shrink-0 flex items-center gap-1.5 bg-[#0F0F1A] p-1.5 rounded-xl border border-white/10 self-start sm:self-center">
                  <button
                    type="button"
                    onClick={() => setSelectedModel("gemini-3-flash-preview")}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-extrabold transition-all ${
                      selectedModel === "gemini-3-flash-preview"
                        ? "bg-[#8B5CF6] text-white shadow"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    Gemini 3 Flash
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedModel("gemini-3-pro-preview")}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-extrabold transition-all ${
                      selectedModel === "gemini-3-pro-preview"
                        ? "bg-[#F59E0B] text-[#0F0F1A] shadow"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    Gemini 3 Pro
                  </button>
                </div>
              </div>

              {/* 벤치마킹 스크립트 입력 폼 */}
              <form onSubmit={handleRunBenchmark} className="space-y-5">
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label className="block text-sm sm:text-base font-extrabold text-white">
                      &lt;여기에 릴리스 AI 등에서 복사한 벤치마킹용 쇼츠 스크립트 삽입&gt;{" "}
                      <span className="text-[#F59E0B]">*</span>
                    </label>
                    <span className="text-[11px] text-slate-400">
                      운세·타로·심리테스트·MBTI·사주 크리에이터의 대본을 그대로 붙여넣으세요
                    </span>
                  </div>
                  <textarea
                    rows={6}
                    required
                    value={sourceScript}
                    onChange={(e) => setSourceScript(e.target.value)}
                    placeholder="예) 솔직히 주변에서 성격 좋다, 늘 밝다는 소리 듣는데 정작 집에 오면 아무랑도 연락하기 싫은 사람 있죠? ..."
                    className="w-full p-4 rounded-2xl bg-[#0F0F1A] border border-white/15 focus:border-[#F59E0B] focus:ring-2 focus:ring-[#F59E0B]/30 text-sm text-white placeholder:text-slate-500 outline-none transition-all leading-relaxed"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isBenchmarking}
                  className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-[#F59E0B] via-amber-500 to-[#8B5CF6] hover:opacity-95 disabled:opacity-60 text-[#0F0F1A] font-black text-base sm:text-lg shadow-[0_10px_35px_rgba(245,158,11,0.35)] transition-all flex items-center justify-center gap-2.5 cursor-pointer min-h-[60px]"
                >
                  {isBenchmarking ? (
                    <>
                      <div className="w-5 h-5 rounded-full border-3 border-[#0F0F1A] border-t-transparent animate-spin shrink-0" />
                      <span className="text-sm sm:text-base">
                        훅(Hook)·전개·몰입 포인트·CTA 표 정리 및 사관M 킬러 포인트 3가지를 추출 중입니다...
                      </span>
                    </>
                  ) : (
                    <span>
                      🎬 떡상 쇼츠 구조 해부(Table) & 사관M 킬러 포인트 3가지 추출하기 ✨
                    </span>
                  )}
                </button>
              </form>
            </section>

            {/* 벤치마킹 분석 결과 렌더링 */}
            {benchmarkResult && !isBenchmarking && (
              <section className="space-y-6">
                {/* 상단 요약 헤더 카드 */}
                <div className="rounded-3xl bg-gradient-to-r from-[#1A1A2E] via-[#2b1d38] to-[#1A1A2E] border border-[#F59E0B]/50 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#F59E0B]/20 border border-[#F59E0B]/50 text-[#F59E0B] text-xs font-extrabold">
                        SHORTS REVERSE-ENGINEERING COMPLETE
                      </span>
                      <span className="text-xs text-slate-400 font-semibold">
                        엔진: {benchmarkResult.modelUsed}
                      </span>
                    </div>
                    <h3 className="text-lg sm:text-xl font-black text-white">
                      {benchmarkResult.sourceSummary}
                    </h3>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={handleCopyBenchmarkReport}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#0F0F1A] hover:bg-white/10 border border-white/15 text-xs font-extrabold text-white transition-all"
                    >
                      <Copy className="w-3.5 h-3.5 text-[#F59E0B]" />
                      <span>분석 리포트 전체 복사 📋</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleTransferToGenerator}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#F59E0B] text-white text-xs font-black shadow hover:opacity-95 transition-all"
                    >
                      <Zap className="w-3.5 h-3.5" />
                      <span>이 주제로 15-to-5 훅 생성기로 넘기기 ⚡</span>
                    </button>
                  </div>
                </div>

                {/* 1. 훅(Hook) · 전개 · 몰입(공감) 포인트 · 콜투액션(CTA) 4단계 분석 표(Table) */}
                <div className="rounded-3xl bg-[#1A1A2E] border border-white/15 p-5 sm:p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="text-base sm:text-lg font-black text-white flex items-center gap-2">
                      <span className="text-[#F59E0B]">📊 1.</span> 원본 쇼츠 4단계 구조 해부 표 (Hook · 전개 · 몰입 포인트 · CTA)
                    </h4>
                    <span className="text-xs text-slate-400 hidden sm:inline">
                      남의 성공 공식을 사관M 무기로 치환한 설계표
                    </span>
                  </div>

                  <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#0F0F1A]">
                    <table className="w-full text-left border-collapse min-w-[720px]">
                      <thead>
                        <tr className="bg-[#1A1A2E] border-b border-white/10 text-xs font-extrabold text-[#c4b5fd]">
                          <th className="py-3.5 px-4 w-[16%]">구성 단계</th>
                          <th className="py-3.5 px-4 w-[26%]">원본 대본 핵심 구간</th>
                          <th className="py-3.5 px-4 w-[28%] text-[#F59E0B]">
                            시청자 뇌 정지 & 몰입 심리 장치
                          </th>
                          <th className="py-3.5 px-4 w-[30%] text-emerald-300">
                            사관M (AI 얼굴 스캔 + 사주×MBTI) 이식 전략
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/10 text-xs sm:text-sm">
                        {benchmarkResult.structureTable.map((row, idx) => (
                          <tr
                            key={idx}
                            className="hover:bg-white/[0.02] transition-colors align-top"
                          >
                            <td className="py-4 px-4 font-black text-[#F59E0B]">
                              {row.stage}
                            </td>
                            <td className="py-4 px-4 text-slate-300 leading-relaxed text-xs">
                              &ldquo;{row.originalExcerpt}&rdquo;
                            </td>
                            <td className="py-4 px-4 text-white font-semibold leading-relaxed text-xs bg-white/[0.02]">
                              {row.viralMechanism}
                            </td>
                            <td className="py-4 px-4 text-emerald-300 font-bold leading-relaxed text-xs bg-emerald-500/5">
                              {row.sagwanmAdaptation}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* 2. 이 영상이 떡상한 이유 분석 */}
                <div className="rounded-3xl bg-[#1A1A2E] border border-[#8B5CF6]/40 p-5 sm:p-6 space-y-3.5">
                  <h4 className="text-base sm:text-lg font-black text-white flex items-center gap-2">
                    <Flame className="w-5 h-5 text-rose-400" />
                    <span>2. 이 영상이 떡상할 수밖에 없었던 핵심 이유 분석</span>
                  </h4>
                  <div className="space-y-2.5">
                    {benchmarkResult.viralReasons.map((reason, idx) => (
                      <div
                        key={idx}
                        className="p-3.5 rounded-2xl bg-[#0F0F1A] border border-white/10 text-xs sm:text-sm text-slate-200 leading-relaxed font-medium"
                      >
                        {reason}
                      </div>
                    ))}
                  </div>
                </div>

                {/* 3. 사관M 핵심 무기('AI 얼굴 스캔' + '사주×MBTI 팩트 폭행') 접목 킬러 포인트 3가지 */}
                <div className="rounded-3xl bg-[#1A1A2E] border border-[#F59E0B]/40 p-5 sm:p-6 space-y-4">
                  <div className="space-y-1">
                    <span className="text-xs font-extrabold text-[#F59E0B] uppercase">
                      MUST-HAVE KILLER POINTS
                    </span>
                    <h4 className="text-base sm:text-lg font-black text-white">
                      🎯 3. 우리 앱 핵심 무기(&lsquo;AI 얼굴 스캔&rsquo; + &lsquo;사주×MBTI 팩폭&rsquo;)에 접목할 킬러 포인트 3가지
                    </h4>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {benchmarkResult.killerPoints.map((kp, idx) => (
                      <div
                        key={idx}
                        className="rounded-2xl bg-[#0F0F1A] border border-[#F59E0B]/30 p-4 flex flex-col justify-between space-y-3"
                      >
                        <div className="space-y-2">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#F59E0B]/20 text-[#F59E0B] text-[11px] font-black">
                              KILLER POINT #{kp.pointNumber}
                            </span>
                            <span className="inline-block px-2 py-0.5 rounded-full bg-[#8B5CF6]/20 text-[#c4b5fd] text-[11px] font-bold">
                              {kp.weaponType}
                            </span>
                          </div>
                          <h5 className="text-sm font-black text-white leading-snug">
                            {kp.title}
                          </h5>
                        </div>
                        <div className="p-3 rounded-xl bg-[#1A1A2E] border border-emerald-500/30 text-xs text-emerald-300 font-semibold leading-relaxed">
                          <div className="text-[10px] font-black text-emerald-400 uppercase mb-1">
                            🎥 사관M 실전 연출 & 대사 가이드
                          </div>
                          {kp.actionGuide}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 4. 즉시 촬영 가능한 사관M 리메이크 30초 시나리오 */}
                <div className="rounded-3xl bg-[#1A1A2E] border border-[#8B5CF6]/50 p-5 sm:p-6 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="text-xs font-extrabold text-[#c4b5fd]">
                        READY-TO-SHOOT REMAKE
                      </span>
                      <h4 className="text-base sm:text-lg font-black text-white">
                        🎬 4. 벤치마킹 공식을 즉시 이식한 사관M 30초 리메이크 대본
                      </h4>
                    </div>
                    <button
                      type="button"
                      onClick={handleTransferToGenerator}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#8B5CF6] hover:bg-[#7c3aed] text-white text-xs font-black transition-all"
                    >
                      <span>이 리메이크 주제로 15-to-5 상위 5개 훅 더 뽑기 ⚡</span>
                    </button>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#0F0F1A] border border-[#F59E0B]/40">
                    <div className="text-xs font-bold text-[#F59E0B] mb-1">
                      리메이크 첫 3초 훅 (Hook)
                    </div>
                    <div className="text-base sm:text-lg font-black text-white">
                      {benchmarkResult.remakeHook}
                    </div>
                  </div>

                  <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#0F0F1A]">
                    <table className="w-full text-left border-collapse min-w-[720px]">
                      <thead>
                        <tr className="bg-[#1A1A2E] border-b border-white/10 text-xs font-extrabold text-[#c4b5fd]">
                          <th className="py-3 px-3.5 w-[15%]">구간별 시간</th>
                          <th className="py-3 px-3.5 w-[22%]">화면 연출 & AI 스캔 이펙트</th>
                          <th className="py-3 px-3.5 w-[28%] text-[#F59E0B]">
                            내레이션 대사 (Vrew/TTS)
                          </th>
                          <th className="py-3 px-3.5 w-[20%]">자막 & 효과음 (SFX)</th>
                          <th className="py-3 px-3.5 w-[15%]">프로필 링크 유도 CTA</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/10 text-xs sm:text-sm">
                        {benchmarkResult.remakeScenario.map((row, idx) => (
                          <tr key={idx} className="align-top hover:bg-white/[0.02]">
                            <td className="py-3.5 px-3.5 font-extrabold text-[#F59E0B] whitespace-pre-line text-xs">
                              {row.timeRange}
                            </td>
                            <td className="py-3.5 px-3.5 text-slate-300 leading-relaxed text-xs">
                              {row.visualEffect}
                            </td>
                            <td className="py-3.5 px-3.5 font-bold text-white leading-relaxed bg-[#8B5CF6]/5">
                              &ldquo;{row.narration}&rdquo;
                            </td>
                            <td className="py-3.5 px-3.5 text-slate-300 leading-relaxed text-xs">
                              {row.subtitleAndSfx}
                            </td>
                            <td className="py-3.5 px-3.5 text-emerald-300 font-semibold leading-relaxed text-xs">
                              {row.ctaPoint}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </section>
            )}
          </div>
        )}

        {/* ==================== [TAB A] ⚡ 15-to-5 훅 & 30초 대본 생성기 ==================== */}
        {activeTab === "generator" && (
          <>
        {/* ==================== 2. 메인 입력 카드 (#1A1A2E) ==================== */}
        <section className="rounded-3xl bg-[#1A1A2E] border border-[#8B5CF6]/30 shadow-[0_20px_60px_rgba(0,0,0,0.6)] p-5 sm:p-8 space-y-7">
          {/* 상단 원클릭 샘플 프리셋 바 & 모델 선택기 */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-white/10">
            <div className="space-y-1.5">
              <span className="text-[11px] font-bold text-[#F59E0B] uppercase tracking-wider flex items-center gap-1.5">
                <Wand2 className="w-3.5 h-3.5" />
                원클릭 떡상 기획안 프리셋 (클릭 시 자동 입력)
              </span>
              <div className="flex flex-wrap gap-2">
                {QUICK_PRESETS.map((preset) => (
                  <button
                    key={preset.title}
                    type="button"
                    onClick={() => handleApplyPreset(preset)}
                    className="px-3 py-1.5 rounded-xl bg-[#0F0F1A]/90 hover:bg-[#8B5CF6]/20 border border-white/10 hover:border-[#8B5CF6]/60 text-xs font-bold text-slate-200 transition-all"
                  >
                    {preset.title}
                  </button>
                ))}
              </div>
            </div>

            {/* Gemini 3 모델 스위처 */}
            <div className="shrink-0 flex items-center gap-1.5 bg-[#0F0F1A] p-1.5 rounded-xl border border-white/10 self-start sm:self-center">
              <button
                type="button"
                onClick={() => setSelectedModel("gemini-3-flash-preview")}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-extrabold transition-all ${
                  selectedModel === "gemini-3-flash-preview"
                    ? "bg-[#8B5CF6] text-white shadow"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                Gemini 3 Flash
              </button>
              <button
                type="button"
                onClick={() => setSelectedModel("gemini-3-pro-preview")}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-extrabold transition-all ${
                  selectedModel === "gemini-3-pro-preview"
                    ? "bg-[#F59E0B] text-[#0F0F1A] shadow"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                Gemini 3 Pro
              </button>
            </div>
          </div>

          {/* [0~2단계 시스템 헌법] SagwanM Reels Architect 디렉터 페르소나 & 타깃 스튜디오 */}
          <div className="rounded-2xl bg-[#0F0F1A]/90 border border-[#8B5CF6]/40 overflow-hidden">
            <button
              type="button"
              onClick={() => setShowPersonaStudio((prev) => !prev)}
              className="w-full px-4 py-3.5 flex items-center justify-between text-left hover:bg-white/[0.03] transition-colors"
            >
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#F59E0B] text-[#0F0F1A] text-[10px] font-black uppercase tracking-wider">
                  SYSTEM PROMPT 탑재 완료
                </span>
                <span className="text-xs sm:text-sm font-extrabold text-white">
                  [SagwanM Reels Architect] 0. 퍼스널 브랜딩 · 1. 역할 · 2. 핵심 타깃 (AI 운명 스캐너)
                </span>
              </div>
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#c4b5fd] shrink-0">
                <span>{showPersonaStudio ? "접기" : "프롬프트 보기/편집"}</span>
                {showPersonaStudio ? (
                  <ChevronUp className="w-4 h-4" />
                ) : (
                  <ChevronDown className="w-4 h-4" />
                )}
              </div>
            </button>

            {showPersonaStudio && (
              <div className="px-4 pb-4 pt-2 border-t border-white/10 space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-[11px]">
                  <div className="p-3 rounded-xl bg-[#1A1A2E] border border-white/10">
                    <div className="font-black text-[#F59E0B] mb-1">
                      0. 나의 퍼스널 브랜딩
                    </div>
                    <p className="text-slate-300 leading-relaxed">
                      운명 연구소(사관M) 디렉터 · 정통 원전(마의상법) + MediaPipe 3초 얼굴 스캔 + MBTI 결합 · 소름 돋는 팩폭과 따뜻한 위로 1순위
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-[#1A1A2E] border border-white/10">
                    <div className="font-black text-[#c4b5fd] mb-1">
                      1. 역할 (Role)
                    </div>
                    <p className="text-slate-300 leading-relaxed">
                      30일 내 팔로워 1만 & 조회수 100만 달성 · 첫 3초 Hook → 과몰입 팩폭 → &ldquo;야 이거 완전 너 아니냐?&rdquo; 태그 유도 → 프로필 링크 유입
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-[#1A1A2E] border border-white/10">
                    <div className="font-black text-emerald-400 mb-1">
                      2. 핵심 타깃 (Target)
                    </div>
                    <p className="text-slate-300 leading-relaxed">
                      2030 MZ세대 · 진로/재물 불안, 연애, 밤마다 찾아오는 공허함 · 내 탓이 아니라는 위로와 황금기 타이밍을 찾는 &lsquo;AI 운명 스캐너&rsquo;
                    </p>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label className="text-[11px] font-bold text-slate-400">
                      Gemini API에 주입되는 시스템 프롬프트 원문 (자유롭게 수정하거나 3·4단계 지침을 추가하실 수 있습니다)
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        setCustomPersona(DEFAULT_ARCHITECT_PERSONA);
                        showToast("🔄 공식 디렉터 페르소나 기본값으로 복원되었습니다.");
                      }}
                      className="text-[11px] font-bold text-[#F59E0B] hover:underline"
                    >
                      기본값 복원
                    </button>
                  </div>
                  <textarea
                    rows={7}
                    value={customPersona}
                    onChange={(e) => setCustomPersona(e.target.value)}
                    className="w-full p-3 rounded-xl bg-[#1A1A2E] border border-white/15 focus:border-[#8B5CF6] text-xs text-slate-200 leading-relaxed outline-none font-mono"
                  />
                </div>
              </div>
            )}
          </div>

          <form onSubmit={handleGenerate} className="space-y-7">
            {/* [입력 1] 타겟 & 릴스 주제 (필수 텍스트창) */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <label className="block text-sm sm:text-base font-extrabold text-white">
                  타겟 & 릴스 주제{" "}
                  <span className="text-[#F59E0B] font-black">*</span>
                </label>
                <span className="text-[11px] text-slate-400 font-medium">
                  구체적인 동물상·MBTI·사주 특징을 적을수록 타격감이 올라갑니다
                </span>
              </div>
              <input
                type="text"
                required
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="예) 겉은 밝은데 속은 타들어가는 도화살 고양이상 ENFP / 돈복 터지는 강아지상 사주 특징"
                className="w-full px-4 py-3.5 rounded-2xl bg-[#0F0F1A] border border-white/15 focus:border-[#8B5CF6] focus:ring-2 focus:ring-[#8B5CF6]/30 text-sm sm:text-base text-white placeholder:text-slate-500 outline-none transition-all font-medium"
              />
            </div>

            {/* [입력 2] 핵심 팩폭·운세 키워드 (선택 텍스트창) */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <label className="block text-sm sm:text-base font-extrabold text-white">
                  핵심 팩폭·운세 키워드{" "}
                  <span className="text-xs font-semibold text-slate-400">
                    (선택)
                  </span>
                </label>
                <span className="text-[11px] text-slate-400 font-medium">
                  쉼표(,)로 구분해 대본에 녹여낼 킬링 단어를 넣어주세요
                </span>
              </div>
              <input
                type="text"
                value={keywords}
                onChange={(e) => setKeywords(e.target.value)}
                placeholder="예) 내년 봄 대운, 눈꼬리 도화 기운 87%, 밤마다 찾아오는 공허함, 상견례 프리패스"
                className="w-full px-4 py-3.5 rounded-2xl bg-[#0F0F1A] border border-white/15 focus:border-[#F59E0B] focus:ring-2 focus:ring-[#F59E0B]/25 text-sm sm:text-base text-white placeholder:text-slate-500 outline-none transition-all font-medium"
              />
            </div>

            {/* [선택 3] 콘텐츠 카테고리 (단일 선택 알약 버튼) */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="block text-sm sm:text-base font-extrabold text-white">
                  콘텐츠 카테고리{" "}
                  <span className="text-xs font-semibold text-[#c4b5fd]">
                    (단일 선택 · 클릭 시 전략 프롬프트 자동 반영)
                  </span>
                </label>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {CATEGORIES.map((cat) => {
                  const isSelected = selectedCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`px-4 py-2.5 rounded-full text-xs sm:text-sm font-extrabold transition-all min-h-[44px] flex items-center gap-1.5 ${
                        isSelected
                          ? "bg-[#8B5CF6] text-white border-2 border-[#c4b5fd] shadow-[0_0_20px_rgba(139,92,246,0.5)] scale-[1.02]"
                          : "bg-[#0F0F1A] text-slate-300 border border-white/15 hover:border-[#8B5CF6]/50 hover:text-white"
                      }`}
                    >
                      <span>{cat.label}</span>
                    </button>
                  );
                })}
              </div>
              {/* 선택된 카테고리의 자동 전략 프롬프트 안내 박스 */}
              <div className="px-4 py-3 rounded-2xl bg-[#0F0F1A]/80 border border-[#8B5CF6]/30 flex items-start gap-2.5 text-xs text-slate-300">
                <Sparkles className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-[#F59E0B] mr-1.5">
                    [자동 반영 전략]
                  </span>
                  {activeCategoryObj.strategyPreview}
                </div>
              </div>
            </div>

            {/* [선택 4] 도발 수위 (팩폭 강도 - 기본값 '매운맛 🌶️' 및 강렬한 붉은색/보라색 하이라이트) */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="block text-sm sm:text-base font-extrabold text-white">
                  도발 수위 (팩폭 강도){" "}
                  <span className="text-xs font-semibold text-rose-400">
                    (기본값: 매운맛 🌶️)
                  </span>
                </label>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {SPICE_LEVELS.map((spice) => {
                  const isSelected = selectedSpice === spice.id;
                  const isSpicyBtn = spice.id.includes("매운맛");
                  return (
                    <button
                      key={spice.id}
                      type="button"
                      onClick={() => setSelectedSpice(spice.id)}
                      className={`p-3.5 rounded-2xl text-left transition-all min-h-[56px] flex flex-col justify-between border ${
                        isSelected && isSpicyBtn
                          ? "bg-gradient-to-r from-rose-600/90 via-red-600/85 to-[#8B5CF6]/90 text-white border-rose-400 shadow-[0_0_25px_rgba(225,29,72,0.55)] ring-2 ring-rose-400/50 scale-[1.01]"
                          : isSelected
                          ? "bg-[#8B5CF6] text-white border-[#c4b5fd] shadow-[0_0_20px_rgba(139,92,246,0.45)]"
                          : "bg-[#0F0F1A] text-slate-300 border-white/15 hover:border-rose-500/50 hover:text-white"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs sm:text-sm font-black">
                          {spice.label}
                        </span>
                        {isSelected && (
                          <span className="px-2 py-0.5 rounded-full bg-black/30 text-[10px] font-extrabold text-amber-300">
                            ON
                          </span>
                        )}
                      </div>
                      <span
                        className={`text-[11px] mt-1.5 leading-snug ${
                          isSelected ? "text-white/90" : "text-slate-400"
                        }`}
                      >
                        {spice.shortDesc}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* [선택 5] 참고 스타일 (다중 선택 가능한 알약 버튼) */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="block text-sm sm:text-base font-extrabold text-white">
                  참고 스타일{" "}
                  <span className="text-xs font-semibold text-slate-400">
                    (다중 선택 가능 · 미선택 시 AI가 최적 조합 자동 배합)
                  </span>
                </label>
                {selectedStyles.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setSelectedStyles([])}
                    className="text-xs text-slate-400 hover:text-[#F59E0B] underline"
                  >
                    선택 초기화 ({selectedStyles.length}개 선택됨)
                  </button>
                )}
              </div>
              <div className="flex flex-wrap gap-2">
                {REFERENCE_STYLES.map((styleName) => {
                  const isSelected = selectedStyles.includes(styleName);
                  return (
                    <button
                      key={styleName}
                      type="button"
                      onClick={() => handleToggleStyle(styleName)}
                      className={`px-3.5 py-2 rounded-full text-xs sm:text-sm font-bold transition-all min-h-[42px] flex items-center gap-1.5 ${
                        isSelected
                          ? "bg-[#F59E0B]/20 text-[#F59E0B] border-2 border-[#F59E0B] shadow-[0_0_15px_rgba(245,158,11,0.3)]"
                          : "bg-[#0F0F1A] text-slate-300 border border-white/15 hover:border-[#F59E0B]/50 hover:text-white"
                      }`}
                    >
                      <span>{styleName}</span>
                      {isSelected && <Check className="w-3.5 h-3.5 shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* ==================== 3. 액션 버튼 (CTA) ==================== */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-[#8B5CF6] via-[#a855f7] to-[#F59E0B] hover:opacity-95 disabled:opacity-60 text-white font-black text-base sm:text-lg shadow-[0_10px_35px_rgba(139,92,246,0.45)] transition-all flex items-center justify-center gap-2.5 cursor-pointer min-h-[60px]"
              >
                {isLoading ? (
                  <>
                    <div className="w-5 h-5 rounded-full border-3 border-white border-t-transparent animate-spin shrink-0" />
                    <span className="text-sm sm:text-base">
                      15개의 후보 중 가장 스크롤 정지율이 높은 상위 5개를 선별 중입니다...
                    </span>
                  </>
                ) : (
                  <>
                    <span>훅 & 숏폼 시나리오 생성하기 ✨</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </section>

        {/* ==================== 4. 로딩 중 스켈레톤 안내 ==================== */}
        {isLoading && (
          <section className="rounded-3xl bg-[#1A1A2E] border border-[#8B5CF6]/40 p-6 sm:p-8 text-center space-y-4 animate-pulse">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-[#8B5CF6]/20 border border-[#8B5CF6]/40 text-[#F59E0B]">
              <Filter className="w-6 h-6 animate-bounce" />
            </div>
            <div className="space-y-1.5">
              <h3 className="text-base sm:text-lg font-extrabold text-white">
                15개의 후보 중 가장 스크롤 정지율이 높은 상위 5개를 선별 중입니다...
              </h3>
              <p className="text-xs sm:text-sm text-slate-400">
                평범한 클리셰 문장 10개는 폐기하고, 2030 도파민과 댓글/공유를 터뜨릴 TOP 5 훅과 30초 Vrew/CapCut 편집 시나리오를 조립하고 있습니다.
              </p>
            </div>
          </section>
        )}

        {/* ==================== 5. 생성 결과: 상위 5개 훅 & 30초 시나리오 테이블 ==================== */}
        {result && !isLoading && (
          <section className="space-y-6">
            {/* 결과 요약 배너 */}
            <div className="rounded-3xl bg-gradient-to-r from-[#1A1A2E] via-[#231942] to-[#1A1A2E] border border-[#F59E0B]/40 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#F59E0B]/20 border border-[#F59E0B]/50 text-[#F59E0B] text-xs font-extrabold">
                    15 TO 5 FILTERING COMPLETE
                  </span>
                  <span className="text-xs text-slate-400 font-semibold">
                    엔진: {result.modelUsed}
                  </span>
                </div>
                <h2 className="text-lg sm:text-xl font-black text-white">
                  브레인스토밍 {result.totalBrainstormed}개 중 살아남은 최정예 TOP{" "}
                  {result.selectedCount} 훅 & 30초 대본
                </h2>
                <p className="text-xs sm:text-sm text-slate-300">
                  {result.appliedStrategy}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setExpandedRanks([1, 2, 3, 4, 5])}
                  className="px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-bold text-slate-200"
                >
                  모두 펼치기
                </button>
                <button
                  type="button"
                  onClick={() => setExpandedRanks([])}
                  className="px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-bold text-slate-400"
                >
                  모두 접기
                </button>
              </div>
            </div>

            {/* TOP 5 훅 아코디언 카드 리스트 */}
            <div className="space-y-4">
              {result.topHooks.map((item) => {
                const isExpanded = expandedRanks.includes(item.rank);
                const isCopiedFull = copiedId === `full-${item.rank}`;
                const isCopiedTts = copiedId === `tts-${item.rank}`;

                return (
                  <div
                    key={item.rank}
                    className={`rounded-3xl bg-[#1A1A2E] border transition-all overflow-hidden ${
                      isExpanded
                        ? "border-[#8B5CF6] shadow-[0_12px_40px_rgba(139,92,246,0.25)]"
                        : "border-white/10 hover:border-[#8B5CF6]/50"
                    }`}
                  >
                    {/* 카드 상단 헤더 (클릭 시 아코디언 토글) */}
                    <div
                      role="button"
                      tabIndex={0}
                      onClick={() => handleToggleAccordion(item.rank)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          handleToggleAccordion(item.rank);
                        }
                      }}
                      className="p-5 sm:p-6 cursor-pointer select-none space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`px-3 py-1 rounded-xl text-xs font-black ${
                              item.rank === 1
                                ? "bg-gradient-to-r from-[#F59E0B] to-amber-500 text-[#0F0F1A]"
                                : "bg-[#8B5CF6]/25 border border-[#8B5CF6]/50 text-[#c4b5fd]"
                            }`}
                          >
                            TOP #{item.rank}
                          </span>
                          <span className="px-2.5 py-1 rounded-lg bg-[#0F0F1A] border border-white/10 text-xs font-bold text-slate-300">
                            {item.styleBadge}
                          </span>
                          <span className="px-2.5 py-1 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-xs font-extrabold text-emerald-300">
                            ⚡ 예상 스크롤 정지율 {item.stopRateScore}
                          </span>
                        </div>

                        {/* 우측 상단: [대본 복사하기 📋] 원클릭 버튼 */}
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={(e) => handleCopyNarrationOnly(item, e)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#0F0F1A] hover:bg-white/10 border border-white/15 text-xs font-bold text-slate-300 transition-colors"
                            title="Vrew / AI 보이스용 내레이션 대사만 복사"
                          >
                            {isCopiedTts ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-emerald-400" />
                                <span className="text-emerald-300">대사 복사됨</span>
                              </>
                            ) : (
                              <>
                                <Mic className="w-3.5 h-3.5 text-[#F59E0B]" />
                                <span className="hidden md:inline">Vrew 대사만</span>
                              </>
                            )}
                          </button>

                          <button
                            type="button"
                            onClick={(e) => handleCopyFullScript(item, e)}
                            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#F59E0B] text-white text-xs font-black shadow-sm hover:opacity-95 transition-all"
                          >
                            {isCopiedFull ? (
                              <>
                                <Check className="w-3.5 h-3.5" />
                                <span>복사 완료!</span>
                              </>
                            ) : (
                              <>
                                <span>대본 복사하기 📋</span>
                              </>
                            )}
                          </button>

                          <div className="w-8 h-8 rounded-lg bg-[#0F0F1A] border border-white/10 flex items-center justify-center text-slate-300">
                            {isExpanded ? (
                              <ChevronUp className="w-4 h-4" />
                            ) : (
                              <ChevronDown className="w-4 h-4" />
                            )}
                          </div>
                        </div>
                      </div>

                      {/* 첫 3초 훅 메인 문구 */}
                      <div className="text-base sm:text-xl font-black text-white leading-snug pt-1">
                        {item.hookText}
                      </div>

                      {/* 선정 이유 요약 */}
                      <div className="flex items-center justify-between text-xs text-slate-400 pt-1">
                        <span>🎯 {item.selectionReason}</span>
                        <span className="text-[#F59E0B] font-bold shrink-0 ml-2">
                          {isExpanded ? "시나리오 접기 ▲" : "30초 상세 시나리오 펼치기 ▼"}
                        </span>
                      </div>
                    </div>

                    {/* 아코디언 본문: 30초 상세 시나리오 테이블 */}
                    {isExpanded && (
                      <div className="px-5 sm:px-6 pb-6 pt-2 border-t border-white/10 bg-[#0F0F1A]/60 space-y-5">
                        <div className="flex items-center justify-between pt-2">
                          <div className="flex items-center gap-2 text-xs sm:text-sm font-extrabold text-[#F59E0B]">
                            <Film className="w-4 h-4" />
                            <span>
                              30초 촬영/편집 상세 시나리오 테이블 (Vrew · CapCut 직결용)
                            </span>
                          </div>
                          <span className="text-[11px] text-slate-400">
                            총 5구간 · 30초 쇼츠/릴스 표준 호흡
                          </span>
                        </div>

                        {/* 데스크톱 & 모바일 반응형 시나리오 테이블 */}
                        <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#0F0F1A]">
                          <table className="w-full text-left border-collapse min-w-[720px]">
                            <thead>
                              <tr className="bg-[#1A1A2E] border-b border-white/10 text-[11px] sm:text-xs font-extrabold text-[#c4b5fd] uppercase">
                                <th className="py-3 px-3.5 w-[15%]">구간별 시간</th>
                                <th className="py-3 px-3.5 w-[22%]">
                                  화면 연출 & AI 스캔 이펙트
                                </th>
                                <th className="py-3 px-3.5 w-[28%] text-[#F59E0B]">
                                  내레이션 대사 (Vrew/TTS)
                                </th>
                                <th className="py-3 px-3.5 w-[20%]">
                                  자막 & 효과음 (SFX)
                                </th>
                                <th className="py-3 px-3.5 w-[15%]">
                                  프로필 링크 유도 CTA
                                </th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-white/10 text-xs sm:text-sm">
                              {item.scenarioTable.map((row, idx) => (
                                <tr
                                  key={idx}
                                  className="hover:bg-white/[0.02] transition-colors align-top"
                                >
                                  <td className="py-3.5 px-3.5 font-extrabold text-[#F59E0B] whitespace-pre-line text-xs">
                                    {row.timeRange}
                                  </td>
                                  <td className="py-3.5 px-3.5 text-slate-300 leading-relaxed text-xs">
                                    {row.visualEffect}
                                  </td>
                                  <td className="py-3.5 px-3.5 font-bold text-white leading-relaxed bg-[#8B5CF6]/5">
                                    &ldquo;{row.narration}&rdquo;
                                  </td>
                                  <td className="py-3.5 px-3.5 text-slate-300 leading-relaxed text-xs">
                                    {row.subtitleAndSfx}
                                  </td>
                                  <td className="py-3.5 px-3.5 text-emerald-300 font-semibold leading-relaxed text-xs">
                                    {row.ctaPoint}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>

                        {/* 하단: 릴스 업로드용 캡션 & 프로필 링크 CTA */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                          <div className="p-4 rounded-2xl bg-[#1A1A2E] border border-white/10 space-y-1.5">
                            <span className="text-[11px] font-extrabold text-[#c4b5fd] uppercase">
                              📱 릴스/쇼츠 본문 캡션 & 해시태그
                            </span>
                            <p className="text-xs text-slate-200 leading-relaxed">
                              {item.viralCaption}
                            </p>
                          </div>
                          <div className="p-4 rounded-2xl bg-[#1A1A2E] border border-[#F59E0B]/30 space-y-1.5">
                            <span className="text-[11px] font-extrabold text-[#F59E0B] uppercase">
                              🔗 고정 댓글 & 프로필 링크 유도 CTA
                            </span>
                            <p className="text-xs text-white font-bold leading-relaxed">
                              {item.profileCta}
                            </p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* 하위 10개 탈락 후보 확인 토글 (15-to-5 필터링 검증용) */}
            {result.discardedHooks && result.discardedHooks.length > 0 && (
              <div className="rounded-3xl bg-[#1A1A2E]/70 border border-white/10 overflow-hidden">
                <button
                  type="button"
                  onClick={() => setShowDiscarded((prev) => !prev)}
                  className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
                >
                  <div className="flex items-center gap-2.5">
                    <Flame className="w-4 h-4 text-rose-400" />
                    <span className="text-xs sm:text-sm font-bold text-slate-300">
                      AI가 내부 브레인스토밍 후 스스로 버린 하위 10개 탈락 훅 로그 보기 (15-to-5 필터링 근거)
                    </span>
                  </div>
                  <span className="text-xs text-slate-400 font-bold">
                    {showDiscarded ? "닫기 ▲" : "열기 ▼"}
                  </span>
                </button>
                {showDiscarded && (
                  <div className="px-6 pb-5 pt-2 border-t border-white/10 space-y-2">
                    {result.discardedHooks.map((discarded, index) => (
                      <div
                        key={index}
                        className="text-xs text-slate-400 py-1.5 px-3 rounded-xl bg-[#0F0F1A]/70 border border-white/5"
                      >
                        {discarded}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* 사관M 스튜디오 연결 배너 */}
            <div className="rounded-3xl bg-gradient-to-r from-[#8B5CF6]/20 via-[#1A1A2E] to-[#F59E0B]/20 border border-[#8B5CF6]/40 p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="text-xs font-extrabold text-[#F59E0B]">
                  릴스 프로필 링크 랜딩지 연결 완료
                </span>
                <h3 className="text-sm sm:text-base font-black text-white">
                  생성된 대본 속 &lsquo;프로필 링크&rsquo;로 유입된 2030 유저들이 도착할 사관M 스튜디오
                </h3>
                <p className="text-xs text-slate-300">
                  릴스에 넣을 결과 카드 캡처 이미지나 동물상×MBTI 도감 화면이 필요하시다면 바로 스튜디오에서 캡처하세요!
                </p>
              </div>
              <Link
                href="/persona"
                className="shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#F59E0B] text-[#0F0F1A] font-black text-xs sm:text-sm hover:opacity-95 transition-all"
              >
                <span>사관M 스튜디오 열기</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </section>
        )}
          </>
        )}
      </main>
    </div>
  );
}
