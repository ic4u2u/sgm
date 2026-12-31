import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "GYEOL | 결 — 사주 · 관상 · MBTI 프라이빗 예약",
  description:
    "사주(타고난 결), 관상(드러난 결), MBTI(마음의 결)를 동시에 읽는 100% 디지털 프라이빗 아틀리에. 웹북·인쇄 PDF·음성 브리핑·디지털 결 부적.",
};

export default function PartnerLandingLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
