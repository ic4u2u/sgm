import { NextResponse } from "next/server";
import { computeManseData, ManseRawData } from "@/lib/manse-engine";
import { generateFullSajuReport, GeminiModelId } from "@/lib/gemini-service";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      customerName = "고객",
      birthDate = "1990-01-01",
      birthTime = "12:00",
      calendar = "solar",
      gender = "female",
      raw: providedRaw,
      partnerName,
      partnerBirthDate,
      partnerBirthTime,
      partnerCalendar = "solar",
      partnerGender = "male",
      partnerRaw: providedPartnerRaw,
      productCategory = "comprehensive",
      productName = "프리미엄 100p 종합 사주 분석서",
      model = "gemini-3-flash-preview",
      apiKey,
      customTemplates,
    } = body;

    const raw: ManseRawData =
      providedRaw && providedRaw.pillar
        ? providedRaw
        : computeManseData({
            birthDate,
            birthTime: birthTime || null,
            calendar: calendar as "solar" | "lunar" | "leap",
            gender: gender as "male" | "female",
          });

    let partnerRaw: ManseRawData | null = providedPartnerRaw || null;
    if (!partnerRaw && partnerName && partnerBirthDate) {
      partnerRaw = computeManseData({
        birthDate: partnerBirthDate,
        birthTime: partnerBirthTime || null,
        calendar: partnerCalendar as "solar" | "lunar" | "leap",
        gender: partnerGender as "male" | "female",
      });
    }

    const selectedModel: GeminiModelId =
      model === "gemini-3-pro-preview" ? "gemini-3-pro-preview" : "gemini-3-flash-preview";

    const reportResult = await generateFullSajuReport({
      customerName,
      raw,
      partnerName,
      partnerRaw,
      productCategory,
      productName,
      model: selectedModel,
      apiKey,
      customTemplates,
    });

    return NextResponse.json({
      success: true,
      raw,
      partnerRaw,
      ...reportResult,
    });
  } catch (error) {
    console.error("[/api/ai/generate-report] 오류:", error);
    return NextResponse.json(
      { error: "Gemini 리포트 생성 중 오류가 발생했습니다." },
      { status: 500 }
    );
  }
}
