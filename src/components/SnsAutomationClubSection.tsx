"use client";

import React, { useState, useEffect } from "react";
import {
  Sparkles,
  Copy,
  Check,
  Flame,
  Calendar,
  BookOpen,
  Film,
  BookmarkPlus,
  Trash2,
  ExternalLink,
  CheckCircle2,
  Youtube,
  Layers,
  QrCode,
  Wand2,
  ArrowRight,
} from "lucide-react";
import type { YtDnaAnalysisResponse } from "@/app/api/ai/yt-dna/route";
import type {
  SnsOsmuResponse,
  SnsCalendarResponse,
  CalendarDayItem,
} from "@/app/api/ai/sns-automation/route";

interface SavedCustomSkill {
  id: string;
  name: string;
  keyword: string;
  subKeywords: string;
  category: string;
  spiceLevel: string;
  createdAt: string;
}

interface SnsAutomationClubSectionProps {
  selectedModel: "gemini-3-flash-preview" | "gemini-3-pro-preview";
  customPersona: string;
  showToast: (msg: string) => void;
}

const DEFAULT_YT_LIVE_URL =
  "https://www.youtube.com/live/Q6pveHe-CDs?si=I4hfhx1w5YO2C7T0";

const OSMU_QUICK_TOPICS = [
  {
    badge: "🦊 구미호 관상 여우력 (타이트사주 DNA #1)",
    keyword: "가만히 있어도 이성이 꼬이는 구미호 관상 × 도화살 ENFP 여우력 판독",
    subKeywords:
      "MZ무녀 화연 페르소나, 눈꼬리 도화살 94%, 홍염살 1대1 눈맞춤 플러팅, 솔로탈출 ?월 블러 스포일러",
    category: "🦊 동물상xMBTI 팩폭",
    spiceLevel: "마라맛 🔥🔥",
  },
  {
    badge: "💘 솔로탈출 ?월 스포일러 (타이트사주 DNA #2)",
    keyword: "올해 내 솔로탈출 시기는 정확히 ?월! 자만추 vs 인만추 운명 스포일러",
    subKeywords:
      "MZ도령 이안 페르소나, ?월 세 번째 주 골든타임, 첫인상 반전 갭모에, 상대방 동물상·MBTI 특징",
    category: "💘 연애·솔로탈출 도파민",
    spiceLevel: "매운맛 🌶️",
  },
  {
    badge: "🪞 외모정병 종결 관상 (타이트사주 DNA #3)",
    keyword: "거울 볼 때마다 자존감 깎아먹는 외모정병 사주×관상으로 완전 종결하기",
    subKeywords:
      "닥터 페이트 페르소나, 본캐 vs 부캐 가면 피로도, 남들이 진짜 반하는 내 얼굴 킬링포인트 1곳",
    category: "🪞 외모정병·자존감 처방",
    spiceLevel: "매운맛 🌶️",
  },
  {
    badge: "🔞 29금 홍염살 속궁합 (타이트사주 DNA #4)",
    keyword: "낮에는 철벽인데 밤에만 눈빛 돌변하는 홍염살 사주 × 관상 시크릿",
    subKeywords:
      "마담 벨벳 페르소나, 도화살 vs 홍염살 차이, 입꼬리·눈매 관상 포인트, 낮이밤져 반전 텐션",
    category: "🔞 29금 에로스·속궁합",
    spiceLevel: "마라맛 🔥🔥",
  },
  {
    badge: "CLASS101 특강 DNA 추천 #5",
    keyword: "겉은 밝은데 속은 타들어가는 도화살 고양이상 ENFP",
    subKeywords:
      "내년 봄 대운 전환, 눈꼬리 도화 기운 87%, 밤마다 찾아오는 공허함, 인간관계 손절 타이밍",
    category: "🦊 동물상xMBTI 팩폭",
    spiceLevel: "매운맛 🌶️",
  },
  {
    badge: "블로그 검색 유입 1위 #6",
    keyword: "초년 고생 끝내고 30대부터 돈복 터지는 강아지상 사주 특징",
    subKeywords:
      "2026 병오년 식상생재, 코끝 재백궁 재물운, 대기만성 사주 원국, 귀인운 폭발",
    category: "💰 재물·대운 타이밍",
    spiceLevel: "매운맛 🌶️",
  },
];

export default function SnsAutomationClubSection({
  selectedModel,
  customPersona,
  showToast,
}: SnsAutomationClubSectionProps) {
  // 1. yt-dlp URL DNA 해부기 상태
  const [youtubeUrl, setYoutubeUrl] = useState<string>(DEFAULT_YT_LIVE_URL);
  const [isAnalyzingDna, setIsAnalyzingDna] = useState<boolean>(false);
  const [dnaResult, setDnaResult] = useState<YtDnaAnalysisResponse | null>(
    null
  );
  const [showDnaTranscript, setShowDnaTranscript] = useState<boolean>(false);

  // 2. 원클릭 OSMU 4종 자동화 생성기 상태
  const [osmuKeyword, setOsmuKeyword] = useState<string>(
    OSMU_QUICK_TOPICS[0].keyword
  );
  const [osmuSubKeywords, setOsmuSubKeywords] = useState<string>(
    OSMU_QUICK_TOPICS[0].subKeywords
  );
  const [osmuCategory, setOsmuCategory] = useState<string>(
    OSMU_QUICK_TOPICS[0].category
  );
  const [osmuSpice, setOsmuSpice] = useState<string>(
    OSMU_QUICK_TOPICS[0].spiceLevel
  );
  const [isGeneratingOsmu, setIsGeneratingOsmu] = useState<boolean>(false);
  const [osmuResult, setOsmuResult] = useState<SnsOsmuResponse | null>(null);
  const [activeOsmuView, setActiveOsmuView] = useState<
    "blog" | "reels" | "insta-threads" | "qr-funnel"
  >("blog");

  // 3. 나만의 SKILL 저장소 상태 (slide_1500.jpg "SKILL로 저장해줘" 구현)
  const [savedSkills, setSavedSkills] = useState<SavedCustomSkill[]>([]);
  const [skillNameInput, setSkillNameInput] = useState<string>("");

  // 4. 30일 AI 콘텐츠 캘린더 상태
  const [calendarNiche] = useState<string>(
    "사관M (AI 관상 스캔 × 사주 명리 × MBTI 팩폭 & 대운 리포트)"
  );
  const [isGeneratingCalendar, setIsGeneratingCalendar] =
    useState<boolean>(false);
  const [calendarResult, setCalendarResult] =
    useState<SnsCalendarResponse | null>(null);

  // 복사 상태
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // 로컬스토리지에서 저장된 나만의 SKILL 목록 로드 및 초기 DNA 자동 로드
  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        const raw = localStorage.getItem("sagwanm_saved_custom_skills");
        if (raw) {
          setSavedSkills(JSON.parse(raw));
        }
      } catch (e) {
        console.error(e);
      }
    }
    // 페이지 진입 시 기본 유튜브 라이브 특강 DNA 및 기본 OSMU 샘플 자동 로드
    handleDissectYoutubeDna(DEFAULT_YT_LIVE_URL, true);
    handleGenerateOsmu(undefined, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const copyText = (text: string, id: string, toastMessage: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    showToast(toastMessage);
    setTimeout(() => setCopiedId(null), 2400);
  };

  // [엔진 1] yt-dlp 유튜브/특강 URL DNA 해부 실행
  const handleDissectYoutubeDna = async (
    targetUrl?: string,
    silent = false
  ) => {
    const urlToUse = (targetUrl ?? youtubeUrl).trim();
    if (!urlToUse) {
      showToast("⚠️ 해부할 유튜브 영상 또는 라이브 URL을 입력해 주세요!");
      return;
    }

    setIsAnalyzingDna(true);
    try {
      const savedKey =
        typeof window !== "undefined"
          ? localStorage.getItem("sajulab_gemini_api_key") || ""
          : "";

      const res = await fetch("/api/ai/yt-dna", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          url: urlToUse,
          youtubeUrl: urlToUse,
          model: selectedModel,
          apiKey: savedKey || undefined,
        }),
      });

      const data = (await res.json()) as YtDnaAnalysisResponse;
      setDnaResult(data);
      if (!silent) {
        showToast(
          "🔬 yt-dlp 메타데이터 & 자막 DNA 해부 완료! 아래 4대 공식과 추천 소재를 확인하세요."
        );
      }
    } catch (error) {
      console.error(error);
      if (!silent) {
        showToast("⚠️ URL DNA 해부 중 일시적 오류가 발생했습니다.");
      }
    } finally {
      setIsAnalyzingDna(false);
    }
  };

  // [엔진 2] 원클릭 OSMU 4종 패키지 생성 실행
  const handleGenerateOsmu = async (
    overrideKeyword?: string,
    silent = false
  ) => {
    const kw = (overrideKeyword ?? osmuKeyword).trim();
    if (!kw) {
      showToast("⚠️ 생성할 핵심 주제/키워드를 입력해 주세요!");
      return;
    }

    setIsGeneratingOsmu(true);
    try {
      const savedKey =
        typeof window !== "undefined"
          ? localStorage.getItem("sajulab_gemini_api_key") || ""
          : "";

      const res = await fetch("/api/ai/sns-automation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "osmu",
          keyword: kw,
          targetPersona: osmuSubKeywords.trim() || kw,
          category: osmuCategory,
          spiceLevel: osmuSpice,
          model: selectedModel,
          apiKey: savedKey || undefined,
          customPersona: customPersona.trim(),
        }),
      });

      const data = (await res.json()) as SnsOsmuResponse;
      setOsmuResult(data);
      if (!silent) {
        showToast(
          "🚀 네이버 블로그 2,000자 원고 + 릴스 4단 대본 + 인스타 카드뉴스 + 스레드 4종 동시 생성 완료!"
        );
      }
    } catch (error) {
      console.error(error);
      if (!silent) {
        showToast("⚠️ OSMU 4종 생성 중 오류가 발생했습니다.");
      }
    } finally {
      setIsGeneratingOsmu(false);
    }
  };

  // [엔진 2-B] 나만의 SKILL로 저장하기 (slide_1500.jpg "SKILL로 저장해줘")
  const handleSaveCustomSkill = () => {
    if (!osmuKeyword.trim()) {
      showToast("⚠️ 먼저 키워드를 입력한 뒤 SKILL로 저장해 주세요!");
      return;
    }
    const newSkill: SavedCustomSkill = {
      id: `skill-${Date.now()}`,
      name:
        skillNameInput.trim() ||
        `SKILL: ${osmuKeyword.slice(0, 18)}${osmuKeyword.length > 18 ? "..." : ""}`,
      keyword: osmuKeyword.trim(),
      subKeywords: osmuSubKeywords.trim(),
      category: osmuCategory,
      spiceLevel: osmuSpice,
      createdAt: new Date().toLocaleDateString("ko-KR"),
    };
    const updated = [newSkill, ...savedSkills];
    setSavedSkills(updated);
    setSkillNameInput("");
    if (typeof window !== "undefined") {
      localStorage.setItem(
        "sagwanm_saved_custom_skills",
        JSON.stringify(updated)
      );
    }
    showToast(
      `💾 '${newSkill.name}' 세팅이 나만의 SKILL 저장소에 영구 등록되었습니다!`
    );
  };

  const handleDeleteCustomSkill = (id: string) => {
    const updated = savedSkills.filter((s) => s.id !== id);
    setSavedSkills(updated);
    if (typeof window !== "undefined") {
      localStorage.setItem(
        "sagwanm_saved_custom_skills",
        JSON.stringify(updated)
      );
    }
    showToast("🗑️ 선택한 SKILL 프리셋이 삭제되었습니다.");
  };

  // [엔진 3] 30일 AI 콘텐츠 캘린더 생성
  const handleGenerateCalendar = async () => {
    setIsGeneratingCalendar(true);
    try {
      const savedKey =
        typeof window !== "undefined"
          ? localStorage.getItem("sajulab_gemini_api_key") || ""
          : "";

      const res = await fetch("/api/ai/sns-automation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "calendar-30",
          targetNiche: calendarNiche.trim(),
          model: selectedModel,
          apiKey: savedKey || undefined,
        }),
      });

      const data = (await res.json()) as SnsCalendarResponse;
      setCalendarResult(data);
      showToast("📅 30일 AI × SNS 듀얼 엔진 수익화 콘텐츠 캘린더 생성 완료!");
    } catch (error) {
      console.error(error);
      showToast("⚠️ 30일 캘린더 생성 중 오류가 발생했습니다.");
    } finally {
      setIsGeneratingCalendar(false);
    }
  };

  // 캘린더의 특정 날짜 주제를 OSMU 생성기로 즉시 이관 및 실행
  const handleTriggerDayToOsmu = (item: CalendarDayItem) => {
    setOsmuKeyword(item.blogSeoKeyword);
    setOsmuSubKeywords(`${item.targetPersona}, ${item.blogTitle}`);
    setOsmuCategory(item.category);
    showToast(
      `⚡ Day ${item.day} '${item.blogSeoKeyword}' 주제로 OSMU 4종 원고 생성을 시작합니다!`
    );
    handleGenerateOsmu(item.blogSeoKeyword, false);
  };

  return (
    <div className="space-y-10">
      {/* ==================== 상단: CLASS101 × 오언주 특강 yt-dlp 해부 요약 배너 ==================== */}
      <section className="rounded-3xl bg-gradient-to-br from-[#1A1A2E] via-[#16162a] to-[#0F0F1A] border border-[#8B5CF6]/50 shadow-[0_20px_60px_rgba(0,0,0,0.65)] p-5 sm:p-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-white/10">
          <div className="space-y-1.5">
            <div className="inline-flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#F59E0B] text-[#0F0F1A] text-xs font-black">
                🧬 yt-dlp × ffmpeg 프레임 완전 해부 탑재
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-xs font-bold">
                블로그 2,000자 + 릴스 4단 대본 + 인스타 + 스레드 4종 원클릭
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-white flex items-center gap-2">
              <span>🚀 사관M AI × SNS 완전 자동화 클럽 (OSMU 스튜디오)</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              유튜브 라이브 특강(
              <code className="text-[#F59E0B] font-bold">Q6pveHe-CDs</code>)을{" "}
              <code className="text-[#c4b5fd] font-bold">yt-dlp</code>로 해부한{" "}
              <strong className="text-white">
                &ldquo;블로그는 자면서 쌓이는 수익 / 릴스는 나를 알리는 채널&rdquo;
              </strong>{" "}
              듀얼 엔진 공식과{" "}
              <strong className="text-emerald-300">
                7대 자체검증 2,000자 블로그 원고 · 4단 릴스 나레이션 · SKILL 저장소
              </strong>
              를 한 화면에서 가동합니다.
            </p>
          </div>
        </div>

        {/* ==================== [엔진 1] yt-dlp 유튜브/특강 URL 실시간 DNA 해부기 ==================== */}
        <div className="rounded-2xl bg-[#0F0F1A] border border-white/10 p-4 sm:p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Youtube className="w-5 h-5 text-red-500 shrink-0" />
              <h3 className="text-sm sm:text-base font-black text-white">
                엔진 1. 🔬 yt-dlp 유튜브 / 라이브 특강 / 쇼츠 URL 실시간 DNA 해부기
              </h3>
            </div>
            {dnaResult && (
              <span className="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-[#1A1A2E] border border-[#8B5CF6]/40 text-[#c4b5fd]">
                추출 엔진: {dnaResult.metadata.extractorUsed}
              </span>
            )}
          </div>

          {/* URL 입력 바 */}
          <div className="flex flex-col sm:flex-row gap-2.5">
            <input
              type="url"
              value={youtubeUrl}
              onChange={(e) => setYoutubeUrl(e.target.value)}
              placeholder="해부할 유튜브 영상/쇼츠/라이브 URL 입력 (예: https://www.youtube.com/live/Q6pveHe-CDs)"
              className="flex-1 px-4 py-3 rounded-xl bg-[#1A1A2E] border border-white/15 focus:border-[#8B5CF6] text-xs sm:text-sm text-white font-bold outline-none"
            />
            <button
              type="button"
              disabled={isAnalyzingDna}
              onClick={() => handleDissectYoutubeDna(youtubeUrl, false)}
              className="px-5 py-3 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#F59E0B] text-[#0F0F1A] font-black text-xs sm:text-sm shadow-lg hover:opacity-95 transition-all disabled:opacity-50 shrink-0 flex items-center justify-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>
                {isAnalyzingDna
                  ? "yt-dlp로 DNA 해부 중..."
                  : "🔬 yt-dlp DNA 해부하기"}
              </span>
            </button>
          </div>

          {/* 해부 결과 표시 */}
          {dnaResult && (
            <div className="space-y-5 pt-2">
              {/* 영상 메타데이터 요약 바 */}
              <div className="p-4 rounded-2xl bg-[#1A1A2E] border border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#F59E0B] font-extrabold">
                    <span>📺 {dnaResult.metadata.channel}</span>
                    <span>•</span>
                    <span>⏱️ {dnaResult.metadata.durationFormatted}</span>
                    {dnaResult.metadata.viewCount > 0 && (
                      <>
                        <span>•</span>
                        <span>
                          👁️ 조회수{" "}
                          {dnaResult.metadata.viewCount.toLocaleString()}회
                        </span>
                      </>
                    )}
                  </div>
                  <h4 className="text-sm sm:text-base font-black text-white">
                    {dnaResult.metadata.title}
                  </h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {dnaResult.coreIdentitySummary}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setShowDnaTranscript((prev) => !prev)}
                    className="px-3 py-2 rounded-xl bg-[#0F0F1A] hover:bg-white/10 border border-white/15 text-xs font-bold text-slate-200 transition-all cursor-pointer"
                  >
                    {showDnaTranscript
                      ? "추출 태그·설명란 접기 ▲"
                      : "추출 태그·설명란 보기 ▼"}
                  </button>
                  <a
                    href={youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-red-500/15 hover:bg-red-500/25 border border-red-500/30 text-xs font-bold text-red-300 transition-all"
                  >
                    <span>원본 영상 열기</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* 추출 태그 및 설명란 아코디언 */}
              {showDnaTranscript && (
                <div className="p-4 rounded-2xl bg-[#1A1A2E]/90 border border-emerald-500/30 space-y-3 text-xs">
                  <div className="font-black text-emerald-400">
                    📌 yt-dlp 추출 영상 태그 & 설명란 퍼널 링크
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {dnaResult.metadata.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 rounded-lg bg-[#0F0F1A] border border-white/10 text-slate-200 font-semibold"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                  <div className="p-3 rounded-xl bg-[#0F0F1A] border border-white/10 text-slate-300 whitespace-pre-wrap max-h-48 overflow-y-auto font-mono">
                    {dnaResult.metadata.descriptionExcerpt}
                  </div>
                </div>
              )}

              {/* 듀얼 엔진 전략 배너 (slide_2400.jpg 핵심 문구) */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 space-y-1">
                  <div className="text-[11px] font-black text-emerald-400 uppercase">
                    📗 블로그 엔진 (자면서 쌓이는 수익)
                  </div>
                  <p className="text-xs text-slate-200 leading-relaxed font-medium">
                    {dnaResult.dualEngineStrategy.blogRole}
                  </p>
                </div>
                <div className="p-3.5 rounded-xl bg-[#8B5CF6]/15 border border-[#8B5CF6]/40 space-y-1">
                  <div className="text-[11px] font-black text-[#c4b5fd] uppercase">
                    📱 릴스/쇼츠 엔진 (나를 알리는 채널)
                  </div>
                  <p className="text-xs text-slate-200 leading-relaxed font-medium">
                    {dnaResult.dualEngineStrategy.reelsRole}
                  </p>
                </div>
                <div className="p-3.5 rounded-xl bg-[#F59E0B]/10 border border-[#F59E0B]/40 space-y-1">
                  <div className="text-[11px] font-black text-[#F59E0B] uppercase">
                    🎯 QR & 프로필 수익화 퍼널
                  </div>
                  <p className="text-xs text-slate-200 leading-relaxed font-medium">
                    {dnaResult.dualEngineStrategy.funnelMechanism}
                  </p>
                </div>
              </div>

              {/* 해부된 4대 자동화 공식 카드 */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {dnaResult.dissectedFormulas.map((f, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-[#1A1A2E] border border-white/10 space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2 py-0.5 rounded bg-[#8B5CF6]/25 border border-[#8B5CF6]/50 text-[#c4b5fd] text-[11px] font-black">
                        DNA 공식 #{idx + 1}
                      </span>
                      <span className="text-xs font-extrabold text-[#F59E0B]">
                        {f.title}
                      </span>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      <strong className="text-white">원본 패턴:</strong>{" "}
                      {f.originalPattern}
                    </p>
                    <p className="text-xs text-emerald-300 leading-relaxed">
                      <strong className="text-emerald-400">사관M 적용:</strong>{" "}
                      {f.sagwanmApplication}
                    </p>
                  </div>
                ))}
              </div>

              {/* 원클릭 OSMU 추천 소재 3선 -> 클릭 시 아래 생성기에 자동 입력 */}
              <div className="space-y-2">
                <div className="text-xs font-black text-[#F59E0B] flex items-center gap-1.5">
                  <Wand2 className="w-4 h-4" />
                  <span>
                    해부된 DNA 기반 사관M 추천 OSMU 소재 (클릭하면 아래 4종 생성기에 즉시 세팅됩니다)
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {dnaResult.osmuSuggestions.map((sug, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setOsmuKeyword(sug.blogSeoKeyword);
                        setOsmuSubKeywords(
                          `${sug.targetPersona}, ${sug.blogTitle}`
                        );
                        showToast(
                          `⚡ '${sug.blogSeoKeyword}' 주제가 아래 OSMU 4종 생성기에 입력되었습니다!`
                        );
                        handleGenerateOsmu(sug.blogSeoKeyword, false);
                      }}
                      className="text-left p-3.5 rounded-xl bg-[#1A1A2E] hover:bg-[#8B5CF6]/20 border border-white/10 hover:border-[#8B5CF6] transition-all space-y-1.5 group cursor-pointer"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-black text-white group-hover:text-[#F59E0B]">
                          {sug.blogSeoKeyword}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#F59E0B]" />
                      </div>
                      <p className="text-[11px] text-slate-300 line-clamp-1">
                        📝 블로그: {sug.blogTitle}
                      </p>
                      <p className="text-[11px] text-[#c4b5fd] line-clamp-1">
                        🎬 릴스 훅: {sug.reelsHook}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ==================== [엔진 2] 원클릭 OSMU 4종 패키지 생성기 & 나만의 SKILL 저장소 ==================== */}
      <section className="rounded-3xl bg-[#1A1A2E] border border-[#8B5CF6]/40 shadow-[0_20px_60px_rgba(0,0,0,0.6)] p-5 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-[#F59E0B]/20 border border-[#F59E0B]/50 text-[#F59E0B] text-xs font-black">
                엔진 2 · 원클릭 OSMU 4종 공장
              </span>
              <span className="text-xs text-slate-400 font-semibold">
                키워드 1개로 블로그 2,000자 + 릴스 4단 대본 + 인스타 카드뉴스 + 스레드 동시 생성
              </span>
            </div>
            <h3 className="text-lg sm:text-xl font-black text-white">
              🚀 사관M 원클릭 OSMU 4종 생성기 & 나만의 SKILL 저장소
            </h3>
          </div>

          {/* 프리셋 빠른 선택 */}
          <div className="flex flex-wrap gap-1.5">
            {OSMU_QUICK_TOPICS.map((preset, i) => (
              <button
                key={i}
                type="button"
                onClick={() => {
                  setOsmuKeyword(preset.keyword);
                  setOsmuSubKeywords(preset.subKeywords);
                  setOsmuCategory(preset.category);
                  setOsmuSpice(preset.spiceLevel);
                  showToast(`⚡ '${preset.badge}' 소재가 세팅되었습니다!`);
                }}
                className="px-2.5 py-1.5 rounded-lg bg-[#0F0F1A] hover:bg-[#8B5CF6]/25 border border-white/10 text-[11px] font-bold text-slate-200 transition-all cursor-pointer"
              >
                {preset.badge}
              </button>
            ))}
          </div>
        </div>

        {/* 입력 폼 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="block text-xs sm:text-sm font-extrabold text-white">
              1. 핵심 주제 / 타겟 키워드 (필수) *
            </label>
            <input
              type="text"
              value={osmuKeyword}
              onChange={(e) => setOsmuKeyword(e.target.value)}
              placeholder="예) 겉은 밝은데 속은 타들어가는 도화살 고양이상 ENFP"
              className="w-full px-4 py-3 rounded-xl bg-[#0F0F1A] border border-white/15 focus:border-[#8B5CF6] text-xs sm:text-sm text-white font-bold outline-none"
            />
          </div>
          <div className="space-y-1.5">
            <label className="block text-xs sm:text-sm font-extrabold text-slate-200">
              2. 강조할 사주·관상·MBTI 팩폭 페르소나/키워드 (선택)
            </label>
            <input
              type="text"
              value={osmuSubKeywords}
              onChange={(e) => setOsmuSubKeywords(e.target.value)}
              placeholder="예) 내년 봄 대운, 눈꼬리 도화 기운 87%, 밤마다 찾아오는 공허함"
              className="w-full px-4 py-3 rounded-xl bg-[#0F0F1A] border border-white/15 focus:border-[#F59E0B] text-xs sm:text-sm text-white font-bold outline-none"
            />
          </div>
        </div>

        {/* 나만의 SKILL로 저장하기 바 (slide_1500.jpg 완벽 재현) */}
        <div className="p-4 rounded-2xl bg-[#0F0F1A] border border-emerald-500/30 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <BookmarkPlus className="w-4 h-4 text-emerald-400 shrink-0" />
              <span className="text-xs sm:text-sm font-black text-emerald-300">
                💾 나만의 SKILL 저장소 (특강 핵심: &ldquo;방금 작업한 방식 그대로 SKILL로 저장해줘!&rdquo;)
              </span>
            </div>
            {osmuResult?.blogSection?.skillSavePrompt && (
              <button
                type="button"
                onClick={() =>
                  copyText(
                    osmuResult.blogSection.skillSavePrompt,
                    "skill-save-prompt",
                    "📋 클로드/챗GPT/제미나이에 입력할 'SKILL로 저장해줘' 마스터 명령어가 복사되었습니다!"
                  )
                }
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-300 text-xs font-black transition-all cursor-pointer"
              >
                {copiedId === "skill-save-prompt" ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>SKILL 저장 명령어 복사됨!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>[복붙용] &ldquo;SKILL로 저장해줘&rdquo; 프롬프트 복사 📋</span>
                  </>
                )}
              </button>
            )}
          </div>

          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              value={skillNameInput}
              onChange={(e) => setSkillNameInput(e.target.value)}
              placeholder="저장할 나만의 SKILL 별칭 (예: 도화살 ENFP 블로그+릴스 황금세팅)"
              className="flex-1 px-3.5 py-2 rounded-xl bg-[#1A1A2E] border border-white/10 text-xs text-white outline-none"
            />
            <button
              type="button"
              onClick={handleSaveCustomSkill}
              className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-[#0F0F1A] font-black text-xs transition-all shrink-0 cursor-pointer"
            >
              + 현재 세팅을 SKILL로 저장
            </button>
          </div>

          {savedSkills.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-1">
              {savedSkills.map((sk) => (
                <div
                  key={sk.id}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#1A1A2E] border border-emerald-500/40 text-xs"
                >
                  <button
                    type="button"
                    onClick={() => {
                      setOsmuKeyword(sk.keyword);
                      setOsmuSubKeywords(sk.subKeywords);
                      setOsmuCategory(sk.category);
                      setOsmuSpice(sk.spiceLevel);
                      showToast(`🤖 저장된 '${sk.name}' SKILL을 불러왔습니다!`);
                    }}
                    className="font-bold text-emerald-300 hover:text-white cursor-pointer"
                  >
                    ⚡ {sk.name}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteCustomSkill(sk.id)}
                    className="text-slate-400 hover:text-red-400 ml-1 cursor-pointer"
                    title="SKILL 삭제"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* OSMU 4종 원클릭 생성 액션 버튼 */}
        <button
          type="button"
          disabled={isGeneratingOsmu}
          onClick={() => handleGenerateOsmu(undefined, false)}
          className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-[#8B5CF6] via-[#a855f7] to-[#F59E0B] text-white font-black text-base sm:text-lg shadow-[0_10px_35px_rgba(139,92,246,0.45)] hover:opacity-95 transition-all flex items-center justify-center gap-2.5 cursor-pointer disabled:opacity-50"
        >
          <Flame className="w-5 h-5 text-[#F59E0B]" />
          <span>
            {isGeneratingOsmu
              ? "네이버 블로그 2,000자 + 릴스 4단 나레이션 + 인스타 카드뉴스 + 스레드 동시 생성 중..."
              : "🚀 원클릭 OSMU 4종 패키지 동시 생성하기 (블로그 2,000자 + 릴스 + 인스타 + 스레드)"}
          </span>
        </button>

        {/* ==================== OSMU 4종 생성 결과 뷰어 ==================== */}
        {osmuResult && (
          <div className="space-y-6 pt-4 border-t border-white/10">
            {/* 서브탭 네비게이션 */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-1.5 rounded-2xl bg-[#0F0F1A] border border-white/10">
              <button
                type="button"
                onClick={() => setActiveOsmuView("blog")}
                className={`py-2.5 px-3 rounded-xl text-xs font-black flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                  activeOsmuView === "blog"
                    ? "bg-emerald-500 text-[#0F0F1A] shadow"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                <BookOpen className="w-4 h-4" />
                <span>① 네이버 블로그 2,000자</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveOsmuView("reels")}
                className={`py-2.5 px-3 rounded-xl text-xs font-black flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                  activeOsmuView === "reels"
                    ? "bg-[#8B5CF6] text-white shadow"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                <Film className="w-4 h-4" />
                <span>② 릴스 4단 녹음 대본</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveOsmuView("insta-threads")}
                className={`py-2.5 px-3 rounded-xl text-xs font-black flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                  activeOsmuView === "insta-threads"
                    ? "bg-[#F59E0B] text-[#0F0F1A] shadow"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                <Layers className="w-4 h-4" />
                <span>③ 인스타 6컷 & 스레드</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveOsmuView("qr-funnel")}
                className={`py-2.5 px-3 rounded-xl text-xs font-black flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                  activeOsmuView === "qr-funnel"
                    ? "bg-pink-500 text-white shadow"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                <QrCode className="w-4 h-4" />
                <span>④ 우측하단 QR 퍼널</span>
              </button>
            </div>

            {/* -------------------- [서브탭 1] 네이버 블로그 2,000자 완성 원고 (slide_1500 & slide_1800) -------------------- */}
            {activeOsmuView === "blog" && (
              <div className="space-y-5">
                {/* 7대 자체검증 체크리스트 배지 바 (slide_1500.jpg 완벽 재현) */}
                <div className="p-4 rounded-2xl bg-[#0F0F1A] border border-emerald-500/40 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs sm:text-sm font-black text-emerald-400 flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>
                        ✅ AI 7대 자체검증 시스템 통과 완료 (글자수 약{" "}
                        {osmuResult.blogSection.estimatedCharCount.toLocaleString()}
                        자 · [사진 {osmuResult.blogSection.photoCount}장] 가이드 포함)
                      </span>
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        copyText(
                          `${osmuResult.blogSection.recommendedTitles[0]}\n\n${osmuResult.blogSection.fullManuscript}\n\n${osmuResult.blogSection.hashtags.join(" ")}`,
                          "copy-blog-full",
                          "📋 네이버 블로그 2,000자 완성 원고 전체가 복사되었습니다! 블로그 에디터에 바로 붙여넣으세요."
                        )
                      }
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-[#0F0F1A] text-xs font-black shadow transition-all cursor-pointer"
                    >
                      {copiedId === "copy-blog-full" ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>블로그 원고 복사 완료!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>[원클릭] 네이버 블로그 원고 전체 복사 📋</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
                    {osmuResult.blogSection.selfVerificationChecklist.map(
                      (item, idx) => (
                        <div
                          key={idx}
                          className="p-2.5 rounded-xl bg-[#1A1A2E] border border-emerald-500/20 flex items-start gap-2 text-xs"
                        >
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                          <div>
                            <div className="font-black text-white">
                              {item.criterion}
                            </div>
                            <div className="text-[11px] text-slate-400">
                              {item.detail}
                            </div>
                          </div>
                        </div>
                      )
                    )}
                  </div>
                </div>

                {/* 블로그 SEO 제목 추천 3선 */}
                <div className="p-4 rounded-2xl bg-[#0F0F1A] border border-white/10 space-y-2">
                  <div className="text-xs font-black text-[#F59E0B]">
                    📌 네이버 VIEW/스마트블록 상위노출 추천 제목 3선
                  </div>
                  <div className="space-y-1.5">
                    {osmuResult.blogSection.recommendedTitles.map((t, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-[#1A1A2E] text-xs sm:text-sm font-bold text-white"
                      >
                        <span>
                          {idx + 1}. {t}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            copyText(
                              t,
                              `blog-title-${idx}`,
                              "📋 선택한 블로그 제목이 복사되었습니다!"
                            )
                          }
                          className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-[11px] text-slate-200 shrink-0 cursor-pointer"
                        >
                          제목 복사
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 블로그 본문 원고 ([사진 1]~[사진 8] 포함) */}
                <div className="p-5 sm:p-6 rounded-2xl bg-[#0F0F1A] border border-white/15 space-y-4">
                  <div className="flex items-center justify-between border-b border-white/10 pb-3">
                    <h4 className="text-base sm:text-lg font-black text-emerald-300">
                      {osmuResult.blogSection.recommendedTitles[0]}
                    </h4>
                  </div>
                  <div className="text-xs sm:text-sm text-slate-200 whitespace-pre-wrap leading-relaxed font-medium max-h-[520px] overflow-y-auto pr-2">
                    {osmuResult.blogSection.fullManuscript}
                  </div>
                  <div className="pt-3 border-t border-white/10 flex flex-wrap gap-1.5">
                    {osmuResult.blogSection.hashtags.map((tag, i) => (
                      <span
                        key={i}
                        className="px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-bold"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* -------------------- [서브탭 2] 릴스/쇼츠 녹음용 최종 나레이션 (slide_2100.jpg 완벽 재현) -------------------- */}
            {activeOsmuView === "reels" && (
              <div className="space-y-6">
                <div className="p-5 sm:p-7 rounded-3xl bg-[#0F0F1A] border border-[#8B5CF6]/50 space-y-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
                    <div>
                      <span className="text-xs font-black text-[#F59E0B] uppercase tracking-wider">
                        🎙️ 최종 나레이션 (녹음용 · Vrew / CapCut 직결)
                      </span>
                      <h4 className="text-lg sm:text-xl font-black text-white mt-0.5">
                        HOOK · BODY · PAYOFF · CTA 4단 쇼츠 나레이션 카드
                      </h4>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        copyText(
                          osmuResult.reelsSection.recordingScript
                            .fullCleanVoiceText,
                          "reels-voiceover-all",
                          "🎙️ 녹음용 4단 전체 나레이션 대사가 복사되었습니다!"
                        )
                      }
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#F59E0B] text-[#0F0F1A] text-xs font-black shadow cursor-pointer"
                    >
                      {copiedId === "reels-voiceover-all" ? (
                        <>
                          <Check className="w-4 h-4" />
                          <span>전체 나레이션 복사 완료!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          <span>🎙️ 녹음용 전체 나레이션 원클릭 복사</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* slide_2100.jpg 스타일 4단 카드 */}
                  <div className="space-y-3">
                    {[
                      {
                        id: "hook",
                        badge: "HOOK · 0~3초",
                        color: "text-[#F59E0B] border-[#F59E0B]/40",
                        text: osmuResult.reelsSection.recordingScript.hook0to3s,
                      },
                      {
                        id: "body",
                        badge: "BODY · 본문 팩폭 전개",
                        color: "text-[#c4b5fd] border-[#8B5CF6]/40",
                        text: osmuResult.reelsSection.recordingScript.bodyMain,
                      },
                      {
                        id: "payoff",
                        badge: "PAYOFF · 반전 위로 & 대운 스포일러",
                        color: "text-emerald-400 border-emerald-500/40",
                        text: osmuResult.reelsSection.recordingScript
                          .payoffClimax,
                      },
                      {
                        id: "cta",
                        badge: "CTA · 팔로우 & 프로필 링크 전환",
                        color: "text-pink-400 border-pink-500/40",
                        text: osmuResult.reelsSection.recordingScript
                          .ctaConversion,
                      },
                    ].map((block) => (
                      <div
                        key={block.id}
                        className={`p-4 sm:p-5 rounded-2xl bg-[#1A1A2E] border ${block.color} space-y-2`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-black tracking-wide">
                            {block.badge}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              copyText(
                                block.text,
                                `narration-${block.id}`,
                                `📋 ${block.badge} 대사가 복사되었습니다!`
                              )
                            }
                            className="px-3 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold text-white cursor-pointer"
                          >
                            {copiedId === `narration-${block.id}`
                              ? "복사됨 ✓"
                              : "복사"}
                          </button>
                        </div>
                        <p className="text-sm sm:text-base text-white font-bold leading-relaxed">
                          &ldquo;{block.text}&rdquo;
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* 30초 편집 시나리오 표 */}
                  <div className="pt-4 space-y-2">
                    <div className="text-xs font-black text-slate-300">
                      🎬 30초 구간별 화면 연출 · 자막 · 효과음 가이드 표
                    </div>
                    <div className="overflow-x-auto rounded-2xl border border-white/10">
                      <table className="w-full text-left border-collapse text-xs">
                        <thead>
                          <tr className="bg-[#1A1A2E] text-slate-300 border-b border-white/10">
                            <th className="p-3 font-black w-28">구간/시간</th>
                            <th className="p-3 font-black">AI 스캔 화면 연출</th>
                            <th className="p-3 font-black">내레이션 대사</th>
                            <th className="p-3 font-black">자막 & 효과음(SFX)</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/10 bg-[#0F0F1A]">
                          {osmuResult.reelsSection.scenarioTable.map(
                            (row, i) => (
                              <tr key={i} className="hover:bg-white/5">
                                <td className="p-3 font-black text-[#F59E0B] align-top">
                                  <div>{row.timeRange}</div>
                                  <div className="text-[11px] text-[#c4b5fd]">
                                    {row.stage}
                                  </div>
                                </td>
                                <td className="p-3 text-slate-300 align-top">
                                  {row.visualGuide}
                                </td>
                                <td className="p-3 text-white font-bold align-top">
                                  &ldquo;{row.narration}&rdquo;
                                </td>
                                <td className="p-3 text-emerald-300 align-top">
                                  {row.subtitleAndSfx}
                                </td>
                              </tr>
                            )
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* -------------------- [서브탭 3] 인스타그램 6컷 카드뉴스 & 스레드 3연속 타래글 -------------------- */}
            {activeOsmuView === "insta-threads" && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* 인스타 6컷 카드뉴스 */}
                <div className="p-5 rounded-2xl bg-[#0F0F1A] border border-[#F59E0B]/40 space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="text-base font-black text-[#F59E0B]">
                      📸 인스타그램 6컷 카드뉴스 (저장·공유 특화)
                    </h4>
                    <button
                      type="button"
                      onClick={() => {
                        const text = osmuResult.instaCarousel.slides
                          .map(
                            (s) =>
                              `[슬라이드 #${s.slideNumber}]\n헤드라인: ${s.headline}\n본문: ${s.bodyText}\n디자인 노트: ${s.visualPrompt}`
                          )
                          .join("\n\n");
                        copyText(
                          `${text}\n\n[캡션]\n${osmuResult.instaCarousel.feedCaption}`,
                          "copy-insta-carousel",
                          "📋 인스타 6컷 카드뉴스 문구와 캡션이 모두 복사되었습니다!"
                        );
                      }}
                      className="px-3 py-1.5 rounded-xl bg-[#F59E0B] text-[#0F0F1A] text-xs font-black cursor-pointer"
                    >
                      카드뉴스 전체 복사 📋
                    </button>
                  </div>

                  <div className="space-y-2.5">
                    {osmuResult.instaCarousel.slides.map((sl) => (
                      <div
                        key={sl.slideNumber}
                        className="p-3.5 rounded-xl bg-[#1A1A2E] border border-white/10 space-y-1"
                      >
                        <div className="text-[11px] font-black text-[#F59E0B]">
                          SLIDE 0{sl.slideNumber}
                        </div>
                        <div className="text-xs sm:text-sm font-black text-white">
                          {sl.headline}
                        </div>
                        <p className="text-xs text-slate-300">{sl.bodyText}</p>
                        <p className="text-[11px] text-[#c4b5fd]">
                          🎨 연출: {sl.visualPrompt}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 스레드(Threads) 3연속 바이럴 타래글 */}
                <div className="p-5 rounded-2xl bg-[#0F0F1A] border border-[#8B5CF6]/40 space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="text-base font-black text-[#c4b5fd]">
                      🧵 스레드(Threads) & X 3연속 팩폭 타래글
                    </h4>
                    <button
                      type="button"
                      onClick={() =>
                        copyText(
                          osmuResult.threadsChain
                            .map((t, idx) => `[타래 ${idx + 1}/3]\n${t}`)
                            .join("\n\n---\n\n"),
                          "copy-threads",
                          "📋 스레드 3연속 타래글이 복사되었습니다!"
                        )
                      }
                      className="px-3 py-1.5 rounded-xl bg-[#8B5CF6] text-white text-xs font-black cursor-pointer"
                    >
                      스레드 타래 전체 복사 📋
                    </button>
                  </div>

                  <div className="space-y-3">
                    {osmuResult.threadsChain.map((post, idx) => (
                      <div
                        key={idx}
                        className="p-4 rounded-xl bg-[#1A1A2E] border border-white/10 space-y-2"
                      >
                        <div className="flex items-center justify-between">
                          <span className="px-2 py-0.5 rounded bg-[#8B5CF6]/20 text-[#c4b5fd] text-[11px] font-black">
                            타래 #{idx + 1}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              copyText(
                                post,
                                `thread-${idx}`,
                                `📋 타래 #${idx + 1} 본문이 복사되었습니다!`
                              )
                            }
                            className="text-xs text-slate-400 hover:text-white cursor-pointer"
                          >
                            복사
                          </button>
                        </div>
                        <p className="text-xs sm:text-sm text-slate-200 whitespace-pre-wrap leading-relaxed">
                          {post}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* -------------------- [서브탭 4] 우측 하단 QR 코드 & 프로필 링크 수익화 퍼널 가이드 (slide_2400.jpg) -------------------- */}
            {activeOsmuView === "qr-funnel" && (
              <div className="p-5 sm:p-6 rounded-2xl bg-[#0F0F1A] border border-pink-500/40 space-y-4">
                <div className="flex items-center gap-2 text-pink-400 font-black text-sm sm:text-base">
                  <QrCode className="w-5 h-5" />
                  <span>
                    📱 릴스/쇼츠 우측 하단 고정 QR 코드 & 자동 DM 수익화 퍼널 (특강 slide_2400 DNA)
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                  <div className="p-4 rounded-xl bg-[#1A1A2E] border border-white/10 space-y-1.5">
                    <div className="font-black text-[#F59E0B]">
                      1. 영상 우측 하단 QR 오버레이 문구
                    </div>
                    <p className="text-slate-200 leading-relaxed font-bold">
                      📱 카메라로 스캔하면 3초 만에 내 얼굴 동물상 × 사주 대운 무료 분석!
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-[#1A1A2E] border border-white/10 space-y-1.5">
                    <div className="font-black text-emerald-400">
                      2. 고정 댓글 & 자동 DM 유도 문구
                    </div>
                    <p className="text-slate-200 leading-relaxed font-bold">
                      {osmuResult.reelsSection.pinnedCommentCta}
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-[#1A1A2E] border border-white/10 space-y-1.5">
                    <div className="font-black text-[#c4b5fd]">
                      3. 수익화 목표 & 프로필 랜딩 URL
                    </div>
                    <p className="text-slate-200 leading-relaxed font-bold">
                      {osmuResult.monetizationGoal} (https://sgm.vercel.app/persona)
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </section>

      {/* ==================== [엔진 3] 30일 AI × SNS 수익화 콘텐츠 자동 캘린더 ==================== */}
      <section className="rounded-3xl bg-[#1A1A2E] border border-emerald-500/40 shadow-[0_20px_60px_rgba(0,0,0,0.6)] p-5 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-xs font-black">
              <Calendar className="w-3.5 h-3.5" />
              <span>엔진 3 · 1달 100만 조회수 & 블로그 자동 수익화 스케줄러</span>
            </div>
            <h3 className="text-lg sm:text-xl font-black text-white">
              📅 30일 사관M AI × SNS 콘텐츠 캘린더 자동 생성기
            </h3>
            <p className="text-xs text-slate-300">
              30일 치 블로그 2,000자 주제와 릴스 첫 3초 훅을 한 번에 기획하고, 원하는 날짜의{" "}
              <strong className="text-[#F59E0B]">[⚡ 이 주제로 OSMU 생성]</strong> 버튼만 누르면 즉시 원고가 완성됩니다.
            </p>
          </div>

          <button
            type="button"
            disabled={isGeneratingCalendar}
            onClick={handleGenerateCalendar}
            className="px-5 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-400 text-[#0F0F1A] font-black text-xs sm:text-sm shadow-lg hover:opacity-95 transition-all shrink-0 cursor-pointer disabled:opacity-50"
          >
            {isGeneratingCalendar
              ? "30일 전체 스케줄 설계 중..."
              : "📅 30일 수익화 캘린더 한 번에 생성하기"}
          </button>
        </div>

        {calendarResult && (
          <div className="space-y-4 pt-2">
            <div className="p-3.5 rounded-xl bg-[#0F0F1A] border border-emerald-500/30 text-xs text-emerald-300 font-bold">
              💡 {calendarResult.strategySummary}
            </div>

            <div className="overflow-x-auto rounded-2xl border border-white/10 max-h-[540px] overflow-y-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead className="sticky top-0 bg-[#0F0F1A] text-slate-300 border-b border-white/15 z-10">
                  <tr>
                    <th className="p-3 font-black w-20">일자</th>
                    <th className="p-3 font-black w-36">카테고리</th>
                    <th className="p-3 font-black">핵심 소재 & 블로그 제목</th>
                    <th className="p-3 font-black">릴스 첫 3초 훅(Hook)</th>
                    <th className="p-3 font-black w-40 text-center">
                      원클릭 원고 생성
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10 bg-[#1A1A2E]">
                  {calendarResult.days.map((item) => (
                    <tr key={item.day} className="hover:bg-white/5">
                      <td className="p-3 font-black text-[#F59E0B] align-top">
                        <div>Day {item.day}</div>
                        <div className="text-[10px] text-slate-400">
                          {item.weekLabel}
                        </div>
                      </td>
                      <td className="p-3 font-bold text-[#c4b5fd] align-top">
                        <div>{item.category}</div>
                        <div className="text-[10px] text-emerald-400 mt-0.5">
                          {item.monetizationPoint}
                        </div>
                      </td>
                      <td className="p-3 align-top space-y-1">
                        <div className="font-black text-white">
                          {item.blogSeoKeyword}
                        </div>
                        <div className="text-slate-300">
                          📝 {item.blogTitle}
                        </div>
                      </td>
                      <td className="p-3 text-slate-200 font-semibold align-top">
                        🎬 &ldquo;{item.reelsHook}&rdquo;
                      </td>
                      <td className="p-3 text-center align-top">
                        <button
                          type="button"
                          onClick={() => handleTriggerDayToOsmu(item)}
                          className="px-3 py-2 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#F59E0B] text-[#0F0F1A] font-black text-[11px] shadow hover:opacity-95 transition-all cursor-pointer"
                        >
                          ⚡ 이 주제로 OSMU 생성
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
