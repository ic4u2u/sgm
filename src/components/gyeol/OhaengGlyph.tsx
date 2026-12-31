"use client";

import React from "react";
import type { OhaengAmuletStyle } from "@/lib/gyeol-digital-catalog";

interface OhaengGlyphProps {
  element: OhaengAmuletStyle["id"];
  accent: string;
  accentSoft: string;
  className?: string;
}

const HANJA_MAP: Record<OhaengAmuletStyle["id"], string> = {
  earth: "土",
  metal: "金",
  water: "水",
  fire: "火",
  wood: "木",
};

/**
 * 디자인 전문가 추천안 (투톤 하이엔드 인장):
 * - 배경 레이어: 오행의 의미를 담은 깔끔하고 알아보기 쉬운 상징 일러스트(은은한 오행 컬러)
 * - 전면 레이어: 한눈에 읽히는 정통 세리프/붓글씨 한자(화이트-골드-오행 림 메탈릭 그라데이션)
 */
export function OhaengGlyph({
  element,
  accent,
  accentSoft,
  className = "w-[78px] h-[78px]",
}: OhaengGlyphProps) {
  const textGradId = `gyeol-text-grad-${element}`;
  const artGradId = `gyeol-art-grad-${element}`;

  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      className={`${className} overflow-visible gyeol-hanja-alive gyeol-emblem-${element}`}
      aria-label={HANJA_MAP[element]}
    >
      <defs>
        {/* 전면 한자: 고급스러운 백색~샴페인/오행 메탈릭 그라데이션 */}
        <linearGradient id={textGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="40%" stopColor={accent} />
          <stop offset="85%" stopColor={accentSoft} />
          <stop offset="100%" stopColor="#FFF7E8" />
        </linearGradient>

        {/* 배경 상징 그림: 은은하고 깊이 있는 오행 컬러 */}
        <linearGradient id={artGradId} x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor={accent} stopOpacity="0.48" />
          <stop offset="100%" stopColor={accentSoft} stopOpacity="0.08" />
        </linearGradient>
      </defs>

      {/* Layer 1: 각 오행의 의미를 담은 깔끔한 상징 그림(일러스트) */}
      {element === "earth" && (
        <g>
          {/* 겹쳐진 산봉우리와 대지 지층 */}
          <path
            d="M12 88 L42 48 L56 66 L74 38 L108 88 Z"
            fill={`url(#${artGradId})`}
            stroke={accent}
            strokeWidth="1.2"
            strokeOpacity="0.42"
          />
          <path
            d="M16 94 Q60 88 104 94"
            stroke={accent}
            strokeWidth="1.5"
            strokeOpacity="0.5"
            strokeLinecap="round"
          />
          <polygon points="74,25 77,31 83,34 77,37 74,43 71,37 65,34 71,31" fill={accent} opacity="0.65" />
        </g>
      )}

      {element === "metal" && (
        <g>
          {/* 선명하게 컷팅된 다이아몬드(보석/금속 결정) 실루엣 */}
          <polygon
            points="38,26 82,26 100,48 60,100 20,48"
            fill={`url(#${artGradId})`}
            stroke={accent}
            strokeWidth="1.2"
            strokeOpacity="0.45"
          />
          <polyline
            points="20,48 100,48"
            stroke={accent}
            strokeWidth="0.9"
            strokeOpacity="0.35"
          />
          <polyline
            points="38,26 48,48 60,100 72,48 82,26"
            stroke={accent}
            strokeWidth="0.8"
            strokeOpacity="0.28"
          />
          <polygon points="60,12 62.5,18 68.5,20.5 62.5,23 60,29 57.5,23 51.5,20.5 57.5,18" fill="#FFFFFF" opacity="0.85" />
        </g>
      )}

      {element === "water" && (
        <g>
          {/* 유려한 물방울 아우라와 잔잔한 동심원 물결 */}
          <path
            d="M60 16 C82 44 96 62 96 76 C96 95 80 106 60 106 C40 106 24 95 24 76 C24 62 38 44 60 16 Z"
            fill={`url(#${artGradId})`}
            stroke={accent}
            strokeWidth="1.1"
            strokeOpacity="0.4"
          />
          <path
            d="M16 86 Q38 78 60 86 T104 86"
            stroke={accent}
            strokeWidth="1.3"
            strokeOpacity="0.45"
            strokeLinecap="round"
          />
          <path
            d="M24 96 Q42 90 60 96 T96 96"
            stroke={accentSoft}
            strokeWidth="1.1"
            strokeOpacity="0.35"
            strokeLinecap="round"
          />
        </g>
      )}

      {element === "fire" && (
        <g>
          {/* 은은하게 타오르는 연꽃 불꽃 실루엣 */}
          <path
            d="M60 14 C78 36 96 52 90 78 C84 98 36 98 30 78 C24 52 42 36 60 14 Z"
            fill={`url(#${artGradId})`}
            stroke={accent}
            strokeWidth="1.2"
            strokeOpacity="0.44"
          />
          <path
            d="M60 32 C70 46 78 58 74 74 C70 86 50 86 46 74 C42 58 50 46 60 32 Z"
            stroke={accent}
            strokeWidth="0.9"
            strokeOpacity="0.35"
          />
          <circle cx="60" cy="14" r="2.8" fill="#FFFFFF" opacity="0.82" />
        </g>
      )}

      {element === "wood" && (
        <g>
          {/* 부드러운 숲의 나뭇잎(아치형 수관) 실루엣 */}
          <path
            d="M60 16 C86 24 100 44 96 68 C92 88 76 96 60 96 C44 96 28 88 24 68 C20 44 34 24 60 16 Z"
            fill={`url(#${artGradId})`}
            stroke={accent}
            strokeWidth="1.1"
            strokeOpacity="0.38"
          />
          <path
            d="M60 12 C52 6 43 9 41 17 C49 19 56 17 60 12 Z"
            fill={accent}
            opacity="0.72"
          />
          <path
            d="M60 12 C68 6 77 9 79 17 C71 19 64 17 60 12 Z"
            fill={accentSoft}
            opacity="0.68"
          />
        </g>
      )}

      {/* Layer 2: 한눈에 명확하게 읽히는 정통 세리프/명조 한자 (가독성 100%) */}
      <text
        x="60"
        y="63"
        textAnchor="middle"
        dominantBaseline="central"
        fill={`url(#${textGradId})`}
        stroke="#09090B"
        strokeWidth="3.2"
        paintOrder="stroke fill"
        strokeOpacity="0.55"
        style={{
          fontSize: "62px",
          fontFamily: '"Noto Serif KR", "AppleMyungjo", "Batang", Georgia, serif',
          fontWeight: 600,
        }}
      >
        {HANJA_MAP[element]}
      </text>
    </svg>
  );
}
