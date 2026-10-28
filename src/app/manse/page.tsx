import React from "react";
import type { Metadata } from "next";
import "./manse.css";
import ManseFormAndResult, { TodayGanjiChip } from "@/components/manse/ManseFormAndResult";
import {
  ManseScrollFx,
  ManseSpot,
  ManseCountUp,
  ManseTickerToggle,
  ManseBarStep,
  ManseVideoPlayer,
  ManseTrack,
} from "@/components/manse/ManseInteractive";
import { ArrowUpRight, BellRing, Banknote, Gift } from "lucide-react";

export const metadata: Metadata = {
  title: "사주연구소 만세력 — 생년월일시만 넣으면 사주팔자가 바로 나옵니다",
  description:
    "사주 원국, 십성, 지장간, 오행 분포, 대운·세운·월운, 신살까지 한 장에. 음력과 윤달, 서머타임도 정확하게 계산합니다. 로그인 없이, 무료로.",
};

const RESULTS_URL = "https://cafe.naver.com/f-e/cafes/30819883/menus/284?viewType=L";
const ENROLL_URL = "https://cafe.naver.com/dinohighclass/269960";

const TICKER_ITEMS = [
  {
    href: "https://cafe.naver.com/dinohighclass/274155",
    quote: "“첫 결제가 55,000원 2인 사주라뇨..!!”",
    who: "2기 수강생",
  },
  {
    href: "https://cafe.naver.com/dinohighclass/275118",
    quote: "“30분 만에 입금이 되었습니다!”",
    who: "2기 수강생",
  },
  {
    href: "https://cafe.naver.com/dinohighclass/276143",
    quote: "“바로 입금이 되었습니다....신박하네요...”",
    who: "2기 수강생",
  },
  {
    href: "https://cafe.naver.com/dinohighclass/276787",
    quote: "“첫 강의 하나만 들었는데 결제되는거 보고 감탄했습니다.”",
    who: "2기 수강생",
  },
  {
    href: "https://cafe.naver.com/dinohighclass/417734",
    quote: "“26년 1월 5일, 광고비 10,636원으로 첫 광고를 시작했습니다.”",
    who: "1기 수강생",
  },
  {
    href: "https://cafe.naver.com/dinohighclass/332720",
    quote: "“6월 매출 2600만원을 올려서 여행하면서도 돈을 벌고 있어서 너무 좋습니다.”",
    who: "1기 수강생",
  },
  {
    href: "https://cafe.naver.com/dinohighclass/230339",
    quote: "“12월에 시작해서 3월까지 총 누적 수익 122,361,337원”",
    who: "1기 수강생",
  },
  {
    href: "https://cafe.naver.com/dinohighclass/347620",
    quote: "“6월엔 매출이 천만원이 훌쩍 넘어버렸네요”",
    who: "2기 수강생",
  },
  {
    href: "https://cafe.naver.com/dinohighclass/185375",
    quote: "“드디어 드디어 매출 1000만원 인증하는 날이 왔네요.”",
    who: "1기 수강생",
  },
];

export default function MansePage() {
  return (
    <div className="f-page">
      <ManseTrack page="manse" />
      <ManseScrollFx />

      <nav className="f-nav" aria-label="주요">
        <div className="f-nav-pill">
          <a className="f-nav-brand" href="/manse">
            <span className="f-nav-dot" aria-hidden="true" />
            사주연구소 만세력
          </a>
          <a className="f-nav-link" href="#results" data-cta="nav_results_jump">
            수강생 성과
          </a>
          <a
            className="f-nav-link"
            href="/persona"
            style={{ color: "#e879f9", fontWeight: 800 }}
          >
            ✨ 2030 사주×관상×MBTI
          </a>
          <a className="f-nav-link" href="/dashboard">
            파트너 SaaS
          </a>
          <a className="f-nav-cta" href="#form" data-cta="nav_form">
            만세력 보기
          </a>
        </div>
      </nav>

      <main className="f-shell">
        <section className="f-hero">
          <div className="f-hero-copy">
            <TodayGanjiChip />
            <h1 className="f-wh">
              <span className="f-w" style={{ "--i": 0, "--n": 5 } as React.CSSProperties}>
                생년월일시만
              </span>{" "}
              <span className="f-w" style={{ "--i": 1, "--n": 5 } as React.CSSProperties}>
                넣으면
              </span>{" "}
              <span className="f-w" style={{ "--i": 2, "--n": 5 } as React.CSSProperties}>
                사주팔자가
              </span>{" "}
              <span className="f-w f-mark" style={{ "--i": 3, "--n": 5 } as React.CSSProperties}>
                바로
              </span>{" "}
              <span className="f-w" style={{ "--i": 4, "--n": 5 } as React.CSSProperties}>
                나옵니다
              </span>
            </h1>
            <p className="f-rise" style={{ "--d": "120ms" } as React.CSSProperties}>
              사주 원국, 십성, 지장간, 오행 분포, 대운·세운·월운, 신살까지 한 장에. 음력과 윤달,
              서머타임도 정확하게 계산합니다. 로그인 없이, 무료로.
            </p>
            <p className="f-hero-by f-rise" style={{ "--d": "180ms" } as React.CSSProperties}>
              <b>사주는 카라반</b>이 만들었습니다. 디하클에서 &quot;AI 사알못&quot; 사주 강의를 하는
              카라반 강사입니다.
            </p>
            <div className="f-hero-cta f-rise" style={{ "--d": "220ms" } as React.CSSProperties}>
              <a
                className="f-btn f-btn--ink"
                href={RESULTS_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-cta="hero_results"
              >
                <span className="f-btn-ico" aria-hidden="true">
                  <ArrowUpRight />
                </span>
                카라반 수강생 성과 보기
              </a>
              <a
                className="f-btn f-btn--ghost"
                href={ENROLL_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-cta="hero_enroll"
              >
                수강신청
              </a>
            </div>
          </div>

          <div className="f-hero-art" data-fx="parallax">
            <a
              className="f-hero-logo f-card f-rise"
              style={{ "--d": "140ms" } as React.CSSProperties}
              data-fx="tilt"
              href={RESULTS_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-cta="hero_logo"
              aria-label="사주는 카라반, 운을 배우고 인생을 바꾼다. 카라반 수강생 성과 보기"
            >
              <img
                alt="사주는 카라반 로고. 운을 배우고 인생을 바꾼다"
                width={900}
                height={900}
                decoding="async"
                src="/manse/caravan-logo.webp"
              />
            </a>
          </div>
        </section>

        <ManseFormAndResult resultsUrl={RESULTS_URL} enrollUrl={ENROLL_URL} />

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
                    </span>
                    {idx < 15 ? " " : ""}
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
                      <b data-count="" data-count-steps="1,2,4,9,17,20,22" data-count-step="300">
                        22명
                      </b>
                      <span>2기 · 1강(5/8) 듣고 2강(5/15) 전까지 첫 수익을 인증한 수강생</span>
                    </div>
                    <div
                      className="f-res-plot"
                      role="img"
                      aria-label="1강 후 날짜별 첫 수익 인증 수: 1일 1명, 2일 1명, 3일 2명, 4일 5명, 5일 8명, 6일 3명, 7일 2명. 7일까지 누적 22명."
                    >
                      <span aria-hidden="true" />
                      <div className="f-res-col" aria-hidden="true">
                        <i
                          className="f-res-dot"
                          style={{ "--day": 0, "--j": 0 } as React.CSSProperties}
                        />
                      </div>
                      <div className="f-res-col" aria-hidden="true">
                        <i
                          className="f-res-dot is-mark"
                          style={{ "--day": 1, "--j": 0 } as React.CSSProperties}
                        />
                      </div>
                      <div className="f-res-col" aria-hidden="true">
                        <i
                          className="f-res-dot"
                          style={{ "--day": 2, "--j": 0 } as React.CSSProperties}
                        />
                        <i
                          className="f-res-dot is-mark"
                          style={{ "--day": 2, "--j": 1 } as React.CSSProperties}
                        />
                      </div>
                      <div className="f-res-col" aria-hidden="true">
                        <i
                          className="f-res-dot"
                          style={{ "--day": 3, "--j": 0 } as React.CSSProperties}
                        />
                        <i
                          className="f-res-dot"
                          style={{ "--day": 3, "--j": 1 } as React.CSSProperties}
                        />
                        <i
                          className="f-res-dot is-mark"
                          style={{ "--day": 3, "--j": 2 } as React.CSSProperties}
                        />
                        <i
                          className="f-res-dot"
                          style={{ "--day": 3, "--j": 3 } as React.CSSProperties}
                        />
                        <i
                          className="f-res-dot"
                          style={{ "--day": 3, "--j": 4 } as React.CSSProperties}
                        />
                      </div>
                      <div className="f-res-col" aria-hidden="true">
                        <i
                          className="f-res-dot is-mark"
                          style={{ "--day": 4, "--j": 0 } as React.CSSProperties}
                        />
                        {[1, 2, 3, 4, 5, 6, 7].map((j) => (
                          <i
                            key={j}
                            className="f-res-dot"
                            style={{ "--day": 4, "--j": j } as React.CSSProperties}
                          />
                        ))}
                      </div>
                      <div className="f-res-col" aria-hidden="true">
                        {[0, 1, 2].map((j) => (
                          <i
                            key={j}
                            className="f-res-dot"
                            style={{ "--day": 5, "--j": j } as React.CSSProperties}
                          />
                        ))}
                      </div>
                      <div className="f-res-col" aria-hidden="true">
                        {[0, 1].map((j) => (
                          <i
                            key={j}
                            className="f-res-dot"
                            style={{ "--day": 6, "--j": j } as React.CSSProperties}
                          />
                        ))}
                      </div>
                      <span className="f-res-sweep" aria-hidden="true" />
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
                      {[1, 2, 4, 9, 17, 20, 22].map((cum, idx) => (
                        <span
                          key={idx}
                          className="f-res-cumv"
                          aria-hidden="true"
                          style={{ "--day": idx } as React.CSSProperties}
                        >
                          {cum}
                        </span>
                      ))}
                    </div>
                    <figcaption className="f-res-cap">
                      점 하나가 수강생 한 명이에요. <i className="f-res-swatch" aria-hidden="true" />
                      라임색 점은 오른쪽 입금 인증을 쓴 분입니다.
                    </figcaption>
                  </figure>
                </div>

                <div className="f-res-feed f-res-anim">
                  <p className="f-res-feed-h">
                    <BellRing aria-hidden="true" />
                    1강 뒤 카페에 올라온 첫 입금 인증
                  </p>
                  <ol className="f-res-notes">
                    {[
                      {
                        day: 1,
                        after: "2일",
                        href: "https://cafe.naver.com/dinohighclass/274155",
                        quote: "“첫 결제가 55,000원 2인 사주라뇨..!!”",
                      },
                      {
                        day: 2,
                        after: "3일",
                        href: "https://cafe.naver.com/dinohighclass/275118",
                        quote: "“30분 만에 입금이 되었습니다!”",
                      },
                      {
                        day: 3,
                        after: "4일",
                        href: "https://cafe.naver.com/dinohighclass/276143",
                        quote: "“바로 입금이 되었습니다....신박하네요...”",
                      },
                      {
                        day: 4,
                        after: "5일",
                        href: "https://cafe.naver.com/dinohighclass/276787",
                        quote: "“첫 강의 하나만 들었는데 결제되는거 보고 감탄했습니다.”",
                      },
                    ].map((note) => (
                      <li key={note.day} style={{ "--day": note.day } as React.CSSProperties}>
                        <span className="f-res-nicon" aria-hidden="true">
                          <Banknote />
                        </span>
                        <div className="f-res-nbody">
                          <p className="f-res-nmeta">
                            <b>2기 수강생</b>
                            <span>1강 후 {note.after}</span>
                          </p>
                          <blockquote cite={note.href}>{note.quote}</blockquote>
                          <a
                            className="f-res-nlink"
                            href={note.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            data-cta="results_quote_src"
                            aria-label={`2기 수강생 1강 후 ${note.after} 인증글 보기 (카페, 새 창)`}
                          >
                            인증글 보기
                            <ArrowUpRight aria-hidden="true" />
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
            디하클 카페 성과인증 게시판에 수강생이 직접 올린 글 기준(2026.9.25 수집)이에요. 인원은
            글을 올린 수강생 수이고, 수익은 사람마다 다릅니다.
          </p>
        </section>

        <section className="f-ticker" aria-label="수강생 후기, 카페 인증글 본문 그대로">
          <div className="f-tk-view">
            <div className="f-tk-track">
              <ul className="f-tk-row">
                {TICKER_ITEMS.map((item, idx) => (
                  <li key={idx}>
                    <a
                      className="f-tk-item"
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cta="results_ticker_src"
                    >
                      <i className="f-tk-dot" aria-hidden="true" />
                      <span className="f-tk-q">{item.quote}</span>
                      <span className="f-tk-who">{item.who}</span>
                    </a>
                  </li>
                ))}
              </ul>
              <ul className="f-tk-row" aria-hidden="true">
                {TICKER_ITEMS.map((item, idx) => (
                  <li key={idx}>
                    <a
                      className="f-tk-item"
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cta="results_ticker_src"
                      tabIndex={-1}
                    >
                      <i className="f-tk-dot" aria-hidden="true" />
                      <span className="f-tk-q">{item.quote}</span>
                      <span className="f-tk-who">{item.who}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <ManseTickerToggle />
        </section>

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
                  2026년 10월 7일까지 카페에 올라온 공개 인증글 기준 상위 사례이며, 결과는 사람마다
                  달라요. 금액은 광고비 등을 빼기 전 매출이고, 누적을 적은 뒤 월 매출만 올린 달은
                  더해서 셌어요.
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
                  <li
                    className="f-res-top-row is-first"
                    data-steps='["351만 원","575만 원","6,800만 원","9,392만 원","1억 1,634만 원","1억 4,981만 원","1억 6,986만 원"]'
                    data-fracs="[0.0207,0.0339,0.4003,0.553,0.6849,0.882,1]"
                  >
                    <span className="f-res-top-rank" aria-hidden="true">
                      1
                    </span>
                    <p className="f-res-top-who">
                      <b>1기 수강생</b> <span className="f-res-top-sub">2026년 1~8월</span>
                    </p>
                    <div className="f-res-top-track" aria-hidden="true">
                      <i className="f-res-top-tick" style={{ left: "28.57%" }} />
                      <i className="f-res-top-tick" style={{ left: "57.14%" }} />
                      <i className="f-res-top-tick" style={{ left: "85.71%" }} />
                      <span className="f-res-top-clip" style={{ width: "97.06%" }}>
                        <span className="f-res-top-bar" />
                      </span>
                    </div>
                    <p className="f-res-top-val">
                      <span className="f-res-top-v">1억 6,986만 원</span>
                      <span className="f-res-top-vstep" aria-hidden="true" />
                    </p>
                    <p className="f-res-top-net">
                      <span className="f-res-top-basis">본인이 적은 누적 매출</span>
                    </p>
                    <figure className="f-res-top-quote">
                      <blockquote cite="https://cafe.naver.com/dinohighclass/417734">
                        “26년 1월 5일, 광고비 10,636원으로 첫 광고를 시작했습니다.”
                      </blockquote>
                      <figcaption>
                        <span>2026.10.2 글</span>
                        <a
                          className="f-res-top-link"
                          href="https://cafe.naver.com/dinohighclass/417734"
                          target="_blank"
                          rel="noopener noreferrer"
                          data-cta="results_case_src"
                          aria-label="1기 수강생 2026.10.2 인증글 보기 (카페, 새 창)"
                        >
                          인증글 보기
                          <ArrowUpRight aria-hidden="true" />
                        </a>
                      </figcaption>
                    </figure>
                  </li>

                  <li
                    className="f-res-top-row"
                    data-steps='["1,400만 원","2,200만 원","6,587만 원","7,887만 원","1억 487만 원","1억 2,977만 원","약 1억 5,204만 원"]'
                    data-fracs="[0.0921,0.1447,0.4332,0.5187,0.6898,0.8535,1]"
                  >
                    <span className="f-res-top-rank" aria-hidden="true">
                      2
                    </span>
                    <p className="f-res-top-who">
                      <b>1기 수강생</b> <span className="f-res-top-sub">2026년 1~8월</span>
                    </p>
                    <div className="f-res-top-track" aria-hidden="true">
                      <i className="f-res-top-tick" style={{ left: "28.57%" }} />
                      <i className="f-res-top-tick" style={{ left: "57.14%" }} />
                      <i className="f-res-top-tick" style={{ left: "85.71%" }} />
                      <span className="f-res-top-clip" style={{ width: "86.88%" }}>
                        <span className="f-res-top-bar" />
                      </span>
                    </div>
                    <p className="f-res-top-val">
                      <span className="f-res-top-v">약 1억 5,204만 원</span>
                      <span className="f-res-top-vstep" aria-hidden="true" />
                    </p>
                    <p className="f-res-top-net">
                      <span className="f-res-top-basis">누적 + 이후 월 매출</span>
                    </p>
                    <figure className="f-res-top-quote">
                      <blockquote cite="https://cafe.naver.com/dinohighclass/332720">
                        “6월 매출 2600만원을 올려서 여행하면서도 돈을 벌고 있어서 너무 좋습니다.”
                      </blockquote>
                      <figcaption>
                        <span>2026.7.15 글</span>
                        <a
                          className="f-res-top-link"
                          href="https://cafe.naver.com/dinohighclass/332720"
                          target="_blank"
                          rel="noopener noreferrer"
                          data-cta="results_case_src"
                          aria-label="1기 수강생 2026.7.15 인증글 보기 (카페, 새 창)"
                        >
                          인증글 보기
                          <ArrowUpRight aria-hidden="true" />
                        </a>
                        <span className="f-res-top-tag">
                          <Gift aria-hidden="true" />
                          순금 선물을 받았다고 글에 적음
                        </span>
                      </figcaption>
                    </figure>
                  </li>

                  <li
                    className="f-res-top-row"
                    data-steps='["100만 원","300만 원","780만 원","5,464만 원","1억 2,236만 원"]'
                    data-fracs="[0.0082,0.0245,0.0637,0.4466,1]"
                  >
                    <span className="f-res-top-rank" aria-hidden="true">
                      3
                    </span>
                    <p className="f-res-top-who">
                      <b>1기 수강생</b>{" "}
                      <span className="f-res-top-sub">2025년 12월 ~ 2026년 3월</span>
                    </p>
                    <div className="f-res-top-track" aria-hidden="true">
                      <i className="f-res-top-tick" style={{ left: "28.57%" }} />
                      <i className="f-res-top-tick" style={{ left: "57.14%" }} />
                      <i className="f-res-top-tick" style={{ left: "85.71%" }} />
                      <span className="f-res-top-clip" style={{ width: "69.92%" }}>
                        <span className="f-res-top-bar" />
                      </span>
                    </div>
                    <p className="f-res-top-val">
                      <span className="f-res-top-v">1억 2,236만 원</span>
                      <span className="f-res-top-vstep" aria-hidden="true" />
                    </p>
                    <p className="f-res-top-net">
                      <span className="f-res-top-basis">통장 입금 합계</span>
                    </p>
                    <figure className="f-res-top-quote">
                      <blockquote cite="https://cafe.naver.com/dinohighclass/230339">
                        “12월에 시작해서 3월까지 총 누적 수익 122,361,337원”
                      </blockquote>
                      <figcaption>
                        <span>2026.3.18 글</span>
                        <a
                          className="f-res-top-link"
                          href="https://cafe.naver.com/dinohighclass/230339"
                          target="_blank"
                          rel="noopener noreferrer"
                          data-cta="results_case_src"
                          aria-label="1기 수강생 2026.3.18 인증글 보기 (카페, 새 창)"
                        >
                          인증글 보기
                          <ArrowUpRight aria-hidden="true" />
                        </a>
                      </figcaption>
                    </figure>
                  </li>

                  <li
                    className="f-res-top-row"
                    data-steps='["1,000만 원","2,876만 원","약 4,806만 원"]'
                    data-fracs="[0.2081,0.5984,1]"
                  >
                    <span className="f-res-top-rank" aria-hidden="true">
                      4
                    </span>
                    <p className="f-res-top-who">
                      <b>2기 수강생</b> <span className="f-res-top-sub">2026년 5~8월</span>
                    </p>
                    <div className="f-res-top-track" aria-hidden="true">
                      <i className="f-res-top-tick" style={{ left: "28.57%" }} />
                      <i className="f-res-top-tick" style={{ left: "57.14%" }} />
                      <i className="f-res-top-tick" style={{ left: "85.71%" }} />
                      <span className="f-res-top-clip" style={{ width: "27.46%" }}>
                        <span className="f-res-top-bar" />
                      </span>
                    </div>
                    <p className="f-res-top-val">
                      <span className="f-res-top-v">약 4,806만 원</span>
                      <span className="f-res-top-vstep" aria-hidden="true" />
                    </p>
                    <p className="f-res-top-net">
                      <span className="f-res-top-basis">6~8월 매출 더함</span>
                    </p>
                    <figure className="f-res-top-quote">
                      <blockquote cite="https://cafe.naver.com/dinohighclass/347620">
                        “6월엔 매출이 천만원이 훌쩍 넘어버렸네요”
                      </blockquote>
                      <figcaption>
                        <span>2026.7.29 글</span>
                        <a
                          className="f-res-top-link"
                          href="https://cafe.naver.com/dinohighclass/347620"
                          target="_blank"
                          rel="noopener noreferrer"
                          data-cta="results_case_src"
                          aria-label="2기 수강생 2026.7.29 인증글 보기 (카페, 새 창)"
                        >
                          인증글 보기
                          <ArrowUpRight aria-hidden="true" />
                        </a>
                      </figcaption>
                    </figure>
                  </li>

                  <li
                    className="f-res-top-row"
                    data-steps='["193만 원","540만 원","1,000만 원","4,000만 원","약 4,220만 원"]'
                    data-fracs="[0.0459,0.128,0.237,0.9479,1]"
                  >
                    <span className="f-res-top-rank" aria-hidden="true">
                      5
                    </span>
                    <p className="f-res-top-who">
                      <b>1기 수강생</b>{" "}
                      <span className="f-res-top-sub">2025년 12월 ~ 2026년 7월</span>
                    </p>
                    <div className="f-res-top-track" aria-hidden="true">
                      <i className="f-res-top-tick" style={{ left: "28.57%" }} />
                      <i className="f-res-top-tick" style={{ left: "57.14%" }} />
                      <i className="f-res-top-tick" style={{ left: "85.71%" }} />
                      <span className="f-res-top-clip" style={{ width: "24.11%" }}>
                        <span className="f-res-top-bar" />
                      </span>
                    </div>
                    <p className="f-res-top-val">
                      <span className="f-res-top-v">약 4,220만 원</span>
                      <span className="f-res-top-vstep" aria-hidden="true" />
                    </p>
                    <p className="f-res-top-net">
                      <span className="f-res-top-basis">누적 + 이후 월 매출</span>
                    </p>
                    <figure className="f-res-top-quote">
                      <blockquote cite="https://cafe.naver.com/dinohighclass/185375">
                        “드디어 드디어 매출 1000만원 인증하는 날이 왔네요.”
                      </blockquote>
                      <figcaption>
                        <span>2026.2.1 글</span>
                        <a
                          className="f-res-top-link"
                          href="https://cafe.naver.com/dinohighclass/185375"
                          target="_blank"
                          rel="noopener noreferrer"
                          data-cta="results_case_src"
                          aria-label="1기 수강생 2026.2.1 인증글 보기 (카페, 새 창)"
                        >
                          인증글 보기
                          <ArrowUpRight aria-hidden="true" />
                        </a>
                      </figcaption>
                    </figure>
                  </li>
                </ol>
              </ManseBarStep>

              <div className="f-res-top-foot">
                <a
                  className="f-btn f-btn--lime"
                  href={RESULTS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cta="results_card_results"
                >
                  <span className="f-btn-ico" aria-hidden="true">
                    <ArrowUpRight />
                  </span>
                  카라반 수강생 성과 보기
                </a>
                <a
                  className="f-btn f-btn--outline"
                  href={ENROLL_URL}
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
                  주문 정리부터 고객 명부, 웹툰 사주 랜딩, 카드뉴스, AI 상담 답변까지 한곳에서 하는
                  사주 운영 사이트예요. 실제 화면을 30초 영상에 담았습니다.
                </p>
              </div>

              <div className="f-video-media">
                <ManseVideoPlayer
                  page="manse"
                  variant="h"
                  src="/manse/video/sajulab-tour-16x9-v2.mp4"
                  width={1280}
                  height={720}
                />
                <ManseVideoPlayer
                  page="manse"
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

        <section className="f-section" id="faq">
          <div className="f-split">
            <div className="f-card f-appear">
              <div className="f-card-head">
                <h2>계산 기준</h2>
                <small>국내 철학관 기준</small>
              </div>
              <div className="f-card-body">
                <ul className="f-list">
                  <li>
                    <i>1</i>
                    <span>
                      달이 바뀌는 절기 시각과 음력 초하루는 국내 철학관에서 널리 쓰는 만세력 기준을
                      그대로 따릅니다. 음력표는 한국천문연구원 자료를 씁니다.
                    </span>
                  </li>
                  <li>
                    <i>2</i>
                    <span>
                      한국은 표준 자오선(동경 135도)보다 서쪽이라 실제 태양 시각이 약 30분
                      느립니다. 입력한 시간에서 30분을 뺀 시각으로 시주를 정합니다.
                    </span>
                  </li>
                  <li>
                    <i>3</i>
                    <span>
                      서머타임을 시행했던 1948~1960년 일부 기간과 1987~1988년 여름에 태어났다면
                      60분을 더 뺍니다. 자동으로 적용됩니다.
                    </span>
                  </li>
                  <li>
                    <i>4</i>
                    <span>
                      보정한 시각이 밤 11시를 넘으면 다음 날 일주로 봅니다. 시진만 골랐을 때는
                      입력한 날짜를 그대로 씁니다.
                    </span>
                  </li>
                  <li>
                    <i>5</i>
                    <span>
                      조회할 수 있는 범위는 1900년부터 2050년까지입니다. 2만 건이 넘는 실제 명식과
                      대조해 검증했습니다.
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="f-card f-appear f-appear--late">
              <div className="f-card-head">
                <h2>자주 묻는 질문</h2>
              </div>
              <div className="f-card-body">
                <div className="f-faq">
                  <details open>
                    <summary>만세력이 무엇인가요?</summary>
                    <p>
                      태어난 해·달·날·시간을 각각 두 글자(천간과 지지)로 바꿔 여덟 글자로 나타낸
                      표입니다. 이 여덟 글자가 사주팔자이고, 만세력은 그걸 찾아보는 달력입니다.
                    </p>
                  </details>
                  <details>
                    <summary>결과 화면에서 무엇을 볼 수 있나요?</summary>
                    <p>
                      시주·일주·월주·년주 네 기둥과 십성·지장간·운성·신살·납음을 한 표로 보여 드리고,
                      오행은 색으로 구분합니다(초록 나무, 붉은색 불, 황토색 흙, 회색 쇠, 남색 물).
                      대운·세운·월운은 눈금자로 보여 주고 지금 지나는 칸을 검게 표시합니다.
                      &quot;GPT용 텍스트 복사&quot; 버튼을 누르면 만세력 전체를 글로 복사해 챗GPT나
                      클로드에 붙여 넣을 수 있습니다.
                    </p>
                  </details>
                  <details>
                    <summary>음력 생일인데 양력으로 바꿔서 넣어야 하나요?</summary>
                    <p>
                      아니요. 음력을 고르고 음력 생일을 그대로 넣으면 됩니다. 윤달에 태어났다면
                      &quot;음력 윤달&quot;을 고르세요. 변환은 한국천문연구원 음력표를 따릅니다.
                    </p>
                  </details>
                  <details>
                    <summary>태어난 시간을 모르면 어떻게 하나요?</summary>
                    <p>
                      &quot;몰라요&quot;를 고르면 시주를 빼고 년주·월주·일주 여섯 글자로 보여
                      드립니다. 이 세 기둥은 시간과 상관없이 정확합니다. 신강약·용신은 낮 12시(오시)
                      기준 참고값이고, 대운 시작 나이도 시간에 따라 1년 정도 달라질 수 있습니다.
                    </p>
                  </details>
                  <details>
                    <summary>밤 11시 넘어 태어났는데 날짜가 다음 날로 나와요.</summary>
                    <p>
                      사주에서 하루는 자시(밤 11시 30분)부터 시작합니다. 경도 보정(-30분)을 적용한
                      시각이 밤 11시를 넘으면 다음 날 일주로 봅니다. 국내 철학관 대부분이 같은
                      기준을 씁니다.
                    </p>
                  </details>
                  <details>
                    <summary>다른 만세력과 결과가 다른 이유는?</summary>
                    <p>
                      절기가 바뀌는 시각, 음력 초하루, 서머타임, 밤 11시 경계를 어떻게 보느냐에 따라
                      달라집니다. 사주연구소 만세력은 국내 철학관에서 널리 쓰는 기준을 그대로
                      따르고, 2만 건이 넘는 실제 명식과 대조해 검증했습니다.
                    </p>
                  </details>
                  <details>
                    <summary>하루에 몇 번까지 볼 수 있나요?</summary>
                    <p>
                      누구나 무료지만, 자동 프로그램이 서버를 점유하지 못하도록 같은 인터넷 주소에서
                      10초에 두 번, 하루 300번까지로 제한합니다. 가족·지인 사주를 보는 데는 충분한
                      양입니다.
                    </p>
                  </details>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="f-section f-band-sec" aria-label="만든 사람">
          <div className="f-fx-scale" data-fx="scale">
            <div className="f-band f-appear">
              <h2>사주를 몰라도, AI로 사주 상담을 시작할 수 있습니다</h2>
              <p data-fx="fill">
                <span className="f-fill-in" style={{ "--n": 20 } as React.CSSProperties}>
                  {[
                    "디하클",
                    "×",
                    "AI",
                    "사알못",
                    "카라반",
                    "강사의",
                    "수업입니다.",
                    "이",
                    "만세력은",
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
                      </span>
                      {idx < 19 ? " " : ""}
                    </React.Fragment>
                  ))}
                </span>
              </p>
              <div className="f-hero-cta">
                <a
                  className="f-btn f-btn--lime"
                  href={RESULTS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cta="band_results"
                >
                  <ArrowUpRight aria-hidden="true" />
                  카라반 수강생 성과 보기
                </a>
                <a
                  className="f-btn f-btn--outline"
                  href={ENROLL_URL}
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
          <span>사주연구소 만세력</span>
          <a href="/privacy">개인정보처리방침</a>
          <a
            href={ENROLL_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-cta="footer_enroll"
          >
            디하클 × AI 사알못 카라반 강사 수강신청
          </a>
          <a
            href={RESULTS_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-cta="footer_results"
          >
            카라반 수강생 성과
          </a>
          <a href="/caravan">카라반 소개</a>
          <a href="/login">사주랩 로그인</a>
          <span>입력한 생년월일은 저장하지 않습니다.</span>
        </footer>
      </main>
    </div>
  );
}
