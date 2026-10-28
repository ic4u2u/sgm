import React from "react";
import type { Metadata } from "next";
import "../manse/manse.css";
import {
  ManseScrollFx,
  ManseSpot,
  ManseCountUp,
  ManseTickerToggle,
  ManseBarStep,
  ManseVideoPlayer,
  ManseTrack,
} from "@/components/manse/ManseInteractive";

export const metadata: Metadata = {
  title: "카라반 수강생 성과 · 사알못 사주자동화 | 사주연구소",
  description:
    "디하클 사알못 사주자동화 수강생들이 카페 성과인증 게시판에 직접 올린 첫 수익 기록을 날짜순으로 정리했습니다.",
};

export default function CaravanPage() {
  return (
    <div className="manse">
      <ManseTrack page="caravan" />
      <ManseScrollFx />
      <nav className="f-nav" aria-label="주요">
        <div className="f-nav-pill">
          <a className="f-nav-brand" href="/caravan">
            <span className="f-nav-dot" aria-hidden="true"></span>사주는 카라반
          </a>
          <a className="f-nav-link" href="/manse" data-cta="nav_manse">
            무료 만세력
          </a>
          <a
            className="f-nav-cta"
            href="https://cafe.naver.com/dinohighclass/269960"
            target="_blank"
            rel="noopener noreferrer"
            data-cta="nav_enroll"
          >
            수강신청
          </a>
        </div>
      </nav>

      <main className="f-shell">
        <header className="f-cv-head">
          <div
            className="f-cv-logo f-card f-rise"
            style={{ "--d": "40ms" } as React.CSSProperties}
            data-fx="tilt"
          >
            <img
              alt="사주는 카라반 로고. 운을 배우고 인생을 바꾼다"
              width={900}
              height={900}
              decoding="async"
              src="/manse/caravan-logo.webp"
            />
          </div>
          <div>
            <h1 className="f-wh">
              <span className="f-w" style={{ "--i": 0, "--n": 4 } as React.CSSProperties}>
                카라반
              </span>{" "}
              <span className="f-w" style={{ "--i": 1, "--n": 4 } as React.CSSProperties}>
                수강생
              </span>{" "}
              <span className="f-w" style={{ "--i": 2, "--n": 4 } as React.CSSProperties}>
                성과인증
              </span>{" "}
              <span className="f-w" style={{ "--i": 3, "--n": 4 } as React.CSSProperties}>
                기록
              </span>
            </h1>
            <p className="f-rise" style={{ "--d": "160ms" } as React.CSSProperties}>
              디하클 카페 성과인증 게시판에 사알못 사주자동화 수강생이 직접 올린 글을 날짜순으로 셌어요. 첫 수익 인증은 1강 직후에 가장 많이 올라왔습니다.
            </p>
          </div>
        </header>

        {/* 1강 듣고 바로 통장에 입금 섹션 */}
        <section
          className="f-section f-res-section f-res-asec"
          id="results"
          aria-labelledby="results-title"
        >
          <div className="f-section-head f-res-head">
            <h2 id="results-title" className="f-wv f-res-h">
              <span className="f-w" style={{ "--i": 0, "--n": 5 } as React.CSSProperties}>
                1강
              </span>{" "}
              <span className="f-w" style={{ "--i": 1, "--n": 5 } as React.CSSProperties}>
                듣고
              </span>{" "}
              <span className="f-w" style={{ "--i": 2, "--n": 5 } as React.CSSProperties}>
                바로,
              </span>{" "}
              <span className="f-w f-mark" style={{ "--i": 3, "--n": 5 } as React.CSSProperties}>
                통장에
              </span>{" "}
              <span className="f-w f-mark" style={{ "--i": 4, "--n": 5 } as React.CSSProperties}>
                입금
              </span>
            </h2>
            <p data-fx="fill">
              <span className="f-fill-in" style={{ "--n": 16 } as React.CSSProperties}>
                {[
                  "2기",
                  "1강(5/8)",
                  "뒤",
                  "7일",
                  "동안",
                  "22명이",
                  "카페에",
                  "첫",
                  "수익을",
                  "인증했어요.",
                  "가장",
                  "빠른",
                  "인증은",
                  "1강",
                  "다음",
                  "날이었습니다.",
                ].map((word, idx) => (
                  <React.Fragment key={idx}>
                    <span className="f-fw" style={{ "--k": idx } as React.CSSProperties}>
                      {word}
                    </span>{" "}
                  </React.Fragment>
                ))}
              </span>
            </p>
          </div>

          <div className="f-fx-scale" data-fx="scale">
            <ManseCountUp className="f-card f-res f-appear">
              <div className="f-res-main">
                <div className="f-res-chart f-res-anim">
                  <figure className="f-res-fig">
                    <div className="f-res-lead">
                      <b
                        data-count=""
                        data-count-steps="1,2,4,9,17,20,22"
                        data-count-step="300"
                      >
                        22명
                      </b>
                      <span>2기 · 1강(5/8) 듣고 2강(5/15) 전까지 첫 수익을 인증한 수강생</span>
                    </div>
                    <div
                      className="f-res-plot"
                      role="img"
                      aria-label="1강 후 날짜별 첫 수익 인증 수: 1일 1명, 2일 1명, 3일 2명, 4일 5명, 5일 8명, 6일 3명, 7일 2명. 7일까지 누적 22명."
                    >
                      <span aria-hidden="true"></span>
                      <div className="f-res-col" aria-hidden="true">
                        <i className="f-res-dot" style={{ "--day": 0, "--j": 0 } as React.CSSProperties}></i>
                      </div>
                      <div className="f-res-col" aria-hidden="true">
                        <i className="f-res-dot is-mark" style={{ "--day": 1, "--j": 0 } as React.CSSProperties}></i>
                      </div>
                      <div className="f-res-col" aria-hidden="true">
                        <i className="f-res-dot" style={{ "--day": 2, "--j": 0 } as React.CSSProperties}></i>
                        <i className="f-res-dot is-mark" style={{ "--day": 2, "--j": 1 } as React.CSSProperties}></i>
                      </div>
                      <div className="f-res-col" aria-hidden="true">
                        <i className="f-res-dot" style={{ "--day": 3, "--j": 0 } as React.CSSProperties}></i>
                        <i className="f-res-dot" style={{ "--day": 3, "--j": 1 } as React.CSSProperties}></i>
                        <i className="f-res-dot is-mark" style={{ "--day": 3, "--j": 2 } as React.CSSProperties}></i>
                        <i className="f-res-dot" style={{ "--day": 3, "--j": 3 } as React.CSSProperties}></i>
                        <i className="f-res-dot" style={{ "--day": 3, "--j": 4 } as React.CSSProperties}></i>
                      </div>
                      <div className="f-res-col" aria-hidden="true">
                        <i className="f-res-dot is-mark" style={{ "--day": 4, "--j": 0 } as React.CSSProperties}></i>
                        <i className="f-res-dot" style={{ "--day": 4, "--j": 1 } as React.CSSProperties}></i>
                        <i className="f-res-dot" style={{ "--day": 4, "--j": 2 } as React.CSSProperties}></i>
                        <i className="f-res-dot" style={{ "--day": 4, "--j": 3 } as React.CSSProperties}></i>
                        <i className="f-res-dot" style={{ "--day": 4, "--j": 4 } as React.CSSProperties}></i>
                        <i className="f-res-dot" style={{ "--day": 4, "--j": 5 } as React.CSSProperties}></i>
                        <i className="f-res-dot" style={{ "--day": 4, "--j": 6 } as React.CSSProperties}></i>
                        <i className="f-res-dot" style={{ "--day": 4, "--j": 7 } as React.CSSProperties}></i>
                      </div>
                      <div className="f-res-col" aria-hidden="true">
                        <i className="f-res-dot" style={{ "--day": 5, "--j": 0 } as React.CSSProperties}></i>
                        <i className="f-res-dot" style={{ "--day": 5, "--j": 1 } as React.CSSProperties}></i>
                        <i className="f-res-dot" style={{ "--day": 5, "--j": 2 } as React.CSSProperties}></i>
                      </div>
                      <div className="f-res-col" aria-hidden="true">
                        <i className="f-res-dot" style={{ "--day": 6, "--j": 0 } as React.CSSProperties}></i>
                        <i className="f-res-dot" style={{ "--day": 6, "--j": 1 } as React.CSSProperties}></i>
                      </div>
                      <span className="f-res-sweep" aria-hidden="true"></span>
                      <span className="f-res-rowlbl" aria-hidden="true">
                        1강 후
                      </span>
                      {[1, 2, 3, 4, 5, 6, 7].map((d) => (
                        <span key={d} className="f-res-axis" aria-hidden="true">
                          {d}일
                        </span>
                      ))}
                      <span className="f-res-rowlbl" aria-hidden="true">
                        누적
                      </span>
                      {[1, 2, 4, 9, 17, 20, 22].map((val, idx) => (
                        <span
                          key={idx}
                          className="f-res-cumv"
                          aria-hidden="true"
                          style={{ "--day": idx } as React.CSSProperties}
                        >
                          {val}
                        </span>
                      ))}
                    </div>
                    <figcaption className="f-res-cap">
                      점 하나가 수강생 한 명이에요.{" "}
                      <i className="f-res-swatch" aria-hidden="true"></i>라임색 점은 오른쪽 입금 인증을 쓴 분입니다.
                    </figcaption>
                  </figure>
                </div>

                <div className="f-res-feed f-res-anim">
                  <p className="f-res-feed-h">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lucide lucide-bell-ring"
                      aria-hidden="true"
                    >
                      <path d="M10.268 21a2 2 0 0 0 3.464 0"></path>
                      <path d="M22 8c0-2.3-.8-4.3-2-6"></path>
                      <path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"></path>
                      <path d="M4 2C2.8 3.7 2 5.7 2 8"></path>
                    </svg>
                    1강 뒤 카페에 올라온 첫 입금 인증
                  </p>
                  <ol className="f-res-notes">
                    {[
                      {
                        day: 1,
                        after: "2일",
                        url: "https://cafe.naver.com/dinohighclass/274155",
                        quote: "첫 결제가 55,000원 2인 사주라뇨..!!",
                      },
                      {
                        day: 2,
                        after: "3일",
                        url: "https://cafe.naver.com/dinohighclass/275118",
                        quote: "30분 만에 입금이 되었습니다!",
                      },
                      {
                        day: 3,
                        after: "4일",
                        url: "https://cafe.naver.com/dinohighclass/276143",
                        quote: "바로 입금이 되었습니다....신박하네요...",
                      },
                      {
                        day: 4,
                        after: "5일",
                        url: "https://cafe.naver.com/dinohighclass/276787",
                        quote: "첫 강의 하나만 들었는데 결제되는거 보고 감탄했습니다.",
                      },
                    ].map((item) => (
                      <li key={item.day} style={{ "--day": item.day } as React.CSSProperties}>
                        <span className="f-res-nicon" aria-hidden="true">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="lucide lucide-banknote"
                            aria-hidden="true"
                          >
                            <rect width="20" height="12" x="2" y="6" rx="2"></rect>
                            <circle cx="12" cy="12" r="2"></circle>
                            <path d="M6 12h.01M18 12h.01"></path>
                          </svg>
                        </span>
                        <div className="f-res-nbody">
                          <p className="f-res-nmeta">
                            <b>2기 수강생</b>
                            <span>1강 후 {item.after}</span>
                          </p>
                          <blockquote cite={item.url}>“{item.quote}”</blockquote>
                          <a
                            className="f-res-nlink"
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            data-cta="results_quote_src"
                          >
                            인증글 보기
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="24"
                              height="24"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className="lucide lucide-arrow-up-right"
                              aria-hidden="true"
                            >
                              <path d="M7 7h10v10"></path>
                              <path d="M7 17 17 7"></path>
                            </svg>
                          </a>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>

              <div className="f-res-kpiwrap">
                <dl className="f-res-kpis">
                  <div className="f-res-kpi">
                    <dt>가장 빠른 첫 주문 인증</dt>
                    <dd className="f-res-kpi-v">다음 날</dd>
                    <dd className="f-res-kpi-note">2기, 1강 다음 날 올라온 글</dd>
                  </div>
                  <div className="f-res-kpi">
                    <dt>성과인증 게시판에 글을 올린 수강생</dt>
                    <dd className="f-res-kpi-v" data-count="">
                      146명
                    </dd>
                  </div>
                  <div className="f-res-kpi">
                    <dt>2기 1강부터 첫 성과글까지 (중앙값)</dt>
                    <dd className="f-res-kpi-v" data-count="">
                      16일
                    </dd>
                    <dd className="f-res-kpi-note">성과글을 올린 2기 88명 기준</dd>
                  </div>
                </dl>
              </div>
            </ManseCountUp>
          </div>
          <p className="f-res-note">
            디하클 카페 성과인증 게시판에 수강생이 직접 올린 글 기준(2026.9.25 수집)이에요. 인원은 글을 올린 수강생 수이고, 수익은 사람마다 다릅니다.
          </p>
        </section>

        {/* 후기 티커 */}
        <section className="f-ticker" aria-label="수강생 후기, 카페 인증글 본문 그대로">
          <div className="f-tk-view">
            <div className="f-tk-track">
              {[0, 1].map((dupIdx) => (
                <ul
                  key={dupIdx}
                  className="f-tk-row"
                  aria-hidden={dupIdx === 1 ? "true" : undefined}
                >
                  {[
                    {
                      url: "https://cafe.naver.com/dinohighclass/274155",
                      q: "첫 결제가 55,000원 2인 사주라뇨..!!",
                      who: "2기 수강생",
                    },
                    {
                      url: "https://cafe.naver.com/dinohighclass/275118",
                      q: "30분 만에 입금이 되었습니다!",
                      who: "2기 수강생",
                    },
                    {
                      url: "https://cafe.naver.com/dinohighclass/276143",
                      q: "바로 입금이 되었습니다....신박하네요...",
                      who: "2기 수강생",
                    },
                    {
                      url: "https://cafe.naver.com/dinohighclass/276787",
                      q: "첫 강의 하나만 들었는데 결제되는거 보고 감탄했습니다.",
                      who: "2기 수강생",
                    },
                    {
                      url: "https://cafe.naver.com/dinohighclass/417734",
                      q: "26년 1월 5일, 광고비 10,636원으로 첫 광고를 시작했습니다.",
                      who: "1기 수강생",
                    },
                    {
                      url: "https://cafe.naver.com/dinohighclass/332720",
                      q: "6월 매출 2600만원을 올려서 여행하면서도 돈을 벌고 있어서 너무 좋습니다.",
                      who: "1기 수강생",
                    },
                    {
                      url: "https://cafe.naver.com/dinohighclass/230339",
                      q: "12월에 시작해서 3월까지 총 누적 수익 122,361,337원",
                      who: "1기 수강생",
                    },
                    {
                      url: "https://cafe.naver.com/dinohighclass/347620",
                      q: "6월엔 매출이 천만원이 훌쩍 넘어버렸네요",
                      who: "2기 수강생",
                    },
                    {
                      url: "https://cafe.naver.com/dinohighclass/185375",
                      q: "드디어 드디어 매출 1000만원 인증하는 날이 왔네요.",
                      who: "1기 수강생",
                    },
                  ].map((tk, i) => (
                    <li key={i}>
                      <a
                        className="f-tk-item"
                        href={tk.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cta="results_ticker_src"
                        tabIndex={dupIdx === 1 ? -1 : undefined}
                      >
                        <i className="f-tk-dot" aria-hidden="true"></i>
                        <span className="f-tk-q">“{tk.q}”</span>
                        <span className="f-tk-who">{tk.who}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
          <ManseTickerToggle />
        </section>

        {/* 누적 매출 TOP 5 */}
        <section className="f-section f-res-section f-res-topsec" aria-labelledby="top-title">
          <div className="f-fx-scale" data-fx="scale">
            <div className="f-res-top f-appear">
              <ManseSpot className="f-res-top-spot" />
              <div className="f-res-top-head">
                <h2 id="top-title" className="f-wv">
                  <span className="f-w" style={{ "--i": 0, "--n": 2 } as React.CSSProperties}>
                    누적
                  </span>{" "}
                  <span className="f-w" style={{ "--i": 1, "--n": 2 } as React.CSSProperties}>
                    매출
                  </span>{" "}
                  <em>
                    <span className="f-w" style={{ "--i": 2, "--n": 4 } as React.CSSProperties}>
                      TOP
                    </span>{" "}
                    <span className="f-w" style={{ "--i": 3, "--n": 4 } as React.CSSProperties}>
                      5
                    </span>
                  </em>
                </h2>
                <p className="f-res-top-lead">
                  2026년 10월 7일까지 카페에 올라온 공개 인증글 기준 상위 사례이며, 결과는 사람마다 달라요. 금액은 광고비 등을 빼기 전 매출이고, 누적을 적은 뒤 월 매출만 올린 달은 더해서 셌어요.
                </p>
              </div>

              <ManseBarStep className="f-res-toplist">
                <div className="f-res-top-scale" aria-hidden="true">
                  <span className="f-res-top-axis">
                    <span style={{ left: "0%" }}>0</span>
                    <span style={{ left: "28.57%" }}>5,000만</span>
                    <span style={{ left: "57.14%" }}>1억</span>
                    <span style={{ left: "85.71%" }}>1억 5천만</span>
                  </span>
                </div>
                <ol className="f-res-top-list" aria-labelledby="top-title">
                  {[
                    {
                      rank: 1,
                      isFirst: true,
                      steps: '["351만 원","575만 원","6,800만 원","9,392만 원","1억 1,634만 원","1억 4,981만 원","1억 6,986만 원"]',
                      fracs: "[0.0207,0.0339,0.4003,0.553,0.6849,0.882,1]",
                      who: "1기 수강생",
                      sub: "2026년 1~8월",
                      width: "97.06%",
                      val: "1억 6,986만 원",
                      basis: "본인이 적은 누적 매출",
                      url: "https://cafe.naver.com/dinohighclass/417734",
                      quote: "26년 1월 5일, 광고비 10,636원으로 첫 광고를 시작했습니다.",
                      date: "2026.10.2 글",
                    },
                    {
                      rank: 2,
                      isFirst: false,
                      steps: '["1,400만 원","2,200만 원","6,587만 원","7,887만 원","1억 487만 원","1억 2,977만 원","약 1억 5,204만 원"]',
                      fracs: "[0.0921,0.1447,0.4332,0.5187,0.6898,0.8535,1]",
                      who: "1기 수강생",
                      sub: "2026년 1~8월",
                      width: "86.88%",
                      val: "약 1억 5,204만 원",
                      basis: "누적 + 이후 월 매출",
                      url: "https://cafe.naver.com/dinohighclass/332720",
                      quote: "6월 매출 2600만원을 올려서 여행하면서도 돈을 벌고 있어서 너무 좋습니다.",
                      date: "2026.7.15 글",
                      tag: "순금 선물을 받았다고 글에 적음",
                    },
                    {
                      rank: 3,
                      isFirst: false,
                      steps: '["100만 원","300만 원","780만 원","5,464만 원","1억 2,236만 원"]',
                      fracs: "[0.0082,0.0245,0.0637,0.4466,1]",
                      who: "1기 수강생",
                      sub: "2025년 12월 ~ 2026년 3월",
                      width: "69.92%",
                      val: "1억 2,236만 원",
                      basis: "통장 입금 합계",
                      url: "https://cafe.naver.com/dinohighclass/230339",
                      quote: "12월에 시작해서 3월까지 총 누적 수익 122,361,337원",
                      date: "2026.3.18 글",
                    },
                    {
                      rank: 4,
                      isFirst: false,
                      steps: '["1,000만 원","2,876만 원","약 4,806만 원"]',
                      fracs: "[0.2081,0.5984,1]",
                      who: "2기 수강생",
                      sub: "2026년 5~8월",
                      width: "27.46%",
                      val: "약 4,806만 원",
                      basis: "6~8월 매출 더함",
                      url: "https://cafe.naver.com/dinohighclass/347620",
                      quote: "6월엔 매출이 천만원이 훌쩍 넘어버렸네요",
                      date: "2026.7.29 글",
                    },
                    {
                      rank: 5,
                      isFirst: false,
                      steps: '["193만 원","540만 원","1,000만 원","4,000만 원","약 4,220만 원"]',
                      fracs: "[0.0459,0.128,0.237,0.9479,1]",
                      who: "1기 수강생",
                      sub: "2025년 12월 ~ 2026년 7월",
                      width: "24.11%",
                      val: "약 4,220만 원",
                      basis: "누적 + 이후 월 매출",
                      url: "https://cafe.naver.com/dinohighclass/185375",
                      quote: "드디어 드디어 매출 1000만원 인증하는 날이 왔네요.",
                      date: "2026.2.1 글",
                    },
                  ].map((row) => (
                    <li
                      key={row.rank}
                      className={`f-res-top-row${row.isFirst ? " is-first" : ""}`}
                      data-steps={row.steps}
                      data-fracs={row.fracs}
                    >
                      <span className="f-res-top-rank" aria-hidden="true">
                        {row.rank}
                      </span>
                      <p className="f-res-top-who">
                        <b>{row.who}</b> <span className="f-res-top-sub">{row.sub}</span>
                      </p>
                      <div className="f-res-top-track" aria-hidden="true">
                        <i className="f-res-top-tick" style={{ left: "28.57%" }}></i>
                        <i className="f-res-top-tick" style={{ left: "57.14%" }}></i>
                        <i className="f-res-top-tick" style={{ left: "85.71%" }}></i>
                        <span className="f-res-top-clip" style={{ width: row.width }}>
                          <span className="f-res-top-bar"></span>
                        </span>
                      </div>
                      <p className="f-res-top-val">
                        <span className="f-res-top-v">{row.val}</span>
                        <span className="f-res-top-vstep" aria-hidden="true"></span>
                      </p>
                      <p className="f-res-top-net">
                        <span className="f-res-top-basis">{row.basis}</span>
                      </p>
                      <figure className="f-res-top-quote">
                        <blockquote cite={row.url}>“{row.quote}”</blockquote>
                        <figcaption>
                          <span>{row.date}</span>
                          <a
                            className="f-res-top-link"
                            href={row.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            data-cta="results_case_src"
                          >
                            인증글 보기
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="24"
                              height="24"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className="lucide lucide-arrow-up-right"
                              aria-hidden="true"
                            >
                              <path d="M7 7h10v10"></path>
                              <path d="M7 17 17 7"></path>
                            </svg>
                          </a>
                          {row.tag && (
                            <span className="f-res-top-tag">
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="lucide lucide-gift"
                                aria-hidden="true"
                              >
                                <rect x="3" y="8" width="18" height="4" rx="1"></rect>
                                <path d="M12 8v13"></path>
                                <path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"></path>
                                <path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5"></path>
                              </svg>
                              {row.tag}
                            </span>
                          )}
                        </figcaption>
                      </figure>
                    </li>
                  ))}
                </ol>
              </ManseBarStep>

              <div className="f-res-top-foot">
                <a
                  className="f-btn f-btn--lime"
                  href="https://cafe.naver.com/f-e/cafes/30819883/menus/284?viewType=L"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cta="results_card_results"
                >
                  <span className="f-btn-ico" aria-hidden="true">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lucide lucide-arrow-up-right"
                      aria-hidden="true"
                    >
                      <path d="M7 7h10v10"></path>
                      <path d="M7 17 17 7"></path>
                    </svg>
                  </span>
                  카라반 수강생 성과 보기
                </a>
                <a
                  className="f-btn f-btn--outline"
                  href="https://cafe.naver.com/dinohighclass/269960"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cta="results_card_enroll"
                >
                  수강신청
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 사주랩 기능 소개 영상 섹션 */}
        <section className="f-section f-video" aria-labelledby="tool-title">
          <div className="f-fx-scale" data-fx="scale">
            <div className="f-card f-video-card f-appear">
              <div className="f-video-head">
                <h2 id="tool-title" className="f-wv">
                  <span className="f-w" style={{ "--i": 0, "--n": 5 } as React.CSSProperties}>
                    카라반
                  </span>{" "}
                  <span className="f-w" style={{ "--i": 1, "--n": 5 } as React.CSSProperties}>
                    강의를
                  </span>{" "}
                  <span className="f-w" style={{ "--i": 2, "--n": 5 } as React.CSSProperties}>
                    들으면,
                  </span>{" "}
                  <span className="f-w" style={{ "--i": 3, "--n": 5 } as React.CSSProperties}>
                    사주랩도
                  </span>{" "}
                  <span className="f-w" style={{ "--i": 4, "--n": 5 } as React.CSSProperties}>
                    함께
                  </span>
                </h2>
                <p>
                  주문 정리부터 고객 명부, 웹툰 사주 랜딩, 카드뉴스, AI 상담 답변까지 한곳에서 하는 사주 운영 사이트예요. 실제 화면을 30초 영상에 담았습니다.
                </p>
              </div>
              <div className="f-video-media">
                <ManseVideoPlayer
                  page="caravan"
                  variant="h"
                  src="/manse/video/sajulab-tour-16x9-v2.mp4"
                  width={1280}
                  height={720}
                />
                <ManseVideoPlayer
                  page="caravan"
                  variant="v"
                  src="/manse/video/sajulab-tour-9x16-v2.mp4"
                  width={720}
                  height={1280}
                />
              </div>
              <div className="f-video-body">
                <ol id="tool-list" className="f-video-list">
                  <li>주문 관리</li>
                  <li>고객 관리</li>
                  <li>PDF 리포트</li>
                  <li>웹툰 사주 랜딩</li>
                  <li>랜딩페이지</li>
                  <li>상세페이지 스튜디오</li>
                  <li>카드뉴스 생성기</li>
                  <li>숏폼 영상</li>
                  <li>사주 AI 상담</li>
                  <li>경쟁사 광고 분석</li>
                </ol>
                <p className="f-video-note">
                  일부 기능은 등급·권한에 따라 제공됩니다. 화면 속 고객 정보는 예시입니다.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 하단 배너 */}
        <section className="f-section f-band-sec" aria-label="만든 사람">
          <div className="f-fx-scale" data-fx="scale">
            <div className="f-band f-appear">
              <h2>사주를 몰라도, AI로 사주 상담을 시작할 수 있습니다</h2>
              <p data-fx="fill">
                <span className="f-fill-in" style={{ "--n": 22 } as React.CSSProperties}>
                  {[
                    "디하클",
                    "×",
                    "AI",
                    "사알못",
                    "카라반",
                    "강사의",
                    "수업입니다.",
                    "무료로",
                    "연",
                    "사주연구소",
                    "만세력도",
                    "그",
                    "수업의",
                    "도구이고,",
                    "수강생들이",
                    "실제로",
                    "낸",
                    "성과와",
                    "후기는",
                    "카페에",
                    "쌓여",
                    "있습니다.",
                  ].map((word, idx) => (
                    <React.Fragment key={idx}>
                      <span className="f-fw" style={{ "--k": idx } as React.CSSProperties}>
                        {word}
                      </span>{" "}
                    </React.Fragment>
                  ))}
                </span>
              </p>
              <div className="f-hero-cta">
                <a
                  className="f-btn f-btn--lime"
                  href="https://cafe.naver.com/f-e/cafes/30819883/menus/284?viewType=L"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cta="band_results"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-arrow-up-right"
                    aria-hidden="true"
                  >
                    <path d="M7 7h10v10"></path>
                    <path d="M7 17 17 7"></path>
                  </svg>
                  카라반 수강생 성과 보기
                </a>
                <a
                  className="f-btn f-btn--outline"
                  href="https://cafe.naver.com/dinohighclass/269960"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cta="band_enroll"
                >
                  수강신청
                </a>
              </div>
            </div>
          </div>
        </section>

        <footer className="f-foot">
          <span>사주는 카라반</span>
          <a href="/manse" data-cta="footer_manse">
            무료 만세력
          </a>
          <a href="/privacy">개인정보처리방침</a>
          <a
            href="https://cafe.naver.com/dinohighclass/269960"
            target="_blank"
            rel="noopener noreferrer"
            data-cta="footer_enroll"
          >
            디하클 × AI 사알못 카라반 강사 수강신청
          </a>
          <a
            href="https://cafe.naver.com/f-e/cafes/30819883/menus/284?viewType=L"
            target="_blank"
            rel="noopener noreferrer"
            data-cta="footer_results"
          >
            카라반 수강생 성과
          </a>
        </footer>
      </main>
    </div>
  );
}
