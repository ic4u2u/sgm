// src/app/api/manse/compute/route.ts
import { NextRequest, NextResponse } from "next/server";
import { computeManse, ManseInput } from "@/lib/manse-engine";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => null);
    if (!body) {
      return NextResponse.json(
        { error: "잘못된 요청 형식입니다." },
        { status: 400 }
      );
    }

    // 스팸 방지 허니팟(website) 체크
    if (body.website && String(body.website).trim() !== "") {
      return NextResponse.json(
        { error: "만세력을 계산하지 못했습니다." },
        { status: 400 }
      );
    }

    const { birthDate, birthTime, time, hourBranch, calendar, isLeapMonth, gender, name } = body;

    const cleanDate = String(birthDate || "").replace(/\D/g, "");
    if (!/^\d{8}$/.test(cleanDate)) {
      return NextResponse.json(
        { error: "생년월일 형식이 올바르지 않습니다." },
        { status: 400 }
      );
    }

    const year = parseInt(cleanDate.slice(0, 4), 10);
    const month = parseInt(cleanDate.slice(4, 6), 10);
    const day = parseInt(cleanDate.slice(6, 8), 10);

    if (year < 1900 || year > 2050 || month < 1 || month > 12 || day < 1 || day > 31) {
      return NextResponse.json(
        { error: "유효한 생년월일 범위(1900~2050년)를 입력해 주세요." },
        { status: 400 }
      );
    }

    const input: ManseInput = {
      name: name ? String(name).trim() : "검증",
      birthDate: cleanDate,
      time: time ? String(time).trim() : undefined,
      birthTime: birthTime ? String(birthTime).trim() : undefined,
      hourBranch: hourBranch ? String(hourBranch).trim() : undefined,
      calendar: ["solar", "lunar", "leap_lunar"].includes(calendar) ? calendar : "solar",
      isLeapMonth: Boolean(isLeapMonth) || calendar === "leap_lunar",
      gender: gender === "male" || gender === "M" ? "male" : "female",
    };

    const raw = computeManse(input);

    return NextResponse.json({ raw });
  } catch (err) {
    console.error("[/api/manse/compute] Error:", err);
    return NextResponse.json(
      { error: "만세력을 계산하지 못했습니다. 입력한 날짜(윤달 등)를 확인해 주세요." },
      { status: 500 }
    );
  }
}
