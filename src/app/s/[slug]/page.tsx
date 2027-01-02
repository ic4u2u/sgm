"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
  ArrowRight,
  Camera,
  Check,
  CheckCircle2,
  ChevronDown,
  FileText,
  Headphones,
  ImagePlus,
  Lock,
  MessageSquare,
  Pause,
  Play,
  ShieldCheck,
  Smartphone,
  Sparkles,
  X,
} from "lucide-react";
import {
  GYEOL_CONCERN_OPTIONS,
  GYEOL_DIGITAL_TIERS,
  GYEOL_FAQ_ITEMS,
  GYEOL_IMPRESSION_OPTIONS,
  GYEOL_MATRIX_TABS,
  GYEOL_ORDER_BUMPS,
  OHAENG_AMULET_STYLES,
  type GyeolTierId,
} from "@/lib/gyeol-digital-catalog";
import { GWANSANG_METHODOLOGY_BADGES } from "@/lib/gwansang-knowledge";
import { loadSaasStore, saveSaasStore } from "@/lib/store-data";
import { OhaengGlyph } from "@/components/gyeol/OhaengGlyph";

const MBTI_LIST = [
  "모름",
  "INTJ",
  "INTP",
  "ENTJ",
  "ENTP",
  "INFJ",
  "INFP",
  "ENFJ",
  "ENFP",
  "ISTJ",
  "ISFJ",
  "ESTJ",
  "ESFJ",
  "ISTP",
  "ISFP",
  "ESTP",
  "ESFP",
];

const AUDIO_CAPTIONS = [
  "“타고난 사주 본캐는 깊이 사유하는 물의 기운인데, 사회생활 부캐는 늘 앞장서는 ENTJ처럼 애쓰고 계셨습니다.”",
  "“그래서 올해 상반기 에너지가 빠르게 소진된 것입니다. 부족한 土의 중심을 세우는 루틴부터 잡아야 합니다.”",
  "“다가오는 2분기 큰 결정 앞에서는, 먼저 말로 설득하기보다 3일간의 침묵과 문서 정리가 훨씬 유리합니다.”",
];

const WAVE_HEIGHTS = [24, 48, 32, 72, 56, 88, 44, 68, 92, 52, 36, 76, 60, 42, 82, 50, 30, 64, 78, 40, 28, 58, 46, 34];

function formatKRW(amount: number) {
  return `₩${amount.toLocaleString("ko-KR")}`;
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

export default function GyeolMobileLandingPage() {
  const params = useParams();
  const slugParam = typeof params?.slug === "string" ? params.slug : "gyeol";

  // Interactive showcase states
  const [activeMatrixId, setActiveMatrixId] = useState(GYEOL_MATRIX_TABS[0].id);
  const [activeAmuletId, setActiveAmuletId] = useState(OHAENG_AMULET_STYLES[0].id);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioProgress, setAudioProgress] = useState(18);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  // Warm 4-step 3-axis checkup states + BetterMe DNA (age entry & benefit stacking)
  const [ageGroup, setAgeGroup] = useState<"20대" | "30대" | "40대" | "50+">("30대");
  const [desiredGoals, setDesiredGoals] = useState<string[]>([
    "이직 · 커리어 타이밍",
    "번아웃 해소 · 휴식 리듬",
  ]);
  const [tryStep, setTryStep] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [timeUnknown, setTimeUnknown] = useState(false);
  const [impressionId, setImpressionId] = useState(GYEOL_IMPRESSION_OPTIONS[0].id);
  const [concernId, setConcernId] = useState(GYEOL_CONCERN_OPTIONS[0].id);
  const [facePhotoDataUrl, setFacePhotoDataUrl] = useState<string | null>(null);
  const [facePhotoName, setFacePhotoName] = useState<string>("");

  const handleSelectAgeGroup = (
    group: "20대" | "30대" | "40대" | "50+",
    defaultYear: string
  ) => {
    setAgeGroup(group);
    setBirthDate((prev) => {
      const rest = prev.slice(4) || "-04-18";
      return `${defaultYear}${rest}`;
    });
    setTryStep(1);
    const el = document.getElementById("gyeol-try");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const toggleDesiredGoal = (goal: string) => {
    setDesiredGoals((prev) =>
      prev.includes(goal) ? prev.filter((g) => g !== goal) : [...prev, goal]
    );
  };

  const handleFaceFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFacePhotoName(file.name || "camera-capture.jpg");
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setFacePhotoDataUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  // Pricing calculator states
  const [selectedTierId, setSelectedTierId] = useState<GyeolTierId>("signature");
  const [selectedBumps, setSelectedBumps] = useState<string[]>(["amulet-pack"]);

  // Reservation bottom-sheet states
  const [modalOpen, setModalOpen] = useState(false);
  const [applicantName, setApplicantName] = useState("");
  const [applicantPhone, setApplicantPhone] = useState("");
  const [birthDate, setBirthDate] = useState("1995-04-18");
  const [birthTime, setBirthTime] = useState("10:30");
  const [calendar, setCalendar] = useState<"solar" | "lunar" | "leap">("solar");
  const [gender, setGender] = useState<"female" | "male">("female");
  const [mbti, setMbti] = useState("INFJ");
  const [concern, setConcern] = useState("");
  const [submittedCode, setSubmittedCode] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const selectedImpression = useMemo(
    () =>
      GYEOL_IMPRESSION_OPTIONS.find((o) => o.id === impressionId) ||
      GYEOL_IMPRESSION_OPTIONS[0],
    [impressionId]
  );

  const selectedConcern = useMemo(
    () =>
      GYEOL_CONCERN_OPTIONS.find((o) => o.id === concernId) ||
      GYEOL_CONCERN_OPTIONS[0],
    [concernId]
  );

  const recommendedElement = useMemo(() => {
    const month = Number((birthDate.split("-")[1] || "4").trim()) || 4;
    const bySeason =
      month >= 3 && month <= 5
        ? "water"
        : month >= 6 && month <= 8
        ? "metal"
        : month >= 9 && month <= 11
        ? "wood"
        : "fire";
    const id = selectedConcern.elementHint || bySeason;
    return (
      OHAENG_AMULET_STYLES.find((a) => a.id === id) || OHAENG_AMULET_STYLES[0]
    );
  }, [birthDate, selectedConcern]);

  const activeMatrix = useMemo(
    () => GYEOL_MATRIX_TABS.find((t) => t.id === activeMatrixId) || GYEOL_MATRIX_TABS[0],
    [activeMatrixId]
  );

  const activeAmulet = useMemo(
    () => OHAENG_AMULET_STYLES.find((a) => a.id === activeAmuletId) || OHAENG_AMULET_STYLES[0],
    [activeAmuletId]
  );

  const selectedTier = useMemo(
    () => GYEOL_DIGITAL_TIERS.find((t) => t.id === selectedTierId) || GYEOL_DIGITAL_TIERS[2],
    [selectedTierId]
  );

  const totalPrice = useMemo(() => {
    const bumpsTotal = selectedBumps.reduce((sum, id) => {
      const bump = GYEOL_ORDER_BUMPS.find((b) => b.id === id);
      return sum + (bump ? bump.price : 0);
    }, 0);
    return selectedTier.price + bumpsTotal;
  }, [selectedTier, selectedBumps]);

  const selectedBumpLabels = useMemo(
    () =>
      GYEOL_ORDER_BUMPS.filter((b) => selectedBumps.includes(b.id)).map((b) => b.title),
    [selectedBumps]
  );

  // Audio player smooth progress simulation
  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setAudioProgress((prev) => (prev >= 100 ? 0 : prev + 1.5));
    }, 180);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const captionIndex = audioProgress < 34 ? 0 : audioProgress < 68 ? 1 : 2;
  const elapsedSeconds = Math.round((audioProgress / 100) * 300);
  const elapsedLabel = `${Math.floor(elapsedSeconds / 60)}:${String(elapsedSeconds % 60).padStart(2, "0")}`;

  const toggleBump = (id: string) => {
    setSelectedBumps((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const openReservationModal = () => {
    setFormError(null);
    setSubmittedCode(null);
    setModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!applicantName.trim() || !applicantPhone.trim()) {
      setFormError("성함(또는 닉네임)과 연락처(또는 이메일)를 입력해 주세요.");
      return;
    }

    const code = `GYEOL-${String(Math.floor(1000 + Math.random() * 9000))}`;
    const bumpSummary =
      selectedBumpLabels.length > 0 ? ` + ${selectedBumpLabels.join(", ")}` : "";
    const tierSummary = `[${selectedTier.name}]${bumpSummary} · ${formatKRW(totalPrice)}${
      selectedTier.id === "concierge" ? "/월" : ""
    }`;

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
      productName: tierSummary,
      question: `[MBTI: ${mbti}] [예약코드: ${code}] ${
        concern.trim() || "사주·관상·MBTI 3축 통합 리포트 및 디지털 결 부적을 신청합니다."
      }`,
      status: "NEW" as const,
      createdAt: new Date().toISOString(),
    };
    store.submissions = [newSub, ...store.submissions];
    saveSaasStore(store);

    setFormError(null);
    setSubmittedCode(code);
  };

  return (
    <div className="min-h-screen bg-[#050506] text-[#F4F0E8] flex justify-center selection:bg-[#C8A97E]/30 selection:text-[#F4F0E8]">
      {/* 모바일 퍼스트 럭셔리 에디토리얼 캔버스 (PC에서도 앱 비율 유지) */}
      <div className="w-full max-w-[460px] min-h-screen bg-[#09090B] relative shadow-[0_0_80px_rgba(0,0,0,0.9)] border-x border-white/[0.06] pb-28 overflow-x-clip">
        {/* 상단 고정 미니 헤더 */}
        <header className="sticky top-0 z-30 h-14 px-4 flex items-center justify-between bg-[#09090B]/85 backdrop-blur-xl border-b border-white/[0.06]">
          <Link href={`/s/${slugParam}`} className="flex items-center gap-2.5 group">
            <GyeolSealSvg className="w-6 h-7 transition-transform group-hover:scale-105" />
            <div className="flex items-center gap-1.5 leading-none">
              <span
                className="text-[13px] tracking-[0.2em] text-[#C8A97E] font-medium italic"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                GYEOL
              </span>
              <span className="text-white/25 text-xs">|</span>
              <span
                className="text-[14px] text-[#F4F0E8] tracking-[0.12em]"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                결
              </span>
            </div>
          </Link>

          <button
            type="button"
            onClick={openReservationModal}
            className="text-[11px] font-semibold px-3.5 py-1.5 rounded-full bg-[#C8A97E] text-[#09090B] hover:bg-[#D8BC95] transition-colors active:scale-95"
          >
            예약
          </button>
        </header>

        {/* HERO 섹션 */}
        <section className="relative px-5 pt-10 pb-12 text-center overflow-hidden">
          {/* 샴페인 골드 앰비언트 글로우 */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 w-[340px] h-[340px] rounded-full opacity-30 blur-3xl"
            style={{
              background:
                "radial-gradient(circle, rgba(200,169,126,0.55) 0%, rgba(200,169,126,0.12) 45%, transparent 72%)",
            }}
          />

          <div className="relative z-10 flex flex-col items-center">
            <span className="font-data inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#C8A97E]/30 bg-[#C8A97E]/[0.08] text-[10px] tracking-[0.18em] text-[#C8A97E] uppercase mb-6">
              <Sparkles className="w-3 h-3" />
              Private Digital Atelier
            </span>

            {/* 메인 D-1d 실링 링 */}
            <div className="relative w-24 h-28 flex items-center justify-center mb-6">
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-[48px] border border-[#C8A97E]/25 scale-110"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-[44px] bg-gradient-to-b from-[#C8A97E]/15 to-transparent blur-md"
              />
              <GyeolSealSvg className="relative w-[72px] h-[90px] drop-shadow-[0_12px_28px_rgba(200,169,126,0.22)]" />
            </div>

            <h1
              className="text-[26px] leading-[1.42] tracking-[-0.02em] font-medium text-[#F4F0E8] mb-4 break-keep"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              사주, 관상, MBTI.
              <br />
              <span className="text-[#C8A97E]">
                세 가지가 만날 때,
                <br />
                비로소 보이는 나.
              </span>
            </h1>

            <p className="text-[13.5px] leading-[1.7] text-[#B8B2A7] max-w-[330px] mb-6 break-keep">
              타고난 결, 드러난 결, 마음의 결.
              <br />
              하나로 이어지면 내 삶의 방향이 선명해집니다.
            </p>

            {/* BetterMe DNA ①: ‘시작하기’ 버튼 없는 1탭 연령대 즉시 진입 카드 */}
            <div className="w-full text-left mb-5">
              <div className="text-[11px] font-medium text-[#C8A97E] text-center mb-2.5 tracking-wide">
                연령대를 누르면 30초 무료 분석이 바로 시작됩니다
              </div>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { label: "20대", sub: "진로 · 연애 · 자아", year: "1999" },
                  { label: "30대", sub: "이직 · 결혼 · 재물", year: "1992" },
                  { label: "40대", sub: "전환점 · 리더십 · 자산", year: "1982" },
                  { label: "50+", sub: "인생 2막 · 안정 · 관계", year: "1972" },
                ].map((item) => {
                  const selected = ageGroup === item.label;
                  return (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() =>
                        handleSelectAgeGroup(
                          item.label as "20대" | "30대" | "40대" | "50+",
                          item.year
                        )
                      }
                      className={`p-3.5 rounded-2xl border flex items-center justify-between gap-2 text-left transition-all active:scale-[0.98] ${
                        selected
                          ? "bg-[#C8A97E]/15 border-[#C8A97E] shadow-[0_6px_20px_rgba(200,169,126,0.18)]"
                          : "bg-white/[0.04] border-white/[0.12] hover:border-[#C8A97E]/60"
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="text-[14.5px] font-bold text-[#F4F0E8] leading-tight">
                          {item.label}
                        </div>
                        <div className="text-[10px] text-[#A8A296] mt-0.5 truncate">
                          {item.sub}
                        </div>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-[#C8A97E] shrink-0" />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* BetterMe DNA ②: 지적 권위 근거 바 (Forbes/GQ 포지션) */}
            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[10px] text-[#9A9488] font-data border-t border-white/[0.08] pt-4 w-full">
              <span>《자평진전·적천수》</span>
              <span className="text-white/20">·</span>
              <span>《마의상법·빙감》</span>
              <span className="text-white/20">·</span>
              <span>MBTI 인지기능</span>
            </div>
          </div>
        </section>

        {/* SECTION 0 — 친근한 30초 무료 체험: 사주 → 관상(사진/인상) → MBTI → 고민·목표 */}
        <section id="gyeol-try" className="px-5 py-9 border-t border-white/[0.06]">
          {/* BetterMe DNA ③: 선택한 연령대를 즉시 되받아 공감하는 동적 배너 */}
          <div className="mb-4 px-3.5 py-2.5 rounded-2xl bg-[#C8A97E]/[0.09] border border-[#C8A97E]/30 flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-[#C8A97E] shrink-0" />
            <p className="text-[11.5px] text-[#E8CFA6] leading-snug break-keep">
              <strong className="text-[#F4F0E8]">{ageGroup}</strong> 고객의 실제 고민 패턴에 맞춰
              사주 · 관상 · MBTI를 함께 읽어드립니다.
            </p>
          </div>

          <div className="flex items-end justify-between gap-2 mb-4">
            <div>
              <span className="font-data text-[10px] tracking-[0.2em] text-[#C8A97E] uppercase">
                내 결 프로필 · 30s Free
              </span>
              <h2
                className="text-[21px] leading-[1.35] text-[#F4F0E8] mt-1"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                먼저, 내 결을 가볍게
                <br />
                들어봐 주세요
              </h2>
            </div>
            <span className="font-data text-[11px] px-2.5 py-1 rounded-full bg-white/[0.05] border border-white/10 text-[#C8A97E] shrink-0">
              {tryStep < 5 ? `${tryStep} / 4` : "완료 ✓"}
            </span>
          </div>

          {/* 진행 바 */}
          <div className="grid grid-cols-4 gap-1.5 mb-4">
            {[1, 2, 3, 4].map((step) => (
              <button
                key={step}
                type="button"
                onClick={() => setTryStep(step as 1 | 2 | 3 | 4)}
                aria-label={`${step}단계로 이동`}
                className="h-1.5 rounded-full transition-all"
                style={{
                  backgroundColor:
                    tryStep >= step ? "#C8A97E" : "rgba(255,255,255,0.12)",
                }}
              />
            ))}
          </div>

          <div className="rounded-3xl p-5 bg-gradient-to-b from-[#131317] to-[#0D0D10] border border-[#C8A97E]/25 shadow-lg">
            {tryStep === 1 && (
              <div className="space-y-4">
                <div>
                  <div className="font-data text-[10.5px] text-[#C8A97E] mb-1">STEP 1 · 사주 (태어난 결)</div>
                  <h3 className="text-[15.5px] font-semibold text-[#F4F0E8] break-keep">
                    태어난 날의 기운부터 가볍게 알려주세요
                  </h3>
                  <p className="text-[12px] text-[#A8A296] mt-1">
                    시간을 잘 모르셔도 괜찮아요. 나중에 편하게 수정할 수 있습니다.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="block text-[11px] text-[#B8B2A7] mb-1">생년월일</label>
                    <input
                      type="date"
                      value={birthDate}
                      onChange={(e) => setBirthDate(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl bg-[#09090B] border border-white/[0.12] text-[12.5px] text-[#F4F0E8] [color-scheme:dark] focus:outline-none focus:border-[#C8A97E]"
                    />
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className="text-[11px] text-[#B8B2A7]">출생 시각</label>
                      <button
                        type="button"
                        onClick={() => setTimeUnknown((v) => !v)}
                        className={`text-[10px] px-1.5 py-0.5 rounded border ${
                          timeUnknown
                            ? "bg-[#C8A97E]/20 border-[#C8A97E]/60 text-[#E8CFA6]"
                            : "border-white/15 text-[#9A9488]"
                        }`}
                      >
                        {timeUnknown ? "모름 ✓" : "모름"}
                      </button>
                    </div>
                    <input
                      type="time"
                      disabled={timeUnknown}
                      value={birthTime}
                      onChange={(e) => setBirthTime(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl bg-[#09090B] border border-white/[0.12] text-[12.5px] text-[#F4F0E8] [color-scheme:dark] disabled:opacity-40 focus:outline-none focus:border-[#C8A97E]"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex rounded-xl p-1 bg-[#09090B] border border-white/10">
                    {(["solar", "lunar", "leap"] as const).map((cal) => (
                      <button
                        key={cal}
                        type="button"
                        onClick={() => setCalendar(cal)}
                        className={`flex-1 py-2 rounded-lg text-[12px] font-medium transition-colors ${
                          calendar === cal
                            ? "bg-[#C8A97E] text-[#09090B] font-semibold"
                            : "text-[#A8A296]"
                        }`}
                      >
                        {cal === "solar" ? "양력" : cal === "lunar" ? "음력" : "윤달"}
                      </button>
                    ))}
                  </div>
                  <div className="flex rounded-xl p-1 bg-[#09090B] border border-white/10">
                    {(["female", "male"] as const).map((g) => (
                      <button
                        key={g}
                        type="button"
                        onClick={() => setGender(g)}
                        className={`flex-1 py-2 rounded-lg text-[12px] font-medium transition-colors ${
                          gender === g
                            ? "bg-[#C8A97E] text-[#09090B] font-semibold"
                            : "text-[#A8A296]"
                        }`}
                      >
                        {g === "female" ? "여성" : "남성"}
                      </button>
                    ))}
                  </div>
                  {calendar === "leap" && (
                    <div className="text-[11px] text-[#E8CFA6] bg-[#C8A97E]/10 border border-[#C8A97E]/30 rounded-xl px-3 py-2 break-keep">
                      윤달 출생으로 정확히 기록됩니다. 절기·진태양시 보정 만세력 엔진과 함께 정밀 계산됩니다.
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setTryStep(2)}
                  className="w-full py-3 rounded-2xl bg-[#C8A97E] text-[#09090B] text-[13.5px] font-semibold flex items-center justify-center gap-1.5 hover:bg-[#D8BC95] transition-colors"
                >
                  다음: 내 첫인상 고르기
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}

            {tryStep === 2 && (
              <div className="space-y-4">
                <div>
                  <div className="font-data text-[10.5px] text-[#C8A97E] mb-1">STEP 2 · 관상 (드러난 결)</div>
                  <h3 className="text-[15.5px] font-semibold text-[#F4F0E8] break-keep">
                    정면 사진이나 카메라로 인상을 더 정확히 읽어드려요
                  </h3>
                  <p className="text-[12px] text-[#A8A296] mt-1 break-keep">
                    고전 관상학(《마의상법·빙감》)과 현대 인상심리학 기준으로 삼정·오관·기색을 분석합니다.
                  </p>
                </div>

                {/* 전문 근거 배지 */}
                <div className="flex flex-wrap gap-1.5">
                  {GWANSANG_METHODOLOGY_BADGES.map((badge) => (
                    <span
                      key={badge}
                      className="font-data text-[10px] px-2 py-0.5 rounded-full bg-[#C8A97E]/10 border border-[#C8A97E]/25 text-[#E8CFA6]"
                    >
                      {badge}
                    </span>
                  ))}
                </div>

                {/* 카메라 촬영 & 사진 불러오기 */}
                {facePhotoDataUrl ? (
                  <div className="rounded-2xl p-3 bg-[#09090B] border border-[#C8A97E]/45 flex items-center gap-3">
                    <img
                      src={facePhotoDataUrl}
                      alt="선택한 관상 사진 미리보기"
                      className="w-16 h-16 rounded-xl object-cover border border-[#C8A97E]/40 shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="text-[12px] font-semibold text-[#E8CFA6] flex items-center gap-1">
                        <ShieldCheck className="w-3.5 h-3.5 text-[#C8A97E]" />
                        정밀 관상 사진 준비됨
                      </div>
                      <div className="text-[10.5px] text-[#A8A296] truncate mt-0.5">
                        {facePhotoName} · 기기 내 프리뷰 (외부 유출 없음)
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setFacePhotoDataUrl(null);
                          setFacePhotoName("");
                        }}
                        className="mt-1.5 text-[10.5px] text-rose-300 underline underline-offset-2"
                      >
                        사진 삭제
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-2">
                    <label className="cursor-pointer py-3 px-2 rounded-2xl border border-[#C8A97E]/45 bg-[#C8A97E]/10 hover:bg-[#C8A97E]/15 transition-colors flex flex-col items-center justify-center gap-1 text-center">
                      <Camera className="w-4 h-4 text-[#C8A97E]" />
                      <span className="text-[12px] font-semibold text-[#F4F0E8]">카메라로 촬영</span>
                      <span className="text-[10px] text-[#B8B2A7]">정면 · 밝은 조명</span>
                      <input
                        type="file"
                        accept="image/*"
                        capture="user"
                        onChange={handleFaceFileChange}
                        className="hidden"
                      />
                    </label>
                    <label className="cursor-pointer py-3 px-2 rounded-2xl border border-white/15 bg-white/[0.03] hover:border-[#C8A97E]/50 transition-colors flex flex-col items-center justify-center gap-1 text-center">
                      <ImagePlus className="w-4 h-4 text-[#C8A97E]" />
                      <span className="text-[12px] font-semibold text-[#F4F0E8]">앨범에서 선택</span>
                      <span className="text-[10px] text-[#B8B2A7]">최근 정면 사진</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleFaceFileChange}
                        className="hidden"
                      />
                    </label>
                  </div>
                )}

                <div className="text-[10.5px] text-[#9A9488] flex items-center gap-1.5">
                  <Lock className="w-3 h-3 text-[#C8A97E] shrink-0" />
                  <span>사진은 동의 없이 외부에 저장되지 않으며, 원하실 때 언제든 삭제됩니다.</span>
                </div>

                {/* 사진 없을 때 분위기 선택 (대체 옵션) */}
                <div className="pt-2 border-t border-white/[0.07]">
                  <div className="text-[11px] text-[#B8B2A7] mb-2">
                    함께 선택 · 평소 자주 듣는 첫인상 분위기
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {GYEOL_IMPRESSION_OPTIONS.map((opt) => {
                      const active = opt.id === impressionId;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setImpressionId(opt.id)}
                          className={`text-left px-3 py-2.5 rounded-xl border transition-all ${
                            active
                              ? "bg-[#C8A97E]/12 border-[#C8A97E]"
                              : "bg-white/[0.02] border-white/[0.08] hover:border-white/20"
                          }`}
                        >
                          <div className="text-[12px] font-semibold text-[#F4F0E8]">{opt.label}</div>
                          <div className="text-[10px] text-[#A8A296] leading-snug">{opt.desc}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setTryStep(1)}
                    className="px-4 py-3 rounded-2xl border border-white/15 text-[12.5px] text-[#D8D2C6]"
                  >
                    이전
                  </button>
                  <button
                    type="button"
                    onClick={() => setTryStep(3)}
                    className="flex-1 py-3 rounded-2xl bg-[#C8A97E] text-[#09090B] text-[13.5px] font-semibold flex items-center justify-center gap-1.5"
                  >
                    다음: 내 MBTI 선택하기
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {tryStep === 3 && (
              <div className="space-y-4">
                <div>
                  <div className="font-data text-[10.5px] text-[#C8A97E] mb-1">STEP 3 · MBTI (마음의 결)</div>
                  <h3 className="text-[15.5px] font-semibold text-[#F4F0E8] break-keep">
                    요즘 느끼는 나의 성향과 가장 가까운 것은?
                  </h3>
                </div>

                <div className="grid grid-cols-4 gap-1.5">
                  {MBTI_LIST.map((type) => {
                    const active = mbti === type;
                    return (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setMbti(type)}
                        className={`py-2.5 rounded-xl border text-[11.5px] font-data font-semibold transition-all ${
                          type === "모름" ? "col-span-4" : ""
                        } ${
                          active
                            ? "bg-[#C8A97E] text-[#09090B] border-[#C8A97E]"
                            : "bg-white/[0.03] border-white/[0.09] text-[#CFC9BE] hover:border-white/25"
                        }`}
                      >
                        {type === "모름" ? "잘 모르겠어요 (사주로 추정)" : type}
                      </button>
                    );
                  })}
                </div>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setTryStep(2)}
                    className="px-4 py-3 rounded-2xl border border-white/15 text-[12.5px] text-[#D8D2C6]"
                  >
                    이전
                  </button>
                  <button
                    type="button"
                    onClick={() => setTryStep(4)}
                    className="flex-1 py-3 rounded-2xl bg-[#C8A97E] text-[#09090B] text-[13.5px] font-semibold flex items-center justify-center gap-1.5"
                  >
                    다음: 요즘 고민 고르기
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {tryStep === 4 && (
              <div className="space-y-4">
                <div>
                  <div className="font-data text-[10.5px] text-[#C8A97E] mb-1">STEP 4 · 오늘의 결</div>
                  <h3 className="text-[15.5px] font-semibold text-[#F4F0E8] break-keep">
                    요즘 가장 마음이 쓰이는 주제를 하나 골라주세요
                  </h3>
                </div>

                <div className="space-y-2">
                  {GYEOL_CONCERN_OPTIONS.map((opt) => {
                    const active = opt.id === concernId;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setConcernId(opt.id)}
                        className={`w-full text-left px-4 py-3 rounded-2xl border flex items-center justify-between transition-all ${
                          active
                            ? "bg-[#C8A97E]/12 border-[#C8A97E]"
                            : "bg-white/[0.02] border-white/[0.09] hover:border-white/20"
                        }`}
                      >
                        <div>
                          <div className="text-[13px] font-semibold text-[#F4F0E8]">{opt.label}</div>
                          <div className="text-[11px] text-[#A8A296]">{opt.desc}</div>
                        </div>
                        <span
                          className={`w-5 h-5 rounded-full border flex items-center justify-center text-[10px] ${
                            active
                              ? "bg-[#C8A97E] border-[#C8A97E] text-[#09090B]"
                              : "border-white/25"
                          }`}
                        >
                          {active && <Check className="w-3 h-3 stroke-[3]" />}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* BetterMe DNA ④: Benefit Stacking (복수 욕구 쌓기) */}
                <div className="pt-3 border-t border-white/[0.08]">
                  <div className="text-[11px] text-[#E8CFA6] font-medium mb-2">
                    함께 얻고 싶은 변화 (여러 개 선택 가능)
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      "이직 · 커리어 타이밍",
                      "번아웃 해소 · 휴식 리듬",
                      "연애 · 궁합 확신",
                      "재물 습관 교정",
                      "나만의 이미지 · 결 부적",
                    ].map((goal) => {
                      const active = desiredGoals.includes(goal);
                      return (
                        <button
                          key={goal}
                          type="button"
                          onClick={() => toggleDesiredGoal(goal)}
                          className={`text-[11px] px-2.5 py-1.5 rounded-full border transition-all ${
                            active
                              ? "bg-[#C8A97E] text-[#09090B] border-[#C8A97E] font-semibold"
                              : "bg-white/[0.03] border-white/[0.12] text-[#CFC9BE] hover:border-white/25"
                          }`}
                        >
                          {active ? "✓ " : "+ "}
                          {goal}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setTryStep(3)}
                    className="px-4 py-3 rounded-2xl border border-white/15 text-[12.5px] text-[#D8D2C6]"
                  >
                    이전
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveAmuletId(recommendedElement.id);
                      const goalsText =
                        desiredGoals.length > 0
                          ? ` / 원하는 변화: ${desiredGoals.join(", ")}`
                          : "";
                      const photoTag = facePhotoDataUrl ? " / 사진첨부" : "";
                      setConcern(
                        `[${ageGroup}] ${selectedConcern.label} (첫인상: ${selectedImpression.label}${photoTag})${goalsText}`
                      );
                      setTryStep(5);
                    }}
                    className="flex-1 py-3 rounded-2xl bg-[#C8A97E] text-[#09090B] text-[13.5px] font-semibold flex items-center justify-center gap-1.5"
                  >
                    내 결 미리보기 열기
                    <Sparkles className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {tryStep === 5 && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-data text-[10.5px] text-[#C8A97E] uppercase">
                    My GYEOL Preview
                  </span>
                  <button
                    type="button"
                    onClick={() => setTryStep(1)}
                    className="text-[11px] text-[#A8A296] underline underline-offset-4 hover:text-[#F4F0E8]"
                  >
                    다시 입력하기
                  </button>
                </div>

                <div className="rounded-2xl p-4 bg-[#09090B] border border-white/10 flex items-center gap-4">
                  <div
                    className="w-20 h-20 rounded-full flex items-center justify-center shrink-0"
                    style={{
                      background: `radial-gradient(circle, ${recommendedElement.auraBg} 0%, rgba(9,9,11,0.7) 80%)`,
                      border: `1.5px solid ${recommendedElement.accent}`,
                    }}
                  >
                    <OhaengGlyph
                      element={recommendedElement.id}
                      accent={recommendedElement.accent}
                      accentSoft={recommendedElement.accentSoft}
                      className="w-14 h-14"
                    />
                  </div>
                  <div className="min-w-0">
                    <div
                      className="text-[11px] font-semibold mb-1"
                      style={{ color: recommendedElement.accent }}
                    >
                      {ageGroup} · 지금 채울 기운 · {recommendedElement.label}
                    </div>
                    <p className="text-[12.5px] leading-[1.6] text-[#F4F0E8] break-keep">
                      <strong>{selectedImpression.label}</strong> 인상 뒤에{" "}
                      <strong>{mbti === "모름" ? "섬세한 본캐" : mbti}</strong>의 결이 흐르네요.{" "}
                      <strong style={{ color: recommendedElement.accent }}>
                        {recommendedElement.keyword}
                      </strong>{" "}
                      리듬을 먼저 채우면 한결 편안해집니다.
                    </p>
                  </div>
                </div>

                {/* 『팩폭 · 위안 · 희망』 3단 신뢰 카드 */}
                <div className="space-y-2">
                  <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10">
                    <div className="font-data text-[10px] font-semibold text-rose-300 mb-1">
                      01 · 솔직한 한 줄 (현실 팩폭)
                    </div>
                    <p className="text-[12.5px] leading-[1.6] text-[#F4F0E8] break-keep">
                      {selectedConcern.truthLine}
                    </p>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-[#C8A97E]/[0.08] border border-[#C8A97E]/30">
                    <div className="font-data text-[10px] font-semibold text-[#E8CFA6] mb-1">
                      02 · 안도의 한 줄 (위안)
                    </div>
                    <p className="text-[12.5px] leading-[1.6] text-[#F4F0E8] break-keep">
                      {selectedConcern.comfortLine}
                    </p>
                  </div>
                  <div
                    className="p-3.5 rounded-2xl border"
                    style={{
                      backgroundColor: `${recommendedElement.auraBg}`,
                      borderColor: recommendedElement.ring,
                    }}
                  >
                    <div
                      className="font-data text-[10px] font-semibold mb-1"
                      style={{ color: recommendedElement.accent }}
                    >
                      03 · 희망의 방향 (실천 조언)
                    </div>
                    <p className="text-[12.5px] leading-[1.6] text-[#F4F0E8] break-keep">
                      {selectedConcern.hopeLine}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedTierId("screening");
                      setSelectedBumps([]);
                      openReservationModal();
                    }}
                    className="py-3 px-2 rounded-2xl border border-white/15 bg-white/[0.03] text-center hover:border-[#C8A97E]/60 transition-colors"
                  >
                    <div className="text-[11px] text-[#B8B2A7]">가볍게 시작</div>
                    <div className="font-data text-[13.5px] font-semibold text-[#F4F0E8] mt-0.5">
                      ₩19,000 라이트 진단
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedTierId("signature");
                      setSelectedBumps(["amulet-pack"]);
                      openReservationModal();
                    }}
                    className="py-3 px-2 rounded-2xl bg-[#C8A97E] text-[#09090B] text-center hover:bg-[#D8BC95] transition-colors"
                  >
                    <div className="text-[11px] font-medium opacity-80">가장 많이 선택</div>
                    <div className="font-data text-[13.5px] font-bold mt-0.5">
                      ₩79,000 시그니처
                    </div>
                  </button>
                </div>

                <p className="text-[11px] text-center text-[#9A9488]">
                  방금 입력하신 생년월일·인상·MBTI가 아래 부적과 신청서에 자동으로 이어집니다.
                </p>
              </div>
            )}
          </div>
        </section>

        {/* SECTION 1 — 결 매트릭스 (3축 교차 차별점) */}
        <section id="gyeol-matrix" className="px-5 py-10 border-t border-white/[0.06]">
          <div className="mb-5">
            <span className="font-data text-[10px] tracking-[0.2em] text-[#C8A97E] uppercase">
              01 · GYEOL Matrix
            </span>
            <h2
              className="text-[22px] leading-[1.35] text-[#F4F0E8] mt-1.5"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              왜 사람들은 부담 없이
              <br />
              ‘결’을 선택할까요?
            </h2>
          </div>

          {/* 3탭 스위처 */}
          <div className="grid grid-cols-3 gap-1.5 p-1 rounded-2xl bg-white/[0.04] border border-white/[0.07] mb-4">
            {GYEOL_MATRIX_TABS.map((tab) => {
              const active = tab.id === activeMatrixId;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveMatrixId(tab.id)}
                  className={`py-2.5 px-1.5 rounded-xl text-[11.5px] font-medium transition-all ${
                    active
                      ? "bg-[#C8A97E] text-[#09090B] font-semibold shadow-sm"
                      : "text-[#A7A196] hover:text-[#F4F0E8]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* 활성 탭 상세 카드 */}
          <div className="rounded-3xl p-5 bg-gradient-to-b from-[#131317] to-[#0D0D10] border border-[#C8A97E]/25 shadow-lg">
            <div className="flex items-start justify-between gap-3 mb-4">
              <div>
                <span className="font-data inline-block text-[10px] px-2 py-0.5 rounded-full bg-[#C8A97E]/15 text-[#C8A97E] mb-2">
                  {activeMatrix.badge}
                </span>
                <h3 className="text-[16px] font-semibold leading-snug text-[#F4F0E8]">
                  {activeMatrix.question}
                </h3>
              </div>
              <div className="text-right shrink-0 pl-2 border-l border-white/[0.08]">
                <div className="font-data text-[20px] font-semibold text-[#C8A97E] leading-none">
                  {activeMatrix.metricValue}
                </div>
                <div className="font-data text-[9.5px] text-[#9A9488] mt-1">
                  {activeMatrix.metricLabel}
                </div>
              </div>
            </div>

            <div className="space-y-2.5">
              <div className="p-3.5 rounded-2xl bg-white/[0.02] border border-white/[0.06]">
                <div className="text-[10.5px] font-medium text-[#8C867B] mb-1">
                  기존 저가 운세 앱
                </div>
                <p className="text-[12.5px] text-[#9E988E] leading-relaxed line-through decoration-white/20">
                  {activeMatrix.oldWay}
                </p>
              </div>
              <div className="p-3.5 rounded-2xl bg-[#C8A97E]/[0.08] border border-[#C8A97E]/30">
                <div className="text-[10.5px] font-semibold text-[#C8A97E] mb-1">
                  GYEOL | 결 매트릭스
                </div>
                <p className="text-[13px] text-[#F4F0E8] leading-[1.65]">
                  {activeMatrix.gyeolWay}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2 — 100% 디지털 결과물 4종 쇼케이스 */}
        <section className="px-5 py-10 border-t border-white/[0.06] space-y-5">
          <div>
            <span className="font-data text-[10px] tracking-[0.2em] text-[#C8A97E] uppercase">
              02 · 100% Digital Deliverables
            </span>
            <h2
              className="text-[22px] leading-[1.35] text-[#F4F0E8] mt-1.5"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              택배 기다림 없이,
              <br />
              내 손안의 프라이빗 소장품 4종
            </h2>
          </div>

          {/* 1. 디지털 결 부적 (9:16 실시간 컬러 체험) */}
          <div className="rounded-3xl p-5 bg-[#101014] border border-white/[0.08]">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Smartphone className="w-4 h-4 text-[#C8A97E]" />
                <span className="text-[14px] font-semibold text-[#F4F0E8]">
                  1. 디지털 결 부적
                </span>
              </div>
              <span className="font-data text-[10px] text-[#C8A97E] px-2 py-0.5 rounded-full bg-[#C8A97E]/10 border border-[#C8A97E]/25">
                9:16 잠금화면
              </span>
            </div>
            <p className="text-[12.5px] text-[#A8A296] leading-relaxed mb-4">
              실물 부적 배송 대신, 내 사주에 부족한 오행(용신)을 매일 스마트폰 화면으로 채우는
              고화질 디지털 아트워크입니다. 아래 오행을 눌러 직접 체험해 보세요.
            </p>

            {/* 미니 9:16 살아있는 디지털 결 부적 목업 */}
            <div className="flex flex-col items-center mb-4">
              <div
                className="relative w-[224px] h-[368px] rounded-[34px] p-4 flex flex-col justify-between overflow-hidden border transition-all duration-700 shadow-[0_28px_70px_rgba(0,0,0,0.75)]"
                style={{
                  background: activeAmulet.canvasBg,
                  borderColor: activeAmulet.ring,
                  boxShadow: `0 24px 60px rgba(0,0,0,0.72), 0 0 38px ${activeAmulet.auraBg}`,
                  ["--amulet-glow" as string]: activeAmulet.ring,
                }}
              >
                {/* 은은한 대각선 금박 유리 광택 스윕 */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-16 gyeol-shimmer-sweep"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${activeAmulet.accentSoft}2E, transparent)`,
                  }}
                />

                {/* 중앙 배경 우주 성운(Nebula) 호흡 오라 */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-[44%] left-1/2 w-56 h-56 rounded-full blur-2xl gyeol-nebula"
                  style={{
                    background: `conic-gradient(from 40deg, ${activeAmulet.auraBg}, transparent 38%, ${activeAmulet.accentSoft}44 62%, transparent 86%, ${activeAmulet.auraBg})`,
                  }}
                />

                {/* 우주 별자리 배경 (은은하게 반짝이는 별빛) */}
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
                  {[
                    { left: "12%", top: "14%", delay: "0s", size: 2 },
                    { left: "84%", top: "18%", delay: "1.3s", size: 2.5 },
                    { left: "22%", top: "29%", delay: "2.4s", size: 1.5 },
                    { left: "78%", top: "32%", delay: "0.7s", size: 2 },
                    { left: "11%", top: "54%", delay: "1.9s", size: 1.5 },
                    { left: "89%", top: "52%", delay: "3.1s", size: 2 },
                    { left: "16%", top: "79%", delay: "0.4s", size: 2.5 },
                    { left: "83%", top: "82%", delay: "2.7s", size: 2 },
                    { left: "58%", top: "12%", delay: "1.6s", size: 1.5 },
                    { left: "36%", top: "87%", delay: "2.9s", size: 1.5 },
                  ].map((star, i) => (
                    <span
                      key={i}
                      className="gyeol-star absolute rounded-full bg-white"
                      style={{
                        left: star.left,
                        top: star.top,
                        width: star.size,
                        height: star.size,
                        boxShadow: `0 0 6px ${activeAmulet.accent}`,
                        animationDelay: star.delay,
                      }}
                    />
                  ))}
                </div>

                {/* 떠오르는 미세한 빛 입자(기운의 흐름) */}
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
                  {[
                    { left: "18%", top: "62%", delay: "0s", size: 3 },
                    { left: "32%", top: "74%", delay: "1.4s", size: 2.5 },
                    { left: "50%", top: "68%", delay: "2.8s", size: 3 },
                    { left: "69%", top: "76%", delay: "0.9s", size: 2 },
                    { left: "82%", top: "60%", delay: "2.1s", size: 3 },
                    { left: "42%", top: "48%", delay: "3.4s", size: 2 },
                  ].map((mote, i) => (
                    <span
                      key={i}
                      className="gyeol-mote absolute rounded-full"
                      style={{
                        left: mote.left,
                        top: mote.top,
                        width: mote.size,
                        height: mote.size,
                        backgroundColor: activeAmulet.accent,
                        boxShadow: `0 0 8px ${activeAmulet.accent}`,
                        animationDelay: mote.delay,
                      }}
                    />
                  ))}
                </div>

                {/* 상단 노치 + 시간 */}
                <div className="relative z-10 text-center">
                  <div className="w-16 h-3.5 rounded-full bg-black/60 border border-white/[0.06] mx-auto mb-2.5" />
                  <div className="font-data text-[9px] tracking-[0.18em] text-white/60">
                    12월 31일 목요일
                  </div>
                  <div className="font-data text-[31px] font-light tracking-tight text-white/95 leading-tight drop-shadow">
                    09:41
                  </div>
                </div>

                {/* 중앙: 우주에서 안으로 쏟아져 들어오는 8방위 기운 + 이중 수축 파동 + 살아있는 한자 인장 */}
                <div className="relative z-10 flex flex-col items-center justify-center my-auto">
                  <div className="relative w-36 h-36 flex items-center justify-center">
                    {/* 8방위 우주 기운 유입 빛줄기 */}
                    {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, idx) => (
                      <span
                        key={angle}
                        aria-hidden="true"
                        className="gyeol-cosmic-stream absolute left-1/2 top-1/2 h-[2px] w-10 rounded-full origin-left -mt-[1px]"
                        style={{
                          ["--stream-angle" as string]: `${angle}deg`,
                          background: `linear-gradient(90deg, ${activeAmulet.accent}, ${activeAmulet.accentSoft}, transparent)`,
                          boxShadow: `0 0 8px ${activeAmulet.accent}`,
                          animationDelay: `${idx * 0.42}s`,
                        }}
                      />
                    ))}

                    {/* 기운 유입 수축 링 1 & 2 */}
                    <span
                      aria-hidden="true"
                      className="gyeol-energy-ring absolute inset-2 rounded-full border"
                      style={{ borderColor: activeAmulet.accent }}
                    />
                    <span
                      aria-hidden="true"
                      className="gyeol-energy-ring-delay absolute inset-2 rounded-full border"
                      style={{ borderColor: activeAmulet.accentSoft }}
                    />

                    {/* 외곽 시계방향 천체·방위 링 */}
                    <svg
                      viewBox="0 0 160 160"
                      className="gyeol-orbit-cw absolute inset-0 w-full h-full opacity-80"
                      aria-hidden="true"
                    >
                      <circle
                        cx="80"
                        cy="80"
                        r="72"
                        fill="none"
                        stroke={activeAmulet.accent}
                        strokeWidth="0.7"
                        strokeDasharray="3 5"
                        strokeOpacity="0.65"
                      />
                      <polygon points="80,4 83,10 80,14 77,10" fill={activeAmulet.accent} />
                      <polygon points="80,156 83,150 80,146 77,150" fill={activeAmulet.accent} />
                      <polygon points="4,80 10,77 14,80 10,83" fill={activeAmulet.accent} />
                      <polygon points="156,80 150,77 146,80 150,83" fill={activeAmulet.accent} />
                    </svg>

                    {/* 내곽 반시계방향 이중 링 */}
                    <svg
                      viewBox="0 0 160 160"
                      className="gyeol-orbit-ccw absolute inset-2.5 w-[calc(100%-20px)] h-[calc(100%-20px)] opacity-65"
                      aria-hidden="true"
                    >
                      <circle
                        cx="80"
                        cy="80"
                        r="62"
                        fill="none"
                        stroke={activeAmulet.accentSoft}
                        strokeWidth="0.8"
                        strokeDasharray="18 8 4 8"
                      />
                      <circle cx="80" cy="18" r="2.2" fill={activeAmulet.accent} />
                      <circle cx="80" cy="142" r="2.2" fill={activeAmulet.accent} />
                    </svg>

                    {/* 중앙 오행 인장 메달 + 기운을 품은 살아있는 한자(금속 그라데이션 SVG) */}
                    <div
                      className="relative w-24 h-24 rounded-full flex items-center justify-center transition-all duration-700 backdrop-blur-[2px]"
                      style={{
                        border: `1.5px solid ${activeAmulet.accent}`,
                        background: `radial-gradient(circle, ${activeAmulet.auraBg} 0%, rgba(9,9,11,0.58) 76%)`,
                        boxShadow: `0 0 36px ${activeAmulet.auraBg}, inset 0 0 24px ${activeAmulet.auraBg}`,
                      }}
                    >
                      <OhaengGlyph
                        element={activeAmulet.id}
                        accent={activeAmulet.accent}
                        accentSoft={activeAmulet.accentSoft}
                        className="w-[78px] h-[78px]"
                      />
                    </div>
                  </div>

                  <div
                    className="mt-2 text-[11px] font-semibold tracking-[0.14em] transition-colors duration-500"
                    style={{ color: activeAmulet.accent }}
                  >
                    {activeAmulet.keyword}
                  </div>
                </div>

                {/* 하단 다짐 문구 & 실링 태그 */}
                <div className="relative z-10 text-center">
                  <p className="text-[11px] leading-[1.55] text-white/90 mb-2 break-keep">
                    “{activeAmulet.affirmation}”
                  </p>
                  <div
                    className="font-data text-[8.5px] tracking-[0.22em] uppercase"
                    style={{ color: `${activeAmulet.accent}B3` }}
                  >
                    GYEOL · {activeAmulet.sealTag}
                  </div>
                </div>
              </div>

              {/* 현재 선택된 오행 기운 안내 캡션 */}
              <div
                className="mt-3 px-3.5 py-1.5 rounded-full border text-[11px] font-medium flex items-center gap-2 transition-colors duration-500"
                style={{
                  borderColor: activeAmulet.ring,
                  backgroundColor: `${activeAmulet.auraBg}`,
                  color: activeAmulet.accent,
                }}
              >
                <span
                  className="w-1.5 h-1.5 rounded-full animate-pulse"
                  style={{ backgroundColor: activeAmulet.accent }}
                />
                {activeAmulet.energyName}
              </div>
            </div>

            {/* 오행 버튼 5종 */}
            <div className="grid grid-cols-5 gap-1.5">
              {OHAENG_AMULET_STYLES.map((style) => {
                const isSelected = style.id === activeAmuletId;
                return (
                  <button
                    key={style.id}
                    type="button"
                    onClick={() => setActiveAmuletId(style.id)}
                    className="py-2.5 px-1 rounded-xl border text-center transition-all"
                    style={{
                      borderColor: isSelected ? style.accent : "rgba(255,255,255,0.09)",
                      backgroundColor: isSelected ? style.auraBg : "rgba(255,255,255,0.02)",
                      boxShadow: isSelected ? `0 0 18px ${style.auraBg}` : "none",
                    }}
                  >
                    <div
                      className="text-[16px] leading-none mb-1"
                      style={{
                        fontFamily: "var(--font-serif)",
                        color: isSelected ? style.accent : "#B8B2A7",
                      }}
                    >
                      {style.hanja}
                    </div>
                    <div
                      className="text-[10px] tracking-tight truncate font-medium"
                      style={{ color: isSelected ? "#F4F0E8" : "#9A9488" }}
                    >
                      {style.label.split(" · ")[0]}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. 맞춤형 5분 음성 브리핑 */}
          <div className="rounded-3xl p-5 bg-[#101014] border border-white/[0.08]">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Headphones className="w-4 h-4 text-[#C8A97E]" />
                <span className="text-[14px] font-semibold text-[#F4F0E8]">
                  2. 5분 맞춤형 음성 브리핑
                </span>
              </div>
              <span className="font-data text-[10px] text-[#B8B2A7]">MP3 · 05:00</span>
            </div>

            <div className="p-4 rounded-2xl bg-[#09090B] border border-[#C8A97E]/20">
              <div className="flex items-center gap-3 mb-3">
                <button
                  type="button"
                  onClick={() => setIsPlaying((p) => !p)}
                  aria-label={isPlaying ? "음성 미리듣기 일시정지" : "음성 미리듣기 재생"}
                  className="w-10 h-10 rounded-full bg-[#C8A97E] text-[#09090B] flex items-center justify-center shrink-0 hover:bg-[#D8BC95] transition-colors active:scale-95"
                >
                  {isPlaying ? (
                    <Pause className="w-4 h-4 fill-current" />
                  ) : (
                    <Play className="w-4 h-4 fill-current ml-0.5" />
                  )}
                </button>
                <div className="flex-1 min-w-0">
                  <div className="text-[12.5px] font-medium text-[#F4F0E8] truncate">
                    [샘플] 2027 상반기 결 핵심 전략
                  </div>
                  <div className="font-data text-[10px] text-[#9A9488] mt-0.5">
                    {elapsedLabel} / 05:00 · {isPlaying ? "재생 중" : "터치해서 미리듣기"}
                  </div>
                </div>
              </div>

              {/* 파형 시각화 */}
              <div className="flex items-end justify-between gap-[3px] h-9 mb-3 px-0.5">
                {WAVE_HEIGHTS.map((h, i) => {
                  const pct = (i / WAVE_HEIGHTS.length) * 100;
                  const played = pct <= audioProgress;
                  return (
                    <div
                      key={i}
                      className="flex-1 rounded-full transition-all duration-300"
                      style={{
                        height: `${isPlaying && played ? Math.min(100, h + 10) : h * 0.85}%`,
                        backgroundColor: played ? "#C8A97E" : "rgba(255,255,255,0.14)",
                      }}
                    />
                  );
                })}
              </div>

              <p className="text-[12px] leading-[1.6] text-[#CFC9BE] italic border-t border-white/[0.06] pt-2.5">
                {AUDIO_CAPTIONS[captionIndex]}
              </p>
            </div>
          </div>

          {/* 3. 웹북 & 셀프 인쇄 PDF / 4. 카톡 3줄 알림 */}
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-3xl p-4 bg-[#101014] border border-white/[0.08] flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-1.5 mb-2.5">
                  <FileText className="w-3.5 h-3.5 text-[#C8A97E]" />
                  <span className="text-[12.5px] font-semibold text-[#F4F0E8]">
                    3. 웹북 &amp; PDF
                  </span>
                </div>
                <div className="rounded-xl p-3 bg-gradient-to-br from-[#171410] to-[#0B0B0D] border border-[#C8A97E]/35 mb-2.5">
                  <div className="font-data text-[8.5px] tracking-[0.18em] text-[#C8A97E] mb-1">
                    DOSSIER · 2027
                  </div>
                  <div
                    className="text-[13px] leading-snug text-[#F4F0E8] mb-2"
                    style={{ fontFamily: "var(--font-serif)" }}
                  >
                    Private 결<br />리포트 &amp; 카드
                  </div>
                  <div className="h-[1px] w-8 bg-[#C8A97E]/50" />
                </div>
              </div>
              <p className="text-[11px] leading-[1.55] text-[#A8A296]">
                평생 웹북 열람 + 인쇄소 바로 출력용 고화질 A4 PDF · 포켓 결 카드
              </p>
            </div>

            <div className="rounded-3xl p-4 bg-[#101014] border border-white/[0.08] flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-1.5 mb-2.5">
                  <MessageSquare className="w-3.5 h-3.5 text-[#C8A97E]" />
                  <span className="text-[12.5px] font-semibold text-[#F4F0E8]">
                    4. 카톡 3줄 알림
                  </span>
                </div>
                <div className="rounded-xl p-3 bg-[#1A1A20] border border-white/[0.08] space-y-1.5 mb-2.5">
                  <div className="text-[9.5px] font-semibold text-[#C8A97E]">
                    이달의 결 요약
                  </div>
                  <div className="text-[10.5px] text-[#E8E2D7] leading-[1.45]">
                    · 계약은 14일 이후 유리
                    <br />· 컬러: 딥 네이비 &amp; 골드
                    <br />· 무리한 설득보다 경청
                  </div>
                </div>
              </div>
              <p className="text-[11px] leading-[1.55] text-[#A8A296]">
                바쁜 일상 속 10초 만에 확인하는 개인화 타이밍 · 액션 체크리스트
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 3 — 100% 디지털 티어 선택 & 실시간 금액 계산기 */}
        <section id="gyeol-pricing" className="px-5 py-10 border-t border-white/[0.06]">
          <div className="mb-5">
            <span className="font-data text-[10px] tracking-[0.2em] text-[#C8A97E] uppercase">
              03 · Digital Collection
            </span>
            <h2
              className="text-[22px] leading-[1.35] text-[#F4F0E8] mt-1.5"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              필요한 깊이만큼 선택하세요
            </h2>
            <p className="text-[12.5px] text-[#A8A296] mt-1">
              배송비 0원 · 모든 구성은 100% 온라인으로 안전하게 전달됩니다.
            </p>
          </div>

          {/* 5티어 선택 카드 */}
          <div className="space-y-2.5 mb-6">
            {GYEOL_DIGITAL_TIERS.map((tier) => {
              const selected = tier.id === selectedTierId;
              return (
                <button
                  key={tier.id}
                  type="button"
                  onClick={() => setSelectedTierId(tier.id)}
                  className={`w-full text-left rounded-2xl p-4 border transition-all relative ${
                    selected
                      ? "bg-[#C8A97E]/[0.08] border-[#C8A97E] shadow-[0_8px_24px_rgba(200,169,126,0.12)]"
                      : tier.highlight
                      ? "bg-[#131210] border-[#C8A97E]/40 hover:border-[#C8A97E]/70"
                      : "bg-[#101014] border-white/[0.08] hover:border-white/20"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2 mb-1.5">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-data text-[9.5px] tracking-[0.14em] text-[#A8A296]">
                          {tier.code}
                        </span>
                        {tier.badge && (
                          <span className="font-data text-[9px] font-semibold px-2 py-0.5 rounded-full bg-[#C8A97E] text-[#09090B]">
                            {tier.badge}
                          </span>
                        )}
                      </div>
                      <div className="text-[15px] font-semibold text-[#F4F0E8]">
                        {tier.name}
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="font-data text-[16px] font-semibold text-[#C8A97E]">
                        {formatKRW(tier.price)}
                      </div>
                      <div className="text-[10px] text-[#9A9488]">{tier.turnaround}</div>
                    </div>
                  </div>

                  <p className="text-[12px] text-[#B8B2A7] mb-2.5">{tier.subtitle}</p>

                  {selected && (
                    <ul className="space-y-1.5 pt-2.5 border-t border-[#C8A97E]/20">
                      {tier.includes.map((inc, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 text-[11.5px] text-[#E6E0D4]"
                        >
                          <Check className="w-3.5 h-3.5 text-[#C8A97E] shrink-0 mt-0.5" />
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </button>
              );
            })}
          </div>

          {/* 무배송 Order Bump 추가 옵션 3종 */}
          <div className="rounded-3xl p-4 bg-[#101014] border border-white/[0.08] mb-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[13px] font-semibold text-[#F4F0E8]">
                함께 담는 디지털 옵션
              </span>
              <span className="font-data text-[9.5px] text-[#C8A97E]">선택 사항</span>
            </div>

            <div className="space-y-2">
              {GYEOL_ORDER_BUMPS.map((bump) => {
                const checked = selectedBumps.includes(bump.id);
                return (
                  <button
                    key={bump.id}
                    type="button"
                    onClick={() => toggleBump(bump.id)}
                    className={`w-full text-left p-3 rounded-2xl border flex items-start gap-3 transition-all ${
                      checked
                        ? "bg-[#C8A97E]/[0.08] border-[#C8A97E]/60"
                        : "bg-white/[0.02] border-white/[0.07] hover:border-white/15"
                    }`}
                  >
                    <span
                      className={`w-4.5 h-4.5 rounded-md mt-0.5 flex items-center justify-center shrink-0 border transition-colors ${
                        checked
                          ? "bg-[#C8A97E] border-[#C8A97E] text-[#09090B]"
                          : "border-white/25"
                      }`}
                    >
                      {checked && <Check className="w-3 h-3 stroke-[3]" />}
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="text-[12.5px] font-medium text-[#F4F0E8]">
                          {bump.title}
                        </span>
                        <span className="font-data text-[9px] px-1.5 py-0.5 rounded bg-white/[0.06] text-[#B8B2A7]">
                          {bump.tag}
                        </span>
                      </div>
                      <p className="text-[11px] text-[#9A9488] mt-0.5">{bump.desc}</p>
                    </div>
                    <div className="font-data text-[12px] font-semibold text-[#C8A97E] shrink-0">
                      +{formatKRW(bump.price)}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 실시간 견적 요약 박스 */}
          <div className="rounded-2xl p-4 bg-gradient-to-r from-[#14120F] to-[#101014] border border-[#C8A97E]/30 flex items-center justify-between">
            <div>
              <div className="text-[11px] text-[#A8A296]">현재 선택 구성 예상 금액</div>
              <div className="text-[12.5px] font-medium text-[#F4F0E8] mt-0.5">
                {selectedTier.name}
                {selectedBumpLabels.length > 0 && ` + 옵션 ${selectedBumpLabels.length}개`}
              </div>
            </div>
            <div className="text-right">
              <div className="font-data text-[20px] font-semibold text-[#C8A97E]">
                {formatKRW(totalPrice)}
              </div>
              {selectedTier.id === "concierge" && (
                <div className="text-[9.5px] text-[#9A9488]">월 구독 기준</div>
              )}
            </div>
          </div>
        </section>

        {/* SECTION 4 — Zero-Leak 보안 보증 + FAQ 아코디언 */}
        <section className="px-5 py-10 border-t border-white/[0.06] space-y-6">
          <div className="rounded-3xl p-5 bg-[#0D100F] border border-[#C8A97E]/25">
            <div className="flex items-center gap-2.5 mb-2.5">
              <div className="w-8 h-8 rounded-full bg-[#C8A97E]/15 flex items-center justify-center">
                <ShieldCheck className="w-4 h-4 text-[#C8A97E]" />
              </div>
              <div>
                <div className="font-data text-[10px] tracking-[0.16em] text-[#C8A97E] uppercase">
                  Zero-Leak Guarantee
                </div>
                <div className="text-[14px] font-semibold text-[#F4F0E8]">
                  프라이버시 익명화 보증
                </div>
              </div>
            </div>
            <p className="text-[12px] leading-[1.65] text-[#B8B2A7]">
              실명·연락처·얼굴 원본은 외부 AI로 전송되지 않으며, 고객 코드(예:{" "}
              <span className="font-data text-[#E6E0D4]">GYEOL-1042</span>)로 익명화된 특성값만
              안전하게 분석됩니다.
            </p>
            <div className="flex items-center gap-1.5 mt-3 text-[11px] text-[#9A9488]">
              <Lock className="w-3 h-3 text-[#C8A97E]" />
              <span>예약 완료 시 개인 전용 비공개 코드가 즉시 발급됩니다.</span>
            </div>
          </div>

          {/* FAQ */}
          <div>
            <span className="font-data text-[10px] tracking-[0.2em] text-[#C8A97E] uppercase">
              04 · FAQ
            </span>
            <h2
              className="text-[20px] text-[#F4F0E8] mt-1 mb-3.5"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              자주 묻는 질문
            </h2>
            <div className="space-y-2">
              {GYEOL_FAQ_ITEMS.map((item, idx) => {
                const open = openFaqIdx === idx;
                return (
                  <div
                    key={idx}
                    className="rounded-2xl bg-[#101014] border border-white/[0.08] overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(open ? null : idx)}
                      className="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left"
                    >
                      <span className="text-[13px] font-medium text-[#F4F0E8] leading-snug">
                        {item.q}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#C8A97E] shrink-0 transition-transform ${
                          open ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {open && (
                      <div className="px-4 pb-4 text-[12px] leading-[1.68] text-[#B8B2A7] border-t border-white/[0.05] pt-2.5">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 미니 푸터 */}
        <footer className="px-5 pt-4 pb-10 border-t border-white/[0.06] text-center space-y-3">
          <div className="flex items-center justify-center gap-2">
            <GyeolSealSvg className="w-5 h-6" />
            <span
              className="text-[12px] tracking-[0.2em] text-[#C8A97E] italic"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              GYEOL | 결
            </span>
          </div>
          <p className="text-[10.5px] text-[#78736A]">
            사주 · 관상 · MBTI 프라이빗 디지털 아틀리에
          </p>
          <div className="flex items-center justify-center gap-4 text-[11px] text-[#8E887E]">
            <Link href="/atelier" className="hover:text-[#C8A97E] transition-colors">
              아틀리에 콘솔
            </Link>
            <span className="text-white/15">·</span>
            <Link href="/dashboard" className="hover:text-[#C8A97E] transition-colors">
              예약 관리 CRM
            </Link>
            <span className="text-white/15">·</span>
            <Link href="/persona" className="hover:text-[#C8A97E] transition-colors">
              페르소나 진단
            </Link>
          </div>
        </footer>

        {/* 하단 고정 엄지존(Thumb-Zone) 예약 바 */}
        <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[460px] z-30 px-4 py-3 bg-[#09090B]/92 backdrop-blur-xl border-t border-[#C8A97E]/20">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="text-[10px] text-[#A8A296] truncate">{selectedTier.name}</div>
              <div className="font-data text-[16px] font-semibold text-[#C8A97E] leading-tight">
                {formatKRW(totalPrice)}
                {selectedTier.id === "concierge" ? (
                  <span className="text-[10px] font-normal text-[#A8A296]"> /월</span>
                ) : null}
              </div>
            </div>
            <button
              type="button"
              onClick={openReservationModal}
              className="shrink-0 px-5 py-3 rounded-2xl bg-[#C8A97E] text-[#09090B] text-[13px] font-semibold flex items-center gap-1.5 shadow-[0_8px_20px_rgba(200,169,126,0.28)] hover:bg-[#D8BC95] transition-all active:scale-95"
            >
              프라이빗 예약 신청
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* 슬라이드업 모바일 바텀시트 예약 모달 (무배송 · 100% 디지털) */}
        {modalOpen && (
          <div
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-end justify-center"
            onClick={(e) => {
              if (e.target === e.currentTarget) setModalOpen(false);
            }}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="reservation-modal-title"
              className="w-full max-w-[460px] max-h-[90vh] overflow-y-auto rounded-t-[28px] bg-[#101014] border-t border-x border-[#C8A97E]/25 px-5 pt-4 pb-8 shadow-2xl"
            >
              <div className="w-10 h-1 rounded-full bg-white/15 mx-auto mb-4" />
              <div className="flex items-start justify-between mb-4">
                <div>
                  <span className="font-data text-[10px] tracking-[0.18em] text-[#C8A97E] uppercase">
                    Private Reservation
                  </span>
                  <h3
                    id="reservation-modal-title"
                    className="text-[19px] text-[#F4F0E8] mt-0.5"
                    style={{ fontFamily: "var(--font-serif)" }}
                  >
                    {submittedCode ? "예약이 접수되었습니다" : "디지털 결 예약 신청"}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  aria-label="닫기"
                  className="w-8 h-8 rounded-full bg-white/[0.06] flex items-center justify-center text-[#A8A296] hover:text-[#F4F0E8]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {submittedCode ? (
                <div className="py-4 text-center space-y-5">
                  <div className="w-14 h-14 rounded-full bg-[#C8A97E]/15 border border-[#C8A97E]/40 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-7 h-7 text-[#C8A97E]" />
                  </div>
                  <div>
                    <div className="font-data text-[11px] text-[#A8A296] mb-1">
                      비공개 예약 코드
                    </div>
                    <div className="font-data text-[24px] font-semibold tracking-[0.08em] text-[#C8A97E]">
                      {submittedCode}
                    </div>
                    <p className="text-[12.5px] leading-[1.65] text-[#B8B2A7] mt-3">
                      <strong className="text-[#F4F0E8]">{selectedTier.name}</strong>
                      {selectedBumpLabels.length > 0 && ` (+ ${selectedBumpLabels.join(", ")})`}
                      <br />
                      총 <span className="font-data text-[#C8A97E]">{formatKRW(totalPrice)}</span> 구성이
                      CRM 대시보드에 안전하게 접수되었습니다.
                    </p>
                  </div>

                  <div className="space-y-2 pt-2">
                    <Link
                      href="/atelier"
                      className="w-full py-3.5 rounded-2xl bg-[#C8A97E] text-[#09090B] text-[13.5px] font-semibold flex items-center justify-center gap-1.5"
                    >
                      아틀리에에서 분석 이어가기
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    <Link
                      href="/persona"
                      className="w-full py-3 rounded-2xl border border-white/[0.12] text-[#E6E0D4] text-[13px] font-medium flex items-center justify-center"
                    >
                      관상 · MBTI 사전 진단 보기
                    </Link>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3.5">
                  {/* 선택 구성 요약 */}
                  <div className="p-3 rounded-2xl bg-[#C8A97E]/[0.08] border border-[#C8A97E]/30 flex items-center justify-between text-[12px]">
                    <div className="min-w-0 pr-2">
                      <div className="font-semibold text-[#F4F0E8] truncate">
                        {selectedTier.name}
                      </div>
                      {selectedBumpLabels.length > 0 && (
                        <div className="text-[10.5px] text-[#C8A97E] truncate">
                          + {selectedBumpLabels.join(", ")}
                        </div>
                      )}
                    </div>
                    <div className="font-data text-[15px] font-semibold text-[#C8A97E] shrink-0">
                      {formatKRW(totalPrice)}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-[11px] text-[#B8B2A7] mb-1">
                        성함 또는 닉네임 *
                      </label>
                      <input
                        type="text"
                        required
                        value={applicantName}
                        onChange={(e) => setApplicantName(e.target.value)}
                        placeholder="예: 김지민"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#09090B] border border-white/[0.12] text-[13px] text-[#F4F0E8] placeholder:text-[#66615A] focus:outline-none focus:border-[#C8A97E]"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-[#B8B2A7] mb-1">
                        연락처 / 이메일 *
                      </label>
                      <input
                        type="text"
                        required
                        value={applicantPhone}
                        onChange={(e) => setApplicantPhone(e.target.value)}
                        placeholder="010-0000-0000"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#09090B] border border-white/[0.12] text-[13px] text-[#F4F0E8] placeholder:text-[#66615A] focus:outline-none focus:border-[#C8A97E]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-[11px] text-[#B8B2A7] mb-1">생년월일</label>
                      <input
                        type="date"
                        value={birthDate}
                        onChange={(e) => setBirthDate(e.target.value)}
                        className="w-full px-3 py-2.5 rounded-xl bg-[#09090B] border border-white/[0.12] text-[12.5px] text-[#F4F0E8] [color-scheme:dark] focus:outline-none focus:border-[#C8A97E]"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-[#B8B2A7] mb-1">출생 시각</label>
                      <input
                        type="time"
                        value={birthTime}
                        onChange={(e) => setBirthTime(e.target.value)}
                        className="w-full px-3 py-2.5 rounded-xl bg-[#09090B] border border-white/[0.12] text-[12.5px] text-[#F4F0E8] [color-scheme:dark] focus:outline-none focus:border-[#C8A97E]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2.5">
                    <div>
                      <label className="block text-[11px] text-[#B8B2A7] mb-1">양/음력</label>
                      <select
                        value={calendar}
                        onChange={(e) =>
                          setCalendar(e.target.value as "solar" | "lunar" | "leap")
                        }
                        className="w-full px-2.5 py-2.5 rounded-xl bg-[#09090B] border border-white/[0.12] text-[12.5px] text-[#F4F0E8] focus:outline-none focus:border-[#C8A97E]"
                      >
                        <option value="solar">양력</option>
                        <option value="lunar">음력</option>
                        <option value="leap">윤달</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[11px] text-[#B8B2A7] mb-1">성별</label>
                      <select
                        value={gender}
                        onChange={(e) => setGender(e.target.value as "female" | "male")}
                        className="w-full px-2.5 py-2.5 rounded-xl bg-[#09090B] border border-white/[0.12] text-[12.5px] text-[#F4F0E8] focus:outline-none focus:border-[#C8A97E]"
                      >
                        <option value="female">여성</option>
                        <option value="male">남성</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[11px] text-[#B8B2A7] mb-1">MBTI</label>
                      <select
                        value={mbti}
                        onChange={(e) => setMbti(e.target.value)}
                        className="w-full px-2.5 py-2.5 rounded-xl bg-[#09090B] border border-white/[0.12] text-[12.5px] text-[#F4F0E8] focus:outline-none focus:border-[#C8A97E]"
                      >
                        {MBTI_LIST.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] text-[#B8B2A7] mb-1">
                      가장 궁금한 고민 (선택)
                    </label>
                    <textarea
                      rows={2}
                      value={concern}
                      onChange={(e) => setConcern(e.target.value)}
                      placeholder="이직·창업 타이밍, 연애/결혼 궁합, 이미지 보완 등 자유롭게 남겨 주세요."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#09090B] border border-white/[0.12] text-[12.5px] text-[#F4F0E8] placeholder:text-[#66615A] focus:outline-none focus:border-[#C8A97E] resize-none"
                    />
                  </div>

                  {formError && (
                    <div className="text-[11.5px] text-rose-400 bg-rose-500/10 border border-rose-500/20 rounded-xl px-3 py-2">
                      {formError}
                    </div>
                  )}

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-2xl bg-[#C8A97E] text-[#09090B] font-semibold text-[14px] hover:bg-[#D8BC95] transition-colors active:scale-[0.99]"
                  >
                    {formatKRW(totalPrice)} 프라이빗 예약 접수하기
                  </button>

                  <p className="text-[10.5px] text-center text-[#8C867B]">
                    배송 주소 입력 없이 100% 디지털 파일·음성·웹북으로 전달됩니다.
                  </p>
                </form>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
