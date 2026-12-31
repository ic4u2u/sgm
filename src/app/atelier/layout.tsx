import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "GYEOL | 결 — Private Atelier",
  description:
    "타고난 결(사주), 드러난 결(관상), 마음의 결(MBTI)을 로컬 보안 익명화 구조로 교차 분석하는 2030 하이엔드 프라이빗 전략 아틀리에.",
};

export default function AtelierLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
