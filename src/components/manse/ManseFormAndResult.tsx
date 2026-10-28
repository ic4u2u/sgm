"use client";

import React, { useState, useRef, useEffect, useCallback, useMemo } from "react";
import { ArrowRight, ArrowUpRight, ClipboardCopy, Link2, RotateCcw, Sparkles } from "lucide-react";

const HOUR_BRANCHES: Array<[string, string]> = [
  ["자시", "23:30~01:29"],
  ["축시", "01:30~03:29"],
  ["인시", "03:30~05:29"],
  ["묘시", "05:30~07:29"],
  ["진시", "07:30~09:29"],
  ["사시", "09:30~11:29"],
  ["오시", "11:30~13:29"],
  ["미시", "13:30~15:29"],
  ["신시", "15:30~17:29"],
  ["유시", "17:30~19:29"],
  ["술시", "19:30~21:29"],
  ["해시", "21:30~23:29"],
];

const STEM_EL: Record<string, string> = {
  甲: "木", 乙: "木", 丙: "火", 丁: "火", 戊: "土",
  己: "土", 庚: "金", 辛: "金", 壬: "水", 癸: "水",
};

const BRANCH_EL: Record<string, string> = {
  子: "水", 丑: "土", 寅: "木", 卯: "木", 辰: "土", 巳: "火",
  午: "火", 未: "土", 申: "金", 酉: "金", 戌: "土", 亥: "水",
};

const STEM_KO: Record<string, string> = {
  甲: "갑", 乙: "을", 丙: "병", 丁: "정", 戊: "무",
  己: "기", 庚: "경", 辛: "신", 壬: "임", 癸: "계",
};

const BRANCH_KO: Record<string, string> = {
  子: "자", 丑: "축", 寅: "인", 卯: "묘", 辰: "진", 巳: "사",
  午: "오", 未: "미", 申: "신", 酉: "유", 戌: "술", 亥: "해",
};

const EL_KO: Record<string, string> = {
  木: "목", 火: "화", 土: "토", 金: "금", 水: "수",
};

const EL_COLOR: Record<string, string> = {
  木: "var(--f-wood)",
  火: "var(--f-fire)",
  土: "var(--f-earth)",
  金: "var(--f-metal)",
  水: "var(--f-water)",
};

const PILLAR_HANJA: Record<string, string> = {
  시주: "時", 일주: "日", 월주: "月", 년주: "年",
};

const norm = (v: unknown) => String(v ?? "").normalize("NFKC");
const toTable = (tab?: { data?: unknown[][] }) =>
  (tab?.data ?? []).map((row) => row.map(norm));

function getCharEl(ch: string): string | undefined {
  return STEM_EL[ch] ?? BRANCH_EL[ch];
}

function getElClass(ch: string): string {
  const el = getCharEl(ch);
  return el ? `f-el--${el}` : "";
}

function HanjaTile({ ch, i }: { ch: string; i: number }) {
  const el = getCharEl(ch);
  return (
    <span
      className={`f-tile f-serif ${getElClass(ch)} ${el ? `f-bg--${el}` : ""}`}
      style={{ "--i": i } as React.CSSProperties}
      aria-label={`${ch} ${el ? EL_KO[el] : ""}`}
    >
      {ch}
    </span>
  );
}

function TickGlyphs({ stem, branch }: { stem: string; branch: string }) {
  return (
    <span className="f-tick-glyphs f-serif" aria-label={`${stem}${branch}`}>
      <span className={getElClass(stem)}>{stem}</span>
      <span className={getElClass(branch)}>{branch}</span>
    </span>
  );
}

function ResultCard({
  title,
  note,
  label,
  i,
  children,
}: {
  title: string;
  note?: string;
  label: string;
  i: number;
  children: React.ReactNode;
}) {
  return (
    <section
      className="f-card f-sec"
      aria-label={label}
      style={{ "--i": i } as React.CSSProperties}
    >
      <div className="f-card-head">
        <h2>{title}</h2>
        {note && <small>{note}</small>}
      </div>
      <div className="f-card-body">{children}</div>
    </section>
  );
}

function withKoReading(text: string): string {
  if (!text) return "";
  const chars = [...text];
  const ko = chars.map((c) => STEM_KO[c] ?? BRANCH_KO[c] ?? EL_KO[c] ?? "").join("");
  return ko && ko.length === chars.length ? `${text}(${ko})` : text;
}

// 오늘의 일진 칩 (히어로 배지)
export function TodayGanjiChip() {
  const [today, setToday] = useState<{
    m: number;
    d: number;
    si: number;
    bi: number;
  } | null>(null);

  useEffect(() => {
    const kst = new Date(Date.now() + 32400000);
    const y = kst.getUTCFullYear();
    const m = kst.getUTCMonth() + 1;
    const d = kst.getUTCDate();
    const a = Math.floor((14 - m) / 12);
    const s = y + 4800 - a;
    const idx =
      ((d +
        Math.floor((153 * (m + 12 * a - 3) + 2) / 5) +
        365 * s +
        Math.floor(s / 4) -
        Math.floor(s / 100) +
        Math.floor(s / 400) -
        32045 +
        49) %
        60 +
        60) %
      60;
    setToday({ m, d, si: idx % 10, bi: idx % 12 });
  }, []);

  const stemEls = ["木", "木", "火", "火", "土", "土", "金", "金", "水", "水"];
  const branchEls = ["水", "土", "木", "木", "土", "火", "火", "土", "金", "金", "土", "水"];

  return (
    <span className="f-chip f-rise">
      {today ? (
        <>
          <span className="f-serif" aria-hidden="true">
            <span className={`f-el--${stemEls[today.si]}`}>
              {"甲乙丙丁戊己庚辛壬癸"[today.si]}
            </span>
            <span className={`f-el--${branchEls[today.bi]}`}>
              {"子丑寅卯辰巳午未申酉戌亥"[today.bi]}
            </span>
          </span>
          오늘 {today.m}월 {today.d}일은{" "}
          <b>
            {"갑을병정무기경신임계"[today.si]}
            {"자축인묘진사오미신유술해"[today.bi]}일
          </b>
        </>
      ) : (
        <>
          무료 · 로그인 없음 · <b>2만 건 검증</b>
        </>
      )}
    </span>
  );
}

interface RawManseResponse {
  info?: { data?: unknown[][] };
  pillar?: { data?: unknown[][] };
  shinsal?: { data?: unknown[][] };
  yinyang?: { data?: unknown[][] };
  yongsin?: { data?: unknown[][] };
  daeun?: { data?: unknown[][] };
  nyunun?: { data?: unknown[][] };
  wolun?: { data?: unknown[][] };
}

function parseRawManse(raw: RawManseResponse, hourUnknown: boolean) {
  const infoRow = toTable(raw.info)[1] ?? [];
  const pillarRows = toTable(raw.pillar);
  const shinsalRows = toTable(raw.shinsal);
  const yinyangRow = toTable(raw.yinyang)[0] ?? [];
  const yongsinList = toTable(raw.yongsin).map((r) => r[0] ?? "");
  const daeunRows = [...toTable(raw.daeun)].reverse();
  const nyununRows = [...toTable(raw.nyunun)].reverse();
  const wolunRows = [...toTable(raw.wolun)].reverse();

  const solarLine = (infoRow[1] ?? "")
    .replace(/^[^:]*:\s*/, "")
    .replace(/\s*\(보정[^)]*\)/, "");
  const lunarLine = (infoRow[2] ?? "").replace(/^[^:]*:\s*/, "");
  const corrMatch = (infoRow[1] ?? "").match(/\(보정 : ([^)]+)\)/);
  const dstSuffix = (infoRow[4] ?? "").includes("-60") ? " (서머타임 -60분 포함)" : "";
  const correction = corrMatch ? `${corrMatch[1]}${dstSuffix}` : "없음";

  const allPillars = pillarRows.map((row, idx) => {
    const stem = row[1] ?? "";
    const branch = row[2] ?? "";
    const shensha = shinsalRows[idx]?.[2] ?? "";
    const shensha2 = shinsalRows[idx]?.[3] ?? "";
    const gongmangAt = shinsalRows[idx]?.[1] ?? "";
    const hidden = [row[6], row[7], row[8]].map((cell) => {
      const [s, g] = (cell ?? "").split(" ");
      return s && s !== "-" ? { stem: s, god: g ?? "" } : { stem: "", god: "" };
    });
    return {
      stemTenGod: row[0] ?? "",
      stem,
      branch,
      branchTenGod: row[3] ?? "",
      stage: row[4] ?? "",
      napeum: row[9] ?? "",
      strength: row[10] ?? "",
      shensha,
      shensha2,
      gongmangAt,
      stemEl: STEM_EL[stem],
      branchEl: BRANCH_EL[branch],
      hidden,
      isDay: idx === 1,
      label: ["시주", "일주", "월주", "년주"][idx],
    };
  });

  const pillars = hourUnknown ? allPillars.slice(1) : allPillars;
  const columns = pillars.map((p) => p.label);

  const getCount = (prefix: string) =>
    Number((yinyangRow.find((item) => item.startsWith(prefix)) ?? "").split(":")[1]?.trim() ?? 0);

  const hourPillar = allPillars[0];
  const elements = (["木", "火", "土", "金", "水"] as const).map((el) => ({
    el,
    count:
      getCount(el) -
      (hourUnknown && hourPillar
        ? Number(hourPillar.stemEl === el) + Number(hourPillar.branchEl === el)
        : 0),
  }));

  const tenGods: Record<"비겁" | "식상" | "재성" | "관성" | "인성", number> = {
    비겁: getCount("비겁"),
    식상: getCount("식상"),
    재성: getCount("재성"),
    관성: getCount("관성"),
    인성: getCount("인성"),
  };

  const godGroup: Record<string, keyof typeof tenGods> = {
    비견: "비겁", 겁재: "비겁",
    식신: "식상", 상관: "식상",
    편재: "재성", 정재: "재성",
    편관: "관성", 정관: "관성",
    편인: "인성", 정인: "인성",
  };

  if (hourUnknown && hourPillar) {
    for (const tg of [hourPillar.stemTenGod, hourPillar.branchTenGod]) {
      const grp = godGroup[tg];
      if (grp) tenGods[grp] = Math.max(0, tenGods[grp] - 1);
    }
  }

  const yangChars = "甲丙戊庚壬子寅辰午申戌";
  const hourYangCount =
    hourUnknown && hourPillar
      ? Number(Boolean(hourPillar.stem && yangChars.includes(hourPillar.stem))) +
        Number(Boolean(hourPillar.branch && yangChars.includes(hourPillar.branch)))
      : 0;

  const gmHeader = shinsalRows[0]?.[0] ?? "";
  const gmMatch = gmHeader.match(/\[年\](\S+) \[日\](\S+)/);
  const tianyi = (gmHeader.match(/天乙貴人:(\S+?),/) ?? [])[1] ?? "";

  const nowDate = new Date();
  const birthYear = Number((solarLine.match(/(\d{4})년/) ?? [])[1] ?? 0);
  const ageNow = birthYear ? nowDate.getFullYear() - birthYear + 1 : 0;

  const daeun = daeunRows.map((row) => ({
    age: Number(row[0]),
    stemTenGod: row[1] ?? "",
    stem: row[2] ?? "",
    branch: row[3] ?? "",
    branchTenGod: row[4] ?? "",
    stage: row[5] ?? "",
    now: false,
    past: false,
  }));

  let currentDaeunIdx = -1;
  daeun.forEach((d, idx) => {
    if (d.age <= ageNow) currentDaeunIdx = idx;
  });
  if (currentDaeunIdx >= 0) daeun[currentDaeunIdx].now = true;
  daeun.forEach((d, idx) => {
    d.past = idx < currentDaeunIdx;
  });

  const thisYear = nowDate.getFullYear();
  const thisMonth = nowDate.getMonth() + 1;

  const nyunun = nyununRows.map((row) => ({
    year: row[0] ?? "",
    age: (row[1] ?? "").replace(/\s/g, ""),
    stemTenGod: row[2] ?? "",
    stem: row[3] ?? "",
    branch: row[4] ?? "",
    branchTenGod: row[5] ?? "",
    stage: row[6] ?? "",
    extra: [row[11], row[13], row[14]].filter((x) => x && x !== "-").join(" · "),
    now: Number(row[0]) === thisYear,
  }));

  const wolun = wolunRows.map((row) => {
    const mStr = (row[0] ?? "").replace("월", "");
    return {
      month: mStr,
      stemTenGod: row[1] ?? "",
      stem: row[2] ?? "",
      branch: row[3] ?? "",
      branchTenGod: row[4] ?? "",
      stage: row[5] ?? "",
      now: Number(mStr) === thisMonth,
    };
  });

  const shinsal = ["시주", "일주", "월주", "년주"]
    .map((label, idx) => ({
      label,
      items: (shinsalRows[idx] ?? []).slice(4, 12).filter((x) => x && x !== "-"),
    }))
    .filter((item) => !(hourUnknown && item.label === "시주"));

  const genderCode = (infoRow[0] ?? "").match(/\[(女|男)\]/)?.[1];
  const ganjiIndex = (st: string, br: string) => {
    const si = "甲乙丙丁戊己庚辛壬癸".indexOf(st);
    const bi = "子丑寅卯辰巳午未申酉戌亥".indexOf(br);
    return si < 0 || bi < 0 ? -1 : (((6 * si - 5 * bi) % 60) + 60) % 60;
  };
  const monthGanjiIdx = ganjiIndex(allPillars[2]?.stem ?? "", allPillars[2]?.branch ?? "");
  const firstDaeunIdx = daeun[0] ? ganjiIndex(daeun[0].stem, daeun[0].branch) : -1;
  const daeunDir =
    monthGanjiIdx < 0 || firstDaeunIdx < 0
      ? ""
      : (firstDaeunIdx - monthGanjiIdx + 60) % 60 === 1
      ? "순행"
      : (monthGanjiIdx - firstDaeunIdx + 60) % 60 === 1
      ? "역행"
      : "";

  return {
    gender: genderCode === "女" ? "여성" : genderCode === "男" ? "남성" : "",
    daeunDir,
    solarLine,
    lunarLine,
    correction,
    pillars,
    elements,
    tenGods,
    yin: getCount("陰") - (hourUnknown ? 2 - hourYangCount : 0),
    yang: getCount("陽") - hourYangCount,
    totalChars: hourUnknown ? 6 : 8,
    hourUnknown,
    columns,
    strength: allPillars[0]?.strength ?? "",
    dukryung: allPillars[2]?.strength ?? "",
    dukji: allPillars[1]?.strength ?? "",
    dukse: allPillars[3]?.strength ?? "",
    yongsin: yongsinList,
    gongmangYear: gmMatch?.[1] ?? "",
    gongmangDay: gmMatch?.[2] ?? "",
    tianyi,
    ageNow,
    daeun,
    daeunStartAge: daeun[0]?.age ?? 0,
    nyunun,
    wolun,
    wolunYear: thisYear,
    thisYear,
    thisMonth,
    shinsal,
  };
}

function buildGptPromptText(parsed: ReturnType<typeof parseRawManse>): string {
  const lines: string[] = [];
  const revPillars = [...parsed.pillars].reverse();
  const dayPillar = parsed.pillars.find((p) => p.isDay);
  const getShinsalFor = (label: string) =>
    parsed.shinsal.find((s) => s.label === label)?.items ?? [];

  lines.push("[사주연구소 만세력 · Google Gemini 최신버전(Gemini 3) 심층 풀이 프롬프트]");
  lines.push(
    "당신은 30년 경력의 정통 명리학 대가이자 사주연구소 수석 상담가입니다. 아래 값은 정밀 만세력으로 이미 계산한 결과입니다. 간지·십성·대운을 다시 계산하지 말고 이 값을 그대로 기준으로 삼아, ① 타고난 일주 기질 ② 오행·용신 개운법 ③ 재물운·직업 적성 ④ 연애·배우자운 ⑤ 올해 세운 및 대운 흐름을 깊이 있게 풀이해 주세요."
  );
  lines.push("");
  lines.push("■ 기본 정보");
  lines.push(`- 성별: ${parsed.gender || "알 수 없음"}`);

  const solarClean = parsed.hourUnknown
    ? parsed.solarLine.replace(/\s+(\d{1,2}:\d{2}|\S時)$/, "")
    : parsed.solarLine;
  const lunarClean = parsed.lunarLine.replace(/\s*\(([^)]+)\)$/, ", $1");
  lines.push(`- 생일: 양력 ${solarClean} (음력 ${lunarClean})`);

  if (parsed.hourUnknown) {
    lines.push(
      "- 태어난 시간: 모름 → 시주는 빼고 년·월·일주 여섯 글자만 씀. 신강약·용신·대운 시작 나이는 낮 12시 기준 참고값"
    );
  } else {
    lines.push(
      `- 시간 보정: ${parsed.correction.replace(/\s*\(([^)]+)\)$/, ", $1")} (시주는 보정한 시각 기준)`
    );
  }
  lines.push(
    `- 나이: ${parsed.thisYear}년 기준 ${parsed.ageNow}세 (세는 나이. 아래 대운·세운의 나이도 모두 세는 나이)`
  );
  if (dayPillar) {
    lines.push(
      `- 일간(나): ${dayPillar.stem} ${STEM_KO[dayPillar.stem] ?? ""}${EL_KO[STEM_EL[dayPillar.stem]] ?? ""} (${
        "甲丙戊庚壬".includes(dayPillar.stem) ? "양" : "음"
      }의 ${EL_KO[STEM_EL[dayPillar.stem]] ?? ""})`
    );
  }
  lines.push("");
  lines.push(`■ 사주 원국 (${revPillars.map((p) => p.label).join(" → ")})`);

  for (const p of revPillars) {
    const parts = [
      `천간 ${p.stem} ${p.isDay ? "일간(나)" : p.stemTenGod}`,
      `지지 ${p.branch} ${p.branchTenGod}`,
      `지장간 ${p.hidden
        .filter((h) => h.stem)
        .map((h) => `${h.stem} ${h.god}`)
        .join("·")}`,
      `십이운성 ${p.stage}`,
      `납음 ${p.napeum}`,
    ];
    const sh12 = [
      p.shensha && `${p.shensha}(년지 기준)`,
      p.shensha2 && `${p.shensha2}(일지 기준)`,
    ].filter(Boolean);
    if (sh12.length) parts.push(`12신살 ${sh12.join("·")}`);
    if (p.gongmangAt) {
      parts.push(p.gongmangAt.includes("年") ? "년주 기준 공망에 해당" : "일주 기준 공망에 해당");
    }
    const extraSh = getShinsalFor(p.label);
    if (extraSh.length) parts.push(`신살 ${extraSh.join("·")}`);
    lines.push(`- ${p.label} ${withKoReading(p.stem + p.branch)}: ${parts.join(" / ")}`);
  }

  lines.push("");
  lines.push("■ 오행·십성 분포");
  lines.push(
    `- 오행(${parsed.totalChars}글자): ` +
      parsed.elements.map((e) => `${EL_KO[e.el]}(${e.el}) ${e.count}`).join(", ")
  );
  lines.push(`- 음양: 음 ${parsed.yin}, 양 ${parsed.yang}`);
  lines.push(
    `- 십성(일간 제외 ${parsed.totalChars - 1}글자): 비겁 ${parsed.tenGods.비겁}, 식상 ${parsed.tenGods.식상}, 재성 ${parsed.tenGods.재성}, 관성 ${parsed.tenGods.관성}, 인성 ${parsed.tenGods.인성}`
  );
  lines.push(
    `- 신강약: ${parsed.strength} (월지 ${parsed.dukryung}, 일지 ${parsed.dukji}, 세력 ${parsed.dukse})${
      parsed.hourUnknown ? " ※ 시간 모름, 낮 12시 기준 참고" : ""
    }`
  );
  lines.push(
    `- 용신 ${withKoReading(parsed.yongsin[0])} / 희신 ${withKoReading(
      parsed.yongsin[1]
    )} / 기신 ${withKoReading(parsed.yongsin[2])} / 구신 ${withKoReading(
      parsed.yongsin[3]
    )} / 한신 ${withKoReading(parsed.yongsin[4])}`
  );
  lines.push(
    `- 공망: 일주 기준 ${withKoReading(parsed.gongmangDay)}, 년주 기준 ${withKoReading(
      parsed.gongmangYear
    )}`
  );
  lines.push(`- 천을귀인(일간 기준): ${withKoReading(parsed.tianyi)}`);
  lines.push("");
  lines.push(
    `■ 대운 (${parsed.daeunDir ? `${parsed.daeunDir}, ` : ""}${parsed.daeunStartAge}세부터 10년마다 바뀜)`
  );
  for (const d of parsed.daeun) {
    lines.push(
      `- ${d.age}~${d.age + 9}세 ${withKoReading(d.stem + d.branch)}: 천간 ${d.stemTenGod}, 지지 ${
        d.branchTenGod
      }, 십이운성 ${d.stage}${d.now ? "  ← 지금 대운" : ""}`
    );
  }
  lines.push("");
  lines.push("■ 세운 (해마다)");
  for (const ny of parsed.nyunun) {
    lines.push(
      `- ${ny.year}년(${ny.age}) ${withKoReading(ny.stem + ny.branch)}${
        ny.now ? " ← 올해" : ""
      }: 천간 ${ny.stemTenGod}, 지지 ${ny.branchTenGod}, 십이운성 ${ny.stage}${
        ny.extra ? `, 신살 ${ny.extra.split(" · ").join("·")}` : ""
      }`
    );
  }
  lines.push("");
  lines.push(`■ ${parsed.wolunYear}년 월운 (양력 달 기준, 달이 바뀌는 날은 절기)`);
  for (const w of parsed.wolun) {
    lines.push(
      `- ${w.month}월 ${withKoReading(w.stem + w.branch)}: 천간 ${w.stemTenGod}, 지지 ${
        w.branchTenGod
      }, 십이운성 ${w.stage}${w.now ? "  ← 이번 달" : ""}`
    );
  }
  lines.push("");
  lines.push(
    "※ 기준: 절기·음력은 국내 철학관에서 널리 쓰는 만세력 기준, 경도 보정 -30분, 밤 11시 이후 출생은 다음 날 일주, 나이는 세는 나이."
  );
  return lines.join("\n");
}

export default function ManseFormAndResult({
  resultsUrl = "https://cafe.naver.com/f-e/cafes/29915685/menus/154",
  enrollUrl = "https://dhacle.com/curriculum/229",
}: {
  resultsUrl?: string;
  enrollUrl?: string;
}) {
  const [gender, setGender] = useState<"female" | "male">("female");
  const [calendar, setCalendar] = useState<"solar" | "lunar" | "leap_lunar">("solar");
  const [year, setYear] = useState("");
  const [month, setMonth] = useState("");
  const [day, setDay] = useState("");
  const [timeMode, setTimeMode] = useState<"exact" | "branch" | "unknown">("exact");
  const [hour, setHour] = useState("");
  const [minute, setMinute] = useState("");
  const [hourBranch, setHourBranch] = useState("");
  const [website, setWebsite] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [rawResult, setRawResult] = useState<RawManseResponse | null>(null);
  const [resultKey, setResultKey] = useState(0);
  const [shareCopied, setShareCopied] = useState(false);
  const [shareFallbackUrl, setShareFallbackUrl] = useState<string | null>(null);
  const [isHourUnknown, setIsHourUnknown] = useState(false);
  const [gptCopied, setGptCopied] = useState(false);
  const [gptFallbackText, setGptFallbackText] = useState<string | null>(null);
  const [geminiModel, setGeminiModel] = useState<"gemini-3-flash-preview" | "gemini-3-pro-preview">("gemini-3-flash-preview");
  const [geminiLoading, setGeminiLoading] = useState(false);
  const [geminiResult, setGeminiResult] = useState<{
    modelUsed: string;
    isLiveApi: boolean;
    headline: string;
    summary: string;
    luckyKeywords: string[];
    sections: Array<{ title: string; badge: string; content: string }>;
  } | null>(null);

  const resultRef = useRef<HTMLDivElement | null>(null);
  const formRef = useRef<HTMLFormElement | null>(null);
  const rulerRefs = useRef<Array<HTMLDivElement | null>>([]);
  const initializedRef = useRef(false);

  const runCompute = useCallback(
    async (payload: {
      birthDate: string;
      calendar: "solar" | "lunar" | "leap_lunar";
      gender: "female" | "male";
      time?: string;
      hourBranch?: string;
    }) => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch("/api/manse/compute", {
          method: "POST",
          referrerPolicy: "strict-origin",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...payload,
            website,
            page: "manse",
          }),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          throw new Error(data.error || "만세력을 계산하지 못했습니다.");
        }
        setRawResult(data.raw);
        setResultKey((k) => k + 1);
        setIsHourUnknown(!payload.time && !payload.hourBranch);

        const params = new URLSearchParams({
          d: payload.birthDate,
          c: payload.calendar,
          g: payload.gender,
        });
        if (payload.time) params.set("t", payload.time);
        else if (payload.hourBranch) params.set("h", payload.hourBranch);

        window.history.replaceState(null, "", `${window.location.pathname}?${params.toString()}`);
        requestAnimationFrame(() => {
          resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
        });
      } catch (err) {
        setError(err instanceof Error ? err.message : "만세력을 계산하지 못했습니다.");
        setRawResult(null);
      } finally {
        setLoading(false);
      }
    },
    [website]
  );

  // URL 쿼리 파라미터로 진입 시 자동 조회 (?d=1990-07-15&c=solar&g=female&t=20:30)
  useEffect(() => {
    if (initializedRef.current) return;
    initializedRef.current = true;
    const params = new URLSearchParams(window.location.search);
    const d = params.get("d");
    if (!d || !/^\d{4}-\d{2}-\d{2}$/.test(d)) return;

    const cRaw = params.get("c") || "";
    const c: "solar" | "lunar" | "leap_lunar" = ["solar", "lunar", "leap_lunar"].includes(cRaw)
      ? (cRaw as "solar" | "lunar" | "leap_lunar")
      : "solar";
    const g: "female" | "male" = params.get("g") === "male" ? "male" : "female";
    const t = params.get("t") || "";
    const h = params.get("h") || "";

    setYear(d.slice(0, 4));
    setMonth(String(Number(d.slice(5, 7))));
    setDay(String(Number(d.slice(8, 10))));
    setCalendar(c);
    setGender(g);

    if (/^\d{2}:\d{2}$/.test(t)) {
      setTimeMode("exact");
      setHour(t.slice(0, 2));
      setMinute(t.slice(3, 5));
    } else if (h) {
      setTimeMode("branch");
      setHourBranch(h);
    } else {
      setTimeMode("unknown");
    }

    runCompute({
      birthDate: d,
      calendar: c,
      gender: g,
      time: /^\d{2}:\d{2}$/.test(t) ? t : undefined,
      hourBranch: h || undefined,
    });
  }, [runCompute]);

  const parsed = useMemo(
    () => (rawResult ? parseRawManse(rawResult, isHourUnknown) : null),
    [rawResult, isHourUnknown]
  );

  // 대운·세운·월운 스크롤을 현재 시점(f-tick--now) 중앙으로 이동
  useEffect(() => {
    for (const el of rulerRefs.current) {
      const nowTick = el?.querySelector(".f-tick--now") as HTMLElement | null;
      if (el && nowTick) {
        el.scrollLeft = Math.max(
          0,
          nowTick.offsetLeft - el.clientWidth / 2 + nowTick.offsetWidth / 2
        );
      }
    }
  }, [parsed]);

  const handleShareUrl = async () => {
    const url = new URL(window.location.href);
    url.searchParams.set("utm_source", "share");
    url.searchParams.set("utm_medium", "result");
    const urlStr = url.toString();

    if (
      typeof window.matchMedia === "function" &&
      window.matchMedia("(pointer: coarse)").matches &&
      typeof navigator.share === "function"
    ) {
      try {
        await navigator.share({ title: "사주연구소 만세력", url: urlStr });
        return;
      } catch {
        // 취소 시 클립보드 복사로 폴백
      }
    }
    try {
      await navigator.clipboard.writeText(urlStr);
      setShareCopied(true);
      setTimeout(() => setShareCopied(false), 1600);
    } catch {
      setShareFallbackUrl(urlStr);
    }
  };

  const handleCopyGpt = async () => {
    if (!parsed) return;
    const text = buildGptPromptText(parsed);
    try {
      await navigator.clipboard.writeText(text);
      setGptCopied(true);
      setTimeout(() => setGptCopied(false), 1600);
    } catch {
      setGptFallbackText(text);
    }
  };

  const handleRunGeminiInterpret = async () => {
    if (!rawResult) return;
    setGeminiLoading(true);
    try {
      const savedKey =
        typeof window !== "undefined" ? localStorage.getItem("sajulab_gemini_api_key") || "" : "";
      const res = await fetch("/api/ai/interpret", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "내담자",
          birthDate: `${year}-${String(Number(month)).padStart(2, "0")}-${String(Number(day)).padStart(2, "0")}`,
          birthTime: timeMode === "exact" && hour ? `${String(Number(hour)).padStart(2, "0")}:${String(Number(minute || 0)).padStart(2, "0")}` : null,
          calendar,
          gender,
          raw: rawResult,
          model: geminiModel,
          apiKey: savedKey || undefined,
        }),
      });
      const data = await res.json();
      if (data && data.sections) {
        setGeminiResult(data);
      }
    } catch (err) {
      console.error("Gemini 풀이 오류:", err);
    } finally {
      setGeminiLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const yNum = Number(year);
    const mNum = Number(month);
    const dNum = Number(day);

    if (!yNum || yNum < 1900 || yNum > 2050) {
      setError("태어난 해는 1900년부터 2050년 사이로 적어 주세요.");
      return;
    }
    if (!mNum || mNum < 1 || mNum > 12) {
      setError("월은 1부터 12 사이로 적어 주세요.");
      return;
    }
    if (!dNum || dNum < 1 || dNum > 31) {
      setError("일은 1부터 31 사이로 적어 주세요.");
      return;
    }

    let timeParam: string | undefined;
    let branchParam: string | undefined;

    if (timeMode === "exact") {
      const hNum = Number(hour);
      const minNum = minute === "" ? 0 : Number(minute);
      if (hour === "" || Number.isNaN(hNum) || hNum < 0 || hNum > 23) {
        setError('태어난 시를 0부터 23 사이로 적어 주세요. 모르면 "몰라요"를 고르세요.');
        return;
      }
      if (Number.isNaN(minNum) || minNum < 0 || minNum > 59) {
        setError("분은 0부터 59 사이로 적어 주세요.");
        return;
      }
      timeParam = `${String(hNum).padStart(2, "0")}:${String(minNum).padStart(2, "0")}`;
    } else if (timeMode === "branch") {
      if (!hourBranch) {
        setError("태어난 시진을 하나 골라 주세요.");
        return;
      }
      branchParam = hourBranch;
    }

    runCompute({
      birthDate: `${yNum}-${String(mNum).padStart(2, "0")}-${String(dNum).padStart(2, "0")}`,
      calendar,
      gender,
      time: timeParam,
      hourBranch: branchParam,
    });
  };

  return (
    <>
      <form
        className="f-card f-form f-rise"
        style={{ "--d": "200ms" } as React.CSSProperties}
        onSubmit={handleSubmit}
        noValidate
        ref={formRef}
        id="form"
        aria-label="생년월일 입력"
      >
        <div className="f-form-top">
          <div>
            <span className="f-label">성별</span>
            <div className="f-seg" role="group" aria-label="성별">
              <button
                type="button"
                aria-pressed={gender === "female"}
                onClick={() => setGender("female")}
              >
                여성
              </button>
              <button
                type="button"
                aria-pressed={gender === "male"}
                onClick={() => setGender("male")}
              >
                남성
              </button>
            </div>
          </div>
          <div>
            <span className="f-label">달력</span>
            <div className="f-seg" role="group" aria-label="양력 음력">
              <button
                type="button"
                aria-pressed={calendar === "solar"}
                onClick={() => setCalendar("solar")}
              >
                양력
              </button>
              <button
                type="button"
                aria-pressed={calendar === "lunar"}
                onClick={() => setCalendar("lunar")}
              >
                음력
              </button>
              <button
                type="button"
                aria-pressed={calendar === "leap_lunar"}
                onClick={() => setCalendar("leap_lunar")}
              >
                음력 윤달
              </button>
            </div>
          </div>
        </div>

        <div className="f-fields">
          <label className="f-field">
            <span>태어난 해</span>
            <input
              inputMode="numeric"
              pattern="[0-9]*"
              maxLength={4}
              placeholder="1990"
              value={year}
              onChange={(e) => setYear(e.target.value.replace(/\D/g, ""))}
            />
          </label>
          <label className="f-field">
            <span>월</span>
            <input
              inputMode="numeric"
              pattern="[0-9]*"
              maxLength={2}
              placeholder="7"
              value={month}
              onChange={(e) => setMonth(e.target.value.replace(/\D/g, ""))}
            />
          </label>
          <label className="f-field">
            <span>일</span>
            <input
              inputMode="numeric"
              pattern="[0-9]*"
              maxLength={2}
              placeholder="15"
              value={day}
              onChange={(e) => setDay(e.target.value.replace(/\D/g, ""))}
            />
          </label>
          <div className="f-field f-field--time">
            <div className="f-time-mode" role="group" aria-label="태어난 시간 입력 방식">
              <span className="f-label" style={{ marginBottom: 0 }}>
                태어난 시간
              </span>
              <button
                type="button"
                aria-pressed={timeMode === "exact"}
                onClick={() => setTimeMode("exact")}
              >
                시간
              </button>
              <button
                type="button"
                aria-pressed={timeMode === "branch"}
                onClick={() => setTimeMode("branch")}
              >
                시진
              </button>
              <button
                type="button"
                aria-pressed={timeMode === "unknown"}
                onClick={() => setTimeMode("unknown")}
              >
                몰라요
              </button>
            </div>

            {timeMode === "exact" && (
              <div className="f-time-exact">
                <input
                  inputMode="numeric"
                  pattern="[0-9]*"
                  maxLength={2}
                  placeholder="20"
                  aria-label="시 (0부터 23)"
                  value={hour}
                  onChange={(e) => setHour(e.target.value.replace(/\D/g, ""))}
                />
                <i aria-hidden="true">:</i>
                <input
                  inputMode="numeric"
                  pattern="[0-9]*"
                  maxLength={2}
                  placeholder="30"
                  aria-label="분"
                  value={minute}
                  onChange={(e) => setMinute(e.target.value.replace(/\D/g, ""))}
                />
              </div>
            )}

            {timeMode === "branch" && (
              <div className="f-time-static">
                {hourBranch
                  ? `${hourBranch} (${HOUR_BRANCHES.find((b) => b[0] === hourBranch)?.[1] ?? ""})`
                  : "아래에서 시진을 고르세요"}
              </div>
            )}

            {timeMode === "unknown" && (
              <div className="f-time-static">시주를 빼고 여섯 글자로 봅니다</div>
            )}
          </div>
        </div>

        {timeMode === "exact" && (
          <p className="f-hint">24시간으로 적어 주세요. 저녁 8시 30분이면 20 : 30 입니다.</p>
        )}

        {timeMode === "branch" && (
          <div className="f-chips" role="group" aria-label="시진">
            {HOUR_BRANCHES.map(([bName, bRange]) => (
              <button
                key={bName}
                type="button"
                className="f-chip-btn"
                aria-pressed={hourBranch === bName}
                onClick={() => setHourBranch(bName)}
              >
                {bName}
                <small>{bRange}</small>
              </button>
            ))}
          </div>
        )}

        {timeMode === "unknown" && (
          <p className="f-hint">
            년주·월주·일주는 시간과 상관없이 정확합니다. 신강약·용신은 낮 12시 기준 참고값입니다.
          </p>
        )}

        <div className="f-hp" aria-hidden="true">
          <label htmlFor="manse-website">웹사이트</label>
          <input
            id="manse-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </div>

        {error && (
          <p className="f-error" role="alert">
            {error}
          </p>
        )}

        <div className="f-submit">
          <button type="submit" className="f-cta" disabled={loading}>
            <span className="f-btn-ico" aria-hidden="true">
              <ArrowRight />
            </span>
            {loading ? "계산하는 중" : "만세력 보기"}
          </button>
          <small>이름·전화번호 없이 바로 조회. 입력한 생년월일은 저장하지 않습니다.</small>
        </div>
      </form>

      {parsed && (
        <div className="f-result" ref={resultRef} key={resultKey}>
          <ResultCard
            title="조회 결과"
            note={parsed.hourUnknown ? "태어난 시간 모름" : undefined}
            label="조회 결과"
            i={0}
          >
            <div className="f-summary">
              <dl className="f-birth">
                <div>
                  <dt>양력</dt>
                  <dd>{parsed.solarLine}</dd>
                </div>
                <div>
                  <dt>음력</dt>
                  <dd>{parsed.lunarLine}</dd>
                </div>
                <div>
                  <dt>시간 보정</dt>
                  <dd>{parsed.correction}</dd>
                </div>
              </dl>
              <div className="f-actions">
                <button
                  type="button"
                  className="f-btn f-btn--ink f-btn--sm"
                  onClick={handleRunGeminiInterpret}
                  disabled={geminiLoading}
                  data-cta="tool_gemini_ai"
                >
                  <Sparkles aria-hidden="true" />
                  {geminiLoading ? "Gemini 3 분석 중..." : "Gemini AI 실시간 총평"}
                </button>
                <button
                  type="button"
                  className="f-btn f-btn--ghost f-btn--sm"
                  onClick={handleCopyGpt}
                  data-cta="tool_copy_gemini"
                >
                  <ClipboardCopy aria-hidden="true" />
                  {gptCopied ? "복사했어요" : "Gemini용 프롬프트 복사"}
                </button>
                <button
                  type="button"
                  className="f-btn f-btn--ghost f-btn--sm"
                  onClick={handleShareUrl}
                  data-cta="tool_share"
                >
                  <Link2 aria-hidden="true" />
                  {shareCopied ? "복사했어요" : "결과 링크 복사"}
                </button>
                <button
                  type="button"
                  className="f-btn f-btn--ghost f-btn--sm"
                  onClick={() =>
                    formRef.current?.scrollIntoView({ behavior: "smooth", block: "center" })
                  }
                >
                  <RotateCcw aria-hidden="true" />
                  다시 입력
                </button>
              </div>
            </div>

            {geminiResult && (
              <div
                style={{
                  marginTop: "18px",
                  padding: "20px",
                  borderRadius: "14px",
                  background: "var(--f-bg-sub, #faf8f4)",
                  border: "1px solid var(--f-line, #e6e1d6)",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "8px",
                    marginBottom: "12px",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "4px",
                        padding: "4px 10px",
                        borderRadius: "999px",
                        background: "#1c1917",
                        color: "#fff",
                        fontSize: "12px",
                        fontWeight: 600,
                      }}
                    >
                      ✨ Google {geminiResult.modelUsed}
                    </span>
                    <select
                      value={geminiModel}
                      onChange={(e) =>
                        setGeminiModel(
                          e.target.value as "gemini-3-flash-preview" | "gemini-3-pro-preview"
                        )
                      }
                      style={{
                        fontSize: "12px",
                        padding: "4px 8px",
                        borderRadius: "6px",
                        border: "1px solid #d6d0c4",
                        background: "#fff",
                      }}
                    >
                      <option value="gemini-3-flash-preview">Gemini 3 Flash (초고속)</option>
                      <option value="gemini-3-pro-preview">Gemini 3 Pro (심층추론)</option>
                    </select>
                  </div>
                  <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                    {geminiResult.luckyKeywords.map((kw, idx) => (
                      <span
                        key={idx}
                        style={{
                          fontSize: "12px",
                          padding: "3px 9px",
                          borderRadius: "999px",
                          background: "#ede8dd",
                          color: "#44403c",
                          fontWeight: 500,
                        }}
                      >
                        #{kw}
                      </span>
                    ))}
                  </div>
                </div>
                <h3 style={{ fontSize: "17px", fontWeight: 700, marginBottom: "6px" }}>
                  {geminiResult.headline}
                </h3>
                <p
                  style={{
                    fontSize: "14px",
                    lineHeight: 1.65,
                    color: "#44403c",
                    marginBottom: "16px",
                  }}
                >
                  {geminiResult.summary}
                </p>
                <div style={{ display: "grid", gap: "12px" }}>
                  {geminiResult.sections.map((sec, idx) => (
                    <div
                      key={idx}
                      style={{
                        padding: "14px 16px",
                        borderRadius: "10px",
                        background: "#ffffff",
                        border: "1px solid #ebe6dc",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "8px",
                          marginBottom: "6px",
                        }}
                      >
                        <span
                          style={{
                            fontSize: "11px",
                            fontWeight: 700,
                            padding: "2px 8px",
                            borderRadius: "4px",
                            background: "#f5f2eb",
                            color: "#57534e",
                          }}
                        >
                          {sec.badge}
                        </span>
                        <strong style={{ fontSize: "14px" }}>{sec.title}</strong>
                      </div>
                      <p style={{ fontSize: "13.5px", lineHeight: 1.7, color: "#292524", margin: 0 }}>
                        {sec.content}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {gptFallbackText && (
              <div className="f-share">
                <textarea
                  readOnly
                  value={gptFallbackText}
                  rows={6}
                  aria-label="만세력 텍스트"
                  onFocus={(e) => e.currentTarget.select()}
                />
                <small>자동 복사가 막혀 있습니다. 글을 길게 눌러 전체 선택한 뒤 복사하세요.</small>
              </div>
            )}

            {shareFallbackUrl && (
              <div className="f-share">
                <input
                  readOnly
                  value={shareFallbackUrl}
                  aria-label="결과 링크"
                  onFocus={(e) => e.currentTarget.select()}
                />
                <small>
                  이 브라우저에서는 자동 복사가 막혀 있습니다. 주소를 길게 눌러 복사하세요.
                </small>
              </div>
            )}
          </ResultCard>

          <ResultCard
            title="사주 원국"
            note={
              parsed.hourUnknown
                ? "일주 · 월주 · 년주 (시주 제외) · 오른쪽부터 읽습니다"
                : "시주 · 일주 · 월주 · 년주 · 오른쪽부터 읽습니다"
            }
            label="사주 원국"
            i={1}
          >
            <div
              className={`f-chart ${parsed.hourUnknown ? "f-chart--3" : "f-chart--4"}`}
              role="table"
              aria-label="사주팔자 표"
            >
              <div className="f-rh" />
              {parsed.columns.map((col) => (
                <div
                  key={col}
                  className={`f-ch ${col === "일주" ? "f-ch--day" : ""}`}
                  role="columnheader"
                >
                  {col}
                  {col === "일주" && <i>나</i>}
                  <small className="f-serif">{PILLAR_HANJA[col]}</small>
                </div>
              ))}

              <div className="f-rh">십성</div>
              {parsed.pillars.map((p, idx) => (
                <div key={`ts${idx}`} className={p.isDay ? "f-cell-day" : ""}>
                  {p.isDay ? <span className="f-muted">일간</span> : p.stemTenGod}
                </div>
              ))}

              <div className="f-rh">천간</div>
              {parsed.pillars.map((p, idx) => (
                <div key={`s${idx}`} className={`f-g ${p.isDay ? "f-cell-day" : ""}`}>
                  <HanjaTile ch={p.stem} i={parsed.pillars.length - 1 - idx} />
                  <span className="f-tile-sub">
                    {STEM_KO[p.stem] ?? ""} · {p.stemEl ? EL_KO[p.stemEl] : ""}
                  </span>
                </div>
              ))}

              <div className="f-rh">지지</div>
              {parsed.pillars.map((p, idx) => (
                <div key={`b${idx}`} className={`f-g ${p.isDay ? "f-cell-day" : ""}`}>
                  <HanjaTile
                    ch={p.branch}
                    i={parsed.pillars.length - 1 - idx + parsed.pillars.length}
                  />
                  <span className="f-tile-sub">
                    {BRANCH_KO[p.branch] ?? ""} · {p.branchEl ? EL_KO[p.branchEl] : ""}
                  </span>
                </div>
              ))}

              <div className="f-rh">십성</div>
              {parsed.pillars.map((p, idx) => (
                <div key={`tb${idx}`} className={p.isDay ? "f-cell-day" : ""}>
                  {p.branchTenGod}
                </div>
              ))}

              <div className="f-rh">지장간</div>
              {parsed.pillars.map((p, idx) => (
                <div key={`h${idx}`} className={`f-hidden ${p.isDay ? "f-cell-day" : ""}`}>
                  {p.hidden.map((h, hIdx) => (
                    <span key={hIdx}>
                      {h.stem ? (
                        <b className={`f-serif ${getElClass(h.stem)}`}>{h.stem}</b>
                      ) : (
                        <span className="f-muted">·</span>
                      )}{" "}
                      {h.god}
                    </span>
                  ))}
                </div>
              ))}

              <div className="f-rh">운성</div>
              {parsed.pillars.map((p, idx) => (
                <div key={`st${idx}`} className={p.isDay ? "f-cell-day" : ""}>
                  {p.stage}
                </div>
              ))}

              <div className="f-rh">신살</div>
              {parsed.pillars.map((p, idx) => (
                <div key={`sh${idx}`} className={p.isDay ? "f-cell-day" : ""}>
                  {p.shensha || <span className="f-muted">·</span>}
                </div>
              ))}

              <div className="f-rh">납음</div>
              {parsed.pillars.map((p, idx) => (
                <div key={`np${idx}`} className={p.isDay ? "f-cell-day" : ""}>
                  {p.napeum}
                </div>
              ))}
            </div>
            <p className="f-basis">
              절기와 음력은 국내 철학관에서 널리 쓰는 기준을 그대로 따릅니다. 경도 보정 -30분, 밤
              11시 이후 출생은 다음 날 일주로 봅니다.
            </p>
          </ResultCard>

          <div className="f-two">
            <ResultCard
              title="오행 분포"
              note={parsed.hourUnknown ? "여섯 글자 기준" : "여덟 글자 기준"}
              label="오행 분포"
              i={2}
            >
              <div className="f-bars">
                {parsed.elements.map((e, idx) => (
                  <div className="f-bar" key={e.el}>
                    <span className="f-bar-name">
                      <span className={`f-serif ${getElClass(e.el)}`}>{e.el}</span>
                      <small>{EL_KO[e.el]}</small>
                    </span>
                    <span className="f-bar-track">
                      <i
                        style={
                          {
                            width: `${(e.count / parsed.totalChars) * 100}%`,
                            background: EL_COLOR[e.el],
                            "--i": idx,
                          } as React.CSSProperties
                        }
                      />
                    </span>
                    <span className="f-bar-n">{e.count}</span>
                  </div>
                ))}
              </div>
              <div className="f-bars-foot">
                <span>
                  음 <b>{parsed.yin}</b> · 양 <b>{parsed.yang}</b>
                </span>
                <span>
                  비겁 <b>{parsed.tenGods.비겁}</b> · 식상 <b>{parsed.tenGods.식상}</b> · 재성{" "}
                  <b>{parsed.tenGods.재성}</b> · 관성 <b>{parsed.tenGods.관성}</b> · 인성{" "}
                  <b>{parsed.tenGods.인성}</b>
                </span>
              </div>
            </ResultCard>

            <ResultCard
              title="신강약 · 용신"
              note={parsed.hourUnknown ? "낮 12시 기준 참고값" : undefined}
              label="신강약과 용신"
              i={3}
            >
              <dl className="f-kv">
                <div className="f-kv-row">
                  <dt>신강약</dt>
                  <dd>
                    <span className="f-badge">{parsed.strength}</span>
                    <span className="f-muted">
                      월지 {parsed.dukryung} · 일지 {parsed.dukji} · 세력 {parsed.dukse}
                    </span>
                  </dd>
                </div>
                <div className="f-kv-row">
                  <dt>용신</dt>
                  <dd className="f-tags">
                    {parsed.yongsin.map((el, idx) => (
                      <span
                        key={idx}
                        className={`f-tag ${idx === 0 ? "f-tag--strong" : ""}`}
                      >
                        {["용신", "희신", "기신", "구신", "한신"][idx]}{" "}
                        <b className={`f-serif ${idx === 0 ? "" : getElClass(el)}`}>{el}</b>
                        {el in EL_KO ? ` ${EL_KO[el]}` : ""}
                      </span>
                    ))}
                  </dd>
                </div>
                <div className="f-kv-row">
                  <dt>공망</dt>
                  <dd>
                    일주 기준 <b className="f-serif">{parsed.gongmangDay}</b>{" "}
                    <span className="f-muted">
                      · 년주 기준 <b className="f-serif">{parsed.gongmangYear}</b>
                    </span>
                  </dd>
                </div>
                <div className="f-kv-row">
                  <dt>천을귀인</dt>
                  <dd>
                    <b className="f-serif">{parsed.tianyi}</b>
                  </dd>
                </div>
              </dl>
            </ResultCard>
          </div>

          <ResultCard
            title="운의 흐름"
            note={`대운은 ${parsed.daeunStartAge}세부터 10년씩 · 현재 ${parsed.ageNow}세`}
            label="대운 세운 월운"
            i={4}
          >
            <div className="f-rulers">
              <div className="f-tier">
                <div className="f-tier-label">
                  대운<small>10년마다</small>
                </div>
                <div
                  className="f-ruler"
                  ref={(el) => {
                    rulerRefs.current[0] = el;
                  }}
                  role="list"
                  aria-label="대운"
                >
                  {parsed.daeun.map((d, idx) => (
                    <div
                      key={d.age}
                      role="listitem"
                      className={`f-tick ${
                        d.now ? "f-tick--now" : d.past ? "f-tick--past" : ""
                      }`}
                      style={{ "--i": idx } as React.CSSProperties}
                      aria-current={d.now ? "true" : undefined}
                    >
                      {d.now && <span className="f-tick-now">지금</span>}
                      <span className="f-tick-head">
                        {d.age}세<small>{d.age + 9}세까지</small>
                      </span>
                      <TickGlyphs stem={d.stem} branch={d.branch} />
                      <span className="f-tick-gods">
                        <span>{d.stemTenGod}</span>
                        <span>{d.branchTenGod}</span>
                      </span>
                      <span>{d.stage}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="f-tier">
                <div className="f-tier-label">
                  세운<small>해마다</small>
                </div>
                <div
                  className="f-ruler"
                  ref={(el) => {
                    rulerRefs.current[1] = el;
                  }}
                  role="list"
                  aria-label="세운"
                >
                  {parsed.nyunun.map((ny, idx) => (
                    <div
                      key={ny.year}
                      role="listitem"
                      className={`f-tick ${
                        ny.now
                          ? "f-tick--now"
                          : Number(ny.year) < parsed.thisYear
                          ? "f-tick--past"
                          : ""
                      }`}
                      style={{ "--i": idx } as React.CSSProperties}
                      aria-current={ny.now ? "true" : undefined}
                    >
                      {ny.now && <span className="f-tick-now">올해</span>}
                      <span className="f-tick-head">
                        {ny.year}
                        <small>{ny.age}</small>
                      </span>
                      <TickGlyphs stem={ny.stem} branch={ny.branch} />
                      <span className="f-tick-gods">
                        <span>{ny.stemTenGod}</span>
                        <span>{ny.branchTenGod}</span>
                      </span>
                      <span>{ny.stage}</span>
                      {ny.extra && <span className="f-tick-extra">{ny.extra}</span>}
                    </div>
                  ))}
                </div>
              </div>

              <div className="f-tier">
                <div className="f-tier-label">
                  월운
                  <small>{parsed.wolunYear}년 · 양력</small>
                </div>
                <div
                  className="f-ruler"
                  ref={(el) => {
                    rulerRefs.current[2] = el;
                  }}
                  role="list"
                  aria-label="월운"
                >
                  {parsed.wolun.map((w, idx) => (
                    <div
                      key={w.month}
                      role="listitem"
                      className={`f-tick f-tick--month ${
                        w.now
                          ? "f-tick--now"
                          : Number(w.month) < parsed.thisMonth
                          ? "f-tick--past"
                          : ""
                      }`}
                      style={{ "--i": idx } as React.CSSProperties}
                      aria-current={w.now ? "true" : undefined}
                    >
                      {w.now && <span className="f-tick-now">이달</span>}
                      <span className="f-tick-head">{w.month}월</span>
                      <TickGlyphs stem={w.stem} branch={w.branch} />
                      <span>{w.stemTenGod}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <p className="f-ruler-note">
              옆으로 밀어 볼 수 있습니다. 검은 칸이 지금, 흐린 칸은 지나간 운입니다.
            </p>
          </ResultCard>

          <ResultCard title="신살" note="기둥별" label="신살" i={5}>
            <dl className="f-kv">
              {parsed.shinsal.map((s) => (
                <div className="f-kv-row" key={s.label}>
                  <dt>{s.label}</dt>
                  <dd className="f-tags">
                    {s.items.length ? (
                      s.items.map((item, idx) => (
                        <span key={idx} className="f-tag">
                          {item}
                        </span>
                      ))
                    ) : (
                      <span className="f-muted">없음</span>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </ResultCard>

          <section
            className="f-card f-sec f-next"
            aria-label="다음 단계"
            style={{ "--i": 6 } as React.CSSProperties}
          >
            <div>
              <h2>만세력을 봤다면, 다음은 풀이입니다</h2>
              <p>
                이 표를 읽고 상담까지 하는 법을 디하클에서 카라반 강사가 가르칩니다. 수강생들이
                실제로 낸 성과와 후기를 먼저 보세요.
              </p>
            </div>
            <div className="f-hero-cta">
              <a
                className="f-btn f-btn--ink"
                href={resultsUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cta="next_results"
              >
                <span className="f-btn-ico" aria-hidden="true">
                  <ArrowUpRight />
                </span>
                카라반 수강생 성과 보기
              </a>
              <a
                className="f-btn f-btn--ghost"
                href={enrollUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cta="next_enroll"
              >
                수강신청
              </a>
            </div>
          </section>
        </div>
      )}
    </>
  );
}
