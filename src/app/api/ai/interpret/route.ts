// POST /api/ai/interpret
// 만세력 조회 결과에 대한 Google Gemini 최신 모델(gemini-3-flash-preview / gemini-3-pro-preview) 실시간 사주 총평 생성

import { NextRequest, NextResponse } from "next/server";
import { generateSajuQuickSummary, GeminiModelId } from "@/lib/gemini-service";
import { computeManse } from "@/lib/manse-engine";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      name = "내담자",
      birthDate = "1990-07-15",
      birthTime = "20:30",
      calendar = "solar",
      gender = "female",
      raw: providedRaw,
      model = "gemini-3-flash-preview",
      apiKey,
    } = body;

    const raw =
      providedRaw ||
      computeManse({
        birthDate,
        birthTime,
        calendar,
        gender,
      });

    const result = await generateSajuQuickSummary({
      name,
      birthDate,
      birthTime,
      calendar,
      gender,
      raw,
      model: model as GeminiModelId,
      apiKey,
    });

    return NextResponse.json(result, { status: 200 });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Gemini 사주 분석 중 오류가 발생했습니다.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
