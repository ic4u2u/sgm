import { NextResponse } from "next/server";
import { generateMarketingCopy, GeminiModelId } from "@/lib/gemini-service";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      platform = "instagram",
      topic = "2026 병오년 신년운세 & 대운 전환기",
      targetAudience = "이직·창업·연애 고민이 깊은 2040 직장인 및 1인 기업가",
      shopName = "청담 사주랩",
      model = "gemini-3-flash-preview",
      apiKey,
    } = body;

    const selectedModel: GeminiModelId =
      model === "gemini-3-pro-preview" ? "gemini-3-pro-preview" : "gemini-3-flash-preview";

    const result = await generateMarketingCopy({
      platform: platform as "instagram" | "threads" | "blog",
      topic,
      targetAudience,
      shopName,
      model: selectedModel,
      apiKey,
    });

    return NextResponse.json({
      success: true,
      ...result,
    });
  } catch (error) {
    console.error("[/api/ai/marketing] 오류:", error);
    return NextResponse.json(
      { error: "Gemini 마케팅 원고 생성 중 오류가 발생했습니다." },
      { status: 500 }
    );
  }
}
