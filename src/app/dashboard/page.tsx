"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  FileSpreadsheet,
  Sliders,
  Globe,
  Megaphone,
  Coins,
  Settings,
  Sparkles,
  Plus,
  ExternalLink,
  Printer,
  Send,
  Copy,
  Check,
  Trash2,
  Compass,
  ChevronRight,
  RefreshCw,
  KeyRound,
  BookOpen,
} from "lucide-react";
import { computeManseData } from "@/lib/manse-engine";
import { serializeManseVariables, interpolatePromptTemplate, GeminiModelId } from "@/lib/gemini-service";
import {
  loadSaasStore,
  saveSaasStore,
  SaasStoreState,
  CustomerItem,
  ReportItem,
} from "@/lib/store-data";

type TabId =
  | "overview"
  | "customers"
  | "reports"
  | "prompts"
  | "landing"
  | "marketing"
  | "points"
  | "settings";

export default function DashboardPage() {
  const router = useRouter();
  const [store, setStore] = useState<SaasStoreState | null>(null);
  const [activeTab, setActiveTab] = useState<TabId>("overview");
  const [toast, setToast] = useState<string | null>(null);

  // 1. 고객 추가 상태
  const [newCustName, setNewCustName] = useState("");
  const [newCustPhone, setNewCustPhone] = useState("");
  const [newCustBirthDate, setNewCustBirthDate] = useState("1993-04-18");
  const [newCustBirthTime, setNewCustBirthTime] = useState("11:30");
  const [newCustCalendar, setNewCustCalendar] = useState<"solar" | "lunar" | "leap">("solar");
  const [newCustGender, setNewCustGender] = useState<"female" | "male">("female");
  const [newCustMemo, setNewCustMemo] = useState("");
  const [custSearch, setCustSearch] = useState("");

  // 2. 리포트 생성 상태
  const [selectedCustId, setSelectedCustId] = useState<string>("cust-1");
  const [selectedProdId, setSelectedProdId] = useState<string>("prod-comprehensive");
  const [selectedCover, setSelectedCover] = useState<ReportItem["coverTheme"]>("royal-navy");
  const [selectedModel, setSelectedModel] = useState<GeminiModelId>("gemini-3-flash-preview");
  const [counselorComment, setCounselorComment] = useState(
    "내담자님의 사주 원국 용신과 올해 세운의 흐름을 종합하여 가장 현실적인 개운 해법을 담았습니다."
  );
  const [partnerName, setPartnerName] = useState("이도현");
  const [partnerBirthDate, setPartnerBirthDate] = useState("1990-09-22");
  const [partnerBirthTime, setPartnerBirthTime] = useState("15:00");
  const [partnerGender, setPartnerGender] = useState<"male" | "female">("male");
  const [generatingReport, setGeneratingReport] = useState(false);

  // 3. 프롬프트 빌더 상태
  const [activeTplId, setActiveTplId] = useState<string>("tpl-1");
  const [previewCustId, setPreviewCustId] = useState<string>("cust-1");

  // 4. 마케팅 원고 & 알림톡 상태
  const [mktPlatform, setMktPlatform] = useState<"instagram" | "threads" | "blog">("instagram");
  const [mktTopic, setMktTopic] = useState("2026 병오년 대운 전환기 & 재물운 터지는 사주 특징");
  const [mktTarget, setMktTarget] = useState("이직·사업·결혼 고민이 많은 2040 직장인 및 1인 창업가");
  const [mktLoading, setMktLoading] = useState(false);
  const [mktResult, setMktResult] = useState<{
    modelUsed: string;
    title: string;
    content: string;
    hashtags: string[];
  } | null>(null);
  const [mktCopied, setMktCopied] = useState(false);
  const [sendReportId, setSendReportId] = useState<string>("rep-sample-001");
  const [sendChannel, setSendChannel] = useState<"ALIMTALK" | "SMS" | "EMAIL">("ALIMTALK");

  // 5. 포인트 쿠폰 상태
  const [couponCode, setCouponCode] = useState("");

  useEffect(() => {
    const loaded = loadSaasStore();
    setStore(loaded);
    setSelectedModel(loaded.merchant.defaultGeminiModel || "gemini-3-flash-preview");
  }, []);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2600);
  };

  const updateStore = (updater: (prev: SaasStoreState) => SaasStoreState) => {
    setStore((prev) => {
      if (!prev) return prev;
      const next = updater(prev);
      saveSaasStore(next);
      return next;
    });
  };

  if (!store) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-stone-100">
        <div className="text-sm font-semibold text-stone-600">
          사주연구소 파트너 워크스페이스 불러오는 중...
        </div>
      </div>
    );
  }

  // 고객 등록 핸들러
  const handleAddCustomer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCustName.trim()) return;

    const raw = computeManseData({
      birthDate: newCustBirthDate,
      birthTime: newCustBirthTime || null,
      calendar: newCustCalendar,
      gender: newCustGender,
    });

    const newCustomer: CustomerItem = {
      id: `cust-${Date.now()}`,
      name: newCustName.trim(),
      phone: newCustPhone.trim() || "010-0000-0000",
      email: "",
      birthDate: newCustBirthDate,
      birthTime: newCustBirthTime,
      calendar: newCustCalendar,
      gender: newCustGender,
      memo: newCustMemo.trim() || "신규 사주 상담 내담자",
      tags: ["신규등록"],
      raw,
      createdAt: new Date().toISOString(),
    };

    updateStore((prev) => ({
      ...prev,
      customers: [newCustomer, ...prev.customers],
    }));

    setSelectedCustId(newCustomer.id);
    setNewCustName("");
    setNewCustPhone("");
    setNewCustMemo("");
    showToast(`✓ ${newCustomer.name}님의 만세력 원국이 등록되었습니다.`);
  };

  // Gemini 100p 사주 리포트 생성 핸들러
  const handleGenerateReport = async () => {
    const cust = store.customers.find((c) => c.id === selectedCustId) || store.customers[0];
    const prod = store.products.find((p) => p.id === selectedProdId) || store.products[0];
    if (!cust || !prod) return;

    if (store.merchant.pointBalance < prod.pointCost) {
      showToast("⚠️ 보유 포인트가 부족합니다. 포인트 충전소에서 충전해주세요.");
      setActiveTab("points");
      return;
    }

    setGeneratingReport(true);
    try {
      const res = await fetch("/api/ai/generate-report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: cust.name,
          birthDate: cust.birthDate,
          birthTime: cust.birthTime,
          calendar: cust.calendar,
          gender: cust.gender,
          raw: cust.raw,
          partnerName: prod.category === "compatibility" ? partnerName : undefined,
          partnerBirthDate: prod.category === "compatibility" ? partnerBirthDate : undefined,
          partnerBirthTime: prod.category === "compatibility" ? partnerBirthTime : undefined,
          partnerGender: prod.category === "compatibility" ? partnerGender : undefined,
          productCategory: prod.category,
          productName: prod.name,
          model: selectedModel,
          apiKey: store.merchant.geminiApiKey || undefined,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.chapters) {
        throw new Error(data.error || "리포트 생성 실패");
      }

      const newReportId = `rep-${Date.now()}`;
      const newBalance = store.merchant.pointBalance - prod.pointCost;

      const newReport: ReportItem = {
        id: newReportId,
        customerId: cust.id,
        customerName: cust.name,
        birthDate: cust.birthDate,
        birthTime: cust.birthTime,
        calendar: cust.calendar,
        gender: cust.gender,
        raw: cust.raw,
        partnerName: prod.category === "compatibility" ? partnerName : undefined,
        partnerBirthDate: prod.category === "compatibility" ? partnerBirthDate : undefined,
        partnerBirthTime: prod.category === "compatibility" ? partnerBirthTime : undefined,
        partnerGender: prod.category === "compatibility" ? partnerGender : undefined,
        partnerRaw: data.partnerRaw || null,
        productId: prod.id,
        productName: prod.name,
        productCategory: prod.category,
        coverTheme: selectedCover,
        modelUsed: data.modelUsed || selectedModel,
        status: "COMPLETED",
        chapters: data.chapters,
        counselorComment,
        createdAt: new Date().toISOString(),
      };

      updateStore((prev) => ({
        ...prev,
        merchant: {
          ...prev.merchant,
          pointBalance: newBalance,
        },
        pointTransactions: [
          {
            id: `pt-${Date.now()}`,
            type: "CONSUME",
            amount: -prod.pointCost,
            balanceAfter: newBalance,
            note: `${cust.name}님 '${prod.name}' 리포트 생성 (${selectedModel})`,
            createdAt: new Date().toISOString(),
          },
          ...prev.pointTransactions,
        ],
        reports: [newReport, ...prev.reports],
      }));

      setSendReportId(newReportId);
      showToast(`✨ ${cust.name}님의 ${prod.name} 생성이 완료되었습니다!`);
    } catch (err) {
      console.error(err);
      showToast("⚠️ 리포트 생성 중 오류가 발생했습니다.");
    } finally {
      setGeneratingReport(false);
    }
  };

  // 랜딩페이지 신청 내역을 고객 CRM으로 전환
  const handleConvertSubmissionToCustomer = (subId: string) => {
    const sub = store.submissions.find((s) => s.id === subId);
    if (!sub) return;

    const raw = computeManseData({
      birthDate: sub.birthDate,
      birthTime: sub.birthTime || null,
      calendar: sub.calendar,
      gender: sub.gender,
    });

    const newCust: CustomerItem = {
      id: `cust-${Date.now()}`,
      name: sub.applicantName,
      phone: sub.applicantPhone,
      email: "",
      birthDate: sub.birthDate,
      birthTime: sub.birthTime,
      calendar: sub.calendar,
      gender: sub.gender,
      memo: `[랜딩 신청] ${sub.productName} / 고민: ${sub.question}`,
      tags: ["랜딩유입", sub.productName.slice(0, 6)],
      raw,
      createdAt: new Date().toISOString(),
    };

    updateStore((prev) => ({
      ...prev,
      customers: [newCust, ...prev.customers],
      submissions: prev.submissions.map((s) =>
        s.id === subId ? { ...s, status: "DONE" as const } : s
      ),
    }));

    setSelectedCustId(newCust.id);
    setActiveTab("reports");
    showToast(`✓ ${sub.applicantName}님을 고객으로 등록하고 리포트 생성 화면으로 이동했습니다.`);
  };

  // 마케팅 원고 생성 핸들러
  const handleGenerateMarketing = async () => {
    setMktLoading(true);
    try {
      const res = await fetch("/api/ai/marketing", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          platform: mktPlatform,
          topic: mktTopic,
          targetAudience: mktTarget,
          shopName: store.merchant.merchantName,
          model: store.merchant.defaultGeminiModel,
          apiKey: store.merchant.geminiApiKey || undefined,
        }),
      });
      const data = await res.json();
      if (data && data.content) {
        setMktResult(data);
        showToast("✨ Google Gemini 마케팅 원고가 생성되었습니다!");
      }
    } catch {
      showToast("⚠️ 마케팅 원고 생성 중 오류가 발생했습니다.");
    } finally {
      setMktLoading(false);
    }
  };

  // 알림톡/SMS/이메일 발송 핸들러
  const handleSendNotification = () => {
    const rep = store.reports.find((r) => r.id === sendReportId) || store.reports[0];
    if (!rep) return;
    const cust = store.customers.find((c) => c.id === rep.customerId);

    updateStore((prev) => ({
      ...prev,
      notificationLogs: [
        {
          id: `noti-${Date.now()}`,
          channel: sendChannel,
          recipientName: rep.customerName,
          recipientContact: cust?.phone || "010-2345-6789",
          reportTitle: rep.productName,
          reportId: rep.id,
          status: "SENT",
          sentAt: new Date().toISOString(),
        },
        ...prev.notificationLogs,
      ],
    }));

    showToast(`📩 ${rep.customerName}님에게 [${sendChannel}] 리포트 링크를 발송했습니다!`);
  };

  // 포인트 충전 핸들러
  const handleTopupPoints = (amount: number, label: string) => {
    const nextBalance = store.merchant.pointBalance + amount;
    updateStore((prev) => ({
      ...prev,
      merchant: {
        ...prev.merchant,
        pointBalance: nextBalance,
      },
      pointTransactions: [
        {
          id: `pt-${Date.now()}`,
          type: "TOPUP",
          amount,
          balanceAfter: nextBalance,
          note: label,
          createdAt: new Date().toISOString(),
        },
        ...prev.pointTransactions,
      ],
    }));
    showToast(`💰 ${amount.toLocaleString()} P가 즉시 충전되었습니다!`);
  };

  const activeTemplate =
    store.promptTemplates.find((t) => t.id === activeTplId) || store.promptTemplates[0];
  const previewCustomer =
    store.customers.find((c) => c.id === previewCustId) || store.customers[0];
  const previewVars = previewCustomer
    ? serializeManseVariables(previewCustomer.name, previewCustomer.raw)
    : {};
  const interpolatedPreview = activeTemplate
    ? interpolatePromptTemplate(activeTemplate.userPrompt, previewVars)
    : "";

  const filteredCustomers = store.customers.filter(
    (c) =>
      c.name.includes(custSearch) ||
      c.phone.includes(custSearch) ||
      c.memo.includes(custSearch)
  );

  const navItems: Array<{ id: TabId; label: string; icon: React.ReactNode; badge?: string }> = [
    { id: "overview", label: "대시보드 홈", icon: <LayoutDashboard className="w-4 h-4" /> },
    {
      id: "customers",
      label: "고객 & 만세력 CRM",
      icon: <Users className="w-4 h-4" />,
      badge: String(store.customers.length),
    },
    {
      id: "reports",
      label: "Gemini 리포트 생성·보관함",
      icon: <FileSpreadsheet className="w-4 h-4" />,
      badge: String(store.reports.length),
    },
    {
      id: "prompts",
      label: "상품 & 프롬프트 빌더",
      icon: <Sliders className="w-4 h-4" />,
      badge: "10",
    },
    { id: "landing", label: "랜딩페이지 빌더", icon: <Globe className="w-4 h-4" /> },
    { id: "marketing", label: "마케팅 원고 & 알림톡", icon: <Megaphone className="w-4 h-4" /> },
    { id: "points", label: "포인트 충전·내역", icon: <Coins className="w-4 h-4" /> },
    { id: "settings", label: "가맹점 & Gemini 설정", icon: <Settings className="w-4 h-4" /> },
  ];

  return (
    <div className="min-h-screen bg-[#f6f4ef] text-stone-900 flex flex-col lg:flex-row">
      {/* 토스트 알림 */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 bg-stone-900 text-white px-5 py-3 rounded-2xl text-xs md:text-sm font-bold shadow-2xl border border-stone-700 animate-bounce">
          {toast}
        </div>
      )}

      {/* 좌측 사이드바 네비게이션 */}
      <aside className="w-full lg:w-64 bg-stone-950 text-stone-200 shrink-0 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-stone-800">
        <div>
          <div className="p-5 border-b border-stone-800 flex items-center justify-between">
            <Link href="/dashboard" className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-amber-400 to-rose-600 flex items-center justify-center text-stone-950 font-extrabold text-sm">
                命
              </div>
              <div>
                <span className="font-extrabold text-sm text-white block leading-none">
                  {store.merchant.merchantName}
                </span>
                <span className="text-[11px] text-amber-400 font-medium">
                  SajuLab Partner SaaS
                </span>
              </div>
            </Link>
          </div>

          {/* 포인트 & Gemini 상태 카드 */}
          <div className="p-4 mx-3 my-3 rounded-2xl bg-stone-900 border border-stone-800 space-y-2">
            <div className="flex items-center justify-between text-xs text-stone-400">
              <span>보유 포인트</span>
              <button
                type="button"
                onClick={() => setActiveTab("points")}
                className="text-amber-400 hover:underline font-bold"
              >
                + 충전
              </button>
            </div>
            <div className="text-xl font-extrabold text-white">
              {store.merchant.pointBalance.toLocaleString()} P
            </div>
            <div className="pt-2 border-t border-stone-800 flex items-center justify-between text-[11px]">
              <span className="text-stone-400">AI 엔진</span>
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-semibold">
                {store.merchant.defaultGeminiModel === "gemini-3-pro-preview"
                  ? "Gemini 3 Pro"
                  : "Gemini 3 Flash"}
              </span>
            </div>
          </div>

          {/* 탭 메뉴 목록 */}
          <nav className="px-3 pb-4 flex lg:flex-col gap-1 overflow-x-auto">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                    isActive
                      ? "bg-amber-500 text-stone-950 font-bold shadow-sm"
                      : "text-stone-300 hover:bg-stone-900 hover:text-white"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    {item.icon}
                    {item.label}
                  </span>
                  {item.badge && (
                    <span
                      className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                        isActive ? "bg-stone-950 text-amber-400" : "bg-stone-800 text-stone-400"
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* 하단 외부 페이지 바로가기 */}
        <div className="hidden lg:block p-4 border-t border-stone-800 space-y-2 text-xs">
          <Link
            href="/admin/reels-generator"
            className="flex items-center justify-between px-3 py-2.5 rounded-xl bg-gradient-to-r from-amber-500/20 to-violet-600/30 border border-amber-400/40 hover:opacity-95 text-amber-300 font-bold"
          >
            <span>⚡ 사관M 릴스/쇼츠 생성기</span>
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
          </Link>
          <Link
            href="/persona"
            className="flex items-center justify-between px-3 py-2.5 rounded-xl bg-gradient-to-r from-violet-600/30 to-fuchsia-600/30 border border-fuchsia-500/40 hover:from-violet-600/40 hover:to-fuchsia-600/40 text-fuchsia-200 font-bold"
          >
            <span>✨ 2030 사주×관상×MBTI</span>
            <Sparkles className="w-3.5 h-3.5 text-fuchsia-300" />
          </Link>
          <Link
            href={`/s/${store.landingConfig.slug}`}
            className="flex items-center justify-between px-3 py-2 rounded-xl bg-stone-900 hover:bg-stone-800 text-stone-300"
          >
            <span>내 고객용 랜딩페이지</span>
            <ExternalLink className="w-3.5 h-3.5 text-amber-400" />
          </Link>
          <Link
            href="/manse"
            className="flex items-center justify-between px-3 py-2 rounded-xl bg-stone-900 hover:bg-stone-800 text-stone-300"
          >
            <span>무료 만세력 계산기</span>
            <Compass className="w-3.5 h-3.5 text-stone-400" />
          </Link>
          <Link
            href="/caravan"
            className="flex items-center justify-between px-3 py-2 rounded-xl bg-stone-900 hover:bg-stone-800 text-stone-300"
          >
            <span>카라반 솔루션 소개</span>
            <ChevronRight className="w-3.5 h-3.5 text-stone-400" />
          </Link>
        </div>
      </aside>

      {/* 우측 메인 콘텐츠 영역 */}
      <main className="flex-1 p-5 md:p-8 lg:p-10 max-w-6xl mx-auto w-full space-y-8">
        {/* ==================== 1. 대시보드 홈 (OVERVIEW) ==================== */}
        {activeTab === "overview" && (
          <div className="space-y-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="text-xs font-bold text-rose-700 uppercase tracking-wider">
                  PARTNER WORKSPACE
                </span>
                <h1 className="text-2xl md:text-3xl font-extrabold text-stone-900 mt-0.5">
                  안녕하세요, {store.merchant.merchantName} 원장님 👋
                </h1>
                <p className="text-sm text-stone-600 mt-1">
                  최신 Google Gemini 3 엔진과 정밀 만세력으로 100페이지 사주 분석서를 즉시 발행하세요.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <Link
                  href="/persona"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white text-xs font-extrabold hover:opacity-95 shadow-sm"
                >
                  <Sparkles className="w-4 h-4" />
                  2030 사주×관상×MBTI 스튜디오
                </Link>
                <Link
                  href={`/s/${store.landingConfig.slug}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white border border-stone-300 text-xs font-bold text-stone-800 hover:bg-stone-50 shadow-sm"
                >
                  <Globe className="w-4 h-4 text-rose-700" />
                  고객용 랜딩페이지 열기
                </Link>
                <button
                  type="button"
                  onClick={() => setActiveTab("reports")}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-stone-900 text-white text-xs font-bold hover:bg-stone-800 shadow-sm"
                >
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  새 사주 리포트 생성
                </button>
              </div>
            </div>

            {/* 2030 사주 × 관상 × MBTI 트리플 스튜디오 하이라이트 배너 */}
            <div className="rounded-3xl bg-gradient-to-r from-[#18122B] via-[#2D1B4E] to-[#1F1638] text-white p-6 md:p-7 border border-fuchsia-500/30 shadow-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-fuchsia-500/20 border border-fuchsia-400/30 text-[11px] font-extrabold text-fuchsia-300">
                  NEW 2030 VIRAL SAAS ENGINE
                </div>
                <h2 className="text-lg md:text-xl font-black">
                  사주(본캐) × 동물상 관상(얼굴) × MBTI(부캐) 트리플 페르소나 스튜디오
                </h2>
                <p className="text-xs md:text-sm text-stone-300 max-w-2xl leading-relaxed">
                  정밀 만세력 8글자로 타고난 선천 MBTI를 산출하고, Gemini Vision AI 관상 판독과 실제 MBTI 갭 분석, 썸·커플 3중 궁합까지 원클릭으로 생성 후 리포트 보관함에 저장할 수 있습니다.
                </p>
              </div>
              <Link
                href="/persona"
                className="shrink-0 inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-fuchsia-500 to-amber-400 text-stone-950 font-black text-xs md:text-sm shadow-md hover:opacity-95 transition-all"
              >
                <Sparkles className="w-4 h-4" />
                2030 스튜디오 실행하기
              </Link>
            </div>

            {/* 핵심 KPI 4종 카드 */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white rounded-2xl p-5 border border-stone-200/80 shadow-sm">
                <span className="text-xs text-stone-500 font-medium">보유 포인트 잔액</span>
                <div className="text-2xl font-extrabold text-stone-900 mt-1">
                  {store.merchant.pointBalance.toLocaleString()} P
                </div>
                <span className="text-[11px] text-emerald-700 font-semibold mt-2 inline-block">
                  약 {Math.floor(store.merchant.pointBalance / 5000)}건 리포트 발행 가능
                </span>
              </div>
              <div className="bg-white rounded-2xl p-5 border border-stone-200/80 shadow-sm">
                <span className="text-xs text-stone-500 font-medium">등록된 내담자(고객)</span>
                <div className="text-2xl font-extrabold text-stone-900 mt-1">
                  {store.customers.length}명
                </div>
                <span className="text-[11px] text-stone-500 mt-2 inline-block">
                  만세력 8글자·대운 자동 산출됨
                </span>
              </div>
              <div className="bg-white rounded-2xl p-5 border border-stone-200/80 shadow-sm">
                <span className="text-xs text-stone-500 font-medium">발행 완료된 리포트</span>
                <div className="text-2xl font-extrabold text-stone-900 mt-1">
                  {store.reports.length}건
                </div>
                <span className="text-[11px] text-amber-700 font-semibold mt-2 inline-block">
                  웹북 공유 & A4 PDF 인쇄 지원
                </span>
              </div>
              <div className="bg-white rounded-2xl p-5 border border-stone-200/80 shadow-sm">
                <span className="text-xs text-stone-500 font-medium">랜딩페이지 상담 접수</span>
                <div className="text-2xl font-extrabold text-stone-900 mt-1">
                  {store.submissions.length}건
                </div>
                <span className="text-[11px] text-rose-700 font-semibold mt-2 inline-block">
                  /s/{store.landingConfig.slug}
                </span>
              </div>
            </div>

            {/* 최근 발행된 리포트 & 랜딩페이지 신규 신청 */}
            <div className="grid lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-3xl p-6 border border-stone-200/80 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-extrabold text-stone-900">
                    최근 발행된 사주 리포트
                  </h2>
                  <button
                    type="button"
                    onClick={() => setActiveTab("reports")}
                    className="text-xs font-bold text-rose-700 hover:underline"
                  >
                    전체 보기 →
                  </button>
                </div>
                <div className="space-y-3">
                  {store.reports.slice(0, 4).map((rep) => (
                    <div
                      key={rep.id}
                      className="p-4 rounded-2xl bg-[#faf8f4] border border-stone-200/80 flex items-center justify-between gap-3"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <strong className="text-sm font-bold text-stone-900">
                            {rep.customerName}님
                          </strong>
                          <span className="text-[11px] px-2 py-0.5 rounded-full bg-stone-900 text-amber-300 font-semibold">
                            {rep.chapters.length}챕터
                          </span>
                        </div>
                        <p className="text-xs text-stone-600 mt-0.5">{rep.productName}</p>
                        <p className="text-[11px] text-stone-400 mt-0.5">
                          엔진: {rep.modelUsed} · {rep.createdAt.slice(0, 10)}
                        </p>
                      </div>
                      <Link
                        href={`/report/${rep.id}`}
                        className="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-stone-900 text-white text-xs font-bold hover:bg-stone-800"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        리포트 열람/PDF
                      </Link>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-3xl p-6 border border-stone-200/80 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-extrabold text-stone-900">
                    랜딩페이지 실시간 상담 신청 내역
                  </h2>
                  <Link
                    href={`/s/${store.landingConfig.slug}`}
                    className="text-xs font-bold text-stone-500 hover:text-stone-900"
                  >
                    랜딩페이지 보기 ↗
                  </Link>
                </div>
                <div className="space-y-3">
                  {store.submissions.map((sub) => (
                    <div
                      key={sub.id}
                      className="p-4 rounded-2xl bg-[#faf8f4] border border-stone-200/80 space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <strong className="text-sm font-bold text-stone-900">
                            {sub.applicantName} ({sub.birthDate})
                          </strong>
                          <span
                            className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                              sub.status === "NEW"
                                ? "bg-rose-100 text-rose-700"
                                : "bg-emerald-100 text-emerald-700"
                            }`}
                          >
                            {sub.status === "NEW" ? "신규 접수" : "처리 완료"}
                          </span>
                        </div>
                        <span className="text-xs text-stone-500">{sub.applicantPhone}</span>
                      </div>
                      <p className="text-xs text-stone-700 font-medium">{sub.productName}</p>
                      <p className="text-xs text-stone-500 bg-white p-2.5 rounded-xl border border-stone-200/60">
                        &ldquo;{sub.question}&rdquo;
                      </p>
                      <div className="flex justify-end pt-1">
                        <button
                          type="button"
                          onClick={() => handleConvertSubmissionToCustomer(sub.id)}
                          className="text-xs font-bold px-3 py-1.5 rounded-xl bg-rose-700 text-white hover:bg-rose-800"
                        >
                          고객 CRM 등록 & Gemini 리포트 생성 →
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ==================== 2. 고객 & 만세력 CRM (CUSTOMERS) ==================== */}
        {activeTab === "customers" && (
          <div className="space-y-8">
            <div>
              <span className="text-xs font-bold text-rose-700 uppercase">CUSTOMER & MANSE CRM</span>
              <h1 className="text-2xl font-extrabold text-stone-900 mt-0.5">
                내담자(고객) 및 만세력 원국 관리
              </h1>
              <p className="text-sm text-stone-600 mt-1">
                생년월일시를 입력하면 절기·진태양시(-30분) 보정이 적용된 사주 8글자와 대운이 즉시 계산됩니다.
              </p>
            </div>

            {/* 신규 고객 등록 폼 */}
            <form
              onSubmit={handleAddCustomer}
              className="bg-white rounded-3xl p-6 border border-stone-200/90 shadow-sm space-y-4"
            >
              <h2 className="text-base font-bold text-stone-900 flex items-center gap-2">
                <Plus className="w-4 h-4 text-rose-700" />
                신규 내담자 빠른 등록
              </h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-6 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-stone-600 mb-1">이름 *</label>
                  <input
                    type="text"
                    required
                    value={newCustName}
                    onChange={(e) => setNewCustName(e.target.value)}
                    placeholder="홍길동"
                    className="w-full px-3 py-2 text-sm border border-stone-300 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-600 mb-1">연락처</label>
                  <input
                    type="tel"
                    value={newCustPhone}
                    onChange={(e) => setNewCustPhone(e.target.value)}
                    placeholder="010-1234-5678"
                    className="w-full px-3 py-2 text-sm border border-stone-300 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-600 mb-1">
                    생년월일 *
                  </label>
                  <input
                    type="date"
                    required
                    value={newCustBirthDate}
                    onChange={(e) => setNewCustBirthDate(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-stone-300 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-600 mb-1">
                    출생 시각
                  </label>
                  <input
                    type="time"
                    value={newCustBirthTime}
                    onChange={(e) => setNewCustBirthTime(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-stone-300 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-600 mb-1">달력</label>
                  <select
                    value={newCustCalendar}
                    onChange={(e) =>
                      setNewCustCalendar(e.target.value as "solar" | "lunar" | "leap")
                    }
                    className="w-full px-3 py-2 text-sm border border-stone-300 rounded-xl bg-white"
                  >
                    <option value="solar">양력</option>
                    <option value="lunar">음력(평달)</option>
                    <option value="leap">음력(윤달)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-600 mb-1">성별</label>
                  <select
                    value={newCustGender}
                    onChange={(e) => setNewCustGender(e.target.value as "female" | "male")}
                    className="w-full px-3 py-2 text-sm border border-stone-300 rounded-xl bg-white"
                  >
                    <option value="female">여성 (坤命)</option>
                    <option value="male">남성 (乾命)</option>
                  </select>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="text"
                  value={newCustMemo}
                  onChange={(e) => setNewCustMemo(e.target.value)}
                  placeholder="상담 메모 (예: 올해 하반기 이직운 및 2026년 재물운 집중 문의)"
                  className="flex-1 px-3 py-2 text-sm border border-stone-300 rounded-xl"
                />
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-stone-900 text-white text-xs font-bold hover:bg-stone-800 shrink-0"
                >
                  내담자 등록 & 만세력 산출
                </button>
              </div>
            </form>

            {/* 고객 검색 및 목록 */}
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <input
                  type="search"
                  value={custSearch}
                  onChange={(e) => setCustSearch(e.target.value)}
                  placeholder="고객명, 연락처, 상담 메모 검색..."
                  className="w-full max-w-md px-4 py-2.5 text-sm bg-white border border-stone-300 rounded-xl"
                />
                <span className="text-xs text-stone-500 font-semibold">
                  총 {filteredCustomers.length}명
                </span>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                {filteredCustomers.map((cust) => {
                  const p = cust.raw?.pillar?.data || [];
                  const yong = cust.raw?.yongsin?.data?.[1] || [];
                  const ilju = `${p[2]?.[1] || ""}${p[2]?.[2] || ""}`;
                  const wolju = `${p[3]?.[1] || ""}${p[3]?.[2] || ""}`;
                  const yeonju = `${p[4]?.[1] || ""}${p[4]?.[2] || ""}`;
                  const siju = `${p[1]?.[1] || ""}${p[1]?.[2] || ""}`;

                  return (
                    <div
                      key={cust.id}
                      className="bg-white rounded-3xl p-6 border border-stone-200/90 shadow-sm flex flex-col justify-between gap-4"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <strong className="text-lg font-extrabold text-stone-900">
                              {cust.name}
                            </strong>
                            <span className="text-xs px-2 py-0.5 rounded-full bg-stone-100 text-stone-600 font-semibold">
                              {cust.gender === "female" ? "여성" : "남성"} ·{" "}
                              {cust.calendar === "solar" ? "양력" : "음력"}
                            </span>
                          </div>
                          <span className="text-xs text-stone-500">{cust.phone}</span>
                        </div>
                        <p className="text-xs text-stone-500 mb-3">
                          생년월일시: <b>{cust.birthDate}</b> ({cust.birthTime || "시간 미상"})
                        </p>

                        {/* 4주 8자 미니 배지 */}
                        <div className="grid grid-cols-4 gap-2 text-center p-3 rounded-2xl bg-[#faf8f4] border border-stone-200/70 mb-3">
                          {[
                            { label: "시주", val: siju, sub: p[1]?.[7] || "" },
                            { label: "일주(본원)", val: ilju, sub: p[2]?.[8] || "" },
                            { label: "월주", val: wolju, sub: p[3]?.[7] || "" },
                            { label: "년주", val: yeonju, sub: p[4]?.[7] || "" },
                          ].map((col, idx) => (
                            <div key={idx} className="bg-white p-2 rounded-xl border border-stone-200/60">
                              <span className="text-[10px] text-stone-400 block">{col.label}</span>
                              <strong className="text-base font-extrabold text-stone-900">
                                {col.val}
                              </strong>
                              <span className="text-[10px] text-stone-500 block">{col.sub}</span>
                            </div>
                          ))}
                        </div>

                        <div className="text-xs text-stone-600 flex flex-wrap gap-2 mb-2">
                          <span className="px-2.5 py-1 rounded-lg bg-amber-50 text-amber-900 font-semibold">
                            억부용신: {yong[1] || "수(水)"}
                          </span>
                          <span className="px-2.5 py-1 rounded-lg bg-stone-100 text-stone-700 font-semibold">
                            조후용신: {yong[0] || "화(火)"}
                          </span>
                        </div>
                        <p className="text-xs text-stone-600 bg-stone-50 p-2.5 rounded-xl">
                          📝 {cust.memo}
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-3 border-t border-stone-100">
                        <button
                          type="button"
                          onClick={() => {
                            updateStore((prev) => ({
                              ...prev,
                              customers: prev.customers.filter((c) => c.id !== cust.id),
                            }));
                            showToast("고객 정보가 삭제되었습니다.");
                          }}
                          className="text-xs text-stone-400 hover:text-rose-600 inline-flex items-center gap-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          삭제
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedCustId(cust.id);
                            setActiveTab("reports");
                          }}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-stone-900 text-white text-xs font-bold hover:bg-stone-800"
                        >
                          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                          이 고객 Gemini 리포트 생성
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ==================== 3. Gemini 리포트 생성기 & 보관함 (REPORTS) ==================== */}
        {activeTab === "reports" && (
          <div className="space-y-8">
            <div>
              <span className="text-xs font-bold text-rose-700 uppercase">
                GEMINI 3 REPORT STUDIO
              </span>
              <h1 className="text-2xl font-extrabold text-stone-900 mt-0.5">
                Google Gemini 100p 사주·궁합 리포트 생성기
              </h1>
              <p className="text-sm text-stone-600 mt-1">
                내담자와 상담 상품을 선택하면 만세력 원국 데이터를 바탕으로 10챕터 전문 리포트와 A4 PDF 웹북을 즉시 생성합니다.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-6 md:p-8 border border-stone-200/90 shadow-sm space-y-5">
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1.5">
                    1. 분석 대상 내담자 선택
                  </label>
                  <select
                    value={selectedCustId}
                    onChange={(e) => setSelectedCustId(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm border border-stone-300 rounded-xl bg-white font-semibold"
                  >
                    {store.customers.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name} ({c.birthDate} · {c.gender === "female" ? "여" : "남"})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1.5">
                    2. 리포트 상품 선택
                  </label>
                  <select
                    value={selectedProdId}
                    onChange={(e) => setSelectedProdId(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm border border-stone-300 rounded-xl bg-white font-semibold"
                  >
                    {store.products.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name} ({p.pointCost.toLocaleString()} P)
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1.5">
                    3. Google Gemini 최신 모델
                  </label>
                  <select
                    value={selectedModel}
                    onChange={(e) => setSelectedModel(e.target.value as GeminiModelId)}
                    className="w-full px-3.5 py-2.5 text-sm border border-stone-300 rounded-xl bg-white font-semibold"
                  >
                    <option value="gemini-3-flash-preview">
                      gemini-3-flash-preview (초고속 생성)
                    </option>
                    <option value="gemini-3-pro-preview">
                      gemini-3-pro-preview (심층 명리 추론)
                    </option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1.5">
                    4. 리포트 표지 테마
                  </label>
                  <select
                    value={selectedCover}
                    onChange={(e) =>
                      setSelectedCover(e.target.value as ReportItem["coverTheme"])
                    }
                    className="w-full px-3.5 py-2.5 text-sm border border-stone-300 rounded-xl bg-white font-semibold"
                  >
                    <option value="atelier-obsidian">옵시디언 &amp; 샴페인 골드 (Atelier)</option>
                    <option value="royal-navy">로얄 네이비 &amp; 골드</option>
                    <option value="oriental-gold">오리엔탈 황금 고서</option>
                    <option value="ink-crimson">먹빛 & 주홍 인장</option>
                    <option value="jade-forest">비취 청록 & 금박</option>
                  </select>
                </div>
              </div>

              {/* 2인 궁합 상품 선택 시 배우자/연인 입력 폼 노출 */}
              {store.products.find((p) => p.id === selectedProdId)?.category ===
                "compatibility" && (
                <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200 space-y-3">
                  <div className="text-xs font-bold text-amber-900">
                    💑 2인 정밀 궁합 — 상대방(연인·배우자·동업자) 생년월일시 입력
                  </div>
                  <div className="grid sm:grid-cols-4 gap-3">
                    <input
                      type="text"
                      value={partnerName}
                      onChange={(e) => setPartnerName(e.target.value)}
                      placeholder="상대방 이름"
                      className="px-3 py-2 text-sm bg-white border border-amber-300 rounded-xl"
                    />
                    <input
                      type="date"
                      value={partnerBirthDate}
                      onChange={(e) => setPartnerBirthDate(e.target.value)}
                      className="px-3 py-2 text-sm bg-white border border-amber-300 rounded-xl"
                    />
                    <input
                      type="time"
                      value={partnerBirthTime}
                      onChange={(e) => setPartnerBirthTime(e.target.value)}
                      className="px-3 py-2 text-sm bg-white border border-amber-300 rounded-xl"
                    />
                    <select
                      value={partnerGender}
                      onChange={(e) => setPartnerGender(e.target.value as "male" | "female")}
                      className="px-3 py-2 text-sm bg-white border border-amber-300 rounded-xl"
                    >
                      <option value="male">남성 (乾命)</option>
                      <option value="female">여성 (坤命)</option>
                    </select>
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1.5">
                  수석 상담가 1:1 총평 코멘트 (리포트 상단에 수록됩니다)
                </label>
                <textarea
                  rows={2}
                  value={counselorComment}
                  onChange={(e) => setCounselorComment(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-stone-300 rounded-xl"
                />
              </div>

              <div className="flex items-center justify-between pt-2">
                <span className="text-xs text-stone-500">
                  차감 포인트:{" "}
                  <b className="text-stone-900">
                    {(
                      store.products.find((p) => p.id === selectedProdId)?.pointCost || 5000
                    ).toLocaleString()}{" "}
                    P
                  </b>{" "}
                  (현재 잔액: {store.merchant.pointBalance.toLocaleString()} P)
                </span>
                <button
                  type="button"
                  disabled={generatingReport}
                  onClick={handleGenerateReport}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-stone-900 text-white text-sm font-extrabold hover:bg-stone-800 disabled:opacity-50 shadow-md"
                >
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  {generatingReport
                    ? "Google Gemini 3 리포트 집필 중..."
                    : "Gemini 3 정밀 사주 리포트 즉시 발행하기"}
                </button>
              </div>
            </div>

            {/* 생성된 리포트 보관함 목록 */}
            <div className="space-y-4">
              <h2 className="text-lg font-extrabold text-stone-900">
                발행 완료된 리포트 보관함 ({store.reports.length}건)
              </h2>
              <div className="grid gap-4">
                {store.reports.map((rep) => (
                  <div
                    key={rep.id}
                    className="bg-white rounded-3xl p-6 border border-stone-200/90 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                          발행 완료
                        </span>
                        <strong className="text-base font-extrabold text-stone-900">
                          {rep.customerName}님
                          {rep.partnerName ? ` ♥ ${rep.partnerName}님` : ""} — {rep.productName}
                        </strong>
                      </div>
                      <p className="text-xs text-stone-500">
                        생년월일시: {rep.birthDate} ({rep.birthTime || "시간 미상"}) · 총{" "}
                        {rep.chapters.length}개 챕터 · 생성 모델: <b>{rep.modelUsed}</b>
                      </p>
                      <p className="text-xs text-stone-600 line-clamp-1">
                        💬 상담가 코멘트: {rep.counselorComment}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <Link
                        href={`/report/${rep.id}`}
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-stone-900 text-white text-xs font-bold hover:bg-stone-800"
                      >
                        <Printer className="w-3.5 h-3.5 text-amber-400" />
                        웹북 열람 & A4 PDF 인쇄
                      </Link>
                      <button
                        type="button"
                        onClick={() => {
                          setSendReportId(rep.id);
                          setActiveTab("marketing");
                        }}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-amber-500/20 text-amber-950 text-xs font-bold hover:bg-amber-500/30"
                      >
                        <Send className="w-3.5 h-3.5" />
                        알림톡 발송
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ==================== 4. 상품 & Gemini 프롬프트 빌더 (PROMPTS) ==================== */}
        {activeTab === "prompts" && (
          <div className="space-y-8">
            <div>
              <span className="text-xs font-bold text-rose-700 uppercase">
                GEMINI PROMPT BUILDER
              </span>
              <h1 className="text-2xl font-extrabold text-stone-900 mt-0.5">
                상품 구성 & 10대 Gemini 프롬프트 빌더
              </h1>
              <p className="text-sm text-stone-600 mt-1">
                가맹점만의 고유한 상담 톤앤매너와 명리 해석 관점을 프롬프트 템플릿에 자유롭게 커스텀하세요.
              </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
              {/* 좌측 10개 프롬프트 리스트 */}
              <div className="bg-white rounded-3xl p-5 border border-stone-200/90 shadow-sm space-y-2">
                <h2 className="text-sm font-extrabold text-stone-900 px-2 py-1">
                  챕터별 프롬프트 템플릿 (10종)
                </h2>
                {store.promptTemplates.map((tpl) => (
                  <button
                    key={tpl.id}
                    type="button"
                    onClick={() => setActiveTplId(tpl.id)}
                    className={`w-full text-left px-3.5 py-3 rounded-2xl text-xs transition-all ${
                      activeTplId === tpl.id
                        ? "bg-stone-900 text-white font-bold shadow-sm"
                        : "bg-stone-50 text-stone-700 hover:bg-stone-100 font-medium"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-0.5">
                      <span className="text-[10px] opacity-75">[{tpl.category}]</span>
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-400">
                        {tpl.modelName === "gemini-3-pro-preview" ? "Pro" : "Flash"}
                      </span>
                    </div>
                    <div className="truncate">{tpl.name}</div>
                  </button>
                ))}
              </div>

              {/* 우측 프롬프트 에디터 & 치환 미리보기 */}
              {activeTemplate && (
                <div className="lg:col-span-2 bg-white rounded-3xl p-6 border border-stone-200/90 shadow-sm space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-200 pb-4">
                    <div>
                      <span className="text-xs font-bold text-rose-700">
                        [{activeTemplate.category}] 템플릿 편집
                      </span>
                      <h3 className="text-lg font-extrabold text-stone-900">
                        {activeTemplate.name}
                      </h3>
                    </div>
                    <select
                      value={activeTemplate.modelName}
                      onChange={(e) => {
                        const modelName = e.target.value as GeminiModelId;
                        updateStore((prev) => ({
                          ...prev,
                          promptTemplates: prev.promptTemplates.map((t) =>
                            t.id === activeTemplate.id ? { ...t, modelName } : t
                          ),
                        }));
                        showToast(`모델이 ${modelName}으로 변경되었습니다.`);
                      }}
                      className="text-xs px-3 py-2 border border-stone-300 rounded-xl bg-stone-50 font-bold"
                    >
                      <option value="gemini-3-flash-preview">gemini-3-flash-preview</option>
                      <option value="gemini-3-pro-preview">gemini-3-pro-preview</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1.5">
                      시스템 프롬프트 (System Instruction — 명리학자 페르소나 정의)
                    </label>
                    <textarea
                      rows={3}
                      value={activeTemplate.systemPrompt}
                      onChange={(e) => {
                        const val = e.target.value;
                        updateStore((prev) => ({
                          ...prev,
                          promptTemplates: prev.promptTemplates.map((t) =>
                            t.id === activeTemplate.id ? { ...t, systemPrompt: val } : t
                          ),
                        }));
                      }}
                      className="w-full p-3.5 text-xs md:text-sm border border-stone-300 rounded-2xl bg-stone-50"
                    />
                  </div>

                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                      <label className="text-xs font-bold text-stone-700">
                        유저 프롬프트 (만세력 치환 변수 클릭 시 자동 삽입)
                      </label>
                      <div className="flex flex-wrap gap-1.5">
                        {[
                          "{{이름}}",
                          "{{사주팔자}}",
                          "{{음양오행}}",
                          "{{용신}}",
                          "{{대운}}",
                          "{{신살}}",
                          "{{형충회합}}",
                        ].map((v) => (
                          <button
                            key={v}
                            type="button"
                            onClick={() => {
                              updateStore((prev) => ({
                                ...prev,
                                promptTemplates: prev.promptTemplates.map((t) =>
                                  t.id === activeTemplate.id
                                    ? { ...t, userPrompt: `${t.userPrompt}\n${v}` }
                                    : t
                                ),
                              }));
                            }}
                            className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-amber-100 text-amber-900 hover:bg-amber-200"
                          >
                            + {v}
                          </button>
                        ))}
                      </div>
                    </div>
                    <textarea
                      rows={5}
                      value={activeTemplate.userPrompt}
                      onChange={(e) => {
                        const val = e.target.value;
                        updateStore((prev) => ({
                          ...prev,
                          promptTemplates: prev.promptTemplates.map((t) =>
                            t.id === activeTemplate.id ? { ...t, userPrompt: val } : t
                          ),
                        }));
                      }}
                      className="w-full p-3.5 text-xs md:text-sm border border-stone-300 rounded-2xl bg-stone-50 font-mono"
                    />
                  </div>

                  {/* 실시간 변수 치환 미리보기 */}
                  <div className="p-4 rounded-2xl bg-stone-900 text-stone-100 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-amber-400">
                        🔍 실시간 만세력 변수 치환 미리보기
                      </span>
                      <select
                        value={previewCustId}
                        onChange={(e) => setPreviewCustId(e.target.value)}
                        className="text-xs bg-stone-800 border border-stone-700 rounded-lg px-2 py-1 text-white"
                      >
                        {store.customers.map((c) => (
                          <option key={c.id} value={c.id}>
                            샘플 고객: {c.name}
                          </option>
                        ))}
                      </select>
                    </div>
                    <pre className="text-xs text-stone-300 whitespace-pre-wrap font-mono leading-relaxed max-h-48 overflow-y-auto">
                      {interpolatedPreview}
                    </pre>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ==================== 5. 랜딩페이지 빌더 (LANDING) ==================== */}
        {activeTab === "landing" && (
          <div className="space-y-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="text-xs font-bold text-rose-700 uppercase">
                  PARTNER LANDING PAGE BUILDER
                </span>
                <h1 className="text-2xl font-extrabold text-stone-900 mt-0.5">
                  고객 모집용 랜딩페이지 빌더 (/s/{store.landingConfig.slug})
                </h1>
                <p className="text-sm text-stone-600 mt-1">
                  인스타그램 프로필 링크나 블로그에 걸어두면 24시간 자동으로 사주 상담 신청을 접수합니다.
                </p>
              </div>
              <Link
                href={`/s/${store.landingConfig.slug}`}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-stone-900 text-white text-xs font-bold hover:bg-stone-800 shadow-md"
              >
                <ExternalLink className="w-4 h-4 text-amber-400" />
                실제 고객용 랜딩페이지 미리보기
              </Link>
            </div>

            <div className="bg-white rounded-3xl p-6 border border-stone-200/90 shadow-sm space-y-4">
              <h2 className="text-base font-extrabold text-stone-900">기본 브랜딩 & 플로팅 바 설정</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-stone-600 mb-1">
                    전용 슬러그 주소 (/s/슬러그)
                  </label>
                  <input
                    type="text"
                    value={store.landingConfig.slug}
                    onChange={(e) => {
                      const val = e.target.value.replace(/[^a-z0-9-_]/gi, "");
                      updateStore((prev) => ({
                        ...prev,
                        landingConfig: { ...prev.landingConfig, slug: val || "my-saju" },
                      }));
                    }}
                    className="w-full px-3 py-2 text-sm border border-stone-300 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-600 mb-1">
                    상단 배지 타이틀
                  </label>
                  <input
                    type="text"
                    value={store.landingConfig.title}
                    onChange={(e) => {
                      const val = e.target.value;
                      updateStore((prev) => ({
                        ...prev,
                        landingConfig: { ...prev.landingConfig, title: val },
                      }));
                    }}
                    className="w-full px-3 py-2 text-sm border border-stone-300 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-600 mb-1">
                    신청 버튼(CTA) 문구
                  </label>
                  <input
                    type="text"
                    value={store.landingConfig.ctaButtonText}
                    onChange={(e) => {
                      const val = e.target.value;
                      updateStore((prev) => ({
                        ...prev,
                        landingConfig: { ...prev.landingConfig, ctaButtonText: val },
                      }));
                    }}
                    className="w-full px-3 py-2 text-sm border border-stone-300 rounded-xl"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-stone-600 mb-1">
                  하단 플로팅 바(s-float) 안내 문구
                </label>
                <input
                  type="text"
                  value={store.landingConfig.floatingBarText}
                  onChange={(e) => {
                    const val = e.target.value;
                    updateStore((prev) => ({
                      ...prev,
                      landingConfig: { ...prev.landingConfig, floatingBarText: val },
                    }));
                  }}
                  className="w-full px-3 py-2 text-sm border border-stone-300 rounded-xl"
                />
              </div>
            </div>

            {/* 섹션별 ON/OFF 및 헤드라인 에디터 */}
            <div className="space-y-4">
              <h2 className="text-base font-extrabold text-stone-900">
                랜딩페이지 섹션 구성 편집 (실시간 반영)
              </h2>
              {store.landingConfig.sections.map((sec, idx) => (
                <div
                  key={sec.id}
                  className="bg-white rounded-3xl p-6 border border-stone-200/90 shadow-sm space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-stone-900 text-amber-300">
                        {sec.type}
                      </span>
                      <strong className="text-sm font-extrabold text-stone-900">
                        {sec.title}
                      </strong>
                    </div>
                    <label className="flex items-center gap-2 text-xs font-bold cursor-pointer">
                      <input
                        type="checkbox"
                        checked={sec.enabled}
                        onChange={(e) => {
                          const checked = e.target.checked;
                          updateStore((prev) => {
                            const nextSecs = [...prev.landingConfig.sections];
                            nextSecs[idx] = { ...nextSecs[idx], enabled: checked };
                            return {
                              ...prev,
                              landingConfig: { ...prev.landingConfig, sections: nextSecs },
                            };
                          });
                        }}
                        className="w-4 h-4 rounded"
                      />
                      섹션 노출
                    </label>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-semibold text-stone-500 mb-1">
                        메인 헤드라인
                      </label>
                      <input
                        type="text"
                        value={sec.headline}
                        onChange={(e) => {
                          const val = e.target.value;
                          updateStore((prev) => {
                            const nextSecs = [...prev.landingConfig.sections];
                            nextSecs[idx] = { ...nextSecs[idx], headline: val };
                            return {
                              ...prev,
                              landingConfig: { ...prev.landingConfig, sections: nextSecs },
                            };
                          });
                        }}
                        className="w-full px-3 py-2 text-xs md:text-sm border border-stone-300 rounded-xl"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-stone-500 mb-1">
                        서브 설명 문구
                      </label>
                      <input
                        type="text"
                        value={sec.subheadline}
                        onChange={(e) => {
                          const val = e.target.value;
                          updateStore((prev) => {
                            const nextSecs = [...prev.landingConfig.sections];
                            nextSecs[idx] = { ...nextSecs[idx], subheadline: val };
                            return {
                              ...prev,
                              landingConfig: { ...prev.landingConfig, sections: nextSecs },
                            };
                          });
                        }}
                        className="w-full px-3 py-2 text-xs md:text-sm border border-stone-300 rounded-xl"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ==================== 6. 마케팅 원고 & 알림톡 (MARKETING) ==================== */}
        {activeTab === "marketing" && (
          <div className="space-y-8">
            <div>
              <span className="text-xs font-bold text-rose-700 uppercase">
                GEMINI VIRAL COPYWRITER & ALIMTALK
              </span>
              <h1 className="text-2xl font-extrabold text-stone-900 mt-0.5">
                SNS 바이럴 원고 생성기 & 리포트 알림톡 발송
              </h1>
              <p className="text-sm text-stone-600 mt-1">
                인스타그램·스레드·네이버 블로그 홍보 원고를 Google Gemini 3로 자동 작성하고, 고객에게 리포트 링크를 발송합니다.
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-6">
              {/* 좌측: Gemini 마케팅 원고 생성기 */}
              <div className="bg-white rounded-3xl p-6 border border-stone-200/90 shadow-sm space-y-4">
                <h2 className="text-base font-extrabold text-stone-900 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-amber-500" />
                  Google Gemini 3 SNS 홍보 원고 생성
                </h2>

                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">홍보 채널</label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: "instagram", label: "인스타그램 캡션" },
                      { id: "threads", label: "스레드(Threads)" },
                      { id: "blog", label: "네이버 블로그" },
                    ].map((ch) => (
                      <button
                        key={ch.id}
                        type="button"
                        onClick={() =>
                          setMktPlatform(ch.id as "instagram" | "threads" | "blog")
                        }
                        className={`py-2 px-3 rounded-xl text-xs font-bold border ${
                          mktPlatform === ch.id
                            ? "bg-stone-900 text-white border-stone-900"
                            : "bg-stone-50 text-stone-600 border-stone-200"
                        }`}
                      >
                        {ch.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    콘텐츠 주제 / 후킹 키워드
                  </label>
                  <input
                    type="text"
                    value={mktTopic}
                    onChange={(e) => setMktTopic(e.target.value)}
                    className="w-full px-3.5 py-2 text-sm border border-stone-300 rounded-xl"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    타겟 독자층
                  </label>
                  <input
                    type="text"
                    value={mktTarget}
                    onChange={(e) => setMktTarget(e.target.value)}
                    className="w-full px-3.5 py-2 text-sm border border-stone-300 rounded-xl"
                  />
                </div>

                <button
                  type="button"
                  disabled={mktLoading}
                  onClick={handleGenerateMarketing}
                  className="w-full py-3 rounded-xl bg-stone-900 text-white text-xs font-bold hover:bg-stone-800 disabled:opacity-50"
                >
                  {mktLoading ? "Gemini 3 카피라이팅 생성 중..." : "✨ 고전환 마케팅 원고 생성하기"}
                </button>

                {mktResult && (
                  <div className="p-4 rounded-2xl bg-[#faf8f4] border border-stone-200 space-y-3">
                    <div className="flex items-center justify-between">
                      <strong className="text-xs font-bold text-rose-700">
                        {mktResult.title}
                      </strong>
                      <button
                        type="button"
                        onClick={async () => {
                          await navigator.clipboard.writeText(
                            `${mktResult.title}\n\n${mktResult.content}\n\n${mktResult.hashtags.join(" ")}`
                          );
                          setMktCopied(true);
                          setTimeout(() => setMktCopied(false), 1600);
                        }}
                        className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-lg bg-stone-900 text-white"
                      >
                        {mktCopied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                        {mktCopied ? "복사됨" : "원고 전체 복사"}
                      </button>
                    </div>
                    <p className="text-xs text-stone-800 whitespace-pre-line leading-relaxed">
                      {mktResult.content}
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {mktResult.hashtags.map((tag, i) => (
                        <span
                          key={i}
                          className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-stone-200 text-stone-700"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* 우측: 카카오 알림톡 / 문자 / 이메일 발송 센터 */}
              <div className="bg-white rounded-3xl p-6 border border-stone-200/90 shadow-sm space-y-5">
                <h2 className="text-base font-extrabold text-stone-900 flex items-center gap-2">
                  <Send className="w-4 h-4 text-rose-700" />
                  고객 리포트 링크 발송 (알림톡 · SMS · 이메일)
                </h2>

                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    발송할 리포트 선택
                  </label>
                  <select
                    value={sendReportId}
                    onChange={(e) => setSendReportId(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm border border-stone-300 rounded-xl bg-white"
                  >
                    {store.reports.map((r) => (
                      <option key={r.id} value={r.id}>
                        {r.customerName}님 — {r.productName} (/report/{r.id})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">발송 채널</label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: "ALIMTALK", label: "카카오 알림톡" },
                      { id: "SMS", label: "문자 (LMS)" },
                      { id: "EMAIL", label: "이메일 발송" },
                    ].map((ch) => (
                      <button
                        key={ch.id}
                        type="button"
                        onClick={() => setSendChannel(ch.id as "ALIMTALK" | "SMS" | "EMAIL")}
                        className={`py-2 px-3 rounded-xl text-xs font-bold border ${
                          sendChannel === ch.id
                            ? "bg-amber-400 text-stone-950 border-amber-500"
                            : "bg-stone-50 text-stone-600 border-stone-200"
                        }`}
                      >
                        {ch.label}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleSendNotification}
                  className="w-full py-3 rounded-xl bg-rose-700 text-white text-xs font-bold hover:bg-rose-800 shadow-sm"
                >
                  리포트 열람 링크 즉시 발송하기
                </button>

                <div className="pt-4 border-t border-stone-200 space-y-2.5">
                  <h3 className="text-xs font-bold text-stone-600">최근 발송 이력</h3>
                  {store.notificationLogs.map((log) => (
                    <div
                      key={log.id}
                      className="p-3 rounded-xl bg-stone-50 border border-stone-200/70 flex items-center justify-between text-xs"
                    >
                      <div>
                        <span className="font-bold text-stone-900">
                          [{log.channel}] {log.recipientName} ({log.recipientContact})
                        </span>
                        <span className="block text-[11px] text-stone-500">{log.reportTitle}</span>
                      </div>
                      <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[11px]">
                        발송완료
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ==================== 7. 포인트 충전·내역 (POINTS) ==================== */}
        {activeTab === "points" && (
          <div className="space-y-8">
            <div>
              <span className="text-xs font-bold text-rose-700 uppercase">POINT WALLET</span>
              <h1 className="text-2xl font-extrabold text-stone-900 mt-0.5">
                가맹점 포인트 충전소 & 이용 내역
              </h1>
              <p className="text-sm text-stone-600 mt-1">
                신규 가맹점 등록 시 기본 300,000 P가 제공되며, 원클릭으로 테스트 포인트를 추가 충전할 수 있습니다.
              </p>
            </div>

            <div className="grid sm:grid-cols-3 gap-4">
              {[
                { amount: 50000, title: "라이트 패키지 (+50,000 P)", desc: "100p 종합사주 10건 발행 분량" },
                { amount: 150000, title: "프로 패키지 (+150,000 P)", desc: "100p 종합사주 30건 발행 분량" },
                { amount: 300000, title: "마스터 패키지 (+300,000 P)", desc: "100p 종합사주 60건 발행 분량" },
              ].map((pkg, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-3xl p-6 border border-stone-200/90 shadow-sm flex flex-col justify-between gap-4"
                >
                  <div>
                    <span className="text-xs font-bold text-amber-700">즉시 충전</span>
                    <h3 className="text-lg font-extrabold text-stone-900 mt-1">{pkg.title}</h3>
                    <p className="text-xs text-stone-500 mt-1">{pkg.desc}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleTopupPoints(pkg.amount, `${pkg.title} 즉시 충전`)}
                    className="w-full py-2.5 rounded-xl bg-stone-900 text-white text-xs font-bold hover:bg-stone-800"
                  >
                    + {pkg.amount.toLocaleString()} P 충전하기
                  </button>
                </div>
              ))}
            </div>

            {/* 쿠폰 등록 */}
            <div className="bg-white rounded-3xl p-6 border border-stone-200/90 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-bold text-stone-900">카라반 수강생 보너스 쿠폰 등록</h3>
                <p className="text-xs text-stone-500">
                  데모 쿠폰 코드 <code className="font-bold text-rose-700">SAJULAB2026</code> 입력 시 100,000 P가 추가 지급됩니다.
                </p>
              </div>
              <div className="flex gap-2 w-full sm:w-auto">
                <input
                  type="text"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  placeholder="SAJULAB2026"
                  className="px-3.5 py-2 text-sm border border-stone-300 rounded-xl"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (!couponCode.trim()) return;
                    handleTopupPoints(100000, `보너스 쿠폰(${couponCode.trim()}) 등록 지급`);
                    setCouponCode("");
                  }}
                  className="px-4 py-2 rounded-xl bg-rose-700 text-white text-xs font-bold shrink-0"
                >
                  쿠폰 적용
                </button>
              </div>
            </div>

            {/* 포인트 내역 원장 */}
            <div className="bg-white rounded-3xl p-6 border border-stone-200/90 shadow-sm space-y-4">
              <h2 className="text-base font-extrabold text-stone-900">포인트 입출금 원장</h2>
              <div className="space-y-2.5">
                {store.pointTransactions.map((tx) => (
                  <div
                    key={tx.id}
                    className="p-3.5 rounded-2xl bg-stone-50 border border-stone-200/70 flex items-center justify-between text-xs"
                  >
                    <div>
                      <span className="font-bold text-stone-900">{tx.note}</span>
                      <span className="block text-[11px] text-stone-400">
                        {tx.createdAt.slice(0, 16).replace("T", " ")}
                      </span>
                    </div>
                    <div className="text-right">
                      <strong
                        className={`text-sm font-extrabold ${
                          tx.amount > 0 ? "text-emerald-700" : "text-rose-700"
                        }`}
                      >
                        {tx.amount > 0 ? `+${tx.amount.toLocaleString()}` : tx.amount.toLocaleString()}{" "}
                        P
                      </strong>
                      <span className="block text-[11px] text-stone-500">
                        잔액 {tx.balanceAfter.toLocaleString()} P
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ==================== 8. 가맹점 & Gemini 설정 (SETTINGS) ==================== */}
        {activeTab === "settings" && (
          <div className="space-y-8">
            <div>
              <span className="text-xs font-bold text-rose-700 uppercase">
                MERCHANT & GOOGLE GEMINI CONFIG
              </span>
              <h1 className="text-2xl font-extrabold text-stone-900 mt-0.5">
                가맹점 정보 & Google Gemini 최신 버전 연동 설정
              </h1>
              <p className="text-sm text-stone-600 mt-1">
                웹사이트 전체의 AI 엔진은 GPT 대신 공식 <code>@google/genai</code> SDK 기반{" "}
                <b>gemini-3-flash-preview</b> 및 <b>gemini-3-pro-preview</b>를 사용합니다.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-6 md:p-8 border border-stone-200/90 shadow-sm space-y-5">
              <div className="flex items-center gap-2 text-sm font-extrabold text-stone-900">
                <KeyRound className="w-4 h-4 text-amber-600" />
                Google Gemini API 설정
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    Google Gemini API Key (선택 — 미입력 시 고정밀 내장 명리 엔진 자동 작동)
                  </label>
                  <input
                    type="password"
                    value={store.merchant.geminiApiKey}
                    onChange={(e) => {
                      const val = e.target.value;
                      updateStore((prev) => ({
                        ...prev,
                        merchant: { ...prev.merchant, geminiApiKey: val },
                      }));
                    }}
                    placeholder="AIzaSy... (Google AI Studio API 키 입력)"
                    className="w-full px-3.5 py-2.5 text-sm border border-stone-300 rounded-xl font-mono"
                  />
                  <p className="text-[11px] text-stone-500 mt-1">
                    서버 환경변수(<code>.env.local</code>의 <code>GEMINI_API_KEY</code>) 또는 여기에 키를 입력하면 실시간 Gemini 3 API가 직접 호출됩니다.
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    기본 Gemini 모델 선택
                  </label>
                  <select
                    value={store.merchant.defaultGeminiModel}
                    onChange={(e) => {
                      const val = e.target.value as GeminiModelId;
                      updateStore((prev) => ({
                        ...prev,
                        merchant: { ...prev.merchant, defaultGeminiModel: val },
                      }));
                      setSelectedModel(val);
                      showToast(`기본 AI 모델이 ${val}로 설정되었습니다.`);
                    }}
                    className="w-full px-3.5 py-2.5 text-sm border border-stone-300 rounded-xl bg-white font-bold"
                  >
                    <option value="gemini-3-flash-preview">
                      gemini-3-flash-preview (권장 · 초고속 응답)
                    </option>
                    <option value="gemini-3-pro-preview">
                      gemini-3-pro-preview (복합 추론 · 심층 사주 감명)
                    </option>
                  </select>
                </div>
              </div>

              <div className="grid sm:grid-cols-3 gap-4 pt-4 border-t border-stone-200">
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    가맹점 상호명
                  </label>
                  <input
                    type="text"
                    value={store.merchant.merchantName}
                    onChange={(e) => {
                      const val = e.target.value;
                      updateStore((prev) => ({
                        ...prev,
                        merchant: { ...prev.merchant, merchantName: val },
                      }));
                    }}
                    className="w-full px-3.5 py-2 text-sm border border-stone-300 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    디하클 닉네임
                  </label>
                  <input
                    type="text"
                    value={store.merchant.dhacleNickname}
                    onChange={(e) => {
                      const val = e.target.value;
                      updateStore((prev) => ({
                        ...prev,
                        merchant: { ...prev.merchant, dhacleNickname: val },
                      }));
                    }}
                    className="w-full px-3.5 py-2 text-sm border border-stone-300 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">연락처</label>
                  <input
                    type="text"
                    value={store.merchant.phone}
                    onChange={(e) => {
                      const val = e.target.value;
                      updateStore((prev) => ({
                        ...prev,
                        merchant: { ...prev.merchant, phone: val },
                      }));
                    }}
                    className="w-full px-3.5 py-2 text-sm border border-stone-300 rounded-xl"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-stone-200">
                <button
                  type="button"
                  onClick={() => {
                    localStorage.removeItem("sajulab_saas_store_v1");
                    window.location.reload();
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-500 hover:text-rose-700"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  초기 데모 데이터로 리셋
                </button>
                <button
                  type="button"
                  onClick={() => showToast("✓ 가맹점 및 Google Gemini 3 설정이 저장되었습니다.")}
                  className="px-6 py-2.5 rounded-xl bg-stone-900 text-white text-xs font-bold hover:bg-stone-800"
                >
                  설정 저장하기
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
