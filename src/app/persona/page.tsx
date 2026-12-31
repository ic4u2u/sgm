"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Sparkles,
  Camera,
  Upload,
  UserCheck,
  HeartHandshake,
  Share2,
  Compass,
  Flame,
  Crown,
  CheckCircle2,
  RefreshCw,
  ArrowRight,
  ShieldCheck,
  Palette,
  Star,
  Zap,
  FileText,
  Sliders,
} from "lucide-react";
import {
  ALL_MBTI_TYPES,
  CoupleChemistryResult,
  FaceFeatureInput,
  MbtiType,
  PersonaTripleAnalysis,
  calculateTripleChemistry,
  runPersonaTripleAnalysis,
} from "@/lib/face-mbti-engine";
import { loadSaasStore, saveSaasStore } from "@/lib/store-data";
import TightDopamineFunnelSection from "@/components/TightDopamineFunnelSection";
import {
  DOPAMINE_PRODUCTS,
  DopamineProductId,
  JOB_STATUS_OPTIONS,
  JobStatusType,
  LOVE_STATUS_OPTIONS,
  LoveStatusType,
} from "@/lib/tight-dopamine-engine";

const PRESET_PROFILES = [
  {
    label: "🔥 청담동 도화 여우상 (ENFP · 병오일주)",
    name: "김민서",
    birthDate: "1998-05-21",
    birthTime: "14:30",
    calendar: "solar" as const,
    gender: "female" as const,
    actualMbti: "ENFP" as MbtiType,
    faceFeatures: {
      faceShape: "oval",
      eyeType: "sparkling_dohwa",
      noseType: "high_straight",
      mouthType: "upward_corners",
      browType: "soft_arch",
    } as FaceFeatureInput,
  },
  {
    label: "❄️ 성수동 시크 고양이상 (INTJ · 경신일주)",
    name: "이도현",
    birthDate: "1996-11-08",
    birthTime: "21:15",
    calendar: "solar" as const,
    gender: "male" as const,
    actualMbti: "INTJ" as MbtiType,
    faceFeatures: {
      faceShape: "slender",
      eyeType: "long_slanted",
      noseType: "high_straight",
      mouthType: "neat_defined",
      browType: "straight_clean",
    } as FaceFeatureInput,
  },
  {
    label: "🐶 한남동 대형견 리트리버 (ENFJ · 갑인일주)",
    name: "박지훈",
    birthDate: "2000-03-14",
    birthTime: "09:40",
    calendar: "solar" as const,
    gender: "male" as const,
    actualMbti: "ENFJ" as MbtiType,
    faceFeatures: {
      faceShape: "round",
      eyeType: "crescent_smile",
      noseType: "round_fleshy",
      mouthType: "upward_corners",
      browType: "bold_dark",
    } as FaceFeatureInput,
  },
];

export default function PersonaStudioPage() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // 입력 폼 상태
  const [name, setName] = useState("김민서");
  const [birthDate, setBirthDate] = useState("1998-05-21");
  const [birthTime, setBirthTime] = useState("14:30");
  const [calendar, setCalendar] = useState<"solar" | "lunar" | "leap">("solar");
  const [gender, setGender] = useState<"female" | "male">("female");
  const [actualMbti, setActualMbti] = useState<MbtiType>("ENFP");

  // 관상 입력 모드 ("photo" | "select")
  const [faceInputMode, setFaceInputMode] = useState<"select" | "photo">("select");
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [photoMimeType, setPhotoMimeType] = useState<string>("image/jpeg");
  const [faceFeatures, setFaceFeatures] = useState<FaceFeatureInput>({
    faceShape: "oval",
    eyeType: "sparkling_dohwa",
    noseType: "high_straight",
    mouthType: "upward_corners",
    browType: "soft_arch",
  });

  // Gemini 모델 선택
  const [selectedModel, setSelectedModel] = useState<"gemini-3-flash-preview" | "gemini-3-pro-preview">(
    "gemini-3-flash-preview"
  );

  // 분석 결과 상태
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<PersonaTripleAnalysis | null>(null);
  const [activeTab, setActiveTab] = useState<"dopamine" | "card" | "mbti" | "face" | "couple">("dopamine");
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // 타이트사주 벤치마킹: 4D 콜드리딩 Context & 도파민 상품 선택 상태
  const [selectedProductId, setSelectedProductId] = useState<DopamineProductId>("solo_escape");
  const [jobStatus, setJobStatus] = useState<JobStatusType>("직장인");
  const [loveStatus, setLoveStatus] = useState<LoveStatusType>("도파민 터지는 썸 타는 중");
  const [emailLead, setEmailLead] = useState<string>("");

  // 썸/커플 궁합 상대방 입력 상태
  const [partnerName, setPartnerName] = useState("최준호");
  const [partnerBirthDate, setPartnerBirthDate] = useState("1996-09-19");
  const [partnerGender, setPartnerGender] = useState<"female" | "male">("male");
  const [partnerMbti, setPartnerMbti] = useState<MbtiType>("INTJ");
  const [partnerAnimal, setPartnerAnimal] = useState("도도하고 시크한 샴 고양이상");
  const [coupleResult, setCoupleResult] = useState<CoupleChemistryResult | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3200);
  };

  // 초기 로드 시 기본 프리셋 분석 결과 즉시 생성
  useEffect(() => {
    const initial = runPersonaTripleAnalysis({
      name: "김민서",
      birthDate: "1998-05-21",
      birthTime: "14:30",
      calendar: "solar",
      gender: "female",
      actualMbti: "ENFP",
      faceFeatures: {
        faceShape: "oval",
        eyeType: "sparkling_dohwa",
        noseType: "high_straight",
        mouthType: "upward_corners",
        browType: "soft_arch",
      },
      hasPhoto: false,
    });
    initial.aiDeepNarrative = `### 1. 🔥 본캐(사주 ${initial.innateMbti.type}) vs 부캐(현실 ${initial.mbtiGap.actualMbti}) 팩폭 해부
**"${initial.mbtiGap.gapTitle}"**
김민서님은 모임이나 직장에서는 **${initial.mbtiGap.actualMbti}** 특유의 밝은 에너지와 센스로 분위기를 이끌지만, 사주 원국(**${initial.sajuSummary.dayPillar}일주**)을 깊이 들여다보면 내면에는 **${initial.innateMbti.type}(${initial.innateMbti.nickname})**의 기질이 단단히 자리 잡고 있습니다.

### 2. ${initial.faceReading.animalEmoji} 관상(${initial.faceReading.animalType})과 사주 원국의 치명적 시너지
얼굴에 흐르는 **${initial.faceReading.animalType}**의 도화력과 사주의 **${initial.sajuSummary.dayMasterName}** 에너지가 결합되어 첫인상부터 강한 호기심을 유발합니다. 중정(코·눈매)의 기세가 좋아 20대 후반~30대에 본인의 매력과 실력으로 큰 자산을 모을 관상입니다.

### 3. 💘 2030 연애·플러팅 필승 전략
겉으로는 다정하고 활발해 보여도 내 사람에게는 은근한 완벽주의와 깊은 진심을 바라는 스타일입니다. 나의 부족한 오행인 **${initial.sajuSummary.yongsin}** 기운을 채워주는 차분하면서도 유머 코드가 맞는 파트너와 만날 때 시너지가 폭발합니다.`;

    setResult(initial);
    setCoupleResult(
      calculateTripleChemistry(initial, {
        name: "최준호",
        birthDate: "1996-09-19",
        gender: "male",
        mbti: "INTJ",
        animalType: "도도하고 시크한 샴 고양이상",
      })
    );
  }, []);

  // 사진 업로드 핸들러
  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPhotoMimeType(file.type || "image/jpeg");
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setPhotoPreview(reader.result);
        setFaceInputMode("photo");
        showToast("📸 얼굴 사진이 로드되었습니다! Gemini 3 Vision 관상 스캔 준비 완료");
      }
    };
    reader.readAsDataURL(file);
  };

  // 프리셋 적용 핸들러
  const applyPreset = (preset: (typeof PRESET_PROFILES)[number]) => {
    setName(preset.name);
    setBirthDate(preset.birthDate);
    setBirthTime(preset.birthTime);
    setCalendar(preset.calendar);
    setGender(preset.gender);
    setActualMbti(preset.actualMbti);
    setFaceFeatures(preset.faceFeatures);
    const nextRes = runPersonaTripleAnalysis({
      name: preset.name,
      birthDate: preset.birthDate,
      birthTime: preset.birthTime,
      calendar: preset.calendar,
      gender: preset.gender,
      actualMbti: preset.actualMbti,
      faceFeatures: preset.faceFeatures,
      hasPhoto: Boolean(photoPreview),
    });
    setResult(nextRes);
    setCoupleResult(
      calculateTripleChemistry(nextRes, {
        name: partnerName,
        birthDate: partnerBirthDate,
        gender: partnerGender,
        mbti: partnerMbti,
        animalType: partnerAnimal,
      })
    );
    showToast(`✨ [${preset.name}님] 사주 × 관상 × MBTI 프리셋이 즉시 반영되었습니다!`);
  };

  // Gemini 3 API 통합 실행 핸들러
  const handleRunAnalysis = async () => {
    setLoading(true);
    try {
      const store = loadSaasStore();
      const res = await fetch("/api/ai/persona-analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          birthDate,
          birthTime,
          calendar,
          gender,
          actualMbti,
          faceFeatures,
          imageBase64: faceInputMode === "photo" ? photoPreview : undefined,
          imageMimeType: photoMimeType,
          model: selectedModel,
          apiKey: store.merchant.geminiApiKey || undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "분석 실패");

      setResult(data.analysis);
      setCoupleResult(
        calculateTripleChemistry(data.analysis, {
          name: partnerName,
          birthDate: partnerBirthDate,
          gender: partnerGender,
          mbti: partnerMbti,
          animalType: partnerAnimal,
        })
      );
      showToast("🔮 사주 × 관상 × MBTI 트리플 AI 분석이 완료되었습니다!");
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "분석 중 오류가 발생했습니다.";
      showToast(`⚠️ ${msg}`);
    } finally {
      setLoading(false);
    }
  };

  // 커플 궁합 재계산
  const handleRunCouple = () => {
    if (!result) return;
    const chem = calculateTripleChemistry(result, {
      name: partnerName,
      birthDate: partnerBirthDate,
      gender: partnerGender,
      mbti: partnerMbti,
      animalType: partnerAnimal,
    });
    setCoupleResult(chem);
    showToast(`💘 ${result.profile.name}님 × ${partnerName}님 트리플 궁합 분석 완료!`);
  };

  // 대시보드 CRM 및 2030 프리미엄 리포트로 저장 후 열람
  const handleExportToReport = () => {
    if (!result) return;
    const store = loadSaasStore();
    const newReportId = `rep-persona-${Date.now()}`;

    const newReport = {
      id: newReportId,
      customerId: `cust-${Date.now()}`,
      customerName: result.profile.name,
      birthDate: result.profile.birthDate,
      birthTime: result.profile.birthTime,
      calendar: result.profile.calendar,
      gender: result.profile.gender,
      raw: result.manseRaw,
      productId: "prod-persona-2030",
      productName: "2030 사주 × 관상 × MBTI 트리플 페르소나 분석서",
      productCategory: "persona2030",
      coverTheme: "oriental-gold" as const,
      modelUsed: selectedModel,
      status: "COMPLETED" as const,
      chapters: [
        {
          chapterNumber: 1,
          title: `제1장. 사주 본캐(${result.innateMbti.type}) vs 현실 부캐(${result.mbtiGap.actualMbti}) 심층 해부`,
          subtitle: "타고난 만세력 기질과 사회적 페르소나 갭 분석",
          content: `${result.mbtiGap.gapTitle}\n\n${result.mbtiGap.gapSummary}\n\n• 사회적 페르소나(부캐): ${result.mbtiGap.socialMask}\n• 타고난 사주 원국(본캐): ${result.mbtiGap.hiddenCore}\n• 시너지 전략: ${result.mbtiGap.synergyTip}`,
        },
        {
          chapterNumber: 2,
          title: `제2장. AI 관상(${result.faceReading.animalType}) 및 삼정·오관 정밀 감정`,
          subtitle: "동물상 아키타입과 초년·중년·말년 운세 밸런스",
          content: `${result.faceReading.auraTitle}\n\n• 종합 관상 점수: ${result.faceReading.overallScore}점 (도화력 ${result.faceReading.charmIndex}점 / 재물창고 ${result.faceReading.wealthIndex}점 / 커리어 ${result.faceReading.careerIndex}점)\n• 초년운(상정 ${result.faceReading.samjeong.upper.ratio}%): ${result.faceReading.samjeong.upper.desc}\n• 중년운(중정 ${result.faceReading.samjeong.middle.ratio}%): ${result.faceReading.samjeong.middle.desc}\n• 말년운(하정 ${result.faceReading.samjeong.lower.ratio}%): ${result.faceReading.samjeong.lower.desc}\n\n${result.faceReading.sajuFaceSynergy}`,
        },
        {
          chapterNumber: 3,
          title: `제3장. 용신(${result.sajuSummary.yongsin}) 기반 2030 퍼스널 컬러 & 개운 스타일링`,
          subtitle: "부족한 오행을 채워주는 뷰티·패션·행운 아이템",
          content: `• 행운의 퍼스널 컬러: ${result.faceReading.luckyStyling.personalColor}\n• 개운 메이크업 & 그루밍: ${result.faceReading.luckyStyling.makeupOrGrooming}\n• 추천 패션 무드: ${result.faceReading.luckyStyling.fashionMood}\n• 몸에 지니면 좋은 행운 아이템: ${result.faceReading.luckyStyling.luckyItem}`,
        },
        {
          chapterNumber: 4,
          title: `제4장. Gemini 3 종합 사주 × 관상 × MBTI 스토리텔링`,
          subtitle: "2030 운명 캐릭터 총평 및 핵심 개운 가이드",
          content: result.aiDeepNarrative || result.viralCard.oneLiner,
        },
      ],
      counselorComment: `${result.profile.name}님의 사주 본캐(${result.innateMbti.type}), 현실 부캐(${result.mbtiGap.actualMbti}), 그리고 관상(${result.faceReading.animalType})의 조화를 바탕으로 맞춤형 개운 솔루션을 담았습니다.`,
      createdAt: new Date().toISOString(),
    };

    store.reports.unshift(newReport);
    saveSaasStore(store);
    router.push(`/report/${newReportId}`);
  };

  // 바이럴 카드 텍스트 복사
  const handleCopyViralCard = () => {
    if (!result) return;
    const text = `🔮 [사주랩 2030 사주×관상×MBTI 캐릭터 도감]
👤 주인공: ${result.profile.name}님 (${result.sajuSummary.dayPillar}일주)
🧬 현실 부캐: ${result.mbtiGap.actualMbti} ↔ 사주 본캐: ${result.innateMbti.type} (싱크로율 ${result.mbtiGap.syncRate}%)
${result.faceReading.animalEmoji} 관상 캐릭터: ${result.faceReading.animalType} (도화지수 ${result.faceReading.charmIndex}점 / 재물지수 ${result.faceReading.wealthIndex}점)
✨ 한줄 팩폭: "${result.viralCard.oneLiner}"
${result.viralCard.hashtags.join(" ")}`;
    navigator.clipboard.writeText(text);
    showToast("📋 인스타/카톡 공유용 캐릭터 카드 요약이 복사되었습니다!");
  };

  return (
    <div className="min-h-screen bg-[#070913] text-slate-100 selection:bg-fuchsia-500 selection:text-white pb-24">
      {/* 상단 글로벌 네비게이션 */}
      <header className="sticky top-0 z-40 backdrop-blur-xl bg-[#070913]/85 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/persona" className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-fuchsia-600 via-rose-500 to-amber-400 flex items-center justify-center shadow-lg shadow-fuchsia-500/25">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="font-extrabold text-base tracking-tight text-white">
                  SAJULAB <span className="text-fuchsia-400">2030 PERSONA</span>
                </span>
                <span className="hidden sm:inline-block ml-2 text-[11px] px-2 py-0.5 rounded-full bg-fuchsia-500/15 border border-fuchsia-400/30 text-fuchsia-300 font-semibold">
                  사주 × 관상 × MBTI
                </span>
              </div>
            </Link>
          </div>

          <nav className="flex items-center gap-2 sm:gap-3 text-xs font-bold">
            <Link
              href="/atelier"
              className="px-3 py-2 rounded-xl bg-[#C8A97E]/15 hover:bg-[#C8A97E]/25 text-[#E8CFA6] border border-[#C8A97E]/45 transition"
            >
              GYEOL | 결
            </Link>
            <Link
              href="/manse"
              className="px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10 transition"
            >
              정통 만세력
            </Link>
            <Link
              href="/admin/reels-generator"
              className="px-3 py-2 rounded-xl bg-violet-500/20 hover:bg-violet-500/30 text-amber-300 border border-violet-400/40 transition flex items-center gap-1"
            >
              <span>⚡ 릴스/쇼츠 훅 생성기</span>
            </Link>
            <Link
              href="/dashboard"
              className="px-3 py-2 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 border border-amber-400/30 transition"
            >
              파트너 SaaS 대시보드
            </Link>
          </nav>
        </div>
      </header>

      {/* 토스트 알림 */}
      {toastMsg && (
        <div className="fixed bottom-6 right-6 z-50 bg-gradient-to-r from-fuchsia-600 to-rose-600 text-white px-5 py-3 rounded-2xl text-xs font-bold shadow-2xl border border-white/20 animate-bounce">
          {toastMsg}
        </div>
      )}

      {/* 히어로 배너 */}
      <section className="relative overflow-hidden pt-10 pb-8 px-4 sm:px-6">
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[720px] h-[300px] bg-gradient-to-r from-fuchsia-600/25 via-rose-500/20 to-amber-500/20 blur-3xl pointer-events-none" />
        <div className="max-w-5xl mx-auto text-center relative z-10 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/15 text-xs font-semibold text-fuchsia-300">
            <Zap className="w-3.5 h-3.5 text-amber-400" />
            사주랩 정밀 만세력 엔진 × Google Gemini 3 Vision 멀티모달 탑재
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
            내 <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-rose-400 to-fuchsia-400">사주 원국 · 얼굴 관상 · MBTI</span>를
            <br />단 10초 만에 3D 캐릭터로 해부하다
          </h1>
          <p className="text-slate-400 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            태어난 순간의 설계도(사주 4주 8자), 현재 얼굴에 흐르는 에너지(AI 관상 동물상·삼정·오관), 그리고 사회적 성향(MBTI)을 교차 분석해 소름 돋는 <b>본캐 vs 부캐 도감</b>과 <b>썸/커플 3중 궁합</b>을 완성합니다.
          </p>

          {/* 원클릭 샘플 프리셋 바 */}
          <div className="pt-3 flex flex-wrap items-center justify-center gap-2">
            <span className="text-xs font-bold text-slate-400 mr-1">⚡ 1초 샘플 체험:</span>
            {PRESET_PROFILES.map((preset, idx) => (
              <button
                key={idx}
                onClick={() => applyPreset(preset)}
                className="text-xs font-semibold px-3.5 py-2 rounded-xl bg-white/5 hover:bg-fuchsia-500/20 border border-white/10 hover:border-fuchsia-400/50 text-slate-200 transition cursor-pointer"
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 메인 그리드: 좌측 입력 스튜디오 (5컬럼) + 우측 3D 결과 뷰어 (7컬럼) */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-8 items-start">
        {/* 좌측: 3-Step 입력 패널 */}
        <section className="lg:col-span-5 bg-[#0f1324] rounded-3xl border border-white/10 p-6 sm:p-7 shadow-2xl space-y-6">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div>
              <span className="text-[11px] font-bold text-fuchsia-400 uppercase tracking-wider">
                TRIPLE INPUT STUDIO
              </span>
              <h2 className="text-lg font-extrabold text-white mt-0.5">
                사주 · 관상 · MBTI 정보 입력
              </h2>
            </div>
            <Sliders className="w-5 h-5 text-slate-400" />
          </div>

          {/* STEP 1: 사주 기본 정보 */}
          <div className="space-y-3.5">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-lg bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs font-extrabold flex items-center justify-center">
                1
              </span>
              <h3 className="text-sm font-bold text-white">사주 원국 정보 (사주랩 정밀 절기력)</h3>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-slate-400 mb-1">이름 / 닉네임</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm text-white focus:border-fuchsia-400 focus:outline-none"
                  placeholder="예: 김민서"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">성별</label>
                <div className="grid grid-cols-2 gap-1.5 bg-white/5 p-1 rounded-xl border border-white/10">
                  <button
                    type="button"
                    onClick={() => setGender("female")}
                    className={`py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                      gender === "female"
                        ? "bg-fuchsia-600 text-white"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    여성 (坤命)
                  </button>
                  <button
                    type="button"
                    onClick={() => setGender("male")}
                    className={`py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                      gender === "male"
                        ? "bg-blue-600 text-white"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    남성 (乾命)
                  </button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              <div>
                <label className="block text-xs text-slate-400 mb-1">양력/음력</label>
                <select
                  value={calendar}
                  onChange={(e) => setCalendar(e.target.value as "solar" | "lunar" | "leap")}
                  className="w-full px-3 py-2.5 rounded-xl bg-[#161b30] border border-white/10 text-xs text-white focus:border-fuchsia-400 focus:outline-none"
                >
                  <option value="solar">양력</option>
                  <option value="lunar">음력(평달)</option>
                  <option value="leap">음력(윤달)</option>
                </select>
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">생년월일</label>
                <input
                  type="date"
                  value={birthDate}
                  onChange={(e) => setBirthDate(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-white focus:border-fuchsia-400 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">출생 시간</label>
                <input
                  type="time"
                  value={birthTime}
                  onChange={(e) => setBirthTime(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-white focus:border-fuchsia-400 focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* STEP 2: AI 관상 입력 (셀카 업로드 vs 10초 이목구비 선택) */}
          <div className="space-y-3.5 pt-2 border-t border-white/10">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-lg bg-rose-500/20 border border-rose-400/40 text-rose-300 text-xs font-extrabold flex items-center justify-center">
                  2
                </span>
                <h3 className="text-sm font-bold text-white">AI 관상 스캔 (사진 또는 특징 선택)</h3>
              </div>
              <div className="flex bg-white/5 p-0.5 rounded-lg border border-white/10 text-[11px] font-bold">
                <button
                  type="button"
                  onClick={() => setFaceInputMode("select")}
                  className={`px-2.5 py-1 rounded-md transition cursor-pointer ${
                    faceInputMode === "select" ? "bg-rose-600 text-white" : "text-slate-400"
                  }`}
                >
                  10초 셀프 선택
                </button>
                <button
                  type="button"
                  onClick={() => setFaceInputMode("photo")}
                  className={`px-2.5 py-1 rounded-md transition cursor-pointer ${
                    faceInputMode === "photo" ? "bg-rose-600 text-white" : "text-slate-400"
                  }`}
                >
                  셀카 AI 스캔
                </button>
              </div>
            </div>

            {faceInputMode === "photo" ? (
              <div className="space-y-3">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="hidden"
                />
                <div
                  onClick={() => fileInputRef.current?.click()}
                  className="border-2 border-dashed border-rose-400/40 hover:border-rose-400 rounded-2xl p-5 text-center cursor-pointer bg-rose-500/5 transition"
                >
                  {photoPreview ? (
                    <div className="space-y-2">
                      <img
                        src={photoPreview}
                        alt="관상 스캔 미리보기"
                        className="w-28 h-28 object-cover rounded-2xl mx-auto border-2 border-rose-400 shadow-lg"
                      />
                      <p className="text-xs font-bold text-rose-300">
                        ✓ 사진 스캔 준비 완료 (클릭하여 변경)
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-2 py-2">
                      <Camera className="w-8 h-8 text-rose-400 mx-auto" />
                      <p className="text-xs font-bold text-white">
                        정면 셀카 또는 프로필 사진 업로드
                      </p>
                      <p className="text-[11px] text-slate-400">
                        Google Gemini 3 Vision이 삼정·오관·동물상을 정밀 스캔합니다
                      </p>
                    </div>
                  )}
                </div>
                <div className="flex items-center gap-1.5 text-[11px] text-emerald-400 bg-emerald-500/10 px-3 py-2 rounded-xl border border-emerald-500/20">
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  <span>안심하세요! 사진은 서버에 저장되지 않으며 AI 관상 측정 직후 즉시 메모리에서 파기됩니다.</span>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2.5 text-xs">
                <div>
                  <label className="block text-[11px] text-slate-400 mb-1">얼굴형 (윤곽)</label>
                  <select
                    value={faceFeatures.faceShape}
                    onChange={(e) =>
                      setFaceFeatures({
                        ...faceFeatures,
                        faceShape: e.target.value as FaceFeatureInput["faceShape"],
                      })
                    }
                    className="w-full px-2.5 py-2 rounded-xl bg-[#161b30] border border-white/10 text-white"
                  >
                    <option value="oval">부드러운 계란형</option>
                    <option value="round">동안 둥근형</option>
                    <option value="slender">샤프한 V라인형</option>
                    <option value="heart">사랑스러운 하트형</option>
                    <option value="angular">입체적 골격형</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] text-slate-400 mb-1">눈매 (감찰관)</label>
                  <select
                    value={faceFeatures.eyeType}
                    onChange={(e) =>
                      setFaceFeatures({
                        ...faceFeatures,
                        eyeType: e.target.value as FaceFeatureInput["eyeType"],
                      })
                    }
                    className="w-full px-2.5 py-2 rounded-xl bg-[#161b30] border border-white/10 text-white"
                  >
                    <option value="sparkling_dohwa">촉촉한 도화 눈매</option>
                    <option value="crescent_smile">다정한 반달 눈웃음</option>
                    <option value="long_slanted">시크하고 긴 고양이/봉황눈</option>
                    <option value="clear_big">맑고 큰 사슴 눈망울</option>
                    <option value="deep_calm">깊고 차분한 분위기 눈매</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] text-slate-400 mb-1">코 (재백궁·재물창고)</label>
                  <select
                    value={faceFeatures.noseType}
                    onChange={(e) =>
                      setFaceFeatures({
                        ...faceFeatures,
                        noseType: e.target.value as FaceFeatureInput["noseType"],
                      })
                    }
                    className="w-full px-2.5 py-2 rounded-xl bg-[#161b30] border border-white/10 text-white"
                  >
                    <option value="high_straight">높고 곧은 직선 콧대</option>
                    <option value="round_fleshy">복스러운 콧망울(복코)</option>
                    <option value="neat_compact">단정하고 오밀조밀한 코</option>
                    <option value="noble_aquiline">카리스마 있는 입체코</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] text-slate-400 mb-1">입매 & 눈썹</label>
                  <select
                    value={faceFeatures.mouthType}
                    onChange={(e) =>
                      setFaceFeatures({
                        ...faceFeatures,
                        mouthType: e.target.value as FaceFeatureInput["mouthType"],
                      })
                    }
                    className="w-full px-2.5 py-2 rounded-xl bg-[#161b30] border border-white/10 text-white"
                  >
                    <option value="upward_corners">올라간 호감형 입꼬리</option>
                    <option value="full_lips">매력적인 도톰한 입술</option>
                    <option value="neat_defined">단정하고 또렷한 입매</option>
                    <option value="cherry_small">오밀조밀 앵두 입술</option>
                  </select>
                </div>
              </div>
            )}
          </div>

          {/* STEP 3: 현재 나의 MBTI 16유형 선택 */}
          <div className="space-y-3 pt-2 border-t border-white/10">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-lg bg-fuchsia-500/20 border border-fuchsia-400/40 text-fuchsia-300 text-xs font-extrabold flex items-center justify-center">
                  3
                </span>
                <h3 className="text-sm font-bold text-white">현재 나의 MBTI 선택 (부캐)</h3>
              </div>
              <span className="text-xs font-extrabold text-fuchsia-400">{actualMbti} 선택됨</span>
            </div>

            <div className="grid grid-cols-4 gap-1.5">
              {ALL_MBTI_TYPES.map((mbti) => (
                <button
                  key={mbti}
                  type="button"
                  onClick={() => setActualMbti(mbti)}
                  className={`py-2 rounded-xl text-xs font-extrabold border transition cursor-pointer ${
                    actualMbti === mbti
                      ? "bg-gradient-to-r from-fuchsia-600 to-rose-600 text-white border-fuchsia-300 shadow-md shadow-fuchsia-600/30"
                      : "bg-white/5 text-slate-300 border-white/10 hover:bg-white/10"
                  }`}
                >
                  {mbti}
                </button>
              ))}
            </div>
          </div>

          {/* 4. STEP 4: 콜드리딩 현실 Context (타이트사주 DNA - 직업 · 연애상태 · 이메일 리드) */}
          <div className="space-y-3 pt-2 border-t border-white/10">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-amber-500/20 text-amber-300 text-xs font-black flex items-center justify-center border border-amber-400/30">
                  4
                </span>
                <h2 className="text-sm font-extrabold text-white">
                  콜드리딩 현실 Context (적중률 200% 핵심)
                </h2>
              </div>
              <span className="text-[10px] font-bold text-amber-300 bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-400/25">
                4D 입체 맞춤
              </span>
            </div>

            <div className="space-y-2">
              <label className="block text-[11px] font-bold text-slate-300">
                💼 현재 직업/소속 상태 (사주 × 현실 공간 매칭)
              </label>
              <div className="flex flex-wrap gap-1.5">
                {JOB_STATUS_OPTIONS.map((job) => (
                  <button
                    key={job}
                    type="button"
                    onClick={() => setJobStatus(job)}
                    className={`px-2.5 py-1.5 rounded-xl text-[11px] font-bold border transition cursor-pointer ${
                      jobStatus === job
                        ? "bg-amber-500/25 text-amber-200 border-amber-300 shadow-sm"
                        : "bg-white/5 text-slate-300 border-white/10 hover:bg-white/10"
                    }`}
                  >
                    {job}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-[11px] font-bold text-slate-300">
                💘 현재 연애/감정 상태 (소름 돋는 심리 콜드리딩)
              </label>
              <div className="grid grid-cols-2 gap-1.5">
                {LOVE_STATUS_OPTIONS.map((love) => (
                  <button
                    key={love}
                    type="button"
                    onClick={() => setLoveStatus(love)}
                    className={`px-2.5 py-2 rounded-xl text-[11px] font-bold border text-left transition cursor-pointer ${
                      loveStatus === love
                        ? "bg-gradient-to-r from-fuchsia-600/30 to-rose-600/30 text-fuchsia-200 border-fuchsia-300 shadow-sm"
                        : "bg-white/5 text-slate-300 border-white/10 hover:bg-white/10"
                    }`}
                  >
                    {love}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-300 mb-1">
                📩 시크릿 결과지 발송 이메일 (선택 · 3,000원 쿠폰 자동 연동)
              </label>
              <input
                type="email"
                value={emailLead}
                onChange={(e) => setEmailLead(e.target.value)}
                placeholder="example@kakao.com (미입력 시에도 즉시 열람 가능)"
                className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/15 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-fuchsia-400"
              />
            </div>
          </div>

          {/* Gemini 3 모델 선택 및 실행 버튼 */}
          <div className="space-y-3 pt-2 border-t border-white/10">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-400 font-semibold">AI 감명 엔진 (Google Gemini 최신)</span>
              <select
                value={selectedModel}
                onChange={(e) =>
                  setSelectedModel(
                    e.target.value as "gemini-3-flash-preview" | "gemini-3-pro-preview"
                  )
                }
                className="px-2.5 py-1 rounded-lg bg-[#161b30] border border-white/15 text-amber-300 font-bold text-xs"
              >
                <option value="gemini-3-flash-preview">⚡ gemini-3-flash-preview (초고속)</option>
                <option value="gemini-3-pro-preview">👑 gemini-3-pro-preview (초정밀)</option>
              </select>
            </div>

            <button
              type="button"
              onClick={handleRunAnalysis}
              disabled={loading}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-fuchsia-600 via-rose-500 to-amber-500 hover:opacity-95 text-white font-extrabold text-sm shadow-xl shadow-fuchsia-600/25 flex items-center justify-center gap-2 transition cursor-pointer disabled:opacity-50"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Gemini 3가 사주·관상·MBTI를 융합 분석 중...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>✨ 사주 × 관상 × MBTI 트리플 분석 시작</span>
                </>
              )}
            </button>
          </div>
        </section>

        {/* 우측: 3D 페르소나 결과 대시보드 (7컬럼) */}
        <section className="lg:col-span-7 space-y-6">
          {result && (
            <>
              {/* 상단 5대 결과 탭 (타이트사주 도파민 퍼널 탭 최상단 탑재) */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 bg-[#0f1324] p-2 rounded-2xl border border-white/10">
                <button
                  type="button"
                  onClick={() => setActiveTab("dopamine")}
                  className={`col-span-2 sm:col-span-1 py-2.5 px-2.5 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 transition cursor-pointer ${
                    activeTab === "dopamine"
                      ? "bg-gradient-to-r from-fuchsia-600 via-rose-500 to-amber-500 text-white shadow-lg shadow-fuchsia-600/25"
                      : "text-amber-300 hover:text-white bg-amber-500/10 border border-amber-400/20"
                  }`}
                >
                  <Flame className="w-4 h-4 shrink-0" />
                  <span>도파민 티저 (?월)</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("card")}
                  className={`py-2.5 px-3 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 transition cursor-pointer ${
                    activeTab === "card"
                      ? "bg-gradient-to-r from-fuchsia-600 to-rose-600 text-white shadow-lg"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  <Crown className="w-4 h-4 shrink-0" />
                  <span>운명 캐릭터 카드</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("mbti")}
                  className={`py-2.5 px-3 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 transition cursor-pointer ${
                    activeTab === "mbti"
                      ? "bg-gradient-to-r from-fuchsia-600 to-rose-600 text-white shadow-lg"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  <UserCheck className="w-4 h-4 shrink-0" />
                  <span>본캐 vs 부캐 MBTI</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("face")}
                  className={`py-2.5 px-3 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 transition cursor-pointer ${
                    activeTab === "face"
                      ? "bg-gradient-to-r from-fuchsia-600 to-rose-600 text-white shadow-lg"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  <Camera className="w-4 h-4 shrink-0" />
                  <span>AI 관상 & 개운뷰티</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("couple")}
                  className={`py-2.5 px-3 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 transition cursor-pointer ${
                    activeTab === "couple"
                      ? "bg-gradient-to-r from-fuchsia-600 to-rose-600 text-white shadow-lg"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  <HeartHandshake className="w-4 h-4 shrink-0" />
                  <span>썸/커플 3중 궁합</span>
                </button>
              </div>

              {/* TAB 0: 타이트사주 DNA 벤치마킹 — 6단계 도파민 웹툰 티저 & ?월 블러 잠금 퍼널 */}
              {activeTab === "dopamine" && (
                <TightDopamineFunnelSection
                  analysis={result}
                  selectedProductId={selectedProductId}
                  onSelectProductId={setSelectedProductId}
                  jobStatus={jobStatus}
                  loveStatus={loveStatus}
                  emailLead={emailLead}
                  onShowToast={showToast}
                />
              )}

              {/* TAB 1: 운명 캐릭터 카드 (바이럴 공유용) */}
              {activeTab === "card" && (
                <div className="space-y-6">
                  {/* 인스타 스토리풍 캐릭터 카드 */}
                  <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#1b1136] via-[#131836] to-[#2a1225] border border-fuchsia-400/30 p-6 sm:p-8 shadow-2xl space-y-6">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
                      <div className="flex items-center gap-2">
                        <span className="text-3xl">{result.faceReading.animalEmoji}</span>
                        <div>
                          <span className="text-[11px] font-extrabold text-amber-300 tracking-wider uppercase">
                            2030 DESTINY CHARACTER CARD
                          </span>
                          <h3 className="text-xl font-black text-white">
                            {result.profile.name}님의 3D 운명 도감
                          </h3>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={handleCopyViralCard}
                          className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold text-white flex items-center gap-1.5 border border-white/15 cursor-pointer"
                        >
                          <Share2 className="w-3.5 h-3.5 text-fuchsia-300" />
                          <span>카톡/인스타 공유 복사</span>
                        </button>
                        <button
                          type="button"
                          onClick={handleExportToReport}
                          className="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-xs font-extrabold text-slate-950 flex items-center gap-1.5 cursor-pointer"
                        >
                          <FileText className="w-3.5 h-3.5" />
                          <span>전체 감정서 PDF 보기</span>
                        </button>
                      </div>
                    </div>

                    {/* 핵심 헤드라인 */}
                    <div className="bg-black/30 rounded-2xl p-5 border border-white/10 space-y-2">
                      <div className="inline-block px-3 py-1 rounded-full bg-rose-500/20 border border-rose-400/30 text-rose-300 text-xs font-extrabold">
                        {result.faceReading.animalType} × {result.sajuSummary.dayPillar}일주
                      </div>
                      <h4 className="text-xl sm:text-2xl font-black text-white leading-snug">
                        “{result.viralCard.characterTitle}”
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                        {result.viralCard.oneLiner}
                      </p>
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {result.viralCard.hashtags.map((tag, i) => (
                          <span
                            key={i}
                            className="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-fuchsia-500/15 text-fuchsia-300 border border-fuchsia-400/25"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* 3대 핵심 축 요약 배지 */}
                    <div className="grid sm:grid-cols-3 gap-3">
                      <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
                        <span className="text-[11px] text-amber-300 font-bold">① 선천 사주 원국</span>
                        <p className="text-base font-extrabold text-white mt-1">
                          {result.sajuSummary.dayMasterName}
                        </p>
                        <p className="text-xs text-slate-400 mt-1">
                          용신: <b className="text-amber-300">{result.sajuSummary.yongsin}</b> · 신강약:{" "}
                          {result.sajuSummary.strength}
                        </p>
                      </div>
                      <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
                        <span className="text-[11px] text-rose-300 font-bold">② AI 관상 아우라</span>
                        <p className="text-base font-extrabold text-white mt-1">
                          {result.faceReading.animalEmoji} {result.faceReading.animalType}
                        </p>
                        <p className="text-xs text-slate-400 mt-1">
                          도화력 <b className="text-rose-300">{result.faceReading.charmIndex}점</b> · 재물운{" "}
                          <b className="text-amber-300">{result.faceReading.wealthIndex}점</b>
                        </p>
                      </div>
                      <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
                        <span className="text-[11px] text-fuchsia-300 font-bold">③ 본캐 vs 부캐 MBTI</span>
                        <p className="text-base font-extrabold text-white mt-1">
                          부캐 {result.mbtiGap.actualMbti} ↔ 본캐 {result.innateMbti.type}
                        </p>
                        <p className="text-xs text-slate-400 mt-1">
                          사주×MBTI 싱크로율{" "}
                          <b className="text-fuchsia-300">{result.mbtiGap.syncRate}%</b>
                        </p>
                      </div>
                    </div>

                    {/* 6대 능력치 스탯 게이지 */}
                    <div className="space-y-3">
                      <h5 className="text-xs font-extrabold text-slate-300 uppercase tracking-wider">
                        📊 사주 × 관상 × MBTI 6대 능력치 스탯
                      </h5>
                      <div className="grid sm:grid-cols-2 gap-3">
                        {[
                          {
                            label: "💘 연애·도화 흡입력",
                            score: result.viralCard.radarScores.loveAppeal,
                            color: "from-rose-500 to-pink-500",
                          },
                          {
                            label: "💰 재물·현금 창고력",
                            score: result.viralCard.radarScores.moneyMagnet,
                            color: "from-amber-400 to-orange-500",
                          },
                          {
                            label: "🚀 커리어 추진력",
                            score: result.viralCard.radarScores.careerDrive,
                            color: "from-blue-500 to-indigo-500",
                          },
                          {
                            label: "🛡️ 멘탈 회복탄력성",
                            score: result.viralCard.radarScores.mentalPower,
                            color: "from-emerald-400 to-teal-500",
                          },
                          {
                            label: "🔮 눈치·직관 스캐너",
                            score: result.viralCard.radarScores.intuition,
                            color: "from-fuchsia-500 to-purple-600",
                          },
                          {
                            label: "🌟 인싸력·화제성",
                            score: result.viralCard.radarScores.insiderPower,
                            color: "from-cyan-400 to-blue-500",
                          },
                        ].map((stat, idx) => (
                          <div
                            key={idx}
                            className="bg-black/25 rounded-xl p-3 border border-white/10 space-y-1.5"
                          >
                            <div className="flex justify-between text-xs font-bold">
                              <span>{stat.label}</span>
                              <span className="text-amber-300">{stat.score} / 100</span>
                            </div>
                            <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                              <div
                                className={`h-full rounded-full bg-gradient-to-r ${stat.color}`}
                                style={{ width: `${stat.score}%` }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* 사주랩 정밀 4주 8자 원국 요약 바 */}
                    <div className="bg-black/30 rounded-2xl p-4 border border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs">
                      <div>
                        <span className="text-slate-400 block">사주랩 정밀 4주 8자 원국</span>
                        <strong className="text-sm text-amber-300 font-extrabold">
                          {result.sajuSummary.pillarsText}
                        </strong>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {result.sajuSummary.specialStars.map((star, idx) => (
                          <span
                            key={idx}
                            className="px-2.5 py-1 rounded-lg bg-amber-500/15 border border-amber-400/30 text-amber-200 font-bold"
                          >
                            ✦ {star}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Gemini 3 실시간 스토리텔링 브리핑 */}
                  <div className="bg-[#0f1324] rounded-3xl border border-white/10 p-6 sm:p-8 space-y-4">
                    <div className="flex items-center justify-between border-b border-white/10 pb-3">
                      <div className="flex items-center gap-2">
                        <Sparkles className="w-5 h-5 text-fuchsia-400" />
                        <h3 className="text-base font-extrabold text-white">
                          Google {selectedModel} 하이브리드 심층 팩폭 브리핑
                        </h3>
                      </div>
                      <span className="text-[11px] px-2.5 py-1 rounded-full bg-fuchsia-500/15 text-fuchsia-300 font-bold">
                        실시간 AI 통합 감명
                      </span>
                    </div>
                    <div className="text-sm text-slate-200 leading-relaxed whitespace-pre-line space-y-2">
                      {result.aiDeepNarrative}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: 사주 본캐 vs 현실 MBTI 반전 도감 */}
              {activeTab === "mbti" && (
                <div className="bg-[#0f1324] rounded-3xl border border-white/10 p-6 sm:p-8 space-y-6">
                  <div className="border-b border-white/10 pb-4">
                    <span className="text-xs font-bold text-fuchsia-400">
                      SAJU INNATE MBTI VS REALITY MBTI
                    </span>
                    <h3 className="text-xl font-black text-white mt-1">
                      {result.mbtiGap.gapTitle}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
                      {result.mbtiGap.gapSummary}
                    </p>
                  </div>

                  {/* 본캐 vs 부캐 비교 박스 */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="rounded-2xl p-5 bg-gradient-to-br from-fuchsia-950/60 to-slate-900 border border-fuchsia-400/30 space-y-2">
                      <span className="text-xs font-extrabold text-fuchsia-300">
                        🎭 사회생활 부캐 (현재 MBTI)
                      </span>
                      <div className="text-3xl font-black text-white">
                        {result.mbtiGap.actualMbti}
                      </div>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        {result.mbtiGap.socialMask}
                      </p>
                    </div>

                    <div className="rounded-2xl p-5 bg-gradient-to-br from-amber-950/60 to-slate-900 border border-amber-400/30 space-y-2">
                      <span className="text-xs font-extrabold text-amber-300">
                        🔥 타고난 사주 본캐 (선천 원국 MBTI)
                      </span>
                      <div className="text-3xl font-black text-amber-300">
                        {result.innateMbti.type}{" "}
                        <span className="text-sm font-bold text-slate-300">
                          ({result.innateMbti.nickname})
                        </span>
                      </div>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        {result.mbtiGap.hiddenCore}
                      </p>
                    </div>
                  </div>

                  {/* 사주 오행·십성으로 본 4대 MBTI 축 게이지 */}
                  <div className="space-y-4">
                    <h4 className="text-sm font-extrabold text-white">
                      사주 원국(음양·오행·십성)이 가리키는 선천 성향 수치
                    </h4>
                    {[
                      {
                        left: `E 외향 (${result.innateMbti.axes.eScore}%)`,
                        right: `I 내향 (${100 - result.innateMbti.axes.eScore}%)`,
                        pct: result.innateMbti.axes.eScore,
                        desc: result.innateMbti.axisReasons.ei,
                      },
                      {
                        left: `N 직관 (${result.innateMbti.axes.nScore}%)`,
                        right: `S 감각 (${100 - result.innateMbti.axes.nScore}%)`,
                        pct: result.innateMbti.axes.nScore,
                        desc: result.innateMbti.axisReasons.ns,
                      },
                      {
                        left: `T 사고 (${result.innateMbti.axes.tScore}%)`,
                        right: `F 감정 (${100 - result.innateMbti.axes.tScore}%)`,
                        pct: result.innateMbti.axes.tScore,
                        desc: result.innateMbti.axisReasons.tf,
                      },
                      {
                        left: `J 판단 (${result.innateMbti.axes.jScore}%)`,
                        right: `P 인식 (${100 - result.innateMbti.axes.jScore}%)`,
                        pct: result.innateMbti.axes.jScore,
                        desc: result.innateMbti.axisReasons.jp,
                      },
                    ].map((axis, i) => (
                      <div
                        key={i}
                        className="bg-white/5 rounded-2xl p-4 border border-white/10 space-y-2"
                      >
                        <div className="flex justify-between text-xs font-extrabold">
                          <span className="text-fuchsia-300">{axis.left}</span>
                          <span className="text-amber-300">{axis.right}</span>
                        </div>
                        <div className="w-full h-2.5 rounded-full bg-white/10 overflow-hidden">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-fuchsia-500 to-amber-400"
                            style={{ width: `${axis.pct}%` }}
                          />
                        </div>
                        <p className="text-xs text-slate-300">{axis.desc}</p>
                      </div>
                    ))}
                  </div>

                  <div className="bg-emerald-500/10 border border-emerald-400/30 rounded-2xl p-4 text-xs text-emerald-200 leading-relaxed">
                    <strong className="block text-emerald-300 mb-1">
                      💡 사주 본캐 × 현실 MBTI 200% 활용 솔루션
                    </strong>
                    {result.mbtiGap.synergyTip}
                  </div>
                </div>
              )}

              {/* TAB 3: AI 관상 & 개운 스타일링 */}
              {activeTab === "face" && (
                <div className="bg-[#0f1324] rounded-3xl border border-white/10 p-6 sm:p-8 space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                    <div>
                      <span className="text-xs font-bold text-rose-400">
                        AI PHYSIOGNOMY & LUCKY STYLING
                      </span>
                      <h3 className="text-xl font-black text-white mt-1">
                        {result.faceReading.animalEmoji} {result.faceReading.auraTitle}
                      </h3>
                    </div>
                    <div className="px-4 py-2 rounded-2xl bg-rose-500/20 border border-rose-400/40 text-rose-200 text-xs font-extrabold">
                      종합 관상 에너지 {result.faceReading.overallScore}점
                    </div>
                  </div>

                  {/* 삼정(초년/중년/말년) 밸런스 */}
                  <div className="space-y-3">
                    <h4 className="text-sm font-extrabold text-white">
                      ⏳ 삼정(三停) 비율로 본 초년 · 중년 · 말년 전성기 흐름
                    </h4>
                    <div className="grid sm:grid-cols-3 gap-3">
                      {[
                        result.faceReading.samjeong.upper,
                        result.faceReading.samjeong.middle,
                        result.faceReading.samjeong.lower,
                      ].map((sj, idx) => (
                        <div
                          key={idx}
                          className="bg-white/5 rounded-2xl p-4 border border-white/10 space-y-2"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-extrabold text-amber-300">
                              비율 {sj.ratio}%
                            </span>
                            <span className="text-[11px] text-slate-400">균형 우수</span>
                          </div>
                          <strong className="block text-xs text-white">{sj.label}</strong>
                          <p className="text-xs text-slate-300 leading-relaxed">{sj.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* 오관 부위별 정밀 감정 */}
                  <div className="space-y-3">
                    <h4 className="text-sm font-extrabold text-white">
                      🔍 오관(눈·코·입·눈썹) 부위별 관상 포인트
                    </h4>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {result.faceReading.ogwanDetails.map((og, idx) => (
                        <div
                          key={idx}
                          className="bg-black/30 rounded-2xl p-4 border border-white/10 space-y-1.5"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-rose-300">{og.part}</span>
                            <span className="text-xs font-extrabold text-amber-300">
                              {og.score}점
                            </span>
                          </div>
                          <h5 className="text-sm font-extrabold text-white">{og.name}</h5>
                          <span className="inline-block text-[11px] px-2 py-0.5 rounded bg-white/10 text-slate-300">
                            {og.keyword}
                          </span>
                          <p className="text-xs text-slate-300 leading-relaxed pt-1">
                            {og.interpretation}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* 용신 기반 2030 개운 뷰티 & 스타일링 처방 */}
                  <div className="rounded-2xl p-5 bg-gradient-to-r from-rose-950/60 via-fuchsia-950/50 to-amber-950/50 border border-rose-400/30 space-y-3">
                    <div className="flex items-center gap-2">
                      <Palette className="w-5 h-5 text-amber-300" />
                      <h4 className="text-sm font-extrabold text-white">
                        ✨ 사주 용신({result.sajuSummary.yongsin}) × 관상 보완 2030 개운(開運) 스타일링
                      </h4>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-3 text-xs">
                      <div className="bg-black/30 rounded-xl p-3.5 border border-white/10">
                        <span className="text-slate-400 block mb-1">🎨 행운의 퍼스널 부적 컬러</span>
                        <div className="flex items-center gap-2">
                          <span
                            className="w-4 h-4 rounded-full border border-white/40 shrink-0"
                            style={{ backgroundColor: result.faceReading.luckyStyling.colorHex }}
                          />
                          <strong className="text-white">
                            {result.faceReading.luckyStyling.personalColor}
                          </strong>
                        </div>
                      </div>
                      <div className="bg-black/30 rounded-xl p-3.5 border border-white/10">
                        <span className="text-slate-400 block mb-1">💄 개운 메이크업 / 그루밍 포인트</span>
                        <strong className="text-white">
                          {result.faceReading.luckyStyling.makeupOrGrooming}
                        </strong>
                      </div>
                      <div className="bg-black/30 rounded-xl p-3.5 border border-white/10">
                        <span className="text-slate-400 block mb-1">👗 추천 패션 무드</span>
                        <strong className="text-white">
                          {result.faceReading.luckyStyling.fashionMood}
                        </strong>
                      </div>
                      <div className="bg-black/30 rounded-xl p-3.5 border border-white/10">
                        <span className="text-slate-400 block mb-1">🍀 지니면 돈과 인연이 붙는 아이템</span>
                        <strong className="text-amber-300">
                          {result.faceReading.luckyStyling.luckyItem}
                        </strong>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 4: 썸/커플 3중(사주·관상·MBTI) 궁합 연구소 */}
              {activeTab === "couple" && (
                <div className="bg-[#0f1324] rounded-3xl border border-white/10 p-6 sm:p-8 space-y-6">
                  <div className="border-b border-white/10 pb-4">
                    <span className="text-xs font-bold text-rose-400">
                      TRIPLE CHEMISTRY LAB (사주 속궁합 40% + 관상 그림체합 30% + MBTI 성격합 30%)
                    </span>
                    <h3 className="text-xl font-black text-white mt-1">
                      💘 썸 · 연인 · 배우자 3중 입체 궁합 스캐너
                    </h3>
                  </div>

                  {/* 상대방 정보 입력 폼 */}
                  <div className="bg-white/5 rounded-2xl p-4 border border-white/10 space-y-3">
                    <h4 className="text-xs font-extrabold text-rose-300">
                      상대방(썸남/썸녀/연인) 정보 입력
                    </h4>
                    <div className="grid sm:grid-cols-4 gap-2.5 text-xs">
                      <div>
                        <label className="block text-[11px] text-slate-400 mb-1">상대방 이름</label>
                        <input
                          type="text"
                          value={partnerName}
                          onChange={(e) => setPartnerName(e.target.value)}
                          className="w-full px-3 py-2 rounded-xl bg-[#161b30] border border-white/10 text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] text-slate-400 mb-1">생년월일</label>
                        <input
                          type="date"
                          value={partnerBirthDate}
                          onChange={(e) => setPartnerBirthDate(e.target.value)}
                          className="w-full px-3 py-2 rounded-xl bg-[#161b30] border border-white/10 text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] text-slate-400 mb-1">상대방 MBTI</label>
                        <select
                          value={partnerMbti}
                          onChange={(e) => setPartnerMbti(e.target.value as MbtiType)}
                          className="w-full px-3 py-2 rounded-xl bg-[#161b30] border border-white/10 text-white font-bold"
                        >
                          {ALL_MBTI_TYPES.map((m) => (
                            <option key={m} value={m}>
                              {m}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-[11px] text-slate-400 mb-1">상대방 동물상</label>
                        <select
                          value={partnerAnimal}
                          onChange={(e) => setPartnerAnimal(e.target.value)}
                          className="w-full px-3 py-2 rounded-xl bg-[#161b30] border border-white/10 text-white"
                        >
                          <option value="도도하고 시크한 샴 고양이상">🐱 시크한 고양이상</option>
                          <option value="다정한 대형견 리트리버상">🐶 다정한 강아지상</option>
                          <option value="매혹적인 도화 여우상">🦊 치명적 여우상</option>
                          <option value="청량하고 기품 있는 사슴상">🦌 청량한 사슴상</option>
                          <option value="카리스마 리더 늑대상">🐺 카리스마 늑대상</option>
                          <option value="듬직하고 포근한 곰돌이상">🐻 포근한 곰돌이상</option>
                        </select>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={handleRunCouple}
                      className="w-full py-2.5 rounded-xl bg-gradient-to-r from-rose-500 to-fuchsia-600 text-white font-extrabold text-xs cursor-pointer hover:opacity-95"
                    >
                      💘 사주 × 관상 × MBTI 3중 궁합 계산하기
                    </button>
                  </div>

                  {/* 궁합 결과 표시 */}
                  {coupleResult && (
                    <div className="space-y-4">
                      <div className="rounded-2xl p-6 bg-gradient-to-br from-rose-950/60 via-fuchsia-950/50 to-slate-900 border border-rose-400/30 text-center space-y-2">
                        <span className="inline-block px-3 py-1 rounded-full bg-rose-500/20 border border-rose-400/40 text-rose-200 text-xs font-extrabold">
                          {coupleResult.gradeBadge}
                        </span>
                        <div className="text-4xl font-black text-white">
                          종합 케미 {coupleResult.totalScore}점
                        </div>
                        <p className="text-xs sm:text-sm text-slate-300 font-semibold">
                          {coupleResult.headline}
                        </p>
                      </div>

                      <div className="grid sm:grid-cols-3 gap-3">
                        {[
                          { label: "🔮 사주 원국 속궁합", data: coupleResult.sajuChem },
                          { label: "🦊 관상 그림체 케미", data: coupleResult.faceChem },
                          { label: "🧬 MBTI 성격 티키타카", data: coupleResult.mbtiChem },
                        ].map((item, idx) => (
                          <div
                            key={idx}
                            className="bg-black/30 rounded-2xl p-4 border border-white/10 space-y-2"
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-bold text-rose-300">{item.label}</span>
                              <span className="text-sm font-black text-amber-300">
                                {item.data.score}점
                              </span>
                            </div>
                            <strong className="block text-xs text-white">{item.data.title}</strong>
                            <p className="text-xs text-slate-300 leading-relaxed">
                              {item.data.detail}
                            </p>
                          </div>
                        ))}
                      </div>

                      <div className="grid sm:grid-cols-2 gap-3 text-xs">
                        <div className="bg-emerald-500/10 border border-emerald-400/30 rounded-xl p-4">
                          <strong className="block text-emerald-300 mb-1">
                            💖 두 사람이 만났을 때 최고의 시너지
                          </strong>
                          <p className="text-slate-200">{coupleResult.bestPoint}</p>
                        </div>
                        <div className="bg-amber-500/10 border border-amber-400/30 rounded-xl p-4">
                          <strong className="block text-amber-300 mb-1">
                            📍 개운 데이트 코스 & 연애 팁
                          </strong>
                          <p className="text-slate-200">{coupleResult.dateSpotRecommendation}</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </>
          )}
        </section>
      </main>
    </div>
  );
}
