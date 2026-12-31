"use client";

import React, { useEffect, useState } from "react";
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
  Compass,
  Award,
} from "lucide-react";
import { loadSaasStore, saveSaasStore, ReportItem } from "@/lib/store-data";

const COVER_THEMES: Record<
  ReportItem["coverTheme"],
  { name: string; bg: string; accent: string; border: string; badge: string }
> = {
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
  "atelier-obsidian": {
    name: "옵시디언 & 샴페인 골드 (Atelier)",
    bg: "from-[#09090B] via-[#14120F] to-[#09090B]",
    accent: "text-[#C8A97E]",
    border: "border-[#C8A97E]/40",
    badge: "bg-[#C8A97E]/15 text-[#E8CFA6]",
  },
};

export default function ReportViewerPage() {
  const params = useParams();
  const reportId = typeof params?.id === "string" ? params.id : "rep-sample-001";

  const [report, setReport] = useState<ReportItem | null>(null);
  const [shopName, setShopName] = useState("청담 사주연구소");
  const [copied, setCopied] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [counselorNote, setCounselorNote] = useState("");
  const [savedToast, setSavedToast] = useState(false);

  useEffect(() => {
    const store = loadSaasStore();
    setShopName(store.merchant.merchantName || "청담 사주연구소");
    const found =
      store.reports.find((r) => r.id === reportId) || store.reports[0] || null;
    if (found) {
      setReport(found);
      setCounselorNote(found.counselorComment || "");
    }
  }, [reportId]);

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
      <div className="min-h-screen flex items-center justify-center bg-stone-100 p-6">
        <div className="bg-white rounded-2xl p-8 text-center shadow-sm max-w-md">
          <p className="text-stone-700 font-semibold mb-4">리포트를 불러오는 중입니다...</p>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-stone-900 text-white text-sm font-bold"
          >
            <ArrowLeft className="w-4 h-4" />
            대시보드로 이동
          </Link>
        </div>
      </div>
    );
  }

  const theme = COVER_THEMES[report.coverTheme] || COVER_THEMES["royal-navy"];
  const pillarRows = report.raw?.pillar?.data || [];
  const yongsinRow = report.raw?.yongsin?.data?.[1] || [];
  const yinyangRow = report.raw?.yinyang?.data?.[1] || [];
  const daeunRows = (report.raw?.daeun?.data || []).slice(1, 9);

  return (
    <div className="min-h-screen bg-[#f4f1ea] text-stone-900 pb-20 print:bg-white print:pb-0">
      <style>{`
        @media print {
          @page {
            size: A4 portrait;
            margin: 14mm;
          }
          body {
            background: #ffffff !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          .print-page-break {
            page-break-before: always;
          }
        }
      `}</style>

      {/* 상단 고정 컨트롤 바 (인쇄 시 숨김) */}
      <header className="sticky top-0 z-40 bg-stone-900/95 backdrop-blur-md text-white border-b border-stone-700 print:hidden">
        <div className="max-w-4xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-200"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              대시보드
            </Link>
            <div>
              <span className="text-xs font-bold text-amber-300 block">
                {report.customerName}님 · {report.productName}
              </span>
              <span className="text-[11px] text-stone-400">
                AI 엔진: Google {report.modelUsed}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* 표지 테마 선택 */}
            <select
              value={report.coverTheme}
              onChange={(e) =>
                handleThemeChange(e.target.value as ReportItem["coverTheme"])
              }
              className="text-xs bg-stone-800 border border-stone-700 text-stone-200 rounded-lg px-2.5 py-1.5"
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
                수정 저장
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setEditMode(true)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-200"
              >
                <Edit3 className="w-3.5 h-3.5" />
                상담가 첨삭·편집
              </button>
            )}

            <button
              type="button"
              onClick={handleCopyShareLink}
              className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-200"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Share2 className="w-3.5 h-3.5" />}
              {copied ? "링크 복사됨" : "고객용 링크 복사"}
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 text-xs font-bold px-4 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-stone-950 shadow-sm"
            >
              <Printer className="w-3.5 h-3.5" />
              A4 PDF 저장 / 인쇄
            </button>
          </div>
        </div>
      </header>

      {savedToast && (
        <div className="fixed bottom-6 right-6 z-50 bg-emerald-900 text-white px-4 py-2.5 rounded-xl text-xs font-bold shadow-lg print:hidden">
          ✓ 리포트 본문 및 상담가 첨삭이 저장되었습니다.
        </div>
      )}

      {/* A4 리포트 컨테이너 */}
      <main className="max-w-4xl mx-auto px-4 pt-8 space-y-8 print:px-0 print:pt-0 print:space-y-6">
        {/* 1. 명품 동양풍 표지 (Cover Page) */}
        <section
          className={`relative overflow-hidden rounded-3xl bg-gradient-to-br ${theme.bg} text-white p-10 md:p-16 shadow-2xl border ${theme.border} print:rounded-2xl`}
        >
          <div className="flex items-center justify-between border-b border-white/15 pb-6 mb-12">
            <div className="flex items-center gap-2">
              <Compass className={`w-5 h-5 ${theme.accent}`} />
              <span className="text-xs font-bold tracking-widest uppercase text-stone-300">
                {shopName} · PREMIUM DESTINY REPORT
              </span>
            </div>
            <span className={`text-xs font-semibold px-3 py-1 rounded-full ${theme.badge}`}>
              Google {report.modelUsed} 정밀 감명본
            </span>
          </div>

          <div className="my-12 md:my-20 space-y-5">
            <p className={`text-sm font-bold tracking-widest ${theme.accent}`}>
               사주명리학(四柱命理學) 심층 운명 감정서
            </p>
            <h1 className="text-3xl md:text-5xl font-extrabold leading-tight tracking-tight">
              {report.customerName}님의
              <br />
              {report.productName}
            </h1>
            <p className="text-stone-300 text-sm md:text-base max-w-2xl leading-relaxed pt-2">
              본 보고서는 한국천문연구원 절기력과 진태양시(-30분) 보정을 거친 정밀 만세력 원국(原局)을 바탕으로, 타고난 기질·용신 개운법·평생 재물운·천직·인연법·대운의 흐름을 집대성한 평생 소장용 지침서입니다.
            </p>
          </div>

          <div className="grid sm:grid-cols-3 gap-4 pt-8 border-t border-white/15 text-xs">
            <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
              <span className="text-stone-400 block mb-1">감명 대상자 (내담자)</span>
              <strong className="text-base text-white">
                {report.customerName} ({report.gender === "female" ? "坤命 · 여성" : "乾命 · 남성"})
              </strong>
            </div>
            <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
              <span className="text-stone-400 block mb-1">생년월일시 기준</span>
              <strong className="text-base text-white">
                {report.birthDate} ({report.birthTime || "시간 미상"}) ·{" "}
                {report.calendar === "solar" ? "양력" : "음력"}
              </strong>
            </div>
            <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
              <span className="text-stone-400 block mb-1">발행처 및 감명일</span>
              <strong className="text-base text-white">
                {shopName} · {report.createdAt.slice(0, 10)}
              </strong>
            </div>
          </div>
        </section>

        {/* 2. 사주 원국표 & 오행·용신·대운 데이터 시트 */}
        <section className="print-page-break bg-white rounded-3xl p-8 md:p-12 border border-stone-200/90 shadow-sm space-y-8">
          <div className="border-b border-stone-200 pb-4 flex items-center justify-between">
            <div>
              <span className="text-xs font-bold text-rose-700 tracking-wider uppercase">
                SAJU PILLARS & FIVE ELEMENTS
              </span>
              <h2 className="text-2xl font-extrabold text-stone-900 mt-1">
                {report.customerName}님의 사주 원국(四柱原局) 및 대운 명식표
              </h2>
            </div>
            <Award className="w-8 h-8 text-stone-400" />
          </div>

          {/* 4주 8자 원국 테이블 */}
          <div className="overflow-x-auto">
            <table className="w-full text-center border-collapse border border-stone-200 text-sm">
              <thead>
                <tr className="bg-stone-900 text-white">
                  <th className="p-3 border border-stone-700 w-24">구분</th>
                  {[1, 2, 3, 4].map((idx) => (
                    <th key={idx} className="p-3 border border-stone-700 font-bold">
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
                      <div className="text-2xl font-extrabold text-stone-900">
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
                      <div className="text-2xl font-extrabold text-stone-900">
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

          {/* 오행 분포 & 용신 요약 */}
          <div className="grid md:grid-cols-2 gap-4">
            <div className="p-5 rounded-2xl bg-[#faf8f4] border border-stone-200">
              <h3 className="text-sm font-bold text-stone-900 mb-3">음양오행(陰陽五行) 밸런스</h3>
              <div className="grid grid-cols-5 gap-2 text-center">
                {[
                  { label: "목(木)", val: yinyangRow[2] || "1", color: "bg-emerald-100 text-emerald-900" },
                  { label: "화(火)", val: yinyangRow[3] || "2", color: "bg-rose-100 text-rose-900" },
                  { label: "토(土)", val: yinyangRow[4] || "2", color: "bg-amber-100 text-amber-900" },
                  { label: "금(金)", val: yinyangRow[5] || "2", color: "bg-stone-200 text-stone-900" },
                  { label: "수(水)", val: yinyangRow[6] || "1", color: "bg-sky-100 text-sky-900" },
                ].map((item, i) => (
                  <div key={i} className={`p-3 rounded-xl ${item.color}`}>
                    <div className="text-xs font-bold">{item.label}</div>
                    <div className="text-lg font-extrabold mt-1">{item.val}</div>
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
                <div className="p-3 rounded-xl bg-amber-50 border border-amber-300">
                  <span className="text-[11px] text-amber-800 font-bold block">억부용신 (핵심)</span>
                  <strong className="text-base text-amber-950">{yongsinRow[1] || "수(水)"}</strong>
                </div>
                <div className="p-3 rounded-xl bg-white border border-stone-200">
                  <span className="text-[11px] text-stone-500 block">희신 (보조 길신)</span>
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

          {/* 10년 대운 흐름표 */}
          <div>
            <h3 className="text-sm font-bold text-stone-900 mb-3">10년 대운(大運) 타임라인</h3>
            <div className="grid grid-cols-4 sm:grid-cols-8 gap-2 text-center">
              {daeunRows.map((d: string[], i: number) => (
                <div
                  key={i}
                  className="p-2.5 rounded-xl bg-stone-50 border border-stone-200 flex flex-col items-center"
                >
                  <span className="text-[11px] font-bold text-stone-500">{d[0]}세~</span>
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

        {/* 3. 수석 상담가 1:1 맞춤 코멘트 섹션 */}
        <section className="bg-amber-50/90 rounded-3xl p-8 md:p-10 border border-amber-300/80 shadow-sm">
          <div className="flex items-center gap-2 text-amber-900 text-xs font-bold mb-2">
            <Sparkles className="w-4 h-4" />
            COUNSELOR&apos;S DIRECT NOTE
          </div>
          <h2 className="text-xl font-extrabold text-stone-900 mb-3">
            {shopName} 수석 상담가의 1:1 핵심 조언
          </h2>
          {editMode ? (
            <textarea
              rows={4}
              value={counselorNote}
              onChange={(e) => setCounselorNote(e.target.value)}
              className="w-full p-4 rounded-2xl bg-white border border-amber-400 text-sm text-stone-900 leading-relaxed"
              placeholder="고객의 질문에 대한 맞춤 상담 코멘트를 입력하세요..."
            />
          ) : (
            <p className="text-sm md:text-base text-stone-800 leading-relaxed whitespace-pre-line">
              {report.counselorComment ||
                `${report.customerName}님, 타고난 원국의 잠재력과 현재 흐르는 대운의 방향성이 매우 조화롭습니다. 아래 10개 챕터의 세부 지침을 차근차근 읽어보시고 중요한 의사결정의 나침반으로 삼으시기 바랍니다.`}
            </p>
          )}
        </section>

        {/* 4. 챕터별 본문 (Ch 1 ~ Ch 10) */}
        <div className="space-y-6">
          {report.chapters.map((ch, idx) => (
            <article
              key={ch.chapterNumber}
              className={`bg-white rounded-3xl p-8 md:p-12 border border-stone-200/90 shadow-sm ${
                idx % 2 === 1 ? "print-page-break" : ""
              }`}
            >
              <div className="flex items-center gap-2 text-xs font-bold text-rose-700 mb-2">
                <BookOpen className="w-4 h-4" />
                CHAPTER {String(ch.chapterNumber).padStart(2, "0")}
              </div>
              <h2 className="text-xl md:text-2xl font-extrabold text-stone-900 mb-1">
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
                <div className="space-y-4 text-sm md:text-[15.5px] text-stone-800 leading-[1.85] whitespace-pre-line">
                  {ch.content}
                </div>
              )}
            </article>
          ))}
        </div>

        {/* 하단 발행처 인장 푸터 */}
        <footer className="text-center py-8 text-xs text-stone-500 border-t border-stone-200">
          <p className="font-bold text-stone-700 mb-1">
            {shopName} · 사주연구소(SajuLab) 공식 인증 리포트
          </p>
          <p>
            본 리포트는 정밀 만세력 엔진과 Google {report.modelUsed} 모델을 통해 생성·검수되었습니다.
          </p>
        </footer>
      </main>
    </div>
  );
}
