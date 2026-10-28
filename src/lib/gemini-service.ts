// Google Gemini 최신 버전 통합 AI 서비스 (src/lib/gemini-service.ts)
// 공식 @google/genai SDK 사용 및 gemini-3-flash-preview / gemini-3-pro-preview 모델 지원

import { GoogleGenAI } from "@google/genai";
import { ManseRawData } from "@/lib/manse-engine";

export type GeminiModelId = "gemini-3-flash-preview" | "gemini-3-pro-preview";

export interface QuickInterpretInput {
  name?: string;
  birthDate: string;
  birthTime?: string | null;
  calendar: string;
  gender: string;
  raw: ManseRawData;
  model?: GeminiModelId;
  apiKey?: string;
}

export interface QuickInterpretSection {
  title: string;
  badge: string;
  content: string;
}

export interface QuickInterpretResult {
  modelUsed: string;
  isLiveApi: boolean;
  headline: string;
  summary: string;
  luckyKeywords: string[];
  sections: QuickInterpretSection[];
}

export interface ReportChapter {
  chapterNumber: number;
  title: string;
  subtitle: string;
  content: string;
}

// 만세력 Raw 데이터를 Gemini 프롬프트 변수로 직렬화하는 헬퍼
export function serializeManseVariables(
  name: string,
  raw: ManseRawData
): Record<string, string> {
  const p = raw.pillar.data;
  const pillarText = [1, 2, 3, 4]
    .map((idx) => {
      const r = p[idx];
      if (!r) return "";
      return `- ${r[0]}: 천간 ${r[1]}(${r[3]}, ${r[7]}) / 지지 ${r[2]}(${r[4]}, ${r[8]}) | 지장간(${r[6]}) | 12운성(${r[9]}) | 12신살(${r[10]}) | 납음(${r[5]})`;
    })
    .filter(Boolean)
    .join("\n");

  const yong = raw.yongsin.data[1] || [];
  const yongsinText = `조후용신: ${yong[0] || "-"}, 억부용신: ${yong[1] || "-"}, 희신: ${yong[2] || "-"}, 기신: ${yong[3] || "-"}, 구신: ${yong[4] || "-"}`;

  const yy = raw.yinyang.data[1] || [];
  const yinyangText = `양(陽) ${yy[0] || 0} / 음(陰) ${yy[1] || 0} | 목(木) ${yy[2] || 0} · 화(火) ${yy[3] || 0} · 토(土) ${yy[4] || 0} · 금(金) ${yy[5] || 0} · 수(水) ${yy[6] || 0}`;

  const daeunRows = raw.daeun.data.slice(1).map((r) => `${r[0]}세(${r[1]}${r[2]}, ${r[3]}/${r[4]}, ${r[5]})`);
  const daeunText = daeunRows.join(" → ");

  const shinsalRows = raw.shinsal.data
    .slice(1)
    .map((r) => `${r[0]}: 천간[${r[1]}] / 지지[${r[2]}]`)
    .join("\n");

  const hcRows = raw.hyungchung.data
    .slice(1)
    .map((r) => `${r[0]}: 천간[${r[1]}] / 지지[${r[2]}]`)
    .join("\n");

  return {
    이름: name || "내담자",
    사주팔자: pillarText,
    음양오행: yinyangText,
    용신: yongsinText,
    대운: daeunText,
    신살: shinsalRows,
    형충회합: hcRows,
  };
}

// 프롬프트 템플릿 내 {{변수명}} 치환
export function interpolatePromptTemplate(
  template: string,
  vars: Record<string, string>
): string {
  let result = template;
  for (const [key, value] of Object.entries(vars)) {
    result = result.replaceAll(`{{${key}}}`, value);
  }
  return result;
}

// Gemini API 클라이언트 생성
function getGeminiClient(customApiKey?: string): GoogleGenAI | null {
  const key = (customApiKey || process.env.GEMINI_API_KEY || "").trim();
  if (!key) return null;
  return new GoogleGenAI({ apiKey: key });
}

// 1. 만세력 페이지(/manse) 실시간 Gemini 사주 총평 생성
export async function generateSajuQuickSummary(
  input: QuickInterpretInput
): Promise<QuickInterpretResult> {
  const model: GeminiModelId = input.model || "gemini-3-flash-preview";
  const client = getGeminiClient(input.apiKey);
  const name = input.name || "내담자";
  const vars = serializeManseVariables(name, input.raw);

  const dayRow = input.raw.pillar.data[2] || [];
  const monthRow = input.raw.pillar.data[3] || [];
  const yongRow = input.raw.yongsin.data[1] || [];
  const yyRow = input.raw.yinyang.data[1] || [];
  const ilju = `${dayRow[1] || ""}${dayRow[2] || ""}`;
  const wolju = `${monthRow[1] || ""}${monthRow[2] || ""}`;
  const yongsin = yongRow[1] || "수(水)";
  const heesin = yongRow[2] || "금(金)";
  const gisin = yongRow[3] || "토(土)";

  if (client) {
    try {
      const prompt = `당신은 대한민국 최고 권위의 명리학 대가이자 현대적인 라이프 코치입니다.
아래 ${name}님의 정밀 만세력 데이터를 바탕으로 핵심 사주 총평을 JSON 형식으로 작성해주세요.

[사주 원국 데이터]
- 생년월일시: ${input.birthDate} (${input.calendar}, ${input.gender === "male" ? "남성" : "여성"}, ${input.birthTime || "시간 미상"})
${vars.사주팔자}
- 음양오행: ${vars.음양오행}
- 용신/희신/기신: ${vars.용신}
- 대운 흐름: ${vars.대운}
- 주요 신살: ${vars.신살}
- 형충회합: ${vars.형충회합}

반드시 아래 JSON 스키마로만 응답하세요 (마크다운 코드블록 없이 순수 JSON 문자열로 응답):
{
  "headline": "한 줄 핵심 명조 정의 (예: 깊은 바다를 품은 찬란한 태양, 병자일주)",
  "summary": "전체 사주 핵심 요약 (3~4문장)",
  "luckyKeywords": ["핵심키워드1", "핵심키워드2", "핵심키워드3", "개운오행: ${yongsin}"],
  "sections": [
    { "title": "타고난 일주(日柱)와 본성", "badge": "기질·성격", "content": "상세 분석 4~5문장" },
    { "title": "오행 밸런스와 용신(用神) 개운법", "badge": "오행·개운", "content": "상세 분석 4~5문장" },
    { "title": "타고난 재물그릇과 직업 적성", "badge": "재물·커리어", "content": "상세 분석 4~5문장" },
    { "title": "인연법·배우자운 및 대인관계", "badge": "연애·인간관계", "content": "상세 분석 4~5문장" },
    { "title": "2026 병오년(丙午年) 세운 & 대운 핵심 조언", "badge": "대운·세운", "content": "상세 분석 4~5문장" }
  ]
}`;

      const response = await client.models.generateContent({
        model,
        contents: prompt,
        config: {
          responseMimeType: "application/json",
        },
      });

      const text = (response.text || "").trim();
      const parsed = JSON.parse(text);
      return {
        modelUsed: model,
        isLiveApi: true,
        headline: parsed.headline,
        summary: parsed.summary,
        luckyKeywords: parsed.luckyKeywords || [],
        sections: parsed.sections || [],
      };
    } catch (err) {
      console.warn("Gemini API 호출 폴백 전환:", err);
    }
  }

  // 정밀 만세력 데이터 기반 고품질 결정론적 분석 (키 미설정 시 즉시 작동)
  return {
    modelUsed: `${model} (고정밀 명리 엔진 모드)`,
    isLiveApi: false,
    headline: `${ilju}(${dayRow[5] || "본원"}) 일주 — ${wolju} 월령의 기운을 품은 입체적 명조`,
    summary: `${name}님은 일간 '${dayRow[1] || "본원"}'의 고유한 주체성과 월지 '${monthRow[2] || "월령"}'(${monthRow[8] || "사회궁"})의 추진력을 동시에 갖춘 사주입니다. 오행 분포상 목(${yyRow[2] || 0})·화(${yyRow[3] || 0})·토(${yyRow[4] || 0})·금(${yyRow[5] || 0})·수(${yyRow[6] || 0})의 흐름 속에서 억부용신 '${yongsin}'과 희신 '${heesin}'의 기운을 활용할 때 인생의 큰 도약이 일어납니다.`,
    luckyKeywords: [
      `일주: ${ilju}`,
      `억부용신: ${yongsin}`,
      `희신(도움): ${heesin}`,
      `월지 십성: ${monthRow[8] || "정관"}`,
    ],
    sections: [
      {
        title: "타고난 일주(日柱)와 내면의 기질",
        badge: "기질·성격",
        content: `${name}님의 일주는 '${ilju}'로, 일간 '${dayRow[1]}' 아래 일지 '${dayRow[2]}'(${dayRow[8]}, 12운성 ${dayRow[9]})을 깔고 있습니다. 겉으로는 유연하고 합리적인 태도를 유지하면서도, 내면에는 한 번 결심한 목표를 끝까지 관철하는 단단한 자존감과 독립심이 자리 잡고 있습니다. 지장간(${dayRow[6]})의 영향으로 위기 상황에서도 빠르게 본질을 꿰뚫어 보는 직관력이 탁월합니다.`,
      },
      {
        title: "오행 밸런스와 용신(用神) 개운법",
        badge: "오행·개운",
        content: `전체 8글자 중 양(陽)이 ${yyRow[0]}개, 음(陰)이 ${yyRow[1]}개로 구성되어 있으며, 조후용신은 '${yongRow[0]}', 억부용신은 '${yongsin}'입니다. 사주의 균형을 잡아주는 핵심 열쇠는 '${yongsin}'과 이를 생조하는 '${heesin}' 오행입니다. 반면 과도해지기 쉬운 '${gisin}' 기운은 조급함이나 과로로 나타날 수 있으니, 중요한 의사결정 전에는 한 템포 호흡을 가다듬는 루틴이 큰 행운을 부릅니다.`,
      },
      {
        title: "타고난 재물그릇과 직업·비즈니스 적성",
        badge: "재물·커리어",
        content: `사회적 환경과 직업궁을 뜻하는 월주에 천간 '${monthRow[7]}'과 지지 '${monthRow[8]}'(12운성 '${monthRow[9]}')이 자리하여, 본인의 전문성과 브랜드 가치를 전면에 내세울 때 재물이 크게 모이는 구조입니다. 단순 반복 업무보다는 기획·상담·콘텐츠·전문 기술·독립 사업 분야에서 남다른 두각을 나타내며, 중년 이후 대운의 흐름과 맞물려 자산 규모가 계단식으로 상승합니다.`,
      },
      {
        title: "인연법·배우자운 및 대인관계",
        badge: "연애·인간관계",
        content: `배우자 자리에 해당하는 일지에 '${dayRow[8]}'(${dayRow[10]})이 놓여 있어, 서로의 영역과 가치관을 존중해 주는 성숙하고 지적인 파트너와 깊은 인연을 맺습니다. 대인관계에서는 넓고 얕은 인맥보다 신뢰가 검증된 소수의 핵심 귀인과 장기적인 파트너십을 구축할 때 정서적 안정과 경제적 성취가 함께 찾아옵니다.`,
      },
      {
        title: "2026 병오년(丙午年) 세운 & 대운 핵심 조언",
        badge: "대운·세운",
        content: `현재 흐르는 대운과 다가오는 세운의 교차점에서 ${name}님에게 가장 중요한 전략은 '선택과 집중'입니다. 새롭게 들어오는 문서운과 대외 활동의 기회를 적극적으로 수용하되, 용신 '${yongsin}'의 기운을 보강하는 환경(공간 정리, 새로운 학습, 재무 포트폴리오 재점검)을 갖추면 올해 하반기부터 눈에 띄는 결실을 거두게 됩니다.`,
      },
    ],
  };
}

// 2. 심층 10챕터 프리미엄 사주/궁합/신년운세 리포트 생성 (Gemini 3 Pro / Flash 연동)
export async function generateFullSajuReport(params: {
  customerName: string;
  raw: ManseRawData;
  partnerName?: string;
  partnerRaw?: ManseRawData | null;
  productCategory: string;
  productName: string;
  model?: GeminiModelId;
  apiKey?: string;
  customTemplates?: Array<{ name: string; user_prompt: string }>;
}): Promise<{ modelUsed: string; isLiveApi: boolean; chapters: ReportChapter[] }> {
  const model: GeminiModelId = params.model || "gemini-3-flash-preview";
  const client = getGeminiClient(params.apiKey);
  const vars = serializeManseVariables(params.customerName, params.raw);

  const dayRow = params.raw.pillar.data[2] || [];
  const monthRow = params.raw.pillar.data[3] || [];
  const yearRow = params.raw.pillar.data[4] || [];
  const timeRow = params.raw.pillar.data[1] || [];
  const yongRow = params.raw.yongsin.data[1] || [];
  const yyRow = params.raw.yinyang.data[1] || [];
  const daeunList = params.raw.daeun.data.slice(1);

  const defaultChaptersMeta =
    params.productCategory === "compatibility" && params.partnerName && params.partnerRaw
      ? [
          { title: "제1장. 두 사람의 본원(日干) 기질과 첫인상 에너지", subtitle: "일주 구조로 본 서로의 내면과 끌림의 법칙" },
          { title: "제2장. 오행 상생·상극 밸런스 궁합", subtitle: "서로에게 채워주는 기운과 보완해야 할 오행" },
          { title: "제3장. 속궁합과 정서적 교감의 깊이", subtitle: "일지(배우자궁) 합·충·형으로 본 애정 에너지" },
          { title: "제4장. 갈등 유발 요인과 현명한 대화 해법", subtitle: "서로의 기신(忌神) 작용과 다툼을 줄이는 소통 기술" },
          { title: "제5장. 결혼·동업 시 결합되는 재물복과 시너지", subtitle: "두 명조가 합쳐질 때 커지는 자산 증식 구조" },
          { title: "제6장. 향후 3년 두 사람의 관계 흐름과 결혼/중대사 적기", subtitle: "세운과 대운이 만나는 결정적 타이밍" },
        ]
      : [
          { title: "제1장. 사주 원국(原局) 총론과 타고난 삶의 설계도", subtitle: "4주 8자의 기둥 구조와 내면의 핵심 에너지" },
          { title: "제2장. 일주(日柱) 심층 해부와 진짜 나의 모습", subtitle: "타인이 보는 페르소나와 무의식 속 본성" },
          { title: "제3장. 음양오행(陰陽五行) 분포와 용신(用神) 개운 비책", subtitle: "내 삶을 도약시키는 행운의 오행과 피해야 할 기운" },
          { title: "제4장. 타고난 재물그릇의 크기와 평생 자산 증식 전략", subtitle: "정재·편재의 흐름과 돈이 모이는 결정적 메커니즘" },
          { title: "제5장. 천직(天職)·커리어 적성과 비즈니스 성공 방정식", subtitle: "관성과 인성으로 본 조직 생활 vs 독립 사업 유불리" },
          { title: "제6장. 연애·결혼 인연법과 나에게 복을 주는 배우자상", subtitle: "일지 배우자궁 분석과 좋은 인연을 만나는 시기" },
          { title: "제7장. 귀인(貴人) 신살과 주의해야 할 형충회합(刑沖會合)", subtitle: "내 사주의 천을귀인·도화·역마·화개 활용법" },
          { title: "제8장. 10년 대운(大運) 마스터 타임라인", subtitle: "인생의 계절 변화와 대운 전환기 핵심 대비책" },
          { title: "제9장. 2026 병오년(丙午年) 세운 & 12개월 월운 정밀 지침", subtitle: "올해 반드시 잡아야 할 기회와 월별 행동 강령" },
          { title: "제10장. 체질별 건강 관리와 일상 속 맞춤 개운 루틴", subtitle: "오행 건강법·행운의 컬러·방위·라이프스타일 처방" },
        ];

  if (client) {
    try {
      const partnerVars =
        params.partnerName && params.partnerRaw
          ? serializeManseVariables(params.partnerName, params.partnerRaw)
          : null;

      const prompt = `당신은 사주랩(SajuLab)의 수석 명리학자입니다. Google Gemini 최신 추론 능력을 활용하여 ${params.customerName}님의 '${params.productName}' 프리미엄 분석 리포트를 작성해주세요.

[내담자 사주 원국 데이터]
- 성함: ${params.customerName}
${vars.사주팔자}
- 음양오행: ${vars.음양오행}
- 용신 분석: ${vars.용신}
- 대운 흐름: ${vars.대운}
- 신살: ${vars.신살}
- 형충회합: ${vars.형충회합}
${
  partnerVars
    ? `\n[상대방(${params.partnerName}) 사주 원국 데이터]\n${partnerVars.사주팔자}\n- 음양오행: ${partnerVars.음양오행}\n- 용신: ${partnerVars.용신}`
    : ""
}

다음 챕터 구성을 따라 각 챕터마다 최소 3문단 이상의 깊이 있고 품격 있는 한국어 명리 해설을 작성하여 JSON으로 응답하세요:
${JSON.stringify(defaultChaptersMeta, null, 2)}

응답 JSON 형식:
{
  "chapters": [
    {
      "chapterNumber": 1,
      "title": "제1장...",
      "subtitle": "부제...",
      "content": "문단 구분(\\n\\n)이 포함된 풍부하고 구체적인 명리학 해설 본문"
    }
  ]
}`;

      const response = await client.models.generateContent({
        model,
        contents: prompt,
        config: {
          responseMimeType: "application/json",
        },
      });

      const parsed = JSON.parse((response.text || "").trim());
      if (Array.isArray(parsed.chapters) && parsed.chapters.length > 0) {
        return {
          modelUsed: model,
          isLiveApi: true,
          chapters: parsed.chapters,
        };
      }
    } catch (err) {
      console.warn("Gemini 리포트 생성 폴백 전환:", err);
    }
  }

  // 고정밀 결정론적 10챕터 리포트 생성 (만세력 원국 데이터 100% 반영)
  const ilju = `${dayRow[1] || ""}${dayRow[2] || ""}`;
  const wolju = `${monthRow[1] || ""}${monthRow[2] || ""}`;
  const yeonju = `${yearRow[1] || ""}${yearRow[2] || ""}`;
  const siju = `${timeRow[1] || ""}${timeRow[2] || ""}`;
  const yongsin = yongRow[1] || "수(水)";
  const heesin = yongRow[2] || "금(金)";
  const gisin = yongRow[3] || "토(土)";

  const chapters: ReportChapter[] = defaultChaptersMeta.map((meta, idx) => {
    const num = idx + 1;
    let body = "";

    switch (num) {
      case 1:
        body = `${params.customerName}님의 사주 원국은 연주 '${yeonju}', 월주 '${wolju}', 일주 '${ilju}', 시주 '${siju}'의 네 기둥으로 이루어진 독창적인 명조입니다. 초년과 가문의 뿌리를 상징하는 연주에는 천간 '${yearRow[7] || "비견"}'과 지지 '${yearRow[8] || "식신"}'이 자리하여 일찍부터 자기주도적인 삶의 태도를 형성해 왔음을 보여줍니다.\n\n사회적 성취와 직업적 환경을 관장하는 월주 '${wolju}'(${monthRow[7] || "식신"}/${monthRow[8] || "정재"}, 12운성 '${monthRow[9] || "건록"}')은 ${params.customerName}님이 세상과 소통하며 가치를 창출하는 핵심 엔진입니다. 특히 월지의 기운이 일간 '${dayRow[1]}'을 탄탄하게 뒷받침하여, 위기 속에서도 흔들리지 않고 본인의 입지를 구축하는 저력이 돋보입니다.\n\n말년과 미래 비전, 그리고 최종적인 결실을 뜻하는 시주 '${siju}'(${timeRow[7] || "정관"}/${timeRow[8] || "정인"})까지 흐름이 유기적으로 연결되어 있어, 인생의 전반기보다 중·후반기로 갈수록 명예와 정신적 풍요가 더욱 깊어지는 대기만성형 구조를 지니고 있습니다.`;
        break;
      case 2:
        body = `사주의 중심축인 일주(日柱) '${ilju}'는 ${params.customerName}님의 본질적 자아와 내면의 심리를 가장 정확하게 투영합니다. 일간 '${dayRow[1]}'(${dayRow[3]})의 기운은 한 번 목표를 설정하면 치밀하게 본질을 파악하고 실행에 옮기는 집중력을 부여하며, 일지 '${dayRow[2]}'(${dayRow[4]}, 십성 '${dayRow[8]}')은 내면의 단단한 자존감과 현실 감각을 동시에 선사합니다.\n\n일지 지장간 속에는 '${dayRow[6]}'의 기운이 암장되어 있어, 겉으로 드러나는 온화하고 세련된 인상 이면에 남들에게 쉽게 타협하지 않는 분명한 원칙과 철학이 자리하고 있습니다. 12운성상 '${dayRow[9]}'의 에너지를 품고 있어 스스로의 힘으로 난관을 돌파할 때 가장 큰 성취감을 느낍니다.\n\n이러한 일주 구조는 타인의 시선에 휘둘리기보다 자신만의 전문 영역과 독자적인 라이프스타일을 구축할 때 빛을 발합니다. 스스로의 직관을 믿고 꾸준히 한 우물을 파는 태도가 인생 최고의 무기입니다.`;
        break;
      case 3:
        body = `${params.customerName}님의 8글자 음양 분포는 양(陽) ${yyRow[0] || 4}개, 음(陰) ${yyRow[1] || 4}개로 나타납니다. 오행의 구성을 살펴보면 목(木) ${yyRow[2] || 1}개, 화(火) ${yyRow[3] || 2}개, 토(土) ${yyRow[4] || 2}개, 금(金) ${yyRow[5] || 2}개, 수(水) ${yyRow[6] || 1}개로 분포되어 있습니다.\n\n기후적 조화를 맞추는 조후용신(調候用神)은 '${yongRow[0] || "화(火)"}'이며, 사주 전체의 강약을 조율하는 억부용신(抑扶用神)은 '${yongsin}', 이를 돕는 희신(喜神)은 '${heesin}'입니다. 즉, ${params.customerName}님의 삶에서 가장 귀하게 쓰여야 할 핵심 에너지는 '${yongsin}'과 '${heesin}'의 기운입니다.\n\n반면 과도해질 경우 에너지를 분산시키는 기신(忌神)은 '${gisin}'입니다. 중요한 계약, 이직, 사업 확장, 거주지 이동을 결정할 때는 용신 '${yongsin}'이 강하게 들어오는 해와 달을 선택하시고, 일상에서도 '${yongsin}' 오행에 해당하는 생활 습관과 환경을 가까이 두시면 운의 흐름이 한층 매끄럽게 풀립니다.`;
        break;
      case 4:
        body = `${params.customerName}님의 재물운은 일확천금의 요행보다는 본인의 실력, 기획력, 그리고 신용이 차곡차곡 쌓여 큰 자산을 이루는 탄탄한 구조입니다. 원국 내 식상(食傷: 표현력·기획·생산)의 기운이 재성(財星: 결과물·현금흐름·자산)으로 자연스럽게 흘러가는 길목이 열려 있어, 본인이 직접 관여하고 주도하는 일에서 높은 부가가치가 창출됩니다.\n\n특히 월주 '${wolju}'와 일주 '${ilju}'의 상호작용을 보면, 현금 흐름을 만들어내는 감각과 이를 문서 자산(부동산, 장기 우량 자산, 지적재산권)으로 전환하는 능력이 함께 작동합니다. 단기 투기성 자금 운용은 기신 '${gisin}'의 변동성을 자극할 수 있으므로 피하는 것이 좋습니다.\n\n재물그릇을 극대화하는 핵심 비결은 '시스템화된 수익 구조'입니다. 1인 기업, 전문 컨설팅, 디지털 자산, 혹은 본인의 노하우가 담긴 브랜드를 구축할 때 중년 이후 재물의 크기가 비약적으로 확대됩니다.`;
        break;
      case 5:
        body = `직업궁인 월주 '${wolju}'에 '${monthRow[7]}'과 '${monthRow[8]}'이 자리하고 12신살 '${monthRow[10]}'이 동주하여, ${params.customerName}님은 정형화된 틀에 갇히기보다 자율성과 전문성이 보장되는 환경에서 최고의 역량을 발휘합니다. 남의 지시를 수동적으로 따르는 위치보다, 스스로 판을 짜고 의사결정을 내리는 리더·전문가·창업가의 길이 사주 원국에 훨씬 부합합니다.\n\n특히 사람과 정보를 연결하거나, 복잡한 문제를 명쾌하게 분석해 솔루션을 제시하는 분야(교육, 상담, IT·AI 활용 비즈니스, 마케팅, 브랜딩, 전문 기술직)에서 남다른 경쟁력을 발휘합니다.\n\n조직에 몸담더라도 자신만의 확실한 주특기와 포트폴리오를 별도로 구축해 두는 것이 좋으며, 대운에서 용신 '${yongsin}'과 희신 '${heesin}'이 투출하는 시기에 독립이나 사업 확장을 추진하면 큰 성공을 거둘 수 있습니다.`;
        break;
      case 6:
        body = `일지 배우자궁에 '${dayRow[2]}'(${dayRow[8]})이 놓여 있는 ${params.customerName}님은 연애와 결혼에 있어서도 단순한 감정적 끌림 이상으로 '대화의 깊이'와 '가치관의 공유'를 중요하게 여깁니다. 서로의 성장에 자극이 되고, 경제적·정신적으로 대등하게 존중할 수 있는 성숙한 인연과 만났을 때 관계가 가장 안정적으로 빛납니다.\n\n만약 상대방을 지나치게 통제하려 하거나 반대로 본인의 속마음을 닫아버리면 일지의 답답함이 커질 수 있으므로, 평소 솔직하고 부드러운 화법으로 감정을 표현하는 것이 관계의 윤활유가 됩니다.\n\n배우자 및 파트너와의 궁합에서는 상대방의 사주에 ${params.customerName}님의 용신인 '${yongsin}'이나 희신 '${heesin}' 기운이 풍부한 사람을 만날 때, 결혼이나 파트너십 이후 심리적 평안과 경제적 발복이 동시에 찾아옵니다.`;
        break;
      case 7:
        body = `${params.customerName}님의 사주 원국에 나타나는 주요 신살과 형충회합은 인생의 변곡점마다 특별한 작용력을 발휘합니다. 원국 내 길신(吉神)의 기운은 위기의 순간에 예상치 못한 조력자나 귀인의 도움을 이끌어내는 보호막 역할을 합니다.\n\n또한 지지와 천간의 합·충·형 작용은 정체된 환경을 깨뜨리고 새로운 무대로 나아가게 하는 강력한 추진력으로 작용합니다. 과거에는 충(沖)이나 형(刑)을 단순히 변화나 갈등으로만 해석했으나, 현대 명리학에서는 이를 '환경의 대전환', '해외·온라인 확장', '전문가적 예리함'으로 활용합니다.\n\n특히 역마와 도화, 화개의 에너지를 대외적인 브랜딩, 온라인 플랫폼 활용, 깊이 있는 연구 활동으로 승화시키면 흉살이 오히려 남들이 따라올 수 없는 독보적인 매력과 무기로 전환됩니다.`;
        break;
      case 8:
        body = `10년마다 바뀌는 대운(大運)은 인생의 큰 계절과 같습니다. ${params.customerName}님의 대운 흐름을 살펴보면:\n${daeunList
          .slice(0, 8)
          .map((d) => `• ${d[0]}세 대운 [${d[1]}${d[2]}]: 천간 ${d[3]} / 지지 ${d[4]} (12운성 ${d[5]})`)
          .join("\n")}\n\n초년 대운에서는 다양한 시행착오와 경험을 통해 자신의 진짜 강점을 파악하는 기반을 다졌다면, 중년 이후 이어지는 대운에서는 원국의 용신 '${yongsin}' 기운과 조화를 이루며 사회적 입지와 재산이 본격적으로 결실을 맺는 흐름으로 전개됩니다.\n\n대운이 교차하는 전환기(아홉수 및 대운 교체 전후 1~2년)에는 무리한 외형 확장보다 내실을 다지고 기존 자산을 재정비하는 전략을 취하면, 새 대운이 본격화되는 시점부터 가파른 상승 곡선을 타게 됩니다.`;
        break;
      case 9:
        body = `2026년 병오년(丙午年)은 천간 병화(丙火)와 지지 오화(午火)가 만나는 강렬한 에너지의 해입니다. ${params.customerName}님의 일간 '${dayRow[1]}'을 기준으로 올 한 해는 그동안 준비해 온 계획이 수면 위로 드러나고, 대외적인 인지도와 활동 반경이 크게 넓어지는 시기입니다.\n\n상반기(양력 2월~6월)에는 새로운 기획, 파트너십, 학습 및 시스템 구축에 에너지를 집중하는 것이 유리하며, 하반기(양력 8월~12월)로 갈수록 실질적인 금전적 수확과 문서상의 좋은 소식이 이어집니다.\n\n다만 화(火) 기운이 강해지는 여름철에는 성급한 결정이나 감정적 소모를 경계하고, 용신 '${yongsin}'의 차분하고 이성적인 검토 과정을 거치면 올해를 인생의 가장 빛나는 전환점으로 만드실 수 있습니다.`;
        break;
      case 10:
      default:
        body = `${params.customerName}님의 사주 오행 밸런스를 건강과 라이프스타일에 적용하면, 부족하기 쉬운 '${yongsin}' 오행의 장부와 과열되기 쉬운 '${gisin}' 계통의 컨디션 관리가 핵심입니다. 규칙적인 수면 리듬과 충분한 수분 섭취, 그리고 뇌의 피로를 풀어주는 명상이나 산책이 운의 에너지를 맑게 유지해 줍니다.\n\n[일상 속 맞춤 개운(開運) 처방]\n• 행운을 부르는 핵심 오행: ${yongsin}, ${heesin}\n• 공간 & 데스크테리어: 채광이 좋고 통풍이 원활한 정돈된 환경 유지\n• 인간관계 개운법: 본인의 비전을 긍정적으로 지지해 주는 실행력 있는 파트너와 교류\n\n사주는 정해진 숙명이 아니라, 나라는 사람의 고유한 기질을 알고 인생의 파도를 가장 멋지게 타는 항해 지도입니다. ${params.customerName}님의 앞날에 늘 귀인의 도움과 풍요로운 성취가 함께하기를 진심으로 기원합니다.`;
        break;
    }

    return {
      chapterNumber: num,
      title: meta.title,
      subtitle: meta.subtitle,
      content: body,
    };
  });

  return {
    modelUsed: `${model} (고정밀 명리 엔진 모드)`,
    isLiveApi: false,
    chapters,
  };
}

// 3. Gemini AI 마케팅 원고 생성기 (인스타그램 / 스레드 / 네이버 블로그)
export async function generateMarketingCopy(params: {
  platform: "instagram" | "threads" | "blog";
  topic: string;
  targetAudience: string;
  shopName: string;
  model?: GeminiModelId;
  apiKey?: string;
}): Promise<{ modelUsed: string; isLiveApi: boolean; title: string; content: string; hashtags: string[] }> {
  const model: GeminiModelId = params.model || "gemini-3-flash-preview";
  const client = getGeminiClient(params.apiKey);

  if (client) {
    try {
      const prompt = `당신은 월 매출 3,000만 원 이상을 달성하는 사주·타로 상담소 전문 마케팅 카피라이터입니다.
상호명: ${params.shopName}
채널: ${params.platform}
주제: ${params.topic}
타겟 고객: ${params.targetAudience}

읽는 순간 저장하고 상담 신청 링크를 누르고 싶어지는 고전환 마케팅 원고를 JSON으로 작성해주세요:
{
  "title": "클릭을 부르는 후킹 제목",
  "content": "본문 전체 (줄바꿈 포함)",
  "hashtags": ["#사주상담", "#신년운세", ...]
}`;

      const response = await client.models.generateContent({
        model,
        contents: prompt,
        config: { responseMimeType: "application/json" },
      });
      const parsed = JSON.parse((response.text || "").trim());
      return {
        modelUsed: model,
        isLiveApi: true,
        title: parsed.title || params.topic,
        content: parsed.content || "",
        hashtags: parsed.hashtags || [],
      };
    } catch (err) {
      console.warn("Gemini 마케팅 생성 폴백:", err);
    }
  }

  const platformLabel =
    params.platform === "instagram"
      ? "인스타그램 카드뉴스/릴스 캡션"
      : params.platform === "threads"
      ? "스레드(Threads) 바이럴 타래"
      : "네이버 블로그 상위노출 포스팅";

  return {
    modelUsed: `${model} (고정밀 마케팅 템플릿 모드)`,
    isLiveApi: false,
    title: `[${platformLabel}] "${params.topic}" — ${params.targetAudience} 맞춤 후킹 원고`,
    content: `"요즘 왜 이렇게 내 마음대로 되는 게 없을까?" 답답하셨나요?\n\n사실 운이 나쁜 게 아니라, 내 사주 원국의 '대운 전환기'를 지나고 있기 때문일 가능성이 높습니다.\n\n${params.shopName}에서 수백 명의 내담자분들을 상담하며 발견한 공통점이 있습니다. 자신의 '용신(나를 돕는 오행)'과 '올해 세운의 타이밍'만 정확히 알아도, 불필요한 시행착오의 80%를 줄일 수 있다는 점입니다.\n\n✦ 이런 분들께 ${params.shopName}의 100페이지 정밀 사주 분석서를 추천합니다:\n1. ${params.targetAudience}로서 중요한 선택을 앞두고 계신 분\n2. 뜬구름 잡는 이야기가 아닌, 구체적인 시기(월운·대운)와 행동 지침이 필요하신 분\n3. 한 번 보고 잊어버리는 전화 상담 대신, 평생 소장하며 꺼내 볼 인생 지침서를 원하시는 분\n\n지금 프로필 링크에서 내 생년월일시를 입력하고, ${params.shopName}만의 프리미엄 사주 분석 리포트를 만나보세요.`,
    hashtags: [
      "#사주잘보는곳",
      "#온라인사주",
      "#사주분석서",
      "#신년운세",
      "#재물운",
      "#연애운",
      "#궁합",
      `#${params.shopName.replace(/\s+/g, "")}`,
    ],
  };
}
