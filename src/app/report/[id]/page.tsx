"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
  Printer,
  Share2,
  ArrowLeft,
  Sparkles,
  Check,
  Edit3,
  Save,
  BookOpen,
  Award,
  ShieldCheck,
  Headphones,
  MessageSquare,
} from "lucide-react";
import { loadSaasStore, saveSaasStore, ReportItem } from "@/lib/store-data";
import {
  OHAENG_AMULET_STYLES,
  type OhaengAmuletStyle,
} from "@/lib/gyeol-digital-catalog";
import { OhaengGlyph } from "@/components/gyeol/OhaengGlyph";

const COVER_THEMES: Record<
  ReportItem["coverTheme"],
  { name: string; bg: string; accent: string; border: string; badge: string }
> = {
  "atelier-obsidian": {
    name: "옵시디언 & 샴페인 골드 (GYEOL 시그니처)",
    bg: "from-[#09090B] via-[#15120E] to-[#09090B]",
    accent: "text-[#C8A97E]",
    border: "border-[#C8A97E]/45",
    badge: "bg-[#C8A97E]/15 text-[#E8CFA6] border border-[#C8A97E]/30",
  },
  "royal-navy": {
    name: "로얄 네이비 & 골드",
    bg: "from-slate-950 via-indigo-950 to-slate-900",
    accent: "text-amber-300",
    border: "border-amber-400/30",
    badge: "bg-amber-400/20 text-amber-200",
  },
  "oriental-gold": {
    name: "오리엔탈 황금 고서",
    bg: "from-stone-900 via-amber-950 to-stone-900",
    accent: "text-amber-200",
    border: "border-amber-300/30",
    badge: "bg-amber-300/20 text-amber-100",
  },
  "ink-crimson": {
    name: "먹빛 & 주홍 인장",
    bg: "from-zinc-950 via-rose-950 to-zinc-900",
    accent: "text-rose-300",
    border: "border-rose-400/30",
    badge: "bg-rose-400/20 text-rose-200",
  },
  "jade-forest": {
    name: "비취 청록 & 금박",
    bg: "from-emerald-950 via-teal-950 to-stone-950",
    accent: "text-emerald-300",
    border: "border-emerald-400/30",
    badge: "bg-emerald-400/20 text-emerald-200",
  },
};

function detectElementId(yongsinText?: string): OhaengAmuletStyle["id"] {
  if (!yongsinText) return "earth";
  if (yongsinText.includes("목") || yongsinText.includes("木")) return "wood";
  if (yongsinText.includes("화") || yongsinText.includes("火")) return "fire";
  if (yongsinText.includes("토") || yongsinText.includes("土")) return "earth";
  if (yongsinText.includes("금") || yongsinText.includes("金")) return "metal";
  if (yongsinText.includes("수") || yongsinText.includes("水")) return "water";
  return "earth";
}

function GyeolSealSvg({ className = "w-7 h-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 80" fill="none" className={className} aria-hidden="true">
      <rect
        x="4"
        y="4"
        width="56"
        height="72"
        rx="28"
        stroke="#C8A97E"
        strokeWidth="2.2"
        fill="#0B0B0D"
      />
      <rect
        x="9"
        y="9"
        width="46"
        height="62"
        rx="23"
        stroke="#C8A97E"
        strokeWidth="0.8"
        strokeOpacity="0.45"
      />
      <path
        d="M19 29C27 23 38 23 45 29"
        stroke="#C8A97E"
        strokeWidth="2.3"
        strokeLinecap="round"
      />
      <path
        d="M18 40C27 33 38 33 46 40"
        stroke="#C8A97E"
        strokeWidth="2.3"
        strokeLinecap="round"
      />
      <path
        d="M21 51C28 45 37 45 43 51"
        stroke="#C8A97E"
        strokeWidth="2.3"
        strokeLinecap="round"
      />
      <circle cx="44" cy="21" r="2.6" fill="#C8A97E" />
    </svg>
  );
}

export default function ReportViewerPage() {
  const params = useParams();
  const reportId = typeof params?.id === "string" ? params.id : "rep-sample-001";

  const [report, setReport] = useState<ReportItem | null>(null);
  const [shopName, setShopName] = useState("GYEOL | 결 아틀리에");
  const [copied, setCopied] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [counselorNote, setCounselorNote] = useState("");
  const [savedToast, setSavedToast] = useState(false);
  const [selectedAmuletId, setSelectedAmuletId] =
    useState<OhaengAmuletStyle["id"]>("earth");

  useEffect(() => {
    const store = loadSaasStore();
    setShopName(store.merchant.merchantName || "GYEOL | 결 아틀리에");
    const found =
      store.reports.find((r) => r.id === reportId) || store.reports[0] || null;
    if (found) {
      setReport(found);
      setCounselorNote(found.counselorComment || "");
      const detected = detectElementId(found.raw?.yongsin?.data?.[1]?.[1]);
      setSelectedAmuletId(detected);
    }
  }, [reportId]);

  const activeAmulet = useMemo(
    () =>
      OHAENG_AMULET_STYLES.find((a) => a.id === selectedAmuletId) ||
      OHAENG_AMULET_STYLES[0],
    [selectedAmuletId]
  );

  const handleThemeChange = (theme: ReportItem["coverTheme"]) => {
    if (!report) return;
    const updated = { ...report, coverTheme: theme };
    setReport(updated);
    const store = loadSaasStore();
    store.reports = store.reports.map((r) => (r.id === report.id ? updated : r));
    saveSaasStore(store);
  };

  const handleSaveEdits = () => {
    if (!report) return;
    const updated = { ...report, counselorComment: counselorNote };
    setReport(updated);
    const store = loadSaasStore();
    store.reports = store.reports.map((r) => (r.id === report.id ? updated : r));
    saveSaasStore(store);
    setEditMode(false);
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 2000);
  };

  const handleChapterChange = (idx: number, newContent: string) => {
    if (!report) return;
    const nextChapters = [...report.chapters];
    nextChapters[idx] = { ...nextChapters[idx], content: newContent };
    setReport({ ...report, chapters: nextChapters });
  };

  const handleCopyShareLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  if (!report) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#09090B] text-[#F4F0E8] p-6">
        <div className="bg-[#121216] border border-[#C8A97E]/30 rounded-3xl p-8 text-center max-w-md">
          <GyeolSealSvg className="w-10 h-12 mx-auto mb-4" />
          <p className="font-semibold mb-4">프라이빗 결 리포트를 불러오는 중입니다...</p>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#C8A97E] text-[#09090B] text-sm font-bold"
          >
            <ArrowLeft className="w-4 h-4" />
            대시보드로 이동
          </Link>
        </div>
      </div>
    );
  }

  const theme = COVER_THEMES[report.coverTheme] || COVER_THEMES["atelier-obsidian"];
  const pillarRows = report.raw?.pillar?.data || [];
  const yongsinRow = report.raw?.yongsin?.data?.[1] || [];
  const yinyangRow = report.raw?.yinyang?.data?.[1] || [];
  const daeunRows = (report.raw?.daeun?.data || []).slice(1, 9);
  const prescribedElementId = detectElementId(yongsinRow[1]);
  const prescribedElement =
    OHAENG_AMULET_STYLES.find((a) => a.id === prescribedElementId) ||
    OHAENG_AMULET_STYLES[0];

  return (
    <div className="min-h-screen bg-[#f4f1ea] text-stone-900 pb-20 print:bg-white print:pb-0">
      <style>{`
        @media print {
          @page {
            size: A4 portrait;
            margin: 12mm;
          }
          body {
            background: #ffffff !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          .print-page-break {
            page-break-before: always;
            break-before: page;
          }
          .print-avoid-break {
            break-inside: avoid;
            page-break-inside: avoid;
          }
          .gyeol-orbit-cw,
          .gyeol-orbit-ccw,
          .gyeol-energy-ring,
          .gyeol-energy-ring-delay,
          .gyeol-cosmic-stream,
          .gyeol-star,
          .gyeol-nebula,
          .gyeol-hanja-alive,
          .gyeol-emblem-earth,
          .gyeol-emblem-metal,
          .gyeol-emblem-water,
          .gyeol-emblem-fire,
          .gyeol-emblem-wood {
            animation: none !important;
          }
        }
      `}</style>

      {/* 상단 고정 컨트롤 바 (인쇄 시 숨김) */}
      <header className="sticky top-0 z-40 bg-[#09090B]/95 backdrop-blur-md text-[#F4F0E8] border-b border-[#C8A97E]/25 print:hidden">
        <div className="max-w-4xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] text-[#E6E0D4] border border-white/10"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              CRM
            </Link>
            <div className="flex items-center gap-2">
              <GyeolSealSvg className="w-5 h-6 hidden sm:block" />
              <div>
                <span className="text-xs font-bold text-[#C8A97E] block">
                  GYEOL | 결 · {report.customerName}님
                </span>
                <span className="font-data text-[10.5px] text-[#A8A296]">
                  {report.productName} · Zero-Leak 검수본
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={report.coverTheme}
              onChange={(e) =>
                handleThemeChange(e.target.value as ReportItem["coverTheme"])
              }
              className="text-xs bg-[#141418] border border-white/15 text-[#E6E0D4] rounded-lg px-2.5 py-1.5"
              aria-label="표지 테마 변경"
            >
              {Object.entries(COVER_THEMES).map(([k, v]) => (
                <option key={k} value={k}>
                  표지: {v.name}
                </option>
              ))}
            </select>

            {editMode ? (
              <button
                type="button"
                onClick={handleSaveEdits}
                className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white"
              >
                <Save className="w-3.5 h-3.5" />
                저장
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setEditMode(true)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] text-[#E6E0D4] border border-white/10"
              >
                <Edit3 className="w-3.5 h-3.5" />
                첨삭·편집
              </button>
            )}

            <button
              type="button"
              onClick={handleCopyShareLink}
              className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] text-[#E6E0D4] border border-white/10"
            >
              {copied ? (
                <Check className="w-3.5 h-3.5 text-emerald-400" />
              ) : (
                <Share2 className="w-3.5 h-3.5" />
              )}
              {copied ? "복사됨" : "링크 복사"}
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 text-xs font-bold px-4 py-1.5 rounded-lg bg-[#C8A97E] hover:bg-[#D8BC95] text-[#09090B] shadow-sm"
            >
              <Printer className="w-3.5 h-3.5" />
              A4 PDF 저장 / 인쇄
            </button>
          </div>
        </div>
      </header>

      {savedToast && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#09090B] border border-[#C8A97E]/50 text-[#E8CFA6] px-4 py-2.5 rounded-xl text-xs font-bold shadow-xl print:hidden">
          ✓ 리포트 본문 및 마스터 첨삭이 저장되었습니다.
        </div>
      )}

      {/* A4 리포트 컨테이너 */}
      <main className="max-w-4xl mx-auto px-4 pt-8 space-y-8 print:px-0 print:pt-0 print:space-y-6">
        {/* 1. 명품 GYEOL | 결 표지 (Cover Page) */}
        <section
          className={`print-avoid-break relative overflow-hidden rounded-3xl bg-gradient-to-br ${theme.bg} text-[#F4F0E8] p-8 md:p-14 shadow-2xl border ${theme.border} print:rounded-2xl`}
        >
          {/* 은은한 샴페인 골드 앰비언트 글로우 */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full opacity-25 blur-3xl print:hidden"
            style={{
              background:
                "radial-gradient(circle, rgba(200,169,126,0.65) 0%, transparent 72%)",
            }}
          />

          <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-6 mb-10">
            <div className="flex items-center gap-3">
              <GyeolSealSvg className="w-8 h-10" />
              <div>
                <div
                  className="text-sm tracking-[0.22em] text-[#C8A97E] italic leading-none"
                  style={{ fontFamily: "var(--font-serif)" }}
                >
                  GYEOL | 결
                </div>
                <div className="font-data text-[10px] tracking-[0.16em] text-stone-400 uppercase mt-1">
                  Private Digital Dossier
                </div>
              </div>
            </div>
            <span className={`font-data text-[11px] font-semibold px-3 py-1 rounded-full ${theme.badge}`}>
              {shopName} · 마스터 검수본
            </span>
          </div>

          <div className="relative z-10 my-10 md:my-16 space-y-5">
            <p className={`font-data text-xs font-semibold tracking-[0.2em] uppercase ${theme.accent}`}>
              SAJU × GWANSANG × MBTI · 3-AXIS SYNTHESIS
            </p>
            <h1
              className="text-3xl md:text-5xl font-medium leading-[1.25] tracking-tight"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              {report.customerName}님의
              <br />
              <span className="text-[#C8A97E]">{report.productName}</span>
            </h1>
            <p className="text-stone-300 text-sm md:text-base max-w-2xl leading-[1.75] pt-2 break-keep">
              타고난 결(사주 원국), 드러난 결(관상 아우라), 마음의 결(MBTI)을 하나로 교차해
              설계한 평생 소장용 100% 디지털 전략 도시에입니다. 인쇄용 A4 PDF로 저장해 언제든
              곁에 두실 수 있습니다.
            </p>
          </div>

          <div className="relative z-10 grid sm:grid-cols-3 gap-4 pt-8 border-t border-white/15 text-xs">
            <div className="bg-white/[0.04] rounded-2xl p-4 border border-white/10">
              <span className="text-stone-400 block mb-1">감명 대상자</span>
              <strong className="text-sm text-white">
                {report.customerName} ({report.gender === "female" ? "坤命 · 여성" : "乾命 · 남성"})
              </strong>
            </div>
            <div className="bg-white/[0.04] rounded-2xl p-4 border border-white/10">
              <span className="text-stone-400 block mb-1">생년월일시 기준</span>
              <strong className="font-data text-sm text-white">
                {report.birthDate} ({report.birthTime || "시간 미상"}) ·{" "}
                {report.calendar === "solar"
                  ? "양력"
                  : report.calendar === "lunar"
                  ? "음력"
                  : "윤달"}
              </strong>
            </div>
            <div className="bg-white/[0.04] rounded-2xl p-4 border border-white/10">
              <span className="text-stone-400 block mb-1">발행처 · 보안 보증</span>
              <strong className="text-sm text-white flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#C8A97E]" />
                Zero-Leak · {report.createdAt.slice(0, 10)}
              </strong>
            </div>
          </div>
        </section>

        {/* 2. 나만의 오행 디지털 결 부적 & 포켓 결 카드 (핵심 소장 섹션) */}
        <section className="print-avoid-break rounded-3xl p-6 md:p-10 bg-[#09090B] text-[#F4F0E8] border border-[#C8A97E]/35 shadow-xl space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
            <div>
              <span className="font-data text-[10.5px] tracking-[0.2em] text-[#C8A97E] uppercase">
                DIGITAL TALISMAN &amp; POCKET CARD
              </span>
              <h2
                className="text-xl md:text-2xl text-[#F4F0E8] mt-1"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                {report.customerName}님 맞춤 디지털 결 부적 &amp; 요약 카드
              </h2>
            </div>
            <span className="font-data text-[11px] px-3 py-1 rounded-full bg-[#C8A97E]/15 text-[#E8CFA6] border border-[#C8A97E]/30">
              처방 용신: {yongsinRow[1] || prescribedElement.label}
            </span>
          </div>

          <div className="grid md:grid-cols-[260px_1fr] gap-6 items-center">
            {/* 살아있는 투톤 하이엔드 결 부적 */}
            <div className="flex flex-col items-center">
              <div
                className="relative w-[226px] h-[340px] rounded-[30px] p-4 flex flex-col justify-between overflow-hidden border"
                style={{
                  background: activeAmulet.canvasBg,
                  borderColor: activeAmulet.ring,
                  boxShadow: `0 20px 50px rgba(0,0,0,0.7), 0 0 32px ${activeAmulet.auraBg}`,
                }}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-[45%] left-1/2 w-52 h-52 rounded-full blur-2xl gyeol-nebula print:hidden"
                  style={{
                    background: `conic-gradient(from 40deg, ${activeAmulet.auraBg}, transparent 38%, ${activeAmulet.accentSoft}44 62%, transparent 86%, ${activeAmulet.auraBg})`,
                  }}
                />

                <div className="relative z-10 text-center">
                  <div className="font-data text-[9px] tracking-[0.2em] text-white/55 uppercase">
                    GYEOL · {report.customerName}
                  </div>
                </div>

                <div className="relative z-10 flex flex-col items-center justify-center my-auto">
                  <div className="relative w-36 h-36 flex items-center justify-center">
                    {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, idx) => (
                      <span
                        key={angle}
                        aria-hidden="true"
                        className="gyeol-cosmic-stream absolute left-1/2 top-1/2 h-[1.5px] w-9 rounded-full origin-left -mt-[1px] print:hidden"
                        style={{
                          ["--stream-angle" as string]: `${angle}deg`,
                          background: `linear-gradient(90deg, ${activeAmulet.accent}, ${activeAmulet.accentSoft}, transparent)`,
                          animationDelay: `${idx * 0.42}s`,
                        }}
                      />
                    ))}
                    <span
                      aria-hidden="true"
                      className="gyeol-energy-ring absolute inset-2 rounded-full border print:hidden"
                      style={{ borderColor: activeAmulet.accent }}
                    />
                    <div
                      className="relative w-24 h-24 rounded-full flex items-center justify-center"
                      style={{
                        border: `1.5px solid ${activeAmulet.accent}`,
                        background: `radial-gradient(circle, ${activeAmulet.auraBg} 0%, rgba(9,9,11,0.62) 78%)`,
                        boxShadow: `0 0 28px ${activeAmulet.auraBg}`,
                      }}
                    >
                      <OhaengGlyph
                        element={activeAmulet.id}
                        accent={activeAmulet.accent}
                        accentSoft={activeAmulet.accentSoft}
                        className="w-[76px] h-[76px]"
                      />
                    </div>
                  </div>
                  <div
                    className="mt-2 text-[11px] font-semibold tracking-[0.14em]"
                    style={{ color: activeAmulet.accent }}
                  >
                    {activeAmulet.keyword}
                  </div>
                </div>

                <div className="relative z-10 text-center">
                  <p className="text-[11px] leading-[1.5] text-white/90 break-keep mb-1.5">
                    “{activeAmulet.affirmation}”
                  </p>
                  <div
                    className="font-data text-[8.5px] tracking-[0.2em] uppercase"
                    style={{ color: `${activeAmulet.accent}CC` }}
                  >
                    {activeAmulet.sealTag}
                  </div>
                </div>
              </div>

              {/* 오행 미리 전환 (인쇄 시 숨김) */}
              <div className="grid grid-cols-5 gap-1.5 w-[226px] mt-3 print:hidden">
                {OHAENG_AMULET_STYLES.map((style) => {
                  const sel = style.id === selectedAmuletId;
                  return (
                    <button
                      key={style.id}
                      type="button"
                      onClick={() => setSelectedAmuletId(style.id)}
                      className="py-1.5 rounded-lg border text-center text-[11px] font-semibold transition-all"
                      style={{
                        borderColor: sel ? style.accent : "rgba(255,255,255,0.12)",
                        backgroundColor: sel ? style.auraBg : "rgba(255,255,255,0.03)",
                        color: sel ? style.accent : "#A8A296",
                      }}
                    >
                      {style.hanja}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 우측: 카톡 3줄 요약 & 음성 브리핑 가이드 + 포켓 결 카드 */}
            <div className="space-y-4">
              <div className="rounded-2xl p-5 bg-white/[0.04] border border-[#C8A97E]/25">
                <div className="flex items-center gap-2 text-[#C8A97E] text-xs font-semibold mb-2.5">
                  <MessageSquare className="w-4 h-4" />
                  카톡 3줄 핵심 처방 (포켓 결 카드)
                </div>
                <ul className="space-y-2 text-[13px] text-[#E6E0D4] leading-relaxed">
                  <li>
                    <strong className="text-[#C8A97E]">01 · 채울 기운:</strong>{" "}
                    {yongsinRow[1] || prescribedElement.label} ({activeAmulet.keyword})
                  </li>
                  <li>
                    <strong className="text-[#C8A97E]">02 · 보조 길신:</strong>{" "}
                    {yongsinRow[2] || "금(金)"} · 중요한 결정은 서두르기보다 3일 숙고
                  </li>
                  <li>
                    <strong className="text-[#C8A97E]">03 · 오늘의 확언:</strong>{" "}
                    “{activeAmulet.affirmation}”
                  </li>
                </ul>
              </div>

              <div className="rounded-2xl p-5 bg-white/[0.03] border border-white/10">
                <div className="flex items-center gap-2 text-[#C8A97E] text-xs font-semibold mb-2">
                  <Headphones className="w-4 h-4" />
                  5분 맞춤형 음성 브리핑 포인트
                </div>
                <p className="text-xs leading-[1.7] text-[#B8B2A7] break-keep">
                  {report.customerName}님의 원국과 대운 흐름을 바탕으로 구성된 오디오 브리핑에서는
                  ① 내면의 본캐 vs 사회의 부캐 갭 해소법, ② 향후 12개월 결정적 타이밍, ③ 부족한{" "}
                  <strong className="text-[#E6E0D4]">
                    {yongsinRow[1] || prescribedElement.label}
                  </strong>{" "}
                  기운을 일상 컬러·표정·환경으로 채우는 실행법을 짚어드립니다.
                </p>
              </div>

              <div className="text-[11px] text-[#9A9488] flex items-center justify-between pt-1">
                <span>인쇄 팁: 상단 [A4 PDF 저장 / 인쇄] 버튼 → 배경 그래픽 켜기 권장</span>
                <span className="font-data text-[#C8A97E] print:hidden">100% Digital</span>
              </div>
            </div>
          </div>
        </section>

        {/* 3. 사주 원국표 & 오행·용신·대운 데이터 시트 */}
        <section className="print-page-break print-avoid-break bg-white rounded-3xl p-7 md:p-12 border border-stone-200/90 shadow-sm space-y-8">
          <div className="border-b border-stone-200 pb-4 flex items-center justify-between">
            <div>
              <span className="font-data text-xs font-bold text-[#9E7C4E] tracking-wider uppercase">
                SAJU PILLARS &amp; FIVE ELEMENTS
              </span>
              <h2
                className="text-2xl font-bold text-stone-900 mt-1"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                {report.customerName}님의 사주 원국(四柱原局) 및 대운 명식표
              </h2>
            </div>
            <Award className="w-8 h-8 text-[#C8A97E]" />
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-center border-collapse border border-stone-200 text-sm">
              <thead>
                <tr className="bg-[#09090B] text-[#F4F0E8]">
                  <th className="p-3 border border-stone-800 w-24">구분</th>
                  {[1, 2, 3, 4].map((idx) => (
                    <th key={idx} className="p-3 border border-stone-800 font-bold">
                      {pillarRows[idx]?.[0] || ["시주", "일주", "월주", "년주"][idx - 1]}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr className="bg-stone-50">
                  <td className="p-2.5 border border-stone-200 font-semibold text-stone-600">
                    천간 십성
                  </td>
                  {[1, 2, 3, 4].map((idx) => (
                    <td key={idx} className="p-2.5 border border-stone-200 font-bold text-stone-800">
                      {pillarRows[idx]?.[7] || "-"}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-3 border border-stone-200 font-semibold text-stone-600">
                    천간 (天干)
                  </td>
                  {[1, 2, 3, 4].map((idx) => (
                    <td key={idx} className="p-4 border border-stone-200">
                      <div
                        className="text-2xl font-bold text-stone-900"
                        style={{ fontFamily: "var(--font-serif)" }}
                      >
                        {pillarRows[idx]?.[1] || "-"}
                      </div>
                      <div className="text-xs text-stone-500 mt-1">
                        {pillarRows[idx]?.[3] || ""}
                      </div>
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-3 border border-stone-200 font-semibold text-stone-600">
                    지지 (地支)
                  </td>
                  {[1, 2, 3, 4].map((idx) => (
                    <td key={idx} className="p-4 border border-stone-200">
                      <div
                        className="text-2xl font-bold text-stone-900"
                        style={{ fontFamily: "var(--font-serif)" }}
                      >
                        {pillarRows[idx]?.[2] || "-"}
                      </div>
                      <div className="text-xs text-stone-500 mt-1">
                        {pillarRows[idx]?.[4] || ""}
                      </div>
                    </td>
                  ))}
                </tr>
                <tr className="bg-stone-50">
                  <td className="p-2.5 border border-stone-200 font-semibold text-stone-600">
                    지지 십성
                  </td>
                  {[1, 2, 3, 4].map((idx) => (
                    <td key={idx} className="p-2.5 border border-stone-200 font-bold text-stone-800">
                      {pillarRows[idx]?.[8] || "-"}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-2.5 border border-stone-200 font-semibold text-stone-600">
                    지장간
                  </td>
                  {[1, 2, 3, 4].map((idx) => (
                    <td key={idx} className="p-2.5 border border-stone-200 text-xs text-stone-700">
                      {pillarRows[idx]?.[6] || "-"}
                    </td>
                  ))}
                </tr>
                <tr className="bg-stone-50">
                  <td className="p-2.5 border border-stone-200 font-semibold text-stone-600">
                    12운성 / 12신살
                  </td>
                  {[1, 2, 3, 4].map((idx) => (
                    <td key={idx} className="p-2.5 border border-stone-200 text-xs font-medium">
                      {pillarRows[idx]?.[9] || "-"} · {pillarRows[idx]?.[10] || "-"}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="p-5 rounded-2xl bg-[#faf8f4] border border-stone-200">
              <h3 className="text-sm font-bold text-stone-900 mb-3">음양오행(陰陽五行) 밸런스</h3>
              <div className="grid grid-cols-5 gap-2 text-center">
                {[
                  { label: "목(木)", val: yinyangRow[2] || "1", color: "bg-emerald-100 text-emerald-950" },
                  { label: "화(火)", val: yinyangRow[3] || "2", color: "bg-rose-100 text-rose-950" },
                  { label: "토(土)", val: yinyangRow[4] || "2", color: "bg-amber-100 text-amber-950" },
                  { label: "금(金)", val: yinyangRow[5] || "2", color: "bg-slate-200 text-slate-950" },
                  { label: "수(水)", val: yinyangRow[6] || "1", color: "bg-sky-100 text-sky-950" },
                ].map((item, i) => (
                  <div key={i} className={`p-3 rounded-xl ${item.color}`}>
                    <div className="text-xs font-bold">{item.label}</div>
                    <div className="font-data text-lg font-extrabold mt-1">{item.val}</div>
                  </div>
                ))}
              </div>
              <p className="text-xs text-stone-500 mt-3">
                양(陽) {yinyangRow[0] || "4"}글자 · 음(陰) {yinyangRow[1] || "4"}글자 구성
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#faf8f4] border border-stone-200">
              <h3 className="text-sm font-bold text-stone-900 mb-3">핵심 용신(用神) 및 개운 열쇠</h3>
              <div className="grid grid-cols-3 gap-2.5 text-center">
                <div className="p-3 rounded-xl bg-white border border-stone-200">
                  <span className="text-[11px] text-stone-500 block">조후용신</span>
                  <strong className="text-base text-stone-900">{yongsinRow[0] || "화(火)"}</strong>
                </div>
                <div className="p-3 rounded-xl bg-[#09090B] border border-[#C8A97E]">
                  <span className="text-[11px] text-[#C8A97E] font-bold block">억부용신 (핵심)</span>
                  <strong className="text-base text-[#F4F0E8]">{yongsinRow[1] || "수(水)"}</strong>
                </div>
                <div className="p-3 rounded-xl bg-white border border-stone-200">
                  <span className="text-[11px] text-stone-500 block">희신 (보조)</span>
                  <strong className="text-base text-stone-900">{yongsinRow[2] || "금(金)"}</strong>
                </div>
              </div>
              <p className="text-xs text-stone-600 mt-3 leading-relaxed">
                나를 돕는 핵심 오행은 <b>{yongsinRow[1] || "수(水)"}</b>와{" "}
                <b>{yongsinRow[2] || "금(金)"}</b>이며, 과도할 때 경계해야 할 기신(忌神)은{" "}
                <b>{yongsinRow[3] || "토(土)"}</b>입니다.
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold text-stone-900 mb-3">10년 대운(大運) 타임라인</h3>
            <div className="grid grid-cols-4 sm:grid-cols-8 gap-2 text-center">
              {daeunRows.map((d: string[], i: number) => (
                <div
                  key={i}
                  className="p-2.5 rounded-xl bg-stone-50 border border-stone-200 flex flex-col items-center"
                >
                  <span className="font-data text-[11px] font-bold text-stone-500">{d[0]}세~</span>
                  <strong className="text-base font-extrabold text-stone-900 my-1">
                    {d[2]}
                    {d[3]}
                  </strong>
                  <span className="text-[11px] text-stone-600">{d[1]}</span>
                  <span className="text-[10px] text-stone-400">{d[5]}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. 마스터 1:1 핵심 조언 */}
        <section className="print-avoid-break bg-[#FAF6EE] rounded-3xl p-7 md:p-10 border border-[#C8A97E]/45 shadow-sm">
          <div className="flex items-center gap-2 text-[#8E6D3F] font-data text-xs font-bold mb-2">
            <Sparkles className="w-4 h-4" />
            MASTER&apos;S DIRECT NOTE
          </div>
          <h2
            className="text-xl font-bold text-stone-900 mb-3"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            {shopName} 마스터의 1:1 핵심 조언
          </h2>
          {editMode ? (
            <textarea
              rows={4}
              value={counselorNote}
              onChange={(e) => setCounselorNote(e.target.value)}
              className="w-full p-4 rounded-2xl bg-white border border-[#C8A97E] text-sm text-stone-900 leading-relaxed"
              placeholder="고객의 질문에 대한 맞춤 상담 코멘트를 입력하세요..."
            />
          ) : (
            <p className="text-sm md:text-base text-stone-800 leading-[1.8] whitespace-pre-line break-keep">
              {report.counselorComment ||
                `${report.customerName}님, 타고난 원국의 잠재력과 현재 흐르는 대운의 방향성이 매우 조화롭습니다. 아래 챕터별 세부 지침을 차근차근 읽어보시고 중요한 의사결정의 나침반으로 삼으시기 바랍니다.`}
            </p>
          )}
        </section>

        {/* 5. 챕터별 심층 본문 */}
        <div className="space-y-6">
          {report.chapters.map((ch, idx) => (
            <article
              key={ch.chapterNumber}
              className={`print-avoid-break bg-white rounded-3xl p-7 md:p-12 border border-stone-200/90 shadow-sm ${
                idx % 2 === 1 ? "print-page-break" : ""
              }`}
            >
              <div className="flex items-center gap-2 font-data text-xs font-bold text-[#9E7C4E] mb-2">
                <BookOpen className="w-4 h-4" />
                CHAPTER {String(ch.chapterNumber).padStart(2, "0")}
              </div>
              <h2
                className="text-xl md:text-2xl font-bold text-stone-900 mb-1"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                {ch.title}
              </h2>
              <p className="text-xs md:text-sm text-stone-500 font-medium border-b border-stone-200 pb-5 mb-6">
                {ch.subtitle}
              </p>

              {editMode ? (
                <textarea
                  rows={8}
                  value={ch.content}
                  onChange={(e) => handleChapterChange(idx, e.target.value)}
                  className="w-full p-4 rounded-2xl bg-stone-50 border border-stone-300 text-sm text-stone-900 leading-relaxed"
                />
              ) : (
                <div className="space-y-4 text-sm md:text-[15.5px] text-stone-800 leading-[1.88] whitespace-pre-line break-keep">
                  {ch.content}
                </div>
              )}
            </article>
          ))}
        </div>

        {/* 하단 발행처 인장 푸터 */}
        <footer className="print-avoid-break text-center py-8 text-xs text-stone-500 border-t border-stone-200 space-y-2">
          <div className="flex items-center justify-center gap-2">
            <GyeolSealSvg className="w-5 h-6" />
            <span
              className="text-sm tracking-[0.2em] text-stone-800 italic"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              GYEOL | 결
            </span>
          </div>
          <p className="font-semibold text-stone-700">
            {shopName} · 프라이빗 디지털 도시에 공식 발행본
          </p>
          <p className="text-[11px] text-stone-400">
            본 리포트는 Zero-Leak 익명화 원칙과 정밀 만세력 엔진을 거쳐 발행되었습니다.
          </p>
        </footer>
      </main>
    </div>
  );
}
