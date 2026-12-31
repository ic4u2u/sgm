"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Lock,
  ShieldCheck,
  Sparkles,
  Laptop,
  Server,
  Cpu,
  Layers,
  EyeOff,
  FileText,
  X,
  Loader2,
} from "lucide-react";
import {
  ALL_MBTI_TYPES,
  MbtiType,
  PersonaTripleAnalysis,
  runPersonaTripleAnalysis,
} from "@/lib/face-mbti-engine";
import {
  ATELIER_PRESETS,
  ATELIER_TIERS,
  AtelierPreset,
  AtelierTier,
  DUAL_PC_BLUEPRINT,
  anonymizeForCloudAI,
} from "@/lib/atelier-config";
import { loadSaasStore, saveSaasStore } from "@/lib/store-data";

const GYEOL_BRAND = {
  name: "GYEOL",
  korean: "결",
  fullName: "GYEOL | 결",
  subtitle: "PRIVATE ATELIER",
  logoSrc: "/brand/gyeol-logo-d1d.jpg",
} as const;

export default function AtelierPage() {
  const router = useRouter();
  const activeBrand = { name: GYEOL_BRAND.fullName };

  const [selectedPresetId, setSelectedPresetId] = useState<string>(ATELIER_PRESETS[0].id);
  const [name, setName] = useState(ATELIER_PRESETS[0].name);
  const [birthDate, setBirthDate] = useState(ATELIER_PRESETS[0].birthDate);
  const [birthTime, setBirthTime] = useState(ATELIER_PRESETS[0].birthTime);
  const [gender, setGender] = useState<"female" | "male">(ATELIER_PRESETS[0].gender);
  const [actualMbti, setActualMbti] = useState<MbtiType>(ATELIER_PRESETS[0].actualMbti);
  const [concern, setConcern] = useState(ATELIER_PRESETS[0].concern);
  const [faceFeatures, setFaceFeatures] = useState(ATELIER_PRESETS[0].faceFeatures);
  const [showPrivacyPayload, setShowPrivacyPayload] = useState(true);

  const [aiLoading, setAiLoading] = useState(false);
  const [aiNarrative, setAiNarrative] = useState<string | null>(null);
  const [aiAudit, setAiAudit] = useState<{
    enabled: boolean;
    clientToken: string | null;
    usedLiveGemini: boolean;
  } | null>(null);

  const [selectedTier, setSelectedTier] = useState<AtelierTier | null>(null);
  const [submittedNotice, setSubmittedNotice] = useState<string | null>(null);
  const [applicantContact, setApplicantContact] = useState("");

  const applyPreset = (preset: AtelierPreset) => {
    setSelectedPresetId(preset.id);
    setName(preset.name);
    setBirthDate(preset.birthDate);
    setBirthTime(preset.birthTime);
    setGender(preset.gender);
    setActualMbti(preset.actualMbti);
    setConcern(preset.concern);
    setFaceFeatures(preset.faceFeatures);
    setAiNarrative(null);
    setAiAudit(null);
  };

  const analysis: PersonaTripleAnalysis = useMemo(
    () =>
      runPersonaTripleAnalysis({
        name: name || "Client",
        birthDate: birthDate || "1995-09-12",
        birthTime: birthTime || "12:00",
        calendar: "solar",
        gender,
        actualMbti,
        faceFeatures,
        hasPhoto: false,
      }),
    [name, birthDate, birthTime, gender, actualMbti, faceFeatures]
  );

  const anonymized = useMemo(
    () =>
      anonymizeForCloudAI(
        analysis,
        concern,
        `VIP-${selectedPresetId.toUpperCase().slice(0, 6)}-01`
      ),
    [analysis, concern, selectedPresetId]
  );

  const handleGenerateDossier = async () => {
    setAiLoading(true);
    try {
      const store = loadSaasStore();
      const res = await fetch("/api/ai/persona-analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          birthDate,
          birthTime,
          calendar: "solar",
          gender,
          actualMbti,
          faceFeatures,
          privacyMode: true,
          tone: "editorial",
          concernText: concern,
          clientCode: anonymized.clientToken,
          model: "gemini-3-pro-preview",
          apiKey: store.merchant.geminiApiKey || undefined,
        }),
      });
      const rawText = await res.text();
      let data: {
        error?: string;
        usedLiveGemini?: boolean;
        analysis?: { aiDeepNarrative?: string };
        privacyAudit?: { enabled?: boolean; clientToken?: string };
      } = {};
      try {
        data = rawText ? JSON.parse(rawText) : {};
      } catch {
        throw new Error(
          res.ok
            ? "서버 응답을 해석할 수 없습니다. 잠시 후 다시 시도해 주세요."
            : `요청이 거부되었습니다 (HTTP ${res.status}). 미리보기 환경 제한일 수 있습니다.`
        );
      }
      if (!res.ok) throw new Error(data.error || `도시에 생성 실패 (HTTP ${res.status})`);
      setAiNarrative(data.analysis?.aiDeepNarrative || "");
      setAiAudit({
        enabled: Boolean(data.privacyAudit?.enabled),
        clientToken: data.privacyAudit?.clientToken ?? anonymized.clientToken,
        usedLiveGemini: Boolean(data.usedLiveGemini),
      });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "생성 중 오류가 발생했습니다.";
      setSubmittedNotice(`⚠️ ${msg}`);
    } finally {
      setAiLoading(false);
    }
  };

  const handleExportDossierReport = () => {
    const store = loadSaasStore();
    const newId = `rep-atelier-${Date.now()}`;
    const bodyText =
      aiNarrative ||
      `${analysis.mbtiGap.gapSummary}\n\n${analysis.mbtiGap.synergyTip}`;

    const newReport = {
      id: newId,
      customerId: `cust-${Date.now()}`,
      customerName: anonymized.clientToken,
      birthDate,
      birthTime,
      calendar: "solar" as const,
      gender,
      raw: analysis.manseRaw,
      productId: "prod-atelier-dossier",
      productName: `${activeBrand.name} Signature Dossier`,
      productCategory: "persona2030",
      coverTheme: "atelier-obsidian" as const,
      modelUsed: aiAudit?.usedLiveGemini ? "gemini-3-pro-preview" : "atelier-editorial-local",
      status: "COMPLETED" as const,
      createdAt: new Date().toISOString(),
      counselorComment: "Zero-Leak 로컬 익명화 모드로 생성된 프라이빗 전략 도시에입니다.",
      chapters: [
        {
          chapterNumber: 1,
          title: "Executive Summary · 3축 정합성 진단",
          subtitle: `${analysis.faceReading.animalType} · 일치도 ${analysis.mbtiGap.syncRate}%`,
          content: bodyText,
        },
        {
          chapterNumber: 2,
          title: "Personal Image Direction · 개운 스타일링",
          subtitle: analysis.faceReading.luckyStyling.personalColor,
          content: `보완 오행(용신): ${analysis.sajuSummary.yongsin}\n퍼스널 컬러: ${analysis.faceReading.luckyStyling.personalColor}\n패션 무드: ${analysis.faceReading.luckyStyling.fashionMood}\n핵심 아이템: ${analysis.faceReading.luckyStyling.luckyItem}`,
        },
      ],
    };

    store.reports = [newReport, ...store.reports];
    saveSaasStore(store);
    router.push(`/report/${newId}`);
  };

  const handleReserveSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTier) return;

    const record = {
      id: `req-${Date.now()}`,
      tierId: selectedTier.id,
      tierName: selectedTier.name,
      price: selectedTier.priceLabel,
      clientToken: anonymized.clientToken,
      contact: applicantContact.trim() || "(미입력)",
      createdAt: new Date().toISOString(),
    };

    try {
      const raw = localStorage.getItem("sgm_atelier_requests");
      const list = raw ? JSON.parse(raw) : [];
      localStorage.setItem("sgm_atelier_requests", JSON.stringify([record, ...list].slice(0, 20)));
    } catch {
      // localStorage 사용 불가 환경은 무시
    }

    setSubmittedNotice(
      `${selectedTier.name} 프라이빗 심사 신청이 로컬 기록(${anonymized.clientToken})으로 저장되었습니다.`
    );
    setApplicantContact("");
    setSelectedTier(null);
  };

  return (
    <div className="min-h-screen bg-[#09090B] text-[#F4F0E8] selection:bg-[#C8A97E]/30 selection:text-[#F4F0E8]">
      {/* 상단 내비게이션 */}
      <header className="sticky top-0 z-40 border-b border-[#C8A97E]/15 bg-[#09090B]/85 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/atelier" className="flex items-center gap-3 group">
            <svg
              className="w-6 h-8 shrink-0"
              viewBox="0 0 60 82"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <ellipse cx="30" cy="41" rx="25" ry="37" stroke="#C8A97E" strokeWidth="2.4" />
              <circle cx="30" cy="23" r="3" fill="#C8A97E" />
              <path d="M7 51C22 39 36 41 44 13" stroke="#C8A97E" strokeWidth="2.2" strokeLinecap="round" />
              <path d="M12 63C26 48 40 50 52 28" stroke="#C8A97E" strokeWidth="2.2" strokeLinecap="round" />
              <path d="M21 74C30 57 42 56 54 43" stroke="#C8A97E" strokeWidth="2.2" strokeLinecap="round" />
            </svg>
            <div className="leading-tight">
              <p
                className="text-sm font-medium tracking-[0.2em] text-[#F4F0E8] flex items-center gap-2"
                style={{ fontFamily: "var(--font-serif-kr), Georgia, serif" }}
              >
                <span className="italic">{GYEOL_BRAND.name}</span>
                <span className="h-3.5 w-px bg-[#C8A97E]/60" />
                <span className="text-[#C8A97E] tracking-normal">{GYEOL_BRAND.korean}</span>
              </p>
              <p className="text-[9px] tracking-[0.2em] text-[#9A948A] uppercase">
                {GYEOL_BRAND.subtitle}
              </p>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-xs tracking-[0.12em] text-[#B8B2A6]">
            <a href="#preview" className="hover:text-[#C8A97E] transition">
              3축 진단
            </a>
            <a href="#tiers" className="hover:text-[#C8A97E] transition">
              프로그램
            </a>
            <a href="#architecture" className="hover:text-[#C8A97E] transition">
              보안·아키텍처
            </a>
            <span className="h-3.5 w-px bg-[#C8A97E]/25" />
            <Link href="/persona" className="hover:text-[#F4F0E8] transition">
              기존 스튜디오
            </Link>
            <Link
              href="/dashboard"
              className="px-3.5 py-1.5 rounded-full border border-[#C8A97E]/40 text-[#C8A97E] hover:bg-[#C8A97E]/10 transition"
            >
              파트너 콘솔
            </Link>
          </nav>
        </div>
      </header>

      {/* 저장 완료 알림 */}
      {submittedNotice && (
        <div className="max-w-7xl mx-auto px-6 pt-6">
          <div className="flex items-center justify-between gap-4 rounded-xl border border-[#C8A97E]/40 bg-[#141210] px-5 py-3.5 text-xs text-[#E8DFCE]">
            <div className="flex items-center gap-2.5">
              <Check className="w-4 h-4 text-[#C8A97E] shrink-0" />
              <span>{submittedNotice}</span>
            </div>
            <button
              onClick={() => setSubmittedNotice(null)}
              className="text-[#9A948A] hover:text-[#F4F0E8]"
              aria-label="알림 닫기"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* 히어로 */}
      <section className="relative overflow-hidden border-b border-[#C8A97E]/10">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[420px] rounded-full bg-[#C8A97E]/8 blur-[120px] pointer-events-none" />
        <div className="max-w-5xl mx-auto px-6 pt-20 pb-20 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#C8A97E]/25 bg-[#121110] text-[11px] tracking-[0.18em] text-[#C8A97E] uppercase mb-8">
            <Lock className="w-3 h-3" />
            Zero-Leak Local Vault · OPCT · ZERA · AKAR · ELDO
          </div>

          <h1
            className="text-3xl sm:text-5xl lg:text-6xl font-medium tracking-tight leading-[1.2] text-[#F4F0E8]"
            style={{ fontFamily: "var(--font-serif-kr), Georgia, serif" }}
          >
            운명은 맞추는 것이 아니라,
            <br />
            <span className="text-[#C8A97E]">정교하게 설계</span>하는 것입니다.
          </h1>

          <p className="mt-7 text-sm sm:text-base text-[#A8A298] max-w-2xl mx-auto leading-relaxed font-light">
            사주(선천 본캐), 관상(외면 아우라), MBTI(사회적 페르소나) 3축을 교차 해부해
            2030 리더·전문직·커플의 커리어와 관계 타이밍을 제안하는 프라이빗 전략 아틀리에.
            고객의 얼굴과 원본 명식은 로컬 금고에 격리되어 외부에 남지 않습니다.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#tiers"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#C8A97E] text-[#09090B] text-xs font-semibold tracking-[0.14em] uppercase hover:bg-[#D8BB92] transition"
            >
              프로그램 살펴보기
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#preview"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-[#C8A97E]/30 text-[#E5DEC9] text-xs font-medium tracking-[0.12em] hover:border-[#C8A97E]/60 transition"
            >
              3축 진단 · 익명화 시연
            </a>
          </div>

          <div className="mt-14 pt-8 border-t border-[#C8A97E]/10 grid grid-cols-2 sm:grid-cols-4 gap-6 text-left">
            {[
              { k: "ARCHITECTURE", v: "3-Axis Precision", d: "사주 · 관상 · MBTI 교차 분석" },
              { k: "PRIVACY", v: "Local-First Shield", d: "실명·원본 사진 외부 차단" },
              { k: "MEMORY", v: "AKAR Private Room", d: "고객별 1:1 장기 기억 축적" },
              { k: "DELIVERY", v: "Master Approved", d: "AI 초안 + 대표님 최종 감수" },
            ].map((item) => (
              <div key={item.k}>
                <p className="text-[10px] tracking-[0.2em] text-[#8A8378] uppercase">{item.k}</p>
                <p className="mt-1 text-sm font-medium text-[#F4F0E8]">{item.v}</p>
                <p className="mt-0.5 text-xs text-[#8A8378]">{item.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 섹션 1: 3축 라이브 진단 & 클라우드 익명화 브릿지 시연 */}
      <section id="preview" className="max-w-7xl mx-auto px-6 py-20 border-b border-[#C8A97E]/10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-[11px] tracking-[0.22em] text-[#C8A97E] uppercase mb-2">
              01 · Live 3-Axis Preview
            </p>
            <h2
              className="text-2xl sm:text-3xl font-medium text-[#F4F0E8]"
              style={{ fontFamily: "var(--font-serif-kr), Georgia, serif" }}
            >
              본캐 · 아우라 · 부캐 정합성 프리뷰
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {ATELIER_PRESETS.map((preset) => (
              <button
                key={preset.id}
                onClick={() => applyPreset(preset)}
                className={`px-3.5 py-2 rounded-full text-xs border transition cursor-pointer ${
                  selectedPresetId === preset.id
                    ? "border-[#C8A97E] bg-[#C8A97E]/15 text-[#F4F0E8]"
                    : "border-white/10 text-[#9A948A] hover:border-[#C8A97E]/40 hover:text-[#F4F0E8]"
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* 좌측: 최소 입력 패널 */}
          <div className="lg:col-span-5 rounded-2xl border border-[#C8A97E]/15 bg-[#101013] p-7 space-y-5">
            <div className="flex items-center justify-between border-b border-white/5 pb-4">
              <span className="text-xs font-medium tracking-[0.14em] text-[#C8A97E] uppercase">
                Client Profile
              </span>
              <span className="text-[11px] text-[#8A8378] flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#C8A97E]" />
                로컬 메모리 연산
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] text-[#9A948A] mb-1.5">성함 (익명화 대상)</label>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-lg bg-[#09090B] border border-white/10 px-3.5 py-2.5 text-sm text-[#F4F0E8] focus:outline-none focus:border-[#C8A97E]"
                />
              </div>
              <div>
                <label className="block text-[11px] text-[#9A948A] mb-1.5">성별</label>
                <div className="grid grid-cols-2 gap-2">
                  {(["female", "male"] as const).map((g) => (
                    <button
                      key={g}
                      onClick={() => setGender(g)}
                      className={`py-2.5 rounded-lg text-xs border cursor-pointer transition ${
                        gender === g
                          ? "border-[#C8A97E] bg-[#C8A97E]/15 text-[#F4F0E8]"
                          : "border-white/10 bg-[#09090B] text-[#8A8378]"
                      }`}
                    >
                      {g === "female" ? "여성" : "남성"}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] text-[#9A948A] mb-1.5">생년월일</label>
                <input
                  type="date"
                  value={birthDate}
                  onChange={(e) => setBirthDate(e.target.value)}
                  className="w-full rounded-lg bg-[#09090B] border border-white/10 px-3.5 py-2.5 text-sm text-[#F4F0E8] focus:outline-none focus:border-[#C8A97E]"
                />
              </div>
              <div>
                <label className="block text-[11px] text-[#9A948A] mb-1.5">출생 시각</label>
                <input
                  type="time"
                  value={birthTime}
                  onChange={(e) => setBirthTime(e.target.value)}
                  className="w-full rounded-lg bg-[#09090B] border border-white/10 px-3.5 py-2.5 text-sm text-[#F4F0E8] focus:outline-none focus:border-[#C8A97E]"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] text-[#9A948A] mb-1.5">현재 사회적 MBTI (부캐)</label>
              <select
                value={actualMbti}
                onChange={(e) => setActualMbti(e.target.value as MbtiType)}
                className="w-full rounded-lg bg-[#09090B] border border-white/10 px-3.5 py-2.5 text-sm text-[#F4F0E8] focus:outline-none focus:border-[#C8A97E]"
              >
                {ALL_MBTI_TYPES.map((type) => (
                  <option key={type} value={type} className="bg-[#09090B]">
                    {type}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] text-[#9A948A] mb-1.5">핵심 의사결정 고민</label>
              <textarea
                rows={3}
                value={concern}
                onChange={(e) => setConcern(e.target.value)}
                className="w-full rounded-lg bg-[#09090B] border border-white/10 px-3.5 py-2.5 text-xs leading-relaxed text-[#F4F0E8] focus:outline-none focus:border-[#C8A97E]"
              />
            </div>

            <div className="pt-2 border-t border-white/5 flex items-center justify-between text-xs text-[#9A948A]">
              <span>세밀한 관상 사진/이목구비 선택</span>
              <Link
                href="/persona"
                className="text-[#C8A97E] hover:underline inline-flex items-center gap-1"
              >
                스튜디오에서 열기 <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* 우측: 하이엔드 요약 도시에 카드 + 익명화 브릿지 */}
          <div className="lg:col-span-7 space-y-6">
            <div className="rounded-2xl border border-[#C8A97E]/25 bg-gradient-to-br from-[#141311] to-[#0D0D10] p-8">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#C8A97E]/15 pb-6">
                <div>
                  <p className="text-[10px] tracking-[0.22em] text-[#C8A97E] uppercase">
                    Executive Summary Dossier
                  </p>
                  <h3
                    className="mt-1.5 text-2xl font-medium text-[#F4F0E8]"
                    style={{ fontFamily: "var(--font-serif-kr), Georgia, serif" }}
                  >
                    {analysis.faceReading.animalType}
                  </h3>
                  <p className="mt-1 text-xs text-[#A8A298]">
                    {analysis.sajuSummary.pillarsText} · 용신(보완 오행){" "}
                    <span className="text-[#C8A97E] font-medium">
                      {analysis.sajuSummary.yongsin}
                    </span>
                  </p>
                </div>

                <div className="text-right">
                  <p className="text-[10px] tracking-[0.18em] text-[#8A8378] uppercase">
                    3-Axis Sync
                  </p>
                  <p className="text-3xl font-light text-[#C8A97E] tabular-nums">
                    {analysis.mbtiGap.syncRate}
                    <span className="text-sm ml-0.5">%</span>
                  </p>
                </div>
              </div>

              <div className="grid sm:grid-cols-3 gap-4 py-6 border-b border-white/5">
                <div className="rounded-xl bg-[#09090B]/70 border border-white/5 p-4">
                  <p className="text-[10px] tracking-[0.16em] text-[#8A8378] uppercase">
                    선천 본캐 (사주)
                  </p>
                  <p className="mt-1.5 text-lg font-medium text-[#F4F0E8]">
                    {analysis.innateMbti.type}
                  </p>
                  <p className="mt-1 text-[11px] text-[#9A948A] leading-relaxed">
                    {analysis.innateMbti.nickname}
                  </p>
                </div>
                <div className="rounded-xl bg-[#09090B]/70 border border-white/5 p-4">
                  <p className="text-[10px] tracking-[0.16em] text-[#8A8378] uppercase">
                    사회적 부캐 (MBTI)
                  </p>
                  <p className="mt-1.5 text-lg font-medium text-[#F4F0E8]">
                    {analysis.mbtiGap.actualMbti}
                  </p>
                  <p className="mt-1 text-[11px] text-[#9A948A] leading-relaxed">
                    {analysis.mbtiGap.gapTitle}
                  </p>
                </div>
                <div className="rounded-xl bg-[#09090B]/70 border border-white/5 p-4">
                  <p className="text-[10px] tracking-[0.16em] text-[#8A8378] uppercase">
                    개운 퍼스널 컬러
                  </p>
                  <div className="mt-2 flex items-center gap-2.5">
                    <span
                      className="w-5 h-5 rounded-full border border-white/20 shrink-0"
                      style={{ backgroundColor: analysis.faceReading.luckyStyling.colorHex }}
                    />
                    <span className="text-xs font-medium text-[#F4F0E8]">
                      {analysis.faceReading.luckyStyling.personalColor}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[11px] text-[#9A948A]">
                    {analysis.faceReading.luckyStyling.fashionMood}
                  </p>
                </div>
              </div>

              <div className="pt-6 space-y-3">
                <p className="text-xs leading-relaxed text-[#D8D2C6]">
                  {analysis.mbtiGap.gapSummary}
                </p>
                <p className="text-xs leading-relaxed text-[#A8A298]">
                  <span className="text-[#C8A97E] font-medium mr-1.5">Atelier 처방:</span>
                  {analysis.mbtiGap.synergyTip}
                </p>
              </div>

              <div className="mt-6 pt-6 border-t border-white/10 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleGenerateDossier}
                  disabled={aiLoading}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#C8A97E] text-[#09090B] text-xs font-semibold tracking-[0.08em] hover:bg-[#D8BB92] disabled:opacity-60 transition cursor-pointer"
                >
                  {aiLoading ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      익명화 도시에 생성 중...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-3.5 h-3.5" />
                      AI 도시에 생성 (Zero-Leak)
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleExportDossierReport}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#C8A97E]/40 text-xs text-[#E8DFCE] hover:bg-[#C8A97E]/10 transition cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5" />
                  리포트 뷰어·PDF로 내보내기
                </button>
              </div>

              {aiNarrative && (
                <div className="mt-6 rounded-xl border border-[#C8A97E]/25 bg-[#09090B]/80 p-5 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-white/10">
                    <span className="text-[10px] tracking-[0.18em] text-[#C8A97E] uppercase">
                      Editorial Dossier Draft
                    </span>
                    {aiAudit && (
                      <span className="text-[10px] text-[#9A948A] flex items-center gap-1.5">
                        <ShieldCheck className="w-3.5 h-3.5 text-[#C8A97E]" />
                        {aiAudit.enabled ? `익명화(${aiAudit.clientToken})` : "일반"} ·{" "}
                        {aiAudit.usedLiveGemini ? "Gemini Live" : "내장 에디토리얼 엔진"}
                      </span>
                    )}
                  </div>
                  <div className="whitespace-pre-wrap text-xs leading-7 text-[#E3DDD2]">
                    {aiNarrative}
                  </div>
                </div>
              )}
            </div>

            {/* 하이브리드 보안 익명화 프리뷰 */}
            <div className="rounded-2xl border border-white/10 bg-[#0E0E11] p-6">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2.5">
                  <EyeOff className="w-4 h-4 text-[#C8A97E]" />
                  <div>
                    <p className="text-xs font-medium text-[#F4F0E8]">
                      Zero-Leak Hybrid Bridge (클라우드 AI 전송 전 익명화)
                    </p>
                    <p className="text-[11px] text-[#8A8378]">
                      ZERA Pico가 개인정보를 마스킹한 뒤 구조 데이터만 Gemini 3 Pro에 전달합니다.
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setShowPrivacyPayload((v) => !v)}
                  className="text-[11px] text-[#C8A97E] hover:underline shrink-0 cursor-pointer"
                >
                  {showPrivacyPayload ? "숨기기" : "페이로드 보기"}
                </button>
              </div>

              {showPrivacyPayload && (
                <div className="mt-4 grid sm:grid-cols-2 gap-4 pt-4 border-t border-white/5">
                  <div className="space-y-2">
                    <p className="text-[10px] tracking-[0.18em] text-[#8A8378] uppercase">
                      로컬 격리 (외부 미전송)
                    </p>
                    {anonymized.strippedFields.map((item) => (
                      <div key={item} className="flex items-center gap-2 text-xs text-[#C8C2B6]">
                        <Check className="w-3.5 h-3.5 text-[#C8A97E] shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                  <div>
                    <p className="text-[10px] tracking-[0.18em] text-[#8A8378] uppercase mb-2">
                      익명화 JSON 페이로드
                    </p>
                    <pre className="rounded-lg bg-[#09090B] border border-white/10 p-3 text-[10px] leading-relaxed text-[#B8B2A6] whitespace-pre-wrap break-words">
                      {JSON.stringify(
                        {
                          clientToken: anonymized.clientToken,
                          pillarsText: anonymized.pillarsText,
                          yongsin: anonymized.yongsin,
                          mbti: `${anonymized.innateMbti}→${anonymized.actualMbti}`,
                          animalType: anonymized.animalType,
                        },
                        null,
                        2
                      )}
                    </pre>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 섹션 2: 하이티켓 가격 사다리 */}
      <section id="tiers" className="max-w-7xl mx-auto px-6 py-20 border-b border-[#C8A97E]/10">
        <div className="mb-12">
          <p className="text-[11px] tracking-[0.22em] text-[#C8A97E] uppercase mb-2">
            02 · Private Program Ladder
          </p>
          <h2
            className="text-2xl sm:text-3xl font-medium text-[#F4F0E8]"
            style={{ fontFamily: "var(--font-serif-kr), Georgia, serif" }}
          >
            고가 프리미엄 서비스 라인업
          </h2>
          <p className="mt-2 text-sm text-[#9A948A]">
            저가 박리다매 경쟁에서 벗어나, 마스터 감수와 장기 기억 컨시어지 중심의 4단계 구조로 설계했습니다.
          </p>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
          {ATELIER_TIERS.map((tier) => {
            const isHighlighted = tier.badge === "SIGNATURE";
            return (
              <div
                key={tier.id}
                className={`rounded-2xl p-6 flex flex-col justify-between border transition ${
                  isHighlighted
                    ? "border-[#C8A97E]/60 bg-gradient-to-b from-[#171410] to-[#0E0E11]"
                    : "border-white/10 bg-[#101013] hover:border-[#C8A97E]/35"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="text-[10px] tracking-[0.2em] text-[#8A8378] uppercase">
                      {tier.code}
                    </span>
                    {tier.badge && (
                      <span className="text-[9px] tracking-[0.18em] px-2 py-0.5 rounded-full border border-[#C8A97E]/50 text-[#C8A97E]">
                        {tier.badge}
                      </span>
                    )}
                  </div>

                  <h3
                    className="text-lg font-medium text-[#F4F0E8]"
                    style={{ fontFamily: "var(--font-serif-kr), Georgia, serif" }}
                  >
                    {tier.name}
                  </h3>
                  <p className="mt-1 text-xs text-[#9A948A]">{tier.subtitle}</p>

                  <div className="mt-5 pb-5 border-b border-white/5">
                    <p className="text-2xl font-light text-[#C8A97E] tabular-nums">
                      {tier.priceLabel}
                    </p>
                    <p className="mt-1 text-[11px] text-[#8A8378]">
                      {tier.billingCycle} · {tier.turnaround}
                    </p>
                  </div>

                  <ul className="mt-5 space-y-2.5">
                    {tier.deliverables.map((d) => (
                      <li key={d} className="flex items-start gap-2 text-xs text-[#D0CAC0] leading-relaxed">
                        <Sparkles className="w-3.5 h-3.5 text-[#C8A97E] shrink-0 mt-0.5" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-4 border-t border-white/5 space-y-3">
                  <p className="text-[10px] text-[#8A8378] leading-relaxed">
                    <span className="text-[#C8A97E]/80">운영 스택:</span> {tier.stackNote}
                  </p>
                  <button
                    onClick={() => setSelectedTier(tier)}
                    className={`w-full py-2.5 rounded-full text-xs font-medium tracking-[0.1em] transition cursor-pointer ${
                      isHighlighted
                        ? "bg-[#C8A97E] text-[#09090B] hover:bg-[#D8BB92]"
                        : "border border-[#C8A97E]/40 text-[#E8DFCE] hover:bg-[#C8A97E]/10"
                    }`}
                  >
                    프라이빗 신청 테스트
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 섹션 3: 사무실 PC + 집 PC 하이브리드 아키텍처 */}
      <section id="architecture" className="max-w-7xl mx-auto px-6 py-20">
        <div className="mb-12">
          <p className="text-[11px] tracking-[0.22em] text-[#C8A97E] uppercase mb-2">
            03 · Dual-PC Hybrid Operations
          </p>
          <h2
            className="text-2xl sm:text-3xl font-medium text-[#F4F0E8]"
            style={{ fontFamily: "var(--font-serif-kr), Georgia, serif" }}
          >
            추가 하드웨어 비용 ₩0 · 2-PC 분업 구조
          </h2>
          <p className="mt-2 text-sm text-[#9A948A]">
            사무실 PC는 가벼운 지휘소로, 집 PC는 24시간 보안 금고 &amp; ZERA Pico 워커로 분리해 효율을 극대화합니다.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {DUAL_PC_BLUEPRINT.map((item, idx) => {
            const Icon = idx === 0 ? Laptop : idx === 1 ? Server : Cpu;
            return (
              <div
                key={item.node}
                className="rounded-2xl border border-white/10 bg-[#101013] p-6 space-y-4"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl border border-[#C8A97E]/30 bg-[#C8A97E]/10 flex items-center justify-center">
                    <Icon className="w-4 h-4 text-[#C8A97E]" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#F4F0E8]">{item.node}</p>
                    <p className="text-[11px] text-[#8A8378]">{item.spec}</p>
                  </div>
                </div>

                <p className="text-xs font-medium text-[#C8A97E]">{item.role}</p>

                <div className="flex flex-wrap gap-1.5">
                  {item.tools.map((tool) => (
                    <span
                      key={tool}
                      className="text-[10px] px-2.5 py-1 rounded-full bg-[#09090B] border border-white/10 text-[#C8C2B6]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>

                <p className="text-xs text-[#9A948A] leading-relaxed">{item.policy}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-10 rounded-2xl border border-[#C8A97E]/20 bg-[#11100E] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <Layers className="w-5 h-5 text-[#C8A97E] shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-[#F4F0E8]">
                상세 설치 · OPCT 루틴 템플릿 가이드 포함
              </p>
              <p className="text-xs text-[#9A948A] mt-0.5">
                저장소의 <code className="text-[#C8A97E]">docs/ATELIER_WORKFLOW_GUIDE.md</code>에서
                사무실/집 PC 세팅 체크리스트와 3대 루틴을 바로 확인하실 수 있습니다.
              </p>
            </div>
          </div>
          <Link
            href="/persona"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#C8A97E]/40 text-xs text-[#E8DFCE] hover:bg-[#C8A97E]/10 transition shrink-0"
          >
            <FileText className="w-3.5 h-3.5" />
            기존 /persona 연동 보기
          </Link>
        </div>
      </section>

      {/* 프라이빗 신청 모달 */}
      {selectedTier && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-2xl border border-[#C8A97E]/30 bg-[#111114] p-7 space-y-5">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[10px] tracking-[0.2em] text-[#C8A97E] uppercase">
                  Private Screening Request
                </p>
                <h3
                  className="mt-1 text-xl font-medium text-[#F4F0E8]"
                  style={{ fontFamily: "var(--font-serif-kr), Georgia, serif" }}
                >
                  {selectedTier.name}
                </h3>
                <p className="text-xs text-[#9A948A] mt-0.5">
                  {selectedTier.priceLabel} · {selectedTier.billingCycle}
                </p>
              </div>
              <button
                onClick={() => setSelectedTier(null)}
                className="text-[#8A8378] hover:text-[#F4F0E8] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleReserveSubmit} className="space-y-4">
              <div className="rounded-lg bg-[#09090B] border border-white/10 p-3.5 text-xs text-[#B8B2A6] space-y-1">
                <p>
                  할당 예정 AKAR 룸:{" "}
                  <span className="text-[#C8A97E] font-mono">{anonymized.clientToken}</span>
                </p>
                <p>예상 AI API 원가: 최소 익명화 파이프라인 적용</p>
              </div>

              <div>
                <label className="block text-[11px] text-[#9A948A] mb-1.5">
                  회신 받을 연락처 또는 이메일 (로컬 테스트 저장)
                </label>
                <input
                  required
                  value={applicantContact}
                  onChange={(e) => setApplicantContact(e.target.value)}
                  placeholder="예: client@example.com"
                  className="w-full rounded-lg bg-[#09090B] border border-white/10 px-3.5 py-2.5 text-sm text-[#F4F0E8] focus:outline-none focus:border-[#C8A97E]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-full bg-[#C8A97E] text-[#09090B] text-xs font-semibold tracking-[0.12em] uppercase hover:bg-[#D8BB92] transition cursor-pointer"
              >
                신청 접수 (로컬 데모)
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
