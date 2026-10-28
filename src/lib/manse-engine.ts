// src/lib/manse-engine.ts
// 사주연구소(sajulab.kr) 호환 정밀 만세력 계산 엔진
// 원본 /api/manse/compute 응답 스키마(raw.{info, pillar, yongsin, yinyang, shinsal, hyungchung, daeun, nyunun, wolun, wolun2}) 100% 호환

import { Solar, Lunar } from "lunar-javascript";

export type CalendarType = "solar" | "lunar" | "leap_lunar" | "leap";
export type GenderType = "male" | "female" | "M" | "F";

export interface ManseInput {
  name?: string;
  birthDate: string; // "YYYY-MM-DD" 또는 "YYYYMMDD"
  birthTime?: string | null; // "HH:mm" 또는 "HHmm" 또는 null
  time?: string; // 원본 클라이언트 호환 ("HH:mm")
  hourBranch?: string; // 원본 클라이언트 시진 호환 ("자시", "축시" 등)
  calendar?: CalendarType;
  isLeapMonth?: boolean;
  gender: GenderType;
}

// 천간 (10개)
const STEMS = ["甲", "乙", "丙", "丁", "戊", "己", "庚", "辛", "壬", "癸"] as const;
const STEMS_KO: Record<string, string> = {
  甲: "갑", 乙: "을", 丙: "병", 丁: "정", 戊: "무",
  己: "기", 庚: "경", 辛: "신", 壬: "임", 癸: "계",
};
const STEM_ELEMENT: Record<string, "木" | "火" | "土" | "金" | "水"> = {
  甲: "木", 乙: "木", 丙: "火", 丁: "火", 戊: "土",
  己: "土", 庚: "金", 辛: "金", 壬: "水", 癸: "水",
};
const STEM_YINYANG: Record<string, "陽" | "陰"> = {
  甲: "陽", 乙: "陰", 丙: "陽", 丁: "陰", 戊: "陽",
  己: "陰", 庚: "陽", 辛: "陰", 壬: "陽", 癸: "陰",
};

// 지지 (12개)
const BRANCHES = ["子", "丑", "寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥"] as const;
const BRANCHES_KO: Record<string, string> = {
  子: "자", 丑: "축", 寅: "인", 卯: "묘", 辰: "진", 巳: "사",
  午: "오", 未: "미", 申: "신", 酉: "유", 戌: "술", 亥: "해",
};
const BRANCH_ELEMENT: Record<string, "木" | "火" | "土" | "金" | "水"> = {
  寅: "木", 卯: "木", 巳: "火", 午: "火", 辰: "土",
  戌: "土", 丑: "土", 未: "土", 申: "金", 酉: "金",
  亥: "水", 子: "水",
};
const BRANCH_YINYANG: Record<string, "陽" | "陰"> = {
  子: "陽", 丑: "陰", 寅: "陽", 卯: "陰", 辰: "陽", 巳: "陰",
  午: "陽", 未: "陰", 申: "陽", 酉: "陰", 戌: "陽", 亥: "陰",
};

// 시진 -> 대표 시간 매핑 (보정 -30분 고려 시 해당 시진 정중앙)
const HOUR_BRANCH_TO_TIME: Record<string, string> = {
  자시: "00:30",
  축시: "02:30",
  인시: "04:30",
  묘시: "06:30",
  진시: "08:30",
  사시: "10:30",
  오시: "12:30",
  미시: "14:30",
  신시: "16:30",
  유시: "18:30",
  술시: "20:30",
  해시: "22:30",
};

// 지장간 (여기, 중기, 본기 - 사주연구소 표기 표준)
const JIJANGGAN_TABLE: Record<string, [string, string, string]> = {
  子: ["壬", "-", "癸"],
  丑: ["癸", "辛", "己"],
  寅: ["戊", "丙", "甲"],
  卯: ["甲", "-", "乙"],
  辰: ["乙", "癸", "戊"],
  巳: ["戊", "庚", "丙"],
  午: ["丙", "己", "丁"],
  未: ["丁", "乙", "己"],
  申: ["戊", "壬", "庚"],
  酉: ["庚", "-", "辛"],
  戌: ["辛", "丁", "戊"],
  亥: ["戊", "甲", "壬"],
};

// 본기 천간 (지지 십성 계산용)
const BRANCH_MAIN_STEM: Record<string, string> = {
  子: "癸", 丑: "己", 寅: "甲", 卯: "乙", 辰: "戊", 巳: "丙",
  午: "丁", 未: "己", 申: "庚", 酉: "辛", 戌: "戊", 亥: "壬",
};

// 12운성 순서
const TWELVE_STAGES = ["장생", "목욕", "관대", "건록", "제왕", "쇠", "병", "사", "묘", "절", "태", "양"] as const;
const STAGE_START_BRANCH: Record<string, string> = {
  甲: "亥", 丙: "寅", 戊: "寅", 庚: "巳", 壬: "申",
  乙: "午", 丁: "酉", 己: "酉", 辛: "子", 癸: "卯",
};

// 60갑자 납음오행 한글명
const NAPEUM_60: Record<string, string> = {
  甲子: "해중금", 乙丑: "해중금", 丙寅: "노중화", 丁卯: "노중화", 戊辰: "대림목", 己巳: "대림목",
  庚午: "노방토", 辛未: "노방토", 壬申: "검봉금", 癸酉: "검봉금", 甲戌: "산두화", 乙亥: "산두화",
  丙子: "간하수", 丁丑: "간하수", 戊寅: "성두토", 己卯: "성두토", 庚辰: "백납금", 辛巳: "백납금",
  壬午: "양류목", 癸未: "양류목", 甲申: "천중수", 乙酉: "천중수", 丙戌: "옥상토", 丁亥: "옥상토",
  戊子: "벽력화", 己丑: "벽력화", 庚寅: "송백목", 辛卯: "송백목", 壬辰: "장류수", 癸巳: "장류수",
  甲午: "사중금", 乙未: "사중금", 丙申: "산하화", 丁酉: "산하화", 戊戌: "평지목", 己亥: "평지목",
  庚子: "벽상토", 辛丑: "벽상토", 壬寅: "금박금", 癸卯: "금박금", 甲辰: "복등화", 乙巳: "복등화",
  丙午: "천하수", 丁未: "천하수", 戊申: "대역토", 己酉: "대역토", 庚戌: "차천금", 辛亥: "차천금",
  壬子: "상자목", 癸丑: "상자목", 甲寅: "대계수", 乙卯: "대계수", 丙辰: "사중토", 丁巳: "사중토",
  戊午: "천상화", 己未: "천상화", 庚申: "석류목", 辛酉: "석류목", 壬戌: "대해수", 癸亥: "대해수",
};

// 대한민국 서머타임(일광절약시간제) 시행 기간
const KOREA_DST_PERIODS: Array<[number, number, number, number, number, number]> = [
  [1948, 6, 1, 1948, 9, 12],
  [1949, 4, 3, 1949, 9, 10],
  [1950, 4, 1, 1950, 9, 9],
  [1951, 5, 6, 1951, 9, 8],
  [1955, 5, 5, 1955, 9, 8],
  [1956, 5, 20, 1956, 9, 29],
  [1957, 5, 5, 1957, 9, 21],
  [1958, 5, 4, 1958, 9, 20],
  [1959, 5, 3, 1959, 9, 19],
  [1960, 5, 1, 1960, 9, 17],
  [1987, 5, 10, 1987, 10, 10],
  [1988, 5, 8, 1988, 10, 8],
];

function isKoreaDST(y: number, m: number, d: number): boolean {
  const target = y * 10000 + m * 100 + d;
  for (const [sy, sm, sd, ey, em, ed] of KOREA_DST_PERIODS) {
    const start = sy * 10000 + sm * 100 + sd;
    const end = ey * 10000 + em * 100 + ed;
    if (target >= start && target <= end) return true;
  }
  return false;
}

// 십성 계산 함수
export function getTenGod(dayStem: string, targetStem: string): string {
  const dayEl = STEM_ELEMENT[dayStem];
  const targetEl = STEM_ELEMENT[targetStem];
  const samePolarity = STEM_YINYANG[dayStem] === STEM_YINYANG[targetStem];

  if (!dayEl || !targetEl) return "";
  if (dayEl === targetEl) return samePolarity ? "비견" : "겁재";

  const cycle = ["木", "火", "土", "金", "水"];
  const dIdx = cycle.indexOf(dayEl);
  const tIdx = cycle.indexOf(targetEl);
  const diff = (tIdx - dIdx + 5) % 5;

  if (diff === 1) return samePolarity ? "식신" : "상관";
  if (diff === 2) return samePolarity ? "편재" : "정재";
  if (diff === 3) return samePolarity ? "편관" : "정관";
  return samePolarity ? "편인" : "정인";
}

// 십이운성 계산 함수
export function getTwelveStage(stem: string, branch: string): string {
  const startBranch = STAGE_START_BRANCH[stem];
  if (!startBranch) return "";
  const sIdx = BRANCHES.indexOf(startBranch as (typeof BRANCHES)[number]);
  const bIdx = BRANCHES.indexOf(branch as (typeof BRANCHES)[number]);
  const isYang = STEM_YINYANG[stem] === "陽";
  const offset = isYang ? (bIdx - sIdx + 12) % 12 : (sIdx - bIdx + 12) % 12;
  return TWELVE_STAGES[offset];
}

// 12신살 계산 (기준 지지 -> 대상 지지)
const TWELVE_SHINSAL_NAMES = [
  "겁살", "재살", "천살", "지살", "년살", "월살",
  "망신살", "장성살", "반안살", "역마살", "육해살", "화개살",
] as const;

export function getTwelveShinsal(baseBranch: string, targetBranch: string): string {
  // 삼합 그룹별 겁살 시작 지지:
  // 인오술(화) -> 해(亥), 사유축(금) -> 인(寅), 신자진(수) -> 사(巳), 해묘미(목) -> 신(申)
  let startBranch = "亥";
  if (["寅", "午", "戌"].includes(baseBranch)) startBranch = "亥";
  else if (["巳", "酉", "丑"].includes(baseBranch)) startBranch = "寅";
  else if (["申", "子", "辰"].includes(baseBranch)) startBranch = "巳";
  else if (["亥", "卯", "未"].includes(baseBranch)) startBranch = "申";

  const sIdx = BRANCHES.indexOf(startBranch as (typeof BRANCHES)[number]);
  const tIdx = BRANCHES.indexOf(targetBranch as (typeof BRANCHES)[number]);
  const offset = (tIdx - sIdx + 12) % 12;
  return TWELVE_SHINSAL_NAMES[offset];
}

// 공망 계산 (천간 + 지지 -> 2글자 지지 문자열 예: "戌亥")
export function getGongmangPair(stem: string, branch: string): string {
  const sIdx = STEMS.indexOf(stem as (typeof STEMS)[number]);
  const bIdx = BRANCHES.indexOf(branch as (typeof BRANCHES)[number]);
  const firstEmpty = (bIdx - sIdx + 10 + 12) % 12;
  const secondEmpty = (firstEmpty + 1) % 12;
  return `${BRANCHES[firstEmpty]}${BRANCHES[secondEmpty]}`;
}

// 천을귀인 계산 (일간 기준)
export function getTianyiBranches(dayStem: string): string {
  const map: Record<string, string> = {
    甲: "丑未", 戊: "丑未", 庚: "丑未",
    乙: "子申", 己: "子申",
    丙: "亥酉", 丁: "亥酉",
    壬: "卯巳", 癸: "卯巳",
    辛: "寅午",
  };
  return map[dayStem] || "丑未";
}

// 기둥별 세부 신살 계산
function getPillarSpecialShinsals(
  dayStem: string,
  dayBranch: string,
  yearBranch: string,
  stem: string,
  branch: string
): string[] {
  const list: string[] = [];
  const tianyi = getTianyiBranches(dayStem);
  if (tianyi.includes(branch)) list.push("천을귀인");

  // 문창귀인
  const munchang: Record<string, string> = {
    甲: "巳", 乙: "午", 丙: "申", 丁: "酉", 戊: "申",
    己: "酉", 庚: "亥", 辛: "子", 壬: "寅", 癸: "卯",
  };
  if (munchang[dayStem] === branch) list.push("문창귀인");

  // 양인살 (양간 제왕지)
  const yangin: Record<string, string> = {
    甲: "卯", 丙: "午", 戊: "午", 庚: "酉", 壬: "子",
  };
  if (yangin[dayStem] === branch) list.push("양인살");

  // 괴강살
  const goegang = ["戊辰", "戊戌", "庚辰", "庚戌", "壬辰", "壬戌"];
  if (goegang.includes(`${stem}${branch}`)) list.push("괴강살");

  // 백호살
  const baekho = ["甲辰", "乙未", "丙戌", "丁丑", "戊辰", "壬戌", "癸丑"];
  if (baekho.includes(`${stem}${branch}`)) list.push("백호살");

  // 현침살
  if (["甲", "辛"].includes(stem) || ["卯", "午", "申"].includes(branch)) {
    list.push("현침살");
  }

  // 천문성
  if (["戌", "亥", "未"].includes(branch)) {
    list.push("천문성");
  }

  // 도화살 (자오묘유)
  if (["子", "午", "卯", "酉"].includes(branch)) {
    list.push("도화살");
  }

  // 역마살 (인신사해)
  if (["寅", "申", "巳", "亥"].includes(branch)) {
    list.push("역마살");
  }

  // 화개살 (진술축미)
  if (["辰", "戌", "丑", "未"].includes(branch)) {
    list.push("화개살");
  }

  // 원진살 (일지 기준)
  const wonjinMap: Record<string, string> = {
    子: "未", 未: "子", 丑: "午", 午: "丑", 寅: "酉", 酉: "寅",
    卯: "申", 申: "卯", 辰: "亥", 亥: "辰", 巳: "戌", 戌: "巳",
  };
  if (branch !== dayBranch && wonjinMap[dayBranch] === branch) {
    list.push("원진(日)");
  } else if (branch !== yearBranch && wonjinMap[yearBranch] === branch) {
    list.push("원진(年)");
  }

  return list.slice(0, 8);
}

export function computeManse(input: ManseInput) {
  const calendar: CalendarType = input.calendar || "solar";
  const isFemale = input.gender === "female" || input.gender === "F";

  // 날짜 파싱 ("1990-07-15" 또는 "19900715")
  const cleanDate = input.birthDate.replace(/\D/g, "");
  const year = parseInt(cleanDate.slice(0, 4), 10);
  const month = parseInt(cleanDate.slice(4, 6), 10);
  const day = parseInt(cleanDate.slice(6, 8), 10);

  // 시간 결정
  const rawTime = input.time || input.birthTime || (input.hourBranch ? HOUR_BRANCH_TO_TIME[input.hourBranch] : undefined);
  const hasTime = Boolean(rawTime && rawTime.trim() !== "");
  let hour = 12;
  let minute = 0;

  if (hasTime && rawTime) {
    const cleanTime = rawTime.replace(/\D/g, "");
    hour = parseInt(cleanTime.slice(0, 2) || "0", 10);
    minute = parseInt(cleanTime.slice(2, 4) || "0", 10);
  }

  // 양력/음력 변환
  let baseSolar: Solar;
  if (calendar === "lunar" || calendar === "leap_lunar" || calendar === "leap" || input.isLeapMonth) {
    const isLeap = calendar === "leap_lunar" || calendar === "leap" || Boolean(input.isLeapMonth);
    const lunar = Lunar.fromYmdHms(year, isLeap ? -Math.abs(month) : Math.abs(month), day, hour, minute, 0);
    baseSolar = lunar.getSolar();
  } else {
    baseSolar = Solar.fromYmdHms(year, month, day, hour, minute, 0);
  }

  const sYear = baseSolar.getYear();
  const sMonth = baseSolar.getMonth();
  const sDay = baseSolar.getDay();

  // 한국 동경 127.5도 경도 보정 (-30분) 및 서머타임 (-60분)
  const dstApplied = isKoreaDST(sYear, sMonth, sDay);
  const totalOffsetMinutes = hasTime ? -30 + (dstApplied ? -60 : 0) : 0;

  // 보정된 시각으로 사주 계산
  const jsDate = new Date(sYear, sMonth - 1, sDay, hour, minute, 0);
  if (hasTime) {
    jsDate.setMinutes(jsDate.getMinutes() + totalOffsetMinutes);
  }

  const adjustedSolar = Solar.fromYmdHms(
    jsDate.getFullYear(),
    jsDate.getMonth() + 1,
    jsDate.getDate(),
    jsDate.getHours(),
    jsDate.getMinutes(),
    0
  );
  const adjustedLunar = adjustedSolar.getLunar();
  const baseLunar = baseSolar.getLunar();
  const eightChar = adjustedLunar.getEightChar();
  // 야자시/조자시: 23:00 이후(보정 후) 다음 날 일주 적용 (사주연구소 안내: "밤 11시 이후 출생은 다음 날 일주로 봅니다")
  eightChar.setSect(1);

  const yearStem = eightChar.getYearGan();
  const yearBranch = eightChar.getYearZhi();
  const monthStem = eightChar.getMonthGan();
  const monthBranch = eightChar.getMonthZhi();
  const dayStem = eightChar.getDayGan();
  const dayBranch = eightChar.getDayZhi();
  const hourStem = eightChar.getTimeGan();
  const hourBranch = eightChar.getTimeZhi();

  // 4주 배열: [시주, 일주, 월주, 년주] 순서 (원본 pillar.data 표준)
  const rawPillars = [
    { label: "시주", stem: hourStem, branch: hourBranch, isDay: false },
    { label: "일주", stem: dayStem, branch: dayBranch, isDay: true },
    { label: "월주", stem: monthStem, branch: monthBranch, isDay: false },
    { label: "년주", stem: yearStem, branch: yearBranch, isDay: false },
  ];

  // 오행 및 십성 카운트 (8글자 기준, 시간 모름일 때는 클라이언트에서 시주 차감 처리함)
  const elCounts: Record<"木" | "火" | "土" | "金" | "水", number> = { 木: 0, 火: 0, 土: 0, 金: 0, 水: 0 };
  let yinCount = 0;
  let yangCount = 0;
  const tenGodCounts: Record<string, number> = { 비겁: 0, 식상: 0, 재성: 0, 관성: 0, 인성: 0 };
  const tenGodGroupMap: Record<string, string> = {
    비견: "비겁", 겁재: "비겁",
    식신: "식상", 상관: "식상",
    편재: "재성", 정재: "재성",
    편관: "관성", 정관: "관성",
    편인: "인성", 정인: "인성",
  };

  for (const p of rawPillars) {
    const sEl = STEM_ELEMENT[p.stem];
    const bEl = BRANCH_ELEMENT[p.branch];
    if (sEl) elCounts[sEl]++;
    if (bEl) elCounts[bEl]++;

    if (STEM_YINYANG[p.stem] === "陰") yinCount++;
    else yangCount++;
    if (BRANCH_YINYANG[p.branch] === "陰") yinCount++;
    else yangCount++;

    if (!p.isDay) {
      const sGod = getTenGod(dayStem, p.stem);
      const sGrp = tenGodGroupMap[sGod];
      if (sGrp) tenGodCounts[sGrp]++;
    }
    const bGod = getTenGod(dayStem, BRANCH_MAIN_STEM[p.branch]);
    const bGrp = tenGodGroupMap[bGod];
    if (bGrp) tenGodCounts[bGrp]++;
  }

  // 득령 / 득지 / 득세 및 신강약 판정
  const isHelpfulGod = (god: string) => ["비견", "겁재", "편인", "정인"].includes(god);
  const monthBranchGod = getTenGod(dayStem, BRANCH_MAIN_STEM[monthBranch]);
  const dayBranchGod = getTenGod(dayStem, BRANCH_MAIN_STEM[dayBranch]);

  const dukryung = isHelpfulGod(monthBranchGod) ? "득령" : "실령";
  const dukji = isHelpfulGod(dayBranchGod) ? "득지" : "실지";
  const supportCount = tenGodCounts.비겁 + tenGodCounts.인성;
  const dukse = supportCount >= 3 ? "득세" : "실세";

  let strengthScore = supportCount * 12 + (dukryung === "득령" ? 30 : 0) + (dukji === "득지" ? 18 : 0);
  let strengthLabel = "중화";
  if (strengthScore >= 78) strengthLabel = "태강";
  else if (strengthScore >= 62) strengthLabel = "신강";
  else if (strengthScore >= 50) strengthLabel = "중신강";
  else if (strengthScore >= 42) strengthLabel = "중화";
  else if (strengthScore >= 30) strengthLabel = "중신약";
  else if (strengthScore >= 18) strengthLabel = "신약";
  else strengthLabel = "태약";

  // 용신 / 희신 / 기신 / 구신 / 한신 산출 (억부법 기준)
  const dayEl = STEM_ELEMENT[dayStem];
  const cycle: Array<"木" | "火" | "土" | "金" | "水"> = ["木", "火", "土", "金", "水"];
  const dIdx = cycle.indexOf(dayEl);
  const isStrong = strengthScore >= 46;
  // 신강이면 식상/재성/관성 중 용신, 신약이면 인성/비겁 중 용신
  const yongsinList: Array<"木" | "火" | "土" | "金" | "水"> = isStrong
    ? [cycle[(dIdx + 1) % 5], cycle[(dIdx + 2) % 5], cycle[(dIdx + 4) % 5], cycle[dIdx], cycle[(dIdx + 3) % 5]]
    : [cycle[(dIdx + 4) % 5], cycle[dIdx], cycle[(dIdx + 2) % 5], cycle[(dIdx + 1) % 5], cycle[(dIdx + 3) % 5]];

  // 공망 & 천을귀인
  const gongmangYear = getGongmangPair(yearStem, yearBranch);
  const gongmangDay = getGongmangPair(dayStem, dayBranch);
  const tianyi = getTianyiBranches(dayStem);

  // pillar.data 생성
  const pillarStrengthCols = [strengthLabel, dukji, dukryung, dukse];
  const pillarTableData = rawPillars.map((p, idx) => {
    const stemGod = p.isDay ? "일간(나)" : getTenGod(dayStem, p.stem);
    const branchGod = getTenGod(dayStem, BRANCH_MAIN_STEM[p.branch]);
    const stageBong = getTwelveStage(dayStem, p.branch);
    const stageGeo = `(${getTwelveStage(p.stem, p.branch)})`;
    const jjg = JIJANGGAN_TABLE[p.branch] || ["-", "-", "-"];
    const fmtJjg = (s: string) => (s === "-" ? "-" : `${s} ${getTenGod(dayStem, s)}`);
    const napeum = NAPEUM_60[`${p.stem}${p.branch}`] || "";
    return [
      stemGod,
      p.stem,
      p.branch,
      branchGod,
      stageBong,
      stageGeo,
      fmtJjg(jjg[0]),
      fmtJjg(jjg[1]),
      fmtJjg(jjg[2]),
      napeum,
      pillarStrengthCols[idx],
    ];
  });

  // shinsal.data 생성
  const shinsalTableData = rawPillars.map((p, idx) => {
    const gmAt = gongmangYear.includes(p.branch)
      ? "[年]공망"
      : gongmangDay.includes(p.branch)
      ? "[日]공망"
      : "";
    const shinsalYear = getTwelveShinsal(yearBranch, p.branch);
    const shinsalDay = getTwelveShinsal(dayBranch, p.branch);
    const specials = getPillarSpecialShinsals(dayStem, dayBranch, yearBranch, p.stem, p.branch);
    return [
      idx === 0
        ? `空亡:[年]${gongmangYear} [日]${gongmangDay} , 天乙貴人:${tianyi}, 월령:${BRANCH_MAIN_STEM[monthBranch]}`
        : "",
      gmAt,
      shinsalYear,
      shinsalDay,
      specials[0] || "",
      specials[1] || "",
      specials[2] || "",
      specials[3] || "",
      specials[4] || "",
      specials[5] || "",
      specials[6] || "",
      specials[7] || "",
      idx === 0 ? "辰亥 子酉 未寅 巳戌 午丑 卯申" : "",
      idx === 0 ? "子未 丑午 寅酉 卯申 辰亥 巳戌" : "",
    ];
  });

  // 대운 계산 (lunar-javascript Yun 활용)
  const genderNum = isFemale ? 0 : 1;
  const yun = eightChar.getYun(genderNum);
  const daYunArr = yun.getDaYun(11); // 0번은 대운 전, 1~10번이 10개 대운
  const daeunRows: string[][] = [];

  for (let i = 1; i <= 10; i++) {
    const dy = daYunArr[i];
    if (!dy) continue;
    const ganZhi = dy.getGanZhi();
    if (!ganZhi || ganZhi.length < 2) continue;
    const st = ganZhi[0];
    const br = ganZhi[1];
    const startAge = dy.getStartAge();
    const sGod = getTenGod(dayStem, st);
    const bGod = getTenGod(dayStem, BRANCH_MAIN_STEM[br]);
    const stBong = getTwelveStage(dayStem, br);
    const stGeo = `(${getTwelveStage(st, br)})`;
    const jjg = JIJANGGAN_TABLE[br] || ["-", "-", "-"];
    const fmtJjg = (s: string) => (s === "-" ? "-" : `${s} ${getTenGod(dayStem, s)}`);
    const shYear = getTwelveShinsal(yearBranch, br);
    const shDay = getTwelveShinsal(dayBranch, br);
    const sp = getPillarSpecialShinsals(dayStem, dayBranch, yearBranch, st, br);

    daeunRows.push([
      String(startAge),
      sGod,
      st,
      br,
      bGod,
      stBong,
      stGeo,
      fmtJjg(jjg[0]),
      fmtJjg(jjg[1]),
      fmtJjg(jjg[2]),
      shYear,
      shDay,
      sp[0] || "",
      sp[1] || "",
      sp[2] || "",
      sp[3] || "",
      sp[4] || "",
      sp[5] || "",
    ]);
  }
  // 원본 API는 대운이 역순(93세 -> 3세)으로 저장되어 있고 클라이언트에서 .reverse()함
  const daeunDataReversed = [...daeunRows].reverse();

  // 세운 (년운) 계산: 올해-1년 ~ 올해+9년 (총 11개, 역순으로 저장)
  const currentYear = new Date().getFullYear();
  const nyununRows: string[][] = [];
  for (let y = currentYear - 1; y <= currentYear + 9; y++) {
    const idx60 = ((y - 4) % 60 + 60) % 60;
    const st = STEMS[idx60 % 10];
    const br = BRANCHES[idx60 % 12];
    const age = y - sYear + 1;
    const sGod = getTenGod(dayStem, st);
    const bGod = getTenGod(dayStem, BRANCH_MAIN_STEM[br]);
    const stBong = getTwelveStage(dayStem, br);
    const stGeo = `(${getTwelveStage(st, br)})`;
    const jjg = JIJANGGAN_TABLE[br] || ["-", "-", "-"];
    const fmtJjg = (s: string) => (s === "-" ? "-" : `${s} ${getTenGod(dayStem, s)}`);
    const shYear = getTwelveShinsal(yearBranch, br);
    const shDay = getTwelveShinsal(dayBranch, br);
    const sp = getPillarSpecialShinsals(dayStem, dayBranch, yearBranch, st, br);

    nyununRows.push([
      String(y),
      `${age} 세`,
      sGod,
      st,
      br,
      bGod,
      stBong,
      stGeo,
      fmtJjg(jjg[0]),
      fmtJjg(jjg[1]),
      fmtJjg(jjg[2]),
      shYear,
      shDay,
      sp[0] || "",
      sp[1] || "",
      sp[2] || "",
      sp[3] || "",
      sp[4] || "",
      sp[5] || "",
    ]);
  }
  const nyununDataReversed = [...nyununRows].reverse();

  // 월운 생성 함수 (특정 연도의 1월 ~ 12월, 역순 반환)
  const buildWolunData = (targetYear: number): string[][] => {
    const rows: string[][] = [];
    // 양력 각 달의 중순(15일) 기준 월건 산출
    for (let m = 1; m <= 12; m++) {
      const mSolar = Solar.fromYmdHms(targetYear, m, 15, 12, 0, 0);
      const mEight = mSolar.getLunar().getEightChar();
      const st = mEight.getMonthGan();
      const br = mEight.getMonthZhi();
      const sGod = getTenGod(dayStem, st);
      const bGod = getTenGod(dayStem, BRANCH_MAIN_STEM[br]);
      const stBong = getTwelveStage(dayStem, br);
      const stGeo = `(${getTwelveStage(st, br)})`;
      const jjg = JIJANGGAN_TABLE[br] || ["-", "-", "-"];
      const fmtJjg = (s: string) => (s === "-" ? "-" : `${s} ${getTenGod(dayStem, s)}`);
      const shYear = getTwelveShinsal(yearBranch, br);
      const shDay = getTwelveShinsal(dayBranch, br);
      const sp = getPillarSpecialShinsals(dayStem, dayBranch, yearBranch, st, br);

      rows.push([
        `${m}월`,
        sGod,
        st,
        br,
        bGod,
        stBong,
        stGeo,
        fmtJjg(jjg[0]),
        fmtJjg(jjg[1]),
        fmtJjg(jjg[2]),
        shYear,
        shDay,
        sp[0] || "-",
        sp[1] || "-",
        sp[2] || "-",
        sp[3] || "-",
        sp[4] || "-",
        sp[5] || "-",
      ]);
    }
    return rows.reverse();
  };

  // info.data 생성
  const ageNow = currentYear - sYear + 1;
  const pad2 = (n: number) => String(n).padStart(2, "0");
  const timeStr = hasTime ? ` ${pad2(hour)}:${pad2(minute)}` : "";
  const corrBadge = hasTime
    ? ` (보정 : ${totalOffsetMinutes}분)`
    : "";
  const lMonthRaw = baseLunar.getMonth();
  const isLeapLunar = lMonthRaw < 0;
  const lMonthAbs = Math.abs(lMonthRaw);
  const lDay = baseLunar.getDay();

  const infoData: string[][] = [
    ["성별 및 이름", "양력", "음력", "경도보정", "썸머타임보정", "최종", "[절기]", "[절기기준]"],
    [
      `[${isFemale ? "女" : "男"}] ${input.name || "검증"} (${ageNow}세)`,
      `양력 : ${sYear}년 ${pad2(sMonth)}월 ${pad2(sDay)}일${timeStr}${corrBadge}`,
      `음력 : ${baseLunar.getYear()}년 ${pad2(lMonthAbs)}월 ${pad2(lDay)}일 (${isLeapLunar ? "윤달" : "평달"})`,
      "경도보정 : 한국시표준 동경 127˚30＇ 기준 -30분",
      dstApplied ? "썸머타임보정 : -60분 적용" : "썸머타임보정 : 해당사항 없음",
      `최종 : 출생시 ${totalOffsetMinutes}분으로 사주분석`,
      `양력 : ${pad2(jsDate.getHours())}:${pad2(jsDate.getMinutes())}`,
      "표준 절기력 적용",
    ],
  ];

  return {
    info: {
      tab_name: "사주정보",
      tab_type: "info",
      column_headers: ["항목", "내용"],
      row_headers: [],
      data: infoData,
    },
    pillar: {
      tab_name: "사주팔자",
      tab_type: "pillar",
      column_headers: ["시주", "일주", "월주", "년주"],
      row_headers: [
        "천간십성", "천간한자", "지지한자", "지지십성",
        "십이운성_봉법", "십이운성_거법",
        "지장간여기", "지장간중기", "지장간본기",
        "납음오행", "강약",
      ],
      data: pillarTableData,
    },
    yongsin: {
      tab_name: "용신",
      tab_type: "yongsin",
      column_headers: ["用神(용신)", "喜神(희신)", "忌神(기신)", "仇神(구신)", "閑神(한신)"],
      row_headers: [],
      data: yongsinList.map((el) => [el]),
    },
    yinyang: {
      tab_name: "음양오행",
      tab_type: "yinyang",
      column_headers: ["음양/오행/십신"],
      row_headers: [],
      data: [
        [
          `陰 : ${yinCount}`,
          `陽 : ${yangCount}`,
          `木 : ${elCounts.木}`,
          `火 : ${elCounts.火}`,
          `土 : ${elCounts.土}`,
          `金 : ${elCounts.金}`,
          `水 : ${elCounts.水}`,
          "일간",
          `비겁 : ${tenGodCounts.비겁}`,
          `식상 : ${tenGodCounts.식상}`,
          `재성 : ${tenGodCounts.재성}`,
          `관성: ${tenGodCounts.관성}`,
          `인성 : ${tenGodCounts.인성}`,
        ],
      ],
    },
    shinsal: {
      tab_name: "신살",
      tab_type: "shinsal",
      column_headers: ["시주", "일주", "월주", "년주"],
      row_headers: [
        "공망/천을귀인/월령", "공망위치", "십이신살년지기준", "십이신살일지기준",
        "신살세부요소1", "신살세부요소2", "신살세부요소3", "신살세부요소4",
        "신살세부요소5", "신살세부요소6", "신살세부요소7", "신살세부요소8",
        "귀문관살", "원진살",
      ],
      data: shinsalTableData,
    },
    hyungchung: {
      tab_name: "형충회합",
      tab_type: "hyungchung",
      column_headers: [],
      row_headers: [],
      data: [
        ["천간합", "천간충", "", "천간병존", "", "지지삼합", "지지방합", "지지육합", "", "지지충", "지지병존", "", "지지형", "", "", "지지파", "지지해", "암합", ""],
        [
          "甲己(土) 乙庚(金) 丙辛(水) 丁壬(木) 戊癸(火)",
          "甲庚 己癸 乙辛 丙壬",
          "",
          "甲甲 乙乙 丙丙 丁丁 戊戊 己己 庚庚 辛辛 壬壬 癸癸",
          "",
          "亥卯未(木) 寅午戌(火) 巳酉丑(金) 申子辰(水)",
          "寅卯辰(木) 巳午未(火) 申酉戌(金) 亥子丑(水)",
          "子丑(土) 寅亥(木) 卯戌(火) 辰酉(金) 巳申(水) 午未(火)",
          "",
          "子午 丑未 寅申 卯酉 辰戌 巳亥",
          "子子 丑丑 寅寅 卯卯 辰辰 巳巳 午午 未未 申申 酉酉 戌戌 亥亥",
          "",
          "寅巳申, 丑戌未, 子卯, 辰辰, 午午, 酉酉, 亥亥",
          "",
          "",
          "子酉, 丑辰, 寅亥, 卯午, 巳申, 戌未",
          "子未, 丑午, 寅巳, 卯辰, 申亥, 酉戌",
          "丁亥, 戊子, 辛巳, 壬午, 子戌, 丑寅, 卯申, 午亥, 寅未",
          "",
        ],
      ],
    },
    daeun: {
      tab_name: "대운",
      tab_type: "daeun",
      column_headers: [],
      row_headers: [
        "대운시작나이", "천간십성", "천간", "지지", "지지십성",
        "십이운성_봉법", "십이운성_거법",
        "지장간(여기)", "지장간(중기)", "지장간(본기)",
        "신살(년지기준)", "신살(일지기준)",
        "보조신살1", "보조신살2", "보조신살3", "보조신살4", "보조신살5", "보조신살6",
      ],
      data: daeunDataReversed,
    },
    nyunun: {
      tab_name: "년운",
      tab_type: "nyunun",
      column_headers: [],
      row_headers: [
        "년도", "나이", "천간십성", "천간", "지지", "지지십성",
        "십이운성_봉법", "십이운성_거법",
        "지장간(여기)", "지장간(중기)", "지장간(본기)",
        "신살(년지기준)", "신살(일지기준)",
        "보조신살1", "보조신살2", "보조신살3", "보조신살4", "보조신살5", "보조신살6",
      ],
      data: nyununDataReversed,
    },
    wolun: {
      tab_name: "월운",
      tab_type: "wolun",
      column_headers: [],
      row_headers: [
        `${currentYear}년월운(양력)`, "천간십성", "천간", "지지", "지지십성",
        "십이운성_봉법", "십이운성_거법",
        "지장간(여기)", "지장간(중기)", "지장간(본기)",
        "신살(년지기준)", "신살(일지기준)",
        "보조신살1", "보조신살2", "보조신살3", "보조신살4", "보조신살5", "보조신살6",
      ],
      data: buildWolunData(currentYear),
    },
    wolun2: {
      tab_name: "월운",
      tab_type: "wolun",
      column_headers: [],
      row_headers: [
        `${currentYear + 1}년월운(양력)`, "천간십성", "천간", "지지", "지지십성",
        "십이운성_봉법", "십이운성_거법",
        "지장간(여기)", "지장간(중기)", "지장간(본기)",
        "신살(년지기준)", "신살(일지기준)",
        "보조신살1", "보조신살2", "보조신살3", "보조신살4", "보조신살5", "보조신살6",
      ],
      data: buildWolunData(currentYear + 1),
    },
  };
}

// 오늘의 일진 계산 (클라이언트/서버 공용)
export function getTodayIljin(): {
  month: number;
  day: number;
  stem: string;
  branch: string;
  stemKo: string;
  branchKo: string;
  stemEl: string;
  branchEl: string;
} {
  const kst = new Date(Date.now() + 9 * 3600 * 1000);
  const y = kst.getUTCFullYear();
  const m = kst.getUTCMonth() + 1;
  const d = kst.getUTCDate();
  const a = Math.floor((14 - m) / 12);
  const yAdj = y + 4800 - a;
  const idx =
    ((d +
      Math.floor((153 * (m + 12 * a - 3) + 2) / 5) +
      365 * yAdj +
      Math.floor(yAdj / 4) -
      Math.floor(yAdj / 100) +
      Math.floor(yAdj / 400) -
      32045 +
      49) %
      60 +
      60) %
    60;
  const si = idx % 10;
  const bi = idx % 12;
  const stem = STEMS[si];
  const branch = BRANCHES[bi];
  return {
    month: m,
    day: d,
    stem,
    branch,
    stemKo: STEMS_KO[stem],
    branchKo: BRANCHES_KO[branch],
    stemEl: STEM_ELEMENT[stem],
    branchEl: BRANCH_ELEMENT[branch],
  };
}

export type ManseRawData = ReturnType<typeof computeManse>;

export function computeManseData(input: ManseInput): ManseRawData {
  return computeManse(input);
}

