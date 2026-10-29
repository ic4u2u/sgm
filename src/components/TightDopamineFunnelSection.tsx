"use client";

import React, { useState, useMemo } from "react";
import {
  Lock,
  Unlock,
  Sparkles,
  Flame,
  Heart,
  Star,
  CheckCircle2,
  Crown,
  Gift,
  Share2,
  Eye,
  MessageCircleHeart,
  ShieldCheck,
  Zap,
  ChevronRight,
  X,
  Play,
  Users,
} from "lucide-react";
import { PersonaTripleAnalysis } from "@/lib/face-mbti-engine";
import {
  CHARACTER_IPS,
  DOPAMINE_PRODUCTS,
  DopamineProductId,
  JobStatusType,
  LoveStatusType,
  BundleUpsellPackage,
  generateDopamineFunnelReport,
} from "@/lib/tight-dopamine-engine";

interface TightDopamineFunnelSectionProps {
  analysis: PersonaTripleAnalysis;
  selectedProductId: DopamineProductId;
  onSelectProductId: (id: DopamineProductId) => void;
  jobStatus: JobStatusType;
  loveStatus: LoveStatusType;
  emailLead: string;
  onShowToast: (msg: string) => void;
}

export default function TightDopamineFunnelSection({
  analysis,
  selectedProductId,
  onSelectProductId,
  jobStatus,
  loveStatus,
  emailLead,
  onShowToast,
}: TightDopamineFunnelSectionProps) {
  // 블러 잠금 해제 여부 상태 (결제 모달에서 원클릭 결제 시 true로 전환)
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [unlockedPackageTitle, setUnlockedPackageTitle] = useState<string | null>(null);

  // 3단 번들 업셀링 결제 모달 오픈 상태
  const [isPayModalOpen, setIsPayModalOpen] = useState(false);
  const [selectedBundleId, setSelectedBundleId] = useState<
    "single" | "bundle_dohwa" | "bundle_eros29"
  >("bundle_dohwa"); // 타이트사주 전략: 기본 선택을 '추천 번들 1 (+12,000원 도화살 합본)'로 앵커링
  const [kakaoCouponApplied, setKakaoCouponApplied] = useState(true); // 카카오 3초 로그인 3,000원 즉시 할인 쿠폰
  const [selectedPayMethod, setSelectedPayMethod] = useState<"kakaopay" | "naverpay" | "card">(
    "kakaopay"
  );

  // 4차원 콜드리딩 & 도파민 리포트 실시간 생성
  const report = useMemo(() => {
    return generateDopamineFunnelReport(
      analysis,
      selectedProductId,
      jobStatus,
      loveStatus,
      emailLead
    );
  }, [analysis, selectedProductId, jobStatus, loveStatus, emailLead]);

  const activeBundle: BundleUpsellPackage =
    report.bundlePackages.find((b) => b.id === selectedBundleId) ||
    report.bundlePackages[1];

  const couponDiscount = kakaoCouponApplied ? 3000 : 0;
  const finalPayAmount = Math.max(0, activeBundle.salePrice - couponDiscount);

  const handleOpenPayModal = (preferredBundle?: "single" | "bundle_dohwa" | "bundle_eros29") => {
    if (preferredBundle) {
      setSelectedBundleId(preferredBundle);
    }
    setIsPayModalOpen(true);
  };

  const handleCompletePayment = (methodName: string) => {
    setIsUnlocked(true);
    setUnlockedPackageTitle(activeBundle.title);
    setIsPayModalOpen(false);
    onShowToast(
      `🎉 ${methodName} 결제가 완료되어 19,500자+ 모든 블러(?월·플러팅·29금 속궁합) 잠금이 해제되었습니다!`
    );
  };

  const handleCopySnackRecipe = () => {
    const r = report.coldReadingTeaser.godMadeMeRecipe;
    const text = `[${r.title}]\n1️⃣ ${r.spoon1.label}: ${r.spoon1.amount}\n2️⃣ ${r.spoon2.label}: ${r.spoon2.amount}\n3️⃣ ${r.spoon3.label}: ${r.spoon3.amount}\n👉 내 구미호 여우력 & 솔로탈출 ?월 스캔하기: https://sagwanm.vercel.app/persona`;
    navigator.clipboard.writeText(text);
    onShowToast("📋 '신이 나를 만들 때 3스푼' 결과가 복사되었습니다! 인스타 스토리에 붙여넣어 보세요.");
  };

  return (
    <div className="space-y-6">
      {/* =================================================================== */}
      {/* STEP 1: 캐릭터 IP 세계관 & 도파민 자극형 6대 상품 카탈로그 선택 바 */}
      {/* =================================================================== */}
      <div className="bg-gradient-to-br from-[#161233] via-[#12162c] to-[#1e112a] rounded-3xl border border-rose-500/30 p-5 sm:p-6 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-full bg-rose-500/20 border border-rose-400/40 text-rose-300 text-[11px] font-black">
              🔥 사주계의 넷플릭스 · 캐릭터 IP 세계관
            </span>
            <span className="text-xs text-slate-400">
              원하는 도파민 테마를 고르면 담당 마스터 IP가 1:1 반말/밀착 구어체로 해독합니다
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-xs font-extrabold text-amber-300 bg-amber-500/10 border border-amber-400/30 px-3 py-1 rounded-full">
            <Users className="w-3.5 h-3.5" />
            현재 {report.product.participantCount.toLocaleString()}명 참여 중 · 재구매율 35%
          </div>
        </div>

        {/* 상품 카탈로그 그리드 */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {DOPAMINE_PRODUCTS.map((item) => {
            const ip = CHARACTER_IPS[item.characterIpId];
            const isSelected = item.id === selectedProductId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectProductId(item.id)}
                className={`text-left p-3.5 rounded-2xl border transition-all relative overflow-hidden ${
                  isSelected
                    ? "bg-gradient-to-br from-rose-500/25 via-fuchsia-500/20 to-indigo-500/20 border-rose-400 shadow-lg shadow-rose-500/15 scale-[1.01]"
                    : "bg-slate-900/75 border-white/10 hover:border-rose-400/40 hover:bg-slate-900"
                }`}
              >
                <div className="flex items-center justify-between gap-1 mb-1.5">
                  <span
                    className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full ${
                      item.isAdult
                        ? "bg-red-500/25 text-red-300 border border-red-400/40"
                        : item.isFreeSnack
                        ? "bg-emerald-500/25 text-emerald-300 border border-emerald-400/40"
                        : "bg-rose-500/20 text-rose-200 border border-rose-400/30"
                    }`}
                  >
                    {item.categoryBadge}
                  </span>
                  <span className="text-[10px] text-slate-400 font-semibold">
                    {ip.avatarEmoji} {ip.name.split("'")[1] || ip.name}
                  </span>
                </div>
                <p className="text-xs font-black text-white line-clamp-1 mb-1">
                  {item.title}
                </p>
                <p className="text-[11px] text-slate-400 line-clamp-1">
                  {item.hookQuestion}
                </p>
                <div className="mt-2 pt-2 border-t border-white/5 flex items-center justify-between text-[10px]">
                  <span className="text-amber-300 font-bold">
                    {item.participantCount.toLocaleString()}명 참여
                  </span>
                  {item.isFreeSnack ? (
                    <span className="text-emerald-300 font-black">무료 스낵 공개</span>
                  ) : (
                    <span className="text-rose-300 font-black">
                      <s className="text-slate-500 mr-1">
                        {item.originalPrice.toLocaleString()}원
                      </s>
                      {item.salePrice.toLocaleString()}원 ({item.discountRate}%↓)
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* =================================================================== */}
      {/* STEP 2 & 3: 캐릭터 IP 웹툰형 헤더 + 4차원 콜드리딩(사주×관상×MBTI×현실상황) 티저 */}
      {/* =================================================================== */}
      <div className="bg-[#0f1324] rounded-3xl border border-white/15 overflow-hidden shadow-2xl">
        {/* 웹툰 배너 헤더 */}
        <div
          className={`bg-gradient-to-r ${report.characterIp.accentGradient} p-6 sm:p-7 relative overflow-hidden`}
        >
          <div className="absolute -right-8 -bottom-8 text-[110px] opacity-15 select-none pointer-events-none">
            {report.characterIp.avatarEmoji}
          </div>
          <div className="relative z-10 space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-black/35 backdrop-blur-md text-white text-xs font-extrabold border border-white/20">
                {report.coldReadingTeaser.webtoonSceneTag}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-amber-300 text-slate-950 text-[11px] font-black">
                {report.characterIp.fanRetentionStat}
              </span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-white leading-tight">
              {report.product.title}
            </h3>
            <p className="text-xs sm:text-sm text-white/90 max-w-2xl">
              {report.product.subtitle}
            </p>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          {/* 4차원 콜드리딩 입력 태그 확인 바 */}
          <div className="flex flex-wrap items-center gap-2 bg-slate-900/90 border border-white/10 rounded-2xl p-3.5 text-xs">
            <span className="font-black text-rose-400 flex items-center gap-1">
              <Zap className="w-3.5 h-3.5" /> 4차원 콜드리딩 동기화 완료:
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-white/5 text-slate-200 font-bold">
              사주: {analysis.sajuSummary.dayPillar}
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-white/5 text-slate-200 font-bold">
              관상: {analysis.faceReading.animalEmoji} {analysis.faceReading.animalType}
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-white/5 text-slate-200 font-bold">
              MBTI: {analysis.profile.actualMbti} (본캐 {analysis.innateMbti.type})
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-rose-500/20 border border-rose-400/30 text-rose-200 font-extrabold">
              현실 Context: {jobStatus} · {loveStatus}
            </span>
          </div>

          {/* 캐릭터 IP 웹툰 대사 말풍선 */}
          <div className="flex flex-col sm:flex-row items-start gap-4 bg-gradient-to-br from-slate-900 via-[#171531] to-slate-900 border border-rose-400/30 rounded-2xl p-5">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-rose-500 to-fuchsia-600 flex items-center justify-center text-3xl shrink-0 shadow-lg shadow-rose-500/25">
              {report.characterIp.avatarEmoji}
            </div>
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="text-sm font-black text-white">
                  {report.characterIp.name}
                </span>
                <span className="text-[11px] text-rose-300 font-semibold">
                  ({report.characterIp.roleTitle})
                </span>
              </div>
              <p className="text-sm sm:text-base text-amber-100 font-bold leading-relaxed">
                {report.coldReadingTeaser.greetingBubble}
              </p>
            </div>
          </div>

          {/* 무료 공개 티저 1: 현실 상황(직업+연애상태) 결합 콜드리딩 팩폭 */}
          <div className="bg-slate-900/75 border border-white/10 rounded-2xl p-5 space-y-2.5">
            <div className="flex items-center justify-between">
              <h4 className="text-sm sm:text-base font-black text-rose-300">
                {report.coldReadingTeaser.contextHitTitle}
              </h4>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-extrabold">
                무료 티저 공개 01
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
              {report.coldReadingTeaser.contextHitParagraph}
            </p>
          </div>

          {/* 무료 공개 티저 2: 나의 반전 매력 & 무자각 색기(여우력) */}
          <div className="bg-slate-900/75 border border-white/10 rounded-2xl p-5 space-y-2.5">
            <div className="flex items-center justify-between">
              <h4 className="text-sm sm:text-base font-black text-amber-300">
                {report.coldReadingTeaser.reverseCharmTitle}
              </h4>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-extrabold">
                무료 티저 공개 02
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
              {report.coldReadingTeaser.reverseCharmParagraph}
            </p>
          </div>

          {/* 무료 공개 티저 3: 나와 같은 일간·관상·MBTI 연예인 매칭 */}
          <div className="bg-slate-900/75 border border-white/10 rounded-2xl p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-black text-white flex items-center gap-1.5">
                <Star className="w-4 h-4 text-amber-400" />
                나와 같은 일간({analysis.sajuSummary.dayPillar}) · 동물상({analysis.faceReading.animalType}) 결을 가진 대표 연예인
              </h4>
              <span className="text-[11px] text-slate-400">싱크로율 매칭</span>
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              {report.coldReadingTeaser.celebMatches.map((celeb) => (
                <div
                  key={celeb.name}
                  className="bg-[#161b33] border border-indigo-400/30 rounded-xl p-4 flex flex-col justify-between gap-2"
                >
                  <div className="flex items-center justify-between">
                    <strong className="text-sm font-black text-white">
                      ✨ {celeb.name}
                    </strong>
                    <span className="px-2.5 py-0.5 rounded-full bg-rose-500/20 border border-rose-400/40 text-rose-300 text-[11px] font-black">
                      도화 싱크로율 {celeb.syncRate}%
                    </span>
                  </div>
                  <span className="text-xs font-bold text-amber-300">
                    {celeb.tag}
                  </span>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {celeb.reason}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 무료 스낵 락인(Lock-in): 신이 내 얼굴과 사주를 만들 때 3스푼 */}
          <div className="bg-gradient-to-br from-indigo-950/60 via-slate-900 to-fuchsia-950/50 border border-indigo-400/30 rounded-2xl p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-indigo-500/25 border border-indigo-400/40 text-indigo-200 text-[10px] font-black">
                  🎁 무료 락인(Lock-in) 스낵 카드
                </span>
                <h4 className="text-sm font-black text-white">
                  {report.coldReadingTeaser.godMadeMeRecipe.title}
                </h4>
              </div>
              <button
                type="button"
                onClick={handleCopySnackRecipe}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-bold text-white transition"
              >
                <Share2 className="w-3.5 h-3.5 text-rose-300" />
                인스타 스토리용 텍스트 복사
              </button>
            </div>
            <div className="grid sm:grid-cols-3 gap-3 text-xs">
              {[
                report.coldReadingTeaser.godMadeMeRecipe.spoon1,
                report.coldReadingTeaser.godMadeMeRecipe.spoon2,
                report.coldReadingTeaser.godMadeMeRecipe.spoon3,
              ].map((spoon, idx) => (
                <div
                  key={idx}
                  className="bg-slate-950/70 border border-white/10 rounded-xl p-3.5 space-y-1"
                >
                  <span className="text-[11px] font-extrabold text-amber-300">
                    스푼 0{idx + 1} · {spoon.amount}
                  </span>
                  <strong className="block text-white font-bold">
                    {spoon.label}
                  </strong>
                  <p className="text-slate-400 text-[11px] leading-relaxed">
                    {spoon.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* =================================================================== */}
          {/* STEP 4: 유료 잠금 구간 (총 19,500자+) - '?월' 블러(Blur) 잠금 페이월 */}
          {/* =================================================================== */}
          <div className="pt-4 border-t border-white/10 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="text-xs font-black text-rose-400 uppercase tracking-wider">
                  PREMIUM DOPAMINE FULL REPORT ({report.product.charLengthText} · {report.product.pageCountText})
                </span>
                <h4 className="text-lg sm:text-xl font-black text-white mt-0.5">
                  {isUnlocked ? (
                    <span className="text-emerald-300 flex items-center gap-2">
                      <Unlock className="w-5 h-5" />
                      전체 블러 잠금이 해제되었습니다! ({unlockedPackageTitle})
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <Lock className="w-5 h-5 text-amber-400" />
                      가장 소름 돋는 핵심 시기(?월)와 29금 본능은 아래에 잠겨 있어요
                    </span>
                  )}
                </h4>
              </div>
              {!isUnlocked && (
                <button
                  type="button"
                  onClick={() => handleOpenPayModal("bundle_dohwa")}
                  className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-rose-500 to-amber-500 text-slate-950 font-black text-xs shadow-lg shadow-rose-500/25 hover:brightness-110 transition"
                >
                  🔓 19,500자 전체 잠금 해제 (쿠폰가 26,900원~)
                </button>
              )}
            </div>

            {/* 4대 챕터 리스트 */}
            <div className="space-y-4">
              {report.lockedChapters.map((ch) => (
                <div
                  key={ch.chapterNum}
                  className={`rounded-2xl border p-5 sm:p-6 transition-all ${
                    ch.isAdult
                      ? "bg-gradient-to-br from-[#230f22] via-[#171126] to-[#121324] border-fuchsia-500/40"
                      : "bg-slate-900/90 border-white/15"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2">
                      <span
                        className={`px-2.5 py-1 rounded-lg text-xs font-black ${
                          ch.isAdult
                            ? "bg-red-500/25 text-red-300 border border-red-400/40"
                            : "bg-rose-500/20 text-rose-300 border border-rose-400/30"
                        }`}
                      >
                        {ch.chapterNum}
                      </span>
                      <span className="text-xs font-bold text-amber-300">
                        {ch.badge}
                      </span>
                    </div>
                    <span className="text-[11px] font-bold text-slate-400">
                      {ch.charCountText}
                    </span>
                  </div>

                  <h5 className="text-base sm:text-lg font-black text-white mb-3">
                    {ch.title}
                  </h5>

                  {/* 잠금 상태 vs 잠금 해제 상태 분기 */}
                  {!isUnlocked ? (
                    <div className="space-y-4">
                      {/* 목차 불릿 */}
                      <ul className="space-y-1.5 text-xs text-slate-300 bg-black/30 rounded-xl p-3.5 border border-white/5">
                        {ch.subBulletTitles.map((b, i) => (
                          <li key={i} className="flex items-center gap-2">
                            <ChevronRight className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>

                      {/* 타이트사주 시그니처 '?월' & 핵심 단어 블러 박스 */}
                      <div className="relative rounded-2xl bg-[#161a30] border border-rose-400/30 p-4 sm:p-5 overflow-hidden">
                        <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                          {ch.blurredPreviewBefore}
                          <span className="inline-flex items-center gap-1 mx-1 px-2.5 py-0.5 rounded-md bg-rose-500/30 border border-rose-400/50 text-amber-200 font-black">
                            🔒 {ch.blurredHighlightKeyword}
                          </span>
                          {ch.blurredPreviewAfter}
                        </p>

                        {/* 하단 블러 처리된 더미 텍스트 & 잠금 해제 오버레이 */}
                        <div className="mt-3 pt-3 border-t border-white/10 relative">
                          <p className="text-xs text-slate-400 select-none blur-[5px] leading-relaxed">
                            {ch.unlockedFullContent.paragraphs[0]} 또한{" "}
                            {ch.unlockedFullContent.paragraphs[1]}
                          </p>
                          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 bg-slate-950/90 border border-rose-500/40 rounded-xl p-3">
                            <span className="text-xs font-extrabold text-rose-200 flex items-center gap-1.5">
                              <Lock className="w-4 h-4 text-amber-400 shrink-0" />
                              {ch.isAdult
                                ? "🔞 29금 성향·속궁합 시크릿 파트 잠금 중"
                                : `결정적 시기(${ch.blurredHighlightKeyword}) 및 실전 비책 잠금 중`}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                handleOpenPayModal(
                                  ch.isAdult ? "bundle_eros29" : "bundle_dohwa"
                                )
                              }
                              className="px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-rose-500 to-fuchsia-600 text-white font-black text-xs hover:brightness-110 transition shadow-md"
                            >
                              잠금 해제하고 바로 읽기 →
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    /* 잠금 해제 완료 시 보여지는 100% 선명한 풀 리포트 */
                    <div className="bg-emerald-950/20 border border-emerald-400/40 rounded-2xl p-4 sm:p-5 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <strong className="text-sm sm:text-base font-black text-emerald-300">
                          {ch.unlockedFullContent.secretHeadline}
                        </strong>
                        <span className="px-2.5 py-1 rounded-full bg-amber-400/20 border border-amber-300/40 text-amber-200 text-xs font-black">
                          {ch.unlockedFullContent.keyRevealBadge}
                        </span>
                      </div>
                      <div className="space-y-2.5 text-xs sm:text-sm text-slate-200 leading-relaxed">
                        {ch.unlockedFullContent.paragraphs.map((p, idx) => (
                          <p key={idx} className="bg-black/30 rounded-xl p-3.5 border border-white/5">
                            {p}
                          </p>
                        ))}
                      </div>
                      <div className="bg-rose-500/15 border border-rose-400/30 rounded-xl p-3.5 text-xs font-bold text-rose-200">
                        {ch.unlockedFullContent.actionPrescription}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* =================================================================== */}
          {/* STEP 5: 사회적 증거 (인플루언서 숏폼 인증 + 다회차 구매 뱃지 리뷰) */}
          {/* =================================================================== */}
          <div className="pt-4 border-t border-white/10 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="text-base font-black text-white flex items-center gap-2">
                <MessageCircleHeart className="w-5 h-5 text-rose-400" />
                나와 같은 <span className="text-amber-300">{analysis.sajuSummary.dayPillar} · {analysis.faceReading.animalType}</span> 유저들의 실시간 다회차 구매 인증
              </h4>
              <span className="text-xs font-extrabold text-emerald-300 bg-emerald-500/15 border border-emerald-400/30 px-3 py-1 rounded-full">
                10회 이상 반복 결제 VIP 다수 · 재구매율 35%
              </span>
            </div>

            {/* 인플루언서 바이럴 숏폼 배너 */}
            <div className="bg-gradient-to-r from-rose-950/70 via-slate-900 to-indigo-950/70 border border-rose-400/30 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-2xl bg-rose-500/25 border border-rose-400/40 flex items-center justify-center shrink-0">
                  <Play className="w-6 h-6 text-rose-300 fill-rose-300" />
                </div>
                <div>
                  <span className="text-[10px] font-black px-2 py-0.5 rounded bg-amber-400 text-slate-950">
                    연애프로그램 출연자 × 사관M 숏폼 인증
                  </span>
                  <p className="text-xs sm:text-sm font-black text-white mt-1">
                    &ldquo;내 눈매 도화살이랑 썸남 연락 오는 달(?월)까지 소름 돋게 맞췄어요!&rdquo;
                  </p>
                  <p className="text-[11px] text-slate-400">
                    인스타 릴스 누적 조회수 184만 회 돌파 화제의 리포트
                  </p>
                </div>
              </div>
              {!isUnlocked && (
                <button
                  type="button"
                  onClick={() => handleOpenPayModal("bundle_dohwa")}
                  className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-extrabold text-white shrink-0 transition"
                >
                  인증 리포트 패키지 보기 →
                </button>
              )}
            </div>

            {/* 다회차 구매자("7번째 구매", "3번째 구매") 리뷰 카드 */}
            <div className="grid sm:grid-cols-3 gap-3">
              {report.socialProofReviews.map((rev) => (
                <div
                  key={rev.id}
                  className="bg-slate-900/90 border border-white/10 rounded-2xl p-4 flex flex-col justify-between space-y-3"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-1">
                      <span className="px-2 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 text-[10px] font-black">
                        {rev.purchaseCountBadge}
                      </span>
                      <span className="text-[10px] text-slate-400">
                        {rev.dateText}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <strong className="text-xs font-bold text-white">
                        {rev.reviewerNickname}
                      </strong>
                      <span className="text-amber-400 text-xs">★★★★★</span>
                    </div>
                    <div className="text-[11px] font-bold text-rose-300 bg-rose-500/10 px-2 py-1 rounded-lg">
                      공통 코드: {rev.dayPillarAndAnimal}
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      &ldquo;{rev.comment}&rdquo;
                    </p>
                  </div>
                  <div className="pt-2 border-t border-white/5 text-[10px] text-slate-400 font-semibold">
                    구매 상품: {rev.productTitle}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 하단 고정형 대형 CTA 배너 */}
          {!isUnlocked && (
            <div className="bg-gradient-to-r from-rose-600 via-fuchsia-600 to-indigo-600 rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-2xl">
              <div className="space-y-1 text-center sm:text-left">
                <span className="px-2.5 py-0.5 rounded-full bg-black/30 text-amber-300 text-[11px] font-black">
                  ⚡ 카카오 3초 로그인 시 3,000원 즉시 할인 쿠폰 자동 지급
                </span>
                <h5 className="text-base sm:text-lg font-black text-white">
                  지금 {analysis.profile.name}님의 솔로탈출 ?월과 29금 본능 리포트를 전부 여시겠어요?
                </h5>
                <p className="text-xs text-white/85">
                  단품 29,900원 → 쿠폰 적용 체감가 26,900원 · 추천 합본 패키지 최대 53% 할인
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleOpenPayModal("bundle_dohwa")}
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-amber-300 hover:bg-amber-200 text-slate-950 font-black text-sm shadow-xl transition shrink-0"
              >
                🔓 3초 만에 블러 잠금 해제하기
              </button>
            </div>
          )}
        </div>
      </div>

      {/* =================================================================== */}
      {/* STEP 6: 타이트사주 벤치마킹 '3단 패키지 업셀링 & 카카오 3,000원 쿠폰' 결제 모달 */}
      {/* =================================================================== */}
      {isPayModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-[#111528] border border-rose-500/40 rounded-3xl max-w-xl w-full p-5 sm:p-7 space-y-5 shadow-2xl relative my-8">
            {/* 닫기 버튼 */}
            <button
              type="button"
              onClick={() => setIsPayModalOpen(false)}
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-slate-300"
              aria-label="결제 모달 닫기"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-1.5 pr-8">
              <span className="px-2.5 py-0.5 rounded-full bg-rose-500/20 border border-rose-400/40 text-rose-300 text-[11px] font-black">
                💎 사관M 도파민 스토리텔링 풀 리포트 잠금 해제
              </span>
              <h3 className="text-lg sm:text-xl font-black text-white">
                {analysis.profile.name}님 맞춤 패키지 선택 (객단가 업셀링 모달)
              </h3>
              <p className="text-xs text-slate-400">
                단품 대비 +12,000원만 추가하면 45,000원 상당의 &lsquo;구미호 도화살 관상 리포트&rsquo;가 통째로 추가됩니다!
              </p>
            </div>

            {/* 3단계 패키지 선택 카드 (단품 29,900 / 번들1 41,900 / 번들2 57,900) */}
            <div className="space-y-2.5">
              {report.bundlePackages.map((pkg) => {
                const isSelected = pkg.id === selectedBundleId;
                return (
                  <button
                    key={pkg.id}
                    type="button"
                    onClick={() => setSelectedBundleId(pkg.id)}
                    className={`w-full text-left p-4 rounded-2xl border transition-all ${
                      isSelected
                        ? "bg-gradient-to-r from-rose-500/25 via-fuchsia-500/20 to-indigo-500/20 border-rose-400 shadow-lg"
                        : "bg-slate-900/80 border-white/10 hover:border-white/25"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                      <span
                        className={`text-[10px] font-black px-2.5 py-0.5 rounded-full ${
                          pkg.isRecommended
                            ? "bg-amber-300 text-slate-950"
                            : pkg.id === "bundle_eros29"
                            ? "bg-red-500/25 text-red-200 border border-red-400/40"
                            : "bg-white/10 text-slate-300"
                        }`}
                      >
                        {pkg.badge}
                      </span>
                      <span className="text-[11px] font-bold text-slate-400">
                        총 분량: {pkg.totalCharCount}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <strong className="text-sm font-black text-white">
                        {pkg.title}
                      </strong>
                      <div className="text-right">
                        <s className="text-xs text-slate-500 mr-1.5">
                          {pkg.originalPrice.toLocaleString()}원
                        </s>
                        <span className="text-base font-black text-amber-300">
                          {pkg.salePrice.toLocaleString()}원
                        </span>
                        <span className="ml-1 text-xs font-extrabold text-rose-400">
                          ({pkg.discountRate}%↓)
                        </span>
                      </div>
                    </div>

                    <ul className="mt-2 space-y-1 text-[11px] text-slate-300">
                      {pkg.includedReports.map((inc, i) => (
                        <li key={i} className="flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>

                    <p className="mt-2 text-[11px] font-bold text-amber-200/90 bg-black/25 px-2.5 py-1.5 rounded-lg">
                      {pkg.upsellNudgeText}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* 카카오 3초 로그인 시 즉시 3,000원 할인 쿠폰 배너 */}
            <div className="bg-[#FEE500]/15 border border-[#FEE500]/50 rounded-2xl p-3.5 flex items-center justify-between gap-3">
              <div className="space-y-0.5">
                <span className="text-xs font-black text-[#FEE500] flex items-center gap-1.5">
                  <Gift className="w-4 h-4" />
                  카카오 3초 로그인 즉시 3,000원 할인 쿠폰
                </span>
                <p className="text-[11px] text-slate-300">
                  단품 실결제 체감가를 29,900원 →{" "}
                  <strong className="text-amber-300">26,900원</strong>으로 즉시 낮춰드립니다!
                </p>
              </div>
              <button
                type="button"
                onClick={() => setKakaoCouponApplied((prev) => !prev)}
                className={`px-3 py-1.5 rounded-xl text-xs font-black shrink-0 transition ${
                  kakaoCouponApplied
                    ? "bg-[#FEE500] text-slate-950"
                    : "bg-white/10 text-slate-300 hover:bg-white/20"
                }`}
              >
                {kakaoCouponApplied ? "✓ 3,000원 쿠폰 적용됨" : "쿠폰 적용하기"}
              </button>
            </div>

            {/* 최종 결제 금액 요약 */}
            <div className="bg-slate-950/90 border border-white/10 rounded-2xl p-4 space-y-1.5 text-xs">
              <div className="flex justify-between text-slate-400">
                <span>선택 상품 정가</span>
                <span>{activeBundle.originalPrice.toLocaleString()}원</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>타임 특가 할인 ({activeBundle.discountRate}%↓)</span>
                <span className="text-rose-400">
                  -{(activeBundle.originalPrice - activeBundle.salePrice).toLocaleString()}원
                </span>
              </div>
              {kakaoCouponApplied && (
                <div className="flex justify-between text-[#FEE500] font-bold">
                  <span>카카오 3초 로그인 즉시 할인 쿠폰</span>
                  <span>-3,000원</span>
                </div>
              )}
              <div className="pt-2 border-t border-white/10 flex items-center justify-between text-sm font-black text-white">
                <span>최종 실결제 체감가</span>
                <span className="text-xl text-amber-300">
                  {finalPayAmount.toLocaleString()}원
                </span>
              </div>
            </div>

            {/* 간편결제 최상단 원클릭 버튼 (카카오페이 / 네이버페이) */}
            <div className="space-y-2.5">
              <p className="text-[11px] font-bold text-slate-400 text-center">
                카드번호 입력 없이 3초 만에 원클릭 결제 후 즉시 열람하세요
              </p>
              <div className="grid sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedPayMethod("kakaopay");
                    handleCompletePayment("카카오페이");
                  }}
                  className="w-full py-3.5 px-4 rounded-xl bg-[#FEE500] hover:brightness-95 text-[#191919] font-black text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg transition"
                >
                  <span>💬 카카오페이로 3초 결제 ({finalPayAmount.toLocaleString()}원)</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedPayMethod("naverpay");
                    handleCompletePayment("네이버페이");
                  }}
                  className="w-full py-3.5 px-4 rounded-xl bg-[#03C75A] hover:brightness-95 text-white font-black text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg transition"
                >
                  <span>N 네이버페이로 3초 결제 ({finalPayAmount.toLocaleString()}원)</span>
                </button>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSelectedPayMethod("card");
                  handleCompletePayment("신용/체크카드");
                }}
                className="w-full py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-slate-200 font-bold text-xs transition"
              >
                일반 신용/체크카드 · 토스페이로 결제하기 ({selectedPayMethod === "card" ? "선택됨" : "원클릭 데모"})
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
