"use client";

import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
  Sparkles,
  CheckCircle2,
  Star,
  HelpCircle,
  ArrowRight,
  ShieldCheck,
  BookOpen,
  MessageSquareHeart,
  X,
} from "lucide-react";
import {
  loadSaasStore,
  saveSaasStore,
  DEFAULT_LANDING_CONFIG,
  DEFAULT_PRODUCTS,
  LandingPageConfig,
  ProductItem,
} from "@/lib/store-data";

export default function PartnerLandingPage() {
  const params = useParams();
  const slugParam = typeof params?.slug === "string" ? params.slug : "cheongdam-saju";

  const [config, setConfig] = useState<LandingPageConfig>(DEFAULT_LANDING_CONFIG);
  const [products, setProducts] = useState<ProductItem[]>(DEFAULT_PRODUCTS);
  const [shopName, setShopName] = useState("청담 사주연구소");
  const [modalOpen, setModalOpen] = useState(false);

  // 신청 폼 상태
  const [applicantName, setApplicantName] = useState("");
  const [applicantPhone, setApplicantPhone] = useState("");
  const [birthDate, setBirthDate] = useState("1992-05-14");
  const [birthTime, setBirthTime] = useState("10:30");
  const [calendar, setCalendar] = useState<"solar" | "lunar" | "leap">("solar");
  const [gender, setGender] = useState<"female" | "male">("female");
  const [selectedProduct, setSelectedProduct] = useState(DEFAULT_PRODUCTS[0].name);
  const [question, setQuestion] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const store = loadSaasStore();
    setConfig(store.landingConfig);
    setProducts(store.products.filter((p) => p.isActive));
    setShopName(store.merchant.merchantName || "청담 사주연구소");
    if (store.products.length > 0) {
      setSelectedProduct(store.products[0].name);
    }
  }, [slugParam]);

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!applicantName.trim() || !applicantPhone.trim()) return;

    const store = loadSaasStore();
    const newSub = {
      id: `sub-${Date.now()}`,
      slug: slugParam,
      applicantName: applicantName.trim(),
      applicantPhone: applicantPhone.trim(),
      birthDate,
      birthTime,
      calendar,
      gender,
      productName: selectedProduct,
      question: question.trim() || "전반적인 올해 운세와 대운 흐름이 궁금합니다.",
      status: "NEW" as const,
      createdAt: new Date().toISOString(),
    };
    store.submissions = [newSub, ...store.submissions];
    saveSaasStore(store);
    setSubmitted(true);
  };

  const enabledSections = config.sections.filter((s) => s.enabled);

  return (
    <div className="min-h-screen bg-[#faf7f2] text-stone-900 pb-28">
      {/* 상단 가맹점 네비게이션 */}
      <header className="sticky top-0 z-30 backdrop-blur-md bg-[#faf7f2]/90 border-b border-stone-200/80">
        <div className="max-w-3xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: config.accentColor || "#b8372a" }}
            />
            <span className="font-bold text-sm tracking-tight text-stone-900">{shopName}</span>
            <span className="text-[11px] px-2 py-0.5 rounded-full bg-stone-200/70 text-stone-600 font-medium">
              공식 인증 상담소
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/dashboard"
              className="text-xs text-stone-500 hover:text-stone-900 px-2.5 py-1 rounded-md border border-stone-300/80 bg-white"
            >
              관리자 대시보드
            </Link>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setModalOpen(true);
              }}
              className="text-xs font-semibold text-white px-3.5 py-1.5 rounded-full shadow-sm transition-transform active:scale-95"
              style={{ backgroundColor: config.accentColor || "#b8372a" }}
            >
              상담 신청하기
            </button>
          </div>
        </div>
      </header>

      {/* 랜딩페이지 섹션 렌더링 */}
      <main className="max-w-3xl mx-auto px-4 pt-8 space-y-10">
        {enabledSections.map((sec) => {
          if (sec.type === "s-hero") {
            return (
              <section
                key={sec.id}
                className="relative overflow-hidden rounded-3xl bg-stone-900 text-stone-50 p-8 md:p-12 shadow-xl"
              >
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/30 text-amber-300 text-xs font-semibold mb-5">
                  <Sparkles className="w-3.5 h-3.5" />
                  {config.title}
                </div>
                <h1 className="text-2xl md:text-4xl font-bold leading-tight tracking-tight mb-4">
                  {sec.headline}
                </h1>
                <p className="text-stone-300 text-sm md:text-base leading-relaxed mb-8">
                  {sec.subheadline}
                </p>
                <div className="grid sm:grid-cols-2 gap-3 mb-8">
                  {sec.items.map((item, i) => (
                    <div
                      key={i}
                      className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm"
                    >
                      {item.badge && (
                        <span className="inline-block text-[11px] font-bold px-2 py-0.5 rounded bg-amber-400/20 text-amber-300 mb-1.5">
                          {item.badge}
                        </span>
                      )}
                      <div className="font-bold text-sm text-white">{item.title}</div>
                      <div className="text-xs text-stone-300 mt-1">{item.desc}</div>
                    </div>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setModalOpen(true);
                  }}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-2xl font-bold text-white shadow-lg transition-transform hover:-translate-y-0.5"
                  style={{ backgroundColor: config.accentColor || "#b8372a" }}
                >
                  {config.ctaButtonText}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </section>
            );
          }

          if (sec.type === "s-pain") {
            return (
              <section
                key={sec.id}
                className="bg-white rounded-3xl p-7 md:p-10 border border-stone-200/80 shadow-sm"
              >
                <span className="text-xs font-bold uppercase tracking-wider text-rose-700">
                  WHY SAJULAB REPORT
                </span>
                <h2 className="text-xl md:text-2xl font-bold mt-1 mb-2">{sec.headline}</h2>
                <p className="text-sm text-stone-600 mb-6">{sec.subheadline}</p>
                <div className="space-y-3">
                  {sec.items.map((item, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-3.5 p-4 rounded-2xl bg-stone-50 border border-stone-200/60"
                    >
                      <CheckCircle2 className="w-5 h-5 text-rose-700 shrink-0 mt-0.5" />
                      <div>
                        <h3 className="font-bold text-sm text-stone-900">{item.title}</h3>
                        <p className="text-xs text-stone-600 mt-1 leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            );
          }

          if (sec.type === "s-reviews") {
            return (
              <section
                key={sec.id}
                className="bg-white rounded-3xl p-7 md:p-10 border border-stone-200/80 shadow-sm"
              >
                <div className="flex items-center gap-1.5 text-amber-500 text-xs font-bold mb-1">
                  <Star className="w-4 h-4 fill-amber-400" />
                  실제 내담자 검증 후기
                </div>
                <h2 className="text-xl md:text-2xl font-bold mb-2">{sec.headline}</h2>
                <p className="text-sm text-stone-600 mb-6">{sec.subheadline}</p>
                <div className="grid gap-4">
                  {sec.items.map((item, i) => (
                    <div
                      key={i}
                      className="p-5 rounded-2xl bg-[#faf8f4] border border-stone-200/70"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <strong className="text-sm text-stone-900">{item.title}</strong>
                        <span className="text-xs text-amber-500 font-bold">
                          {item.badge || "★★★★★"}
                        </span>
                      </div>
                      <p className="text-xs md:text-sm text-stone-700 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            );
          }

          if (sec.type === "s-faq") {
            return (
              <section
                key={sec.id}
                className="bg-white rounded-3xl p-7 md:p-10 border border-stone-200/80 shadow-sm"
              >
                <div className="flex items-center gap-1.5 text-stone-500 text-xs font-bold mb-1">
                  <HelpCircle className="w-4 h-4" />
                  자주 묻는 질문
                </div>
                <h2 className="text-xl md:text-2xl font-bold mb-6">{sec.headline}</h2>
                <div className="space-y-4">
                  {sec.items.map((item, i) => (
                    <div key={i} className="p-4 rounded-2xl bg-stone-50 border border-stone-200/60">
                      <h3 className="font-bold text-sm text-stone-900 mb-1.5">{item.title}</h3>
                      <p className="text-xs md:text-sm text-stone-600 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            );
          }

          return (
            <section
              key={sec.id}
              className="bg-white rounded-3xl p-7 md:p-10 border border-stone-200/80 shadow-sm"
            >
              <div className="flex items-center gap-1.5 text-stone-500 text-xs font-bold mb-1">
                <BookOpen className="w-4 h-4" />
                {sec.title}
              </div>
              <h2 className="text-xl md:text-2xl font-bold mb-2">{sec.headline}</h2>
              <p className="text-sm text-stone-600 mb-6">{sec.subheadline}</p>
              <div className="grid sm:grid-cols-2 gap-3.5">
                {sec.items.map((item, i) => (
                  <div
                    key={i}
                    className="p-4 rounded-2xl bg-stone-50 border border-stone-200/60"
                  >
                    <h3 className="font-bold text-sm text-stone-900 mb-1">{item.title}</h3>
                    <p className="text-xs text-stone-600 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </section>
          );
        })}

        {/* 상담 상품 라인업 섹션 */}
        <section className="bg-white rounded-3xl p-7 md:p-10 border border-stone-200/80 shadow-sm">
          <div className="flex items-center gap-1.5 text-rose-700 text-xs font-bold mb-1">
            <ShieldCheck className="w-4 h-4" />
            프리미엄 리포트 라인업
          </div>
          <h2 className="text-xl md:text-2xl font-bold mb-2">
            나에게 가장 필요한 사주 분석서를 선택하세요
          </h2>
          <p className="text-sm text-stone-600 mb-6">
            모든 리포트는 정밀 만세력 연산과 Google Gemini 3 심층 감명을 거쳐 100페이지 분량의 웹북 & PDF로 제공됩니다.
          </p>
          <div className="grid sm:grid-cols-2 gap-4">
            {products.map((prod) => (
              <div
                key={prod.id}
                className="flex flex-col justify-between p-5 rounded-2xl border border-stone-200 hover:border-stone-400 transition-all bg-[#faf8f4]"
              >
                <div>
                  <span className="inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-stone-900 text-white mb-2.5">
                    {prod.chapterCount}챕터 정밀 분석
                  </span>
                  <h3 className="font-bold text-base text-stone-900 mb-1.5">{prod.name}</h3>
                  <p className="text-xs text-stone-600 leading-relaxed mb-4">{prod.description}</p>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-stone-200/80">
                  <strong className="text-lg font-extrabold text-stone-900">
                    {prod.priceKrw.toLocaleString()}원
                  </strong>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedProduct(prod.name);
                      setSubmitted(false);
                      setModalOpen(true);
                    }}
                    className="text-xs font-bold px-3.5 py-2 rounded-xl text-white"
                    style={{ backgroundColor: config.accentColor || "#b8372a" }}
                  >
                    이 상품 신청
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* 하단 플로팅 신청 바 (s-float) */}
      {config.floatingBarEnabled && (
        <div className="fixed bottom-0 inset-x-0 z-40 bg-stone-900/95 backdrop-blur-md text-white border-t border-stone-700 px-4 py-3">
          <div className="max-w-3xl mx-auto flex items-center justify-between gap-3">
            <div className="text-xs md:text-sm font-medium truncate">
              {config.floatingBarText}
            </div>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setModalOpen(true);
              }}
              className="shrink-0 px-5 py-2.5 rounded-full text-xs md:text-sm font-bold text-white shadow-md"
              style={{ backgroundColor: config.accentColor || "#b8372a" }}
            >
              {config.ctaButtonText}
            </button>
          </div>
        </div>
      )}

      {/* 상담 신청 모달 */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 md:p-8 shadow-2xl relative">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-full text-stone-400 hover:text-stone-700 hover:bg-stone-100"
            >
              <X className="w-5 h-5" />
            </button>

            {submitted ? (
              <div className="text-center py-6 space-y-4">
                <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-stone-900">
                  {applicantName}님의 사주 분석 신청이 접수되었습니다!
                </h3>
                <p className="text-sm text-stone-600 leading-relaxed">
                  가맹점 관리자 대시보드(<b>/dashboard</b>)의 신청 내역에 즉시 등록되었으며,
                  수석 상담가가 정밀 리포트를 생성하여 알림톡으로 발송해 드립니다.
                </p>
                <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
                  <Link
                    href="/dashboard"
                    className="flex-1 py-3 px-4 rounded-xl bg-stone-900 text-white text-sm font-bold text-center"
                  >
                    대시보드에서 접수 확인 & 리포트 생성
                  </Link>
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="py-3 px-4 rounded-xl bg-stone-100 text-stone-700 text-sm font-semibold"
                  >
                    닫기
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleApplySubmit} className="space-y-4">
                <div className="flex items-center gap-2 text-rose-700 text-xs font-bold">
                  <MessageSquareHeart className="w-4 h-4" />
                  {shopName} 정밀 감명 신청서
                </div>
                <h3 className="text-xl font-bold text-stone-900">
                  내 사주 원국 & 대운 분석 신청하기
                </h3>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">
                      성함 *
                    </label>
                    <input
                      type="text"
                      required
                      value={applicantName}
                      onChange={(e) => setApplicantName(e.target.value)}
                      placeholder="홍길동"
                      className="w-full px-3 py-2 text-sm border border-stone-300 rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">
                      연락처 (알림톡 수신) *
                    </label>
                    <input
                      type="tel"
                      required
                      value={applicantPhone}
                      onChange={(e) => setApplicantPhone(e.target.value)}
                      placeholder="010-1234-5678"
                      className="w-full px-3 py-2 text-sm border border-stone-300 rounded-xl"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">
                      생년월일 *
                    </label>
                    <input
                      type="date"
                      required
                      value={birthDate}
                      onChange={(e) => setBirthDate(e.target.value)}
                      className="w-full px-3 py-2 text-sm border border-stone-300 rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">
                      출생 시각 (모르면 비움)
                    </label>
                    <input
                      type="time"
                      value={birthTime}
                      onChange={(e) => setBirthTime(e.target.value)}
                      className="w-full px-3 py-2 text-sm border border-stone-300 rounded-xl"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">
                      양력 / 음력
                    </label>
                    <select
                      value={calendar}
                      onChange={(e) => setCalendar(e.target.value as "solar" | "lunar" | "leap")}
                      className="w-full px-3 py-2 text-sm border border-stone-300 rounded-xl bg-white"
                    >
                      <option value="solar">양력</option>
                      <option value="lunar">음력 (평달)</option>
                      <option value="leap">음력 (윤달)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">
                      성별
                    </label>
                    <select
                      value={gender}
                      onChange={(e) => setGender(e.target.value as "female" | "male")}
                      className="w-full px-3 py-2 text-sm border border-stone-300 rounded-xl bg-white"
                    >
                      <option value="female">여성 (坤命)</option>
                      <option value="male">남성 (乾命)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    희망 리포트 상품
                  </label>
                  <select
                    value={selectedProduct}
                    onChange={(e) => setSelectedProduct(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-stone-300 rounded-xl bg-white"
                  >
                    {products.map((p) => (
                      <option key={p.id} value={p.name}>
                        {p.name} ({p.priceKrw.toLocaleString()}원)
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    가장 집중해서 보고 싶은 고민 (이직, 사업, 재물, 연애/결혼 등)
                  </label>
                  <textarea
                    rows={3}
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    placeholder="예: 올해 하반기에 1인 창업이나 이직을 해도 될지, 재물운 흐름이 궁금합니다."
                    className="w-full px-3 py-2 text-sm border border-stone-300 rounded-xl"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl text-white font-bold text-sm shadow-md"
                  style={{ backgroundColor: config.accentColor || "#b8372a" }}
                >
                  사주 분석 신청 완료하기
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
