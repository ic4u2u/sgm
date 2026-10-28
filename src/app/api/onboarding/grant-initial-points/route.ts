import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => ({}));
    const { merchantId, merchantName = "청담 사주랩" } = body;

    return NextResponse.json({
      ok: true,
      merchantId: merchantId || "m-default-001",
      merchantName,
      grantedPoints: 300000,
      balanceAfter: 300000,
      note: "가맹점 초기 가입 축하 포인트 (300,000 P)",
      createdAt: new Date().toISOString(),
    });
  } catch (error) {
    console.error("[/api/onboarding/grant-initial-points] 오류:", error);
    return NextResponse.json(
      { error: "초기 포인트 지급 중 오류가 발생했습니다." },
      { status: 500 }
    );
  }
}
