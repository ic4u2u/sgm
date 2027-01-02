// src/app/api/ai/persona-analyze/route.ts
// POST /api/ai/persona-analyze
// 사주랩(sajulab.kr) 정밀 만세력 + Google Gemini 3 Vision(관상) + MBTI 16유형 트리플 통합 분석 API
// + Atelier Zero-Leak privacyMode(익명화 서버 라우팅) & editorial 톤 지원

import { NextRequest, NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";
import {
  FaceFeatureInput,
  MbtiType,
  runPersonaTripleAnalysis,
} from "@/lib/face-mbti-engine";
import { anonymizeForCloudAI } from "@/lib/atelier-config";
import { GWANSANG_EXPERT_PROMPT_BLOCK } from "@/lib/gwansang-knowledge";
import { TRIPLE_SYNTHESIS_PROMPT_BLOCK } from "@/lib/saju-mbti-knowledge";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      name = "김민서",
      birthDate = "1998-05-21",
      birthTime = "14:30",
      calendar = "solar",
      gender = "female",
      actualMbti = "ENFP",
      faceFeatures = {
        faceShape: "oval",
        eyeType: "sparkling_dohwa",
        noseType: "high_straight",
        mouthType: "upward_corners",
        browType: "soft_arch",
      },
      imageBase64,
      imageMimeType = "image/jpeg",
      model = "gemini-3-flash-preview",
      apiKey,
      privacyMode = false,
      tone = "studio",
      concernText = "",
      clientCode = "VIP-ATELIER-01",
    } = body as {
      name?: string;
      birthDate?: string;
      birthTime?: string;
      calendar?: "solar" | "lunar" | "leap";
      gender?: "female" | "male";
      actualMbti?: MbtiType;
      faceFeatures?: FaceFeatureInput;
      imageBase64?: string;
      imageMimeType?: string;
      model?: "gemini-3-flash-preview" | "gemini-3-pro-preview";
      apiKey?: string;
      privacyMode?: boolean;
      tone?: "studio" | "editorial";
      concernText?: string;
      clientCode?: string;
    };

    // 1. 정밀 만세력 + 선천 사주 MBTI + 관상 스코어링 실행 (서버 내부 연산)
    const analysis = runPersonaTripleAnalysis({
      name,
      birthDate,
      birthTime,
      calendar,
      gender,
      actualMbti,
      faceFeatures,
      hasPhoto: Boolean(imageBase64),
    });

    // 2. privacyMode 활성화 시 클라우드 AI로 나가기 전 개인식별정보/원본 사진 제거
    const anonymized = privacyMode
      ? anonymizeForCloudAI(analysis, concernText, clientCode)
      : null;

    const resolvedKey = (apiKey || process.env.GEMINI_API_KEY || "").trim();
    let aiDeepNarrative = "";
    let usedLiveGemini = false;

    const systemPrompt =
      tone === "editorial" && anonymized
        ? `당신은 2030 리더·전문직·창업가를 전담하는 최고급 프라이빗 인생 전략 아틀리에의 수석 어드바이저입니다.
격식 있고 절제된 에디토리얼 문체(존댓말, 과장·반말·자극적 표현 금지)로 아래 익명화된 3축 데이터를 바탕으로 심층 전략 도시에(Dossier)를 마크다운으로 작성하세요.

[익명화 분석 데이터]
- 고객 코드: ${anonymized.clientToken} (${anonymized.genderLabel})
- 사주 원국: ${anonymized.pillarsText} / 일간: ${anonymized.dayMaster}
- 오행 분포: 최다 ${anonymized.dominantElement}, 부족 ${anonymized.lackingElement}, 용신 ${anonymized.yongsin}
- 주요 신살: ${analysis.sajuSummary.specialStars.join(", ")}
- MBTI 정합성: 선천 본캐 ${anonymized.innateMbti} vs 사회적 부캐 ${anonymized.actualMbti} (일치도 ${anonymized.syncRate}%)
- 관상 아키타입: ${anonymized.animalType} (종합 ${anonymized.scores.overall} / 도화 ${anonymized.scores.charm} / 재물 ${anonymized.scores.wealth} / 커리어 ${anonymized.scores.career})
- 핵심 고민: ${anonymized.concernCategory}

[작성 목차]
### I. 본캐(사주 ${anonymized.innateMbti}) × 부캐(현실 ${anonymized.actualMbti}) 정합성 진단
### II. 관상 아우라(${anonymized.animalType}) 및 퍼스널 이미지 디렉션
### III. 관계·파트너십 조화 전략
### IV. 의사결정 타이밍 및 개운 리추얼

${GWANSANG_EXPERT_PROMPT_BLOCK}

${TRIPLE_SYNTHESIS_PROMPT_BLOCK}`
        : `당신은 2030 세대에게 폭발적인 인기를 끌고 있는 대한민국 최고의 '사주 × 관상 × MBTI 하이브리드 분석가'입니다.
다음 데이터를 바탕으로 내담자(${privacyMode && anonymized ? anonymized.clientToken : `${analysis.profile.name}님`})만을 위한 소름 돋고 트렌디한 4가지 심층 브리핑을 마크다운 형식으로 작성하세요.

[분석 기초 데이터]
- 대상/성별: ${privacyMode && anonymized ? anonymized.clientToken : analysis.profile.name} (${analysis.profile.gender === "female" ? "여성" : "남성"})
- 사주 원국: ${analysis.sajuSummary.pillarsText} (일주: ${analysis.sajuSummary.dayPillar}, ${analysis.sajuSummary.dayMasterName})
- 오행 분포: 최다 오행 ${analysis.sajuSummary.dominantElement}, 부족 오행 ${analysis.sajuSummary.lackingElement}, 용신(행운 오행) ${analysis.sajuSummary.yongsin}
- 주요 신살: ${analysis.sajuSummary.specialStars.join(", ")}
- 현실 MBTI(부캐): ${analysis.mbtiGap.actualMbti} vs 사주 선천 MBTI(본캐): ${analysis.innateMbti.type} (싱크로율 ${analysis.mbtiGap.syncRate}%)
- 관상 동물상 & 특징: ${analysis.faceReading.animalType} (도화지수 ${analysis.faceReading.charmIndex}점, 재물지수 ${analysis.faceReading.wealthIndex}점, 커리어지수 ${analysis.faceReading.careerIndex}점)

[작성 목차]
### 1. 🔥 본캐(사주 ${analysis.innateMbti.type}) vs 부캐(현실 ${analysis.mbtiGap.actualMbti}) 팩폭 해부
### 2. 🦊 관상(${analysis.faceReading.animalType})과 사주 원국이 만드는 치명적 시너지
### 3. 💘 2030 연애·플러팅 필승 전략 & 나에게 꽂히는 이성 타입
### 4. 💰 3년 내 터질 재물·커리어 대운 타이밍 & 개운 루틴

${GWANSANG_EXPERT_PROMPT_BLOCK}

${TRIPLE_SYNTHESIS_PROMPT_BLOCK}`;

    if (resolvedKey) {
      try {
        const ai = new GoogleGenAI({ apiKey: resolvedKey });
        const contents: Array<Record<string, unknown> | string> = [];

        // privacyMode일 때는 원본 얼굴 사진을 절대 클라우드 LLM으로 전송하지 않음
        if (imageBase64 && !privacyMode) {
          const cleanBase64 = imageBase64.replace(/^data:image\/\w+;base64,/, "");
          contents.push({
            inlineData: {
              data: cleanBase64,
              mimeType: imageMimeType,
            },
          });
          contents.push(
            `${systemPrompt}\n\n첨부된 얼굴 사진을 《마의상법》 삼정 비율(상·중·하정), 《신상전편》 오관(눈 감찰관·코 심변관·입 출납관), 《빙감》의 생기·기색, 그리고 현대 첫인상 심리학(신뢰도·유능성·미세 표정) 기준으로 세밀하게 읽어내어, 근거 있는 해석과 당장 실천 가능한 이미지·개운 조언을 제시하세요. 단정적 미신이나 공포 표현은 절대 사용하지 마세요.`
          );
        } else {
          contents.push(systemPrompt);
        }

        const response = await ai.models.generateContent({
          model,
          contents,
        });

        if (response.text) {
          aiDeepNarrative = response.text;
          usedLiveGemini = true;
        }
      } catch (err) {
        console.warn("[Gemini 3 Persona API fallback triggered]:", err);
      }
    }

    // 3. API 키 미설정 시에도 즉시 시연 가능한 고품질 폴백 해설 생성
    if (!aiDeepNarrative) {
      if (tone === "editorial") {
        const displayLabel = anonymized ? anonymized.clientToken : analysis.profile.name;
        aiDeepNarrative = `### I. 본캐(사주 ${analysis.innateMbti.type}) × 부캐(현실 ${analysis.mbtiGap.actualMbti}) 정합성 진단
**"${analysis.mbtiGap.gapTitle}"**
${displayLabel} 님의 명식(${analysis.sajuSummary.dayPillar})과 현재 사회적 페르소나(**${analysis.mbtiGap.actualMbti}**)의 일치도는 **${analysis.mbtiGap.syncRate}%**입니다. 대외적인 판단과 커뮤니케이션에서는 ${analysis.mbtiGap.actualMbti}의 강점이 두드러지지만, 중요한 결정을 앞두고 에너지가 소모될 때에는 타고난 **${analysis.innateMbti.type}(${analysis.innateMbti.nickname})**의 리듬으로 돌아가는 경향이 뚜렷합니다.
- **외부에 비치는 인상(부캐):** ${analysis.mbtiGap.socialMask}
- **내면의 의사결정 기준(본캐):** ${analysis.mbtiGap.hiddenCore}

### II. 관상 아우라(${analysis.faceReading.animalType}) 및 퍼스널 이미지 디렉션
얼굴에 자리한 **${analysis.faceReading.animalType}** 인상과 사주의 **${analysis.sajuSummary.dayMasterName}** 기질이 조화를 이루며 차분한 설득력을 형성합니다.
- **핵심 지수:** 도화·매력 **${analysis.faceReading.charmIndex}점** · 재물·실행 **${analysis.faceReading.wealthIndex}점** · 커리어·신뢰 **${analysis.faceReading.careerIndex}점**
- **삼정 균형:** 초년 ${analysis.faceReading.samjeong.upper.ratio}% · 중년 ${analysis.faceReading.samjeong.middle.ratio}% · 말년 ${analysis.faceReading.samjeong.lower.ratio}%
- **이미지 처방:** 부족한 오행(**${analysis.sajuSummary.yongsin}**)을 보완하는 **${analysis.faceReading.luckyStyling.personalColor}** 계열의 포인트 아이템과 **${analysis.faceReading.luckyStyling.fashionMood}** 스타일링을 권장합니다.

### III. 관계·파트너십 조화 전략
현재 고민(**${anonymized?.concernCategory || concernText || "커리어 및 관계 균형"}**)을 풀 때에는 속도가 비슷한 상대보다, 부족한 오행(**${analysis.sajuSummary.yongsin}**)의 안정감을 채워주는 파트너와 역할을 분리하는 편이 장기적 성과와 정서적 안정을 동시에 높입니다.

### IV. 의사결정 타이밍 및 개운 리추얼
- **핵심 원칙:** 단기 반응보다 분기 단위의 일관된 브랜딩과 신뢰 자산을 축적할 때 **재백궁(${analysis.faceReading.wealthIndex}점)**의 잠재력이 가장 크게 발현됩니다.
- **추천 루틴:** 중요한 미팅·계약 전 **${analysis.faceReading.luckyStyling.luckyItem}**을(를) 활용하고, 결정 이력을 분기별로 기록해 패턴을 점검하시기 바랍니다.`;
      } else {
        aiDeepNarrative = `### 1. 🔥 본캐(사주 ${analysis.innateMbti.type}) vs 부캐(현실 ${analysis.mbtiGap.actualMbti}) 팩폭 해부
**"${analysis.mbtiGap.gapTitle}"**
${analysis.profile.name}님은 처음 만나는 자리나 직장·학교에서는 **${analysis.mbtiGap.actualMbti}** 특유의 센스와 사회적 매너로 분위기를 리드하지만, 타고난 사주 원국의 일주(**${analysis.sajuSummary.dayPillar}**)와 오행 에너지를 뜯어보면 내면 깊은 곳에는 **${analysis.innateMbti.type}(${analysis.innateMbti.nickname})**의 기질이 강하게 자리 잡고 있습니다.
- **남들이 보는 나 (부캐)**: ${analysis.mbtiGap.socialMask}
- **친해지면 나오는 나 (본캐)**: ${analysis.mbtiGap.hiddenCore}

### 2. ${analysis.faceReading.animalEmoji} 관상(${analysis.faceReading.animalType})과 사주 원국이 만드는 치명적 시너지
얼굴에 흐르는 **${analysis.faceReading.animalType}**의 에너지와 사주의 **${analysis.sajuSummary.dayMasterName}** 기운이 만나 독보적인 아우라를 만듭니다.
- **첫인상 & 도화력 (${analysis.faceReading.charmIndex}점)**: 가만히 있어도 시선이 머무는 눈매와 분위기를 지녔으며, 사주 내 **${analysis.sajuSummary.specialStars.slice(0, 2).join("·")}** 기운이 더해져 사람의 마음을 끌어당기는 설득력이 탁월합니다.
- **삼정(초년·중년·말년) 밸런스**: 초년(${analysis.faceReading.samjeong.upper.ratio}%)의 총명함이 중년(${analysis.faceReading.samjeong.middle.ratio}%)의 탄탄한 재물·커리어 성취로 이어지고, 말년(${analysis.faceReading.samjeong.lower.ratio}%)에는 내 사람들과 안정을 누리는 상승형 관상입니다.

### 3. 💘 2030 연애·플러팅 필승 전략 & 나에게 꽂히는 이성 타입
- **연애 스타일**: 처음엔 호기심과 설렘으로 시작하지만, 내 사주 본캐(**${analysis.innateMbti.type}**)의 결을 이해해 주는 사람을 만나면 한없이 깊어지는 스타일입니다.
- **최고의 궁합 파트너**: 내 부족한 오행인 **${analysis.sajuSummary.yongsin}** 기운을 채워주고, 나의 **${analysis.mbtiGap.actualMbti}** 텐션과 티키타카가 잘 맞으면서도 정서적 안정감을 주는 사람과 만났을 때 연애도 일도 함께 대박이 납니다.

### 4. 💰 다가올 재물·커리어 대운 타이밍 & 개운 루틴
- **재백궁(코) & 재물 지수 (${analysis.faceReading.wealthIndex}점)**: 단순한 월급쟁이 틀에 갇히기보다 본인의 감각·브랜딩·전문성을 전면에 내세울 때 큰 재물이 모입니다.
- **오늘부터 바로 쓰는 개운(開運) 시크릿**: 행운의 용신 컬러인 **${analysis.faceReading.luckyStyling.personalColor}** 포인트를 패션이나 소품에 활용하고, 미소 지을 때 입꼬리를 살짝 올리는 습관을 들이면 관상의 출납관(입)과 사주의 식상·재성 회로가 동시에 열립니다!`;
      }
    }

    analysis.aiDeepNarrative = aiDeepNarrative;

    return NextResponse.json(
      {
        analysis,
        modelUsed: model,
        usedLiveGemini,
        privacyAudit: {
          enabled: privacyMode,
          tone,
          clientToken: anonymized?.clientToken ?? null,
          strippedFields: anonymized?.strippedFields ?? [],
          photoBlockedFromCloud: Boolean(privacyMode && imageBase64),
        },
      },
      { status: 200 }
    );
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : "사주×관상×MBTI 분석 중 오류가 발생했습니다.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
