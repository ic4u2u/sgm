"use client";

import React, { useEffect, useRef, useState } from "react";
import { Play, Pause, RotateCcw, Volume2, VolumeX } from "lucide-react";

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const easeOutCubic = (v: number) => 1 - Math.pow(1 - v, 3);

// 1. 스크롤 프로그레스 바, 스케일, 패럴랙스, 틸트, 텍스트 채움 효과 (912783)
export function ManseScrollFx() {
  const barRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const reduced = Boolean(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches);
    const finePointer = Boolean(window.matchMedia?.("(hover: hover) and (pointer: fine)").matches);
    const queryAll = (sel: string) => Array.from(document.querySelectorAll<HTMLElement>(sel));

    const scaleEls = reduced ? [] : queryAll('[data-fx="scale"]');
    const parallaxEls = reduced ? [] : queryAll('[data-fx="parallax"]');
    const tiltEls = reduced || !finePointer ? [] : queryAll('[data-fx="tilt"]');
    const fillEls = queryAll('[data-fx="fill"]');

    let rafId = 0;

    const updateScroll = () => {
      rafId = 0;
      const vh = window.innerHeight;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);

      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${clamp01(window.scrollY / maxScroll).toFixed(4)})`;
      }

      for (const el of scaleEls) {
        const rect = el.getBoundingClientRect();
        if (rect.bottom < 0) {
          el.style.transform = "";
          continue;
        }
        const scale = 0.9 + 0.1 * easeOutCubic(clamp01((vh - rect.top) / (0.7 * vh)));
        el.style.transform = scale >= 0.9995 ? "" : `scale(${scale.toFixed(4)})`;
      }

      const atBottom = window.scrollY >= maxScroll - 4;
      for (const el of fillEls) {
        const rect = el.getBoundingClientRect();
        if (rect.bottom < -vh || rect.top > 2 * vh) continue;
        el.style.setProperty(
          "--p",
          atBottom ? "1" : clamp01((0.95 * vh - rect.top) / (0.4 * vh)).toFixed(3)
        );
      }

      for (const el of parallaxEls) {
        const y = Math.min(window.scrollY, 1.2 * vh);
        el.style.transform =
          y > 0 ? `translate3d(0, ${(0.18 * y).toFixed(1)}px, 0) rotate(${(0.012 * y).toFixed(2)}deg)` : "";
      }
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(updateScroll);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    updateScroll();

    const cleanups: Array<() => void> = [];
    for (const el of tiltEls) {
      let tiltRaf = 0;
      let rx = 0.5;
      let ry = 0.5;
      const applyTilt = () => {
        tiltRaf = 0;
        el.style.transform = `perspective(900px) rotateX(${((0.5 - ry) * 10).toFixed(2)}deg) rotateY(${((rx - 0.5) * 12).toFixed(2)}deg)`;
      };
      const onMove = (ev: PointerEvent) => {
        const rect = el.getBoundingClientRect();
        rx = (ev.clientX - rect.left) / rect.width;
        ry = (ev.clientY - rect.top) / rect.height;
        if (!tiltRaf) tiltRaf = requestAnimationFrame(applyTilt);
      };
      const onLeave = () => {
        cancelAnimationFrame(tiltRaf);
        tiltRaf = 0;
        el.style.transform = "";
      };
      el.addEventListener("pointermove", onMove, { passive: true });
      el.addEventListener("pointerleave", onLeave);
      cleanups.push(() => {
        cancelAnimationFrame(tiltRaf);
        el.removeEventListener("pointermove", onMove);
        el.removeEventListener("pointerleave", onLeave);
        el.style.transform = "";
      });
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cleanups.forEach((fn) => fn());
      for (const el of [...scaleEls, ...parallaxEls]) el.style.transform = "";
      for (const el of fillEls) el.style.removeProperty("--p");
    };
  }, []);

  return <span ref={barRef} className="f-progress" aria-hidden="true" />;
}

// 2. 마우스 포인터 스포트라이트 효과 (409022)
export function ManseSpot({ className }: { className: string }) {
  const spotRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const el = spotRef.current;
    const parent = el?.parentElement;
    if (!el || !parent || !window.matchMedia?.("(hover: hover) and (pointer: fine)").matches) {
      return;
    }

    let rafId = 0;
    let x = 0;
    let y = 0;

    const render = () => {
      rafId = 0;
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
    };

    const onMove = (ev: PointerEvent) => {
      const rect = parent.getBoundingClientRect();
      x = ev.clientX - rect.left;
      y = ev.clientY - rect.top;
      if (!rafId) rafId = requestAnimationFrame(render);
    };

    const onEnter = (ev: PointerEvent) => {
      onMove(ev);
      el.classList.add("is-on");
    };

    const onLeave = () => {
      el.classList.remove("is-on");
    };

    parent.addEventListener("pointermove", onMove, { passive: true });
    parent.addEventListener("pointerenter", onEnter);
    parent.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(rafId);
      parent.removeEventListener("pointermove", onMove);
      parent.removeEventListener("pointerenter", onEnter);
      parent.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <span ref={spotRef} className={className} aria-hidden="true" />;
}

// 3. 숫자 카운트업 래퍼 (546919)
function createCounter(el: HTMLElement) {
  const text = el.textContent || "";
  const match = /^(\D*)([\d,]+)(.*)$/.exec(text);
  if (!match) return null;

  const targetNum = Number(match[2].replace(/,/g, ""));
  const steps = (el.dataset.countSteps || "")
    .split(",")
    .map(Number)
    .filter((n) => Number.isFinite(n) && n > 0);
  const stepDur = Number(el.dataset.countStep) || 300;
  const totalDur = steps.length ? steps.length * stepDur : 1100;

  const overlay = document.createElement("span");
  overlay.className = "f-count-o";
  overlay.setAttribute("aria-hidden", "true");
  overlay.textContent = `${match[1]}0${match[3]}`;
  el.classList.add("f-counting");
  el.appendChild(overlay);

  return {
    total: totalDur,
    set: (elapsed: number) => {
      const val = steps.length
        ? steps[Math.min(steps.length - 1, Math.floor(elapsed / stepDur))]
        : Math.round(targetNum * (1 - Math.pow(1 - Math.min(1, elapsed / 1100), 3)));
      overlay.textContent = `${match[1]}${val.toLocaleString("ko-KR")}${match[3]}`;
    },
    done: () => {
      overlay.remove();
      el.classList.remove("f-counting");
    },
  };
}

export function ManseCountUp({
  className,
  rootMargin = "0px 0px -20% 0px",
  children,
}: {
  className?: string;
  rootMargin?: string;
  children: React.ReactNode;
}) {
  const wrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const rect = el.getBoundingClientRect();
    if (rect.top < 0.9 * window.innerHeight && rect.bottom > 0) return;

    el.classList.add("is-armed");
    const counters = Array.from(el.querySelectorAll<HTMLElement>("[data-count]"))
      .filter((node) => node.closest(".is-armed") === el)
      .map(createCounter)
      .filter((c): c is NonNullable<ReturnType<typeof createCounter>> => c !== null);

    let rafId = 0;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        el.classList.add("is-in");
        io.disconnect();
        if (!counters.length) return;

        const start = performance.now();
        const maxDur = Math.max(...counters.map((c) => c.total));
        const tick = (now: number) => {
          const elapsed = now - start;
          counters.forEach((c) => c.set(elapsed));
          if (elapsed < maxDur) {
            rafId = requestAnimationFrame(tick);
          } else {
            counters.forEach((c) => c.done());
          }
        };
        rafId = requestAnimationFrame(tick);
      },
      { threshold: 0, rootMargin }
    );

    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(rafId);
      counters.forEach((c) => c.done());
    };
  }, [rootMargin]);

  return (
    <div ref={wrapRef} className={className}>
      {children}
    </div>
  );
}

// 4. 후기 띠(티커) 재생/일시정지 토글 버튼 (740079)
export function ManseTickerToggle() {
  const [paused, setPaused] = useState(false);

  return (
    <button
      type="button"
      className="f-tk-toggle"
      aria-pressed={paused}
      aria-label={paused ? "후기 띠 다시 흐르게" : "후기 띠 멈추기"}
      onClick={(e) => {
        const next = !paused;
        setPaused(next);
        e.currentTarget.closest(".f-ticker")?.classList.toggle("is-paused", next);
      }}
    >
      {paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
    </button>
  );
}

// 5. TOP 5 매출 막대 단계별 애니메이션 래퍼 (270985)
const EASE_OUT_EXPO = "cubic-bezier(0.16, 1, 0.3, 1)";

export function ManseBarStep({
  className,
  rootMargin = "0px 0px -12% 0px",
  children,
}: {
  className?: string;
  rootMargin?: string;
  children: React.ReactNode;
}) {
  const wrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || typeof IntersectionObserver === "undefined" || typeof el.animate !== "function") {
      return;
    }

    const vh = window.innerHeight;
    const items = Array.from(el.querySelectorAll<HTMLElement>("[data-steps]")).filter(
      (node) => node.getBoundingClientRect().top >= vh
    );
    if (!items.length) return;

    const timers: number[] = [];
    const anims: Animation[] = [];
    items.forEach((node) => node.classList.add("is-wait"));

    const triggered = new Set<HTMLElement>();

    const animateNodes = (targets: HTMLElement[]) => {
      targets
        .filter((node) => !triggered.has(node))
        .sort((a, b) => items.indexOf(a) - items.indexOf(b))
        .forEach((node, idx) => {
          triggered.add(node);
          io.unobserve(node);

          const delay = 90 * idx;
          let steps: string[] = [];
          let fracs: number[] = [];
          try {
            steps = JSON.parse(node.dataset.steps || "[]");
            fracs = JSON.parse(node.dataset.fracs || "[]");
          } catch {
            // ignore
          }

          const bar = node.querySelector<HTMLElement>(".f-res-top-bar");
          const vstep = node.querySelector<HTMLElement>(".f-res-top-vstep");
          const count = Math.min(steps.length, fracs.length);
          if (!bar || !vstep || count === 0) {
            node.classList.add("is-in", "is-done");
            return;
          }

          const duration = Math.max(520, 170 * count);
          const keyframes: Keyframe[] = [
            { offset: 0, transform: "translateX(-100%)", easing: EASE_OUT_EXPO },
          ];
          for (let i = 0; i < count; i++) {
            keyframes.push({
              offset: (i + 1) / count,
              transform: `translateX(${((fracs[i] - 1) * 100).toFixed(2)}%)`,
              easing: EASE_OUT_EXPO,
            });
          }

          anims.push(bar.animate(keyframes, { duration, delay, fill: "backwards" }));
          for (let i = 0; i < count; i++) {
            timers.push(
              window.setTimeout(() => {
                vstep.textContent = steps[i];
                if (i === 0) node.classList.add("is-in");
              }, delay + (i * duration) / count)
            );
          }
          timers.push(
            window.setTimeout(() => {
              node.classList.add("is-done");
            }, delay + duration)
          );
        });
    };

    const io = new IntersectionObserver(
      (entries) => {
        animateNodes(
          entries.filter((e) => e.isIntersecting).map((e) => e.target as HTMLElement)
        );
      },
      { threshold: 0, rootMargin }
    );

    items.forEach((node) => io.observe(node));

    let scrollRaf = 0;
    const checkScroll = () => {
      scrollRaf = 0;
      animateNodes(
        items.filter(
          (node) => !triggered.has(node) && node.getBoundingClientRect().top < 0.88 * window.innerHeight
        )
      );
    };
    const onScroll = () => {
      if (!scrollRaf && triggered.size < items.length) {
        scrollRaf = requestAnimationFrame(checkScroll);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      cancelAnimationFrame(scrollRaf);
      window.removeEventListener("scroll", onScroll);
      timers.forEach(clearTimeout);
      anims.forEach((a) => a.cancel());
      items.forEach((node) => {
        node.classList.remove("is-wait", "is-in", "is-done");
        const vstep = node.querySelector<HTMLElement>(".f-res-top-vstep");
        if (vstep) vstep.textContent = "";
      });
    };
  }, [rootMargin]);

  return (
    <div ref={wrapRef} className={className}>
      {children}
    </div>
  );
}

// 6. 사주랩 기능 소개 비디오 플레이어 (76393)
export function ManseVideoPlayer({
  page,
  variant,
  src,
  width,
  height,
}: {
  page: "manse" | "caravan";
  variant: "h" | "v" | "desktop" | "mobile";
  src: string;
  width: number;
  height: number;
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const bigBtnRef = useRef<HTMLButtonElement | null>(null);
  const pauseBtnRef = useRef<HTMLButtonElement | null>(null);

  const [ready, setReady] = useState(false);
  const [needsManualPlay, setNeedsManualPlay] = useState(false);
  const [status, setStatus] = useState<"idle" | "playing" | "paused" | "ended">("idle");
  const [muted, setMuted] = useState(true);

  const canAutoplayRef = useRef(false);
  const userPausedRef = useRef(false);
  const inViewRef = useRef(false);
  const startedWithSoundRef = useRef(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.controls = false;
    video.removeAttribute("controls");
    video.muted = true;
    video.defaultMuted = true;

    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    canAutoplayRef.current = !reduced;
    setNeedsManualPlay(!canAutoplayRef.current);
    setReady(true);

    const tryAutoplay = () => {
      if (
        canAutoplayRef.current &&
        !userPausedRef.current &&
        inViewRef.current &&
        !document.hidden &&
        video.paused
      ) {
        video.play().catch((err) => {
          if (!(err instanceof DOMException && err.name === "AbortError")) {
            canAutoplayRef.current = false;
            setNeedsManualPlay(true);
            setStatus("idle");
          }
        });
      }
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        inViewRef.current = Boolean(entry && entry.isIntersecting && entry.intersectionRatio >= 0.5);
        if (inViewRef.current) {
          tryAutoplay();
        } else if (!video.paused) {
          video.pause();
        }
      },
      { threshold: [0, 0.5] }
    );
    io.observe(video);

    const onVis = () => (document.hidden ? video.pause() : tryAutoplay());
    const onPlay = () => setStatus("playing");
    const onPause = () => {
      if (!video.ended) setStatus((s) => (s === "idle" ? "idle" : "paused"));
    };
    const onEnded = () => {
      userPausedRef.current = true;
      setStatus("ended");
    };
    const onVol = () => setMuted(video.muted);

    document.addEventListener("visibilitychange", onVis);
    video.addEventListener("play", onPlay);
    video.addEventListener("pause", onPause);
    video.addEventListener("ended", onEnded);
    video.addEventListener("volumechange", onVol);

    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      video.removeEventListener("play", onPlay);
      video.removeEventListener("pause", onPause);
      video.removeEventListener("ended", onEnded);
      video.removeEventListener("volumechange", onVol);
    };
  }, [page]);

  const handlePlayWithSound = () => {
    const video = videoRef.current;
    if (!video) return;
    userPausedRef.current = false;
    if (!startedWithSoundRef.current || status === "ended") {
      startedWithSoundRef.current = true;
      video.currentTime = 0;
    }
    video.loop = false;
    video.muted = false;
    video.play().catch(() => {
      video.muted = true;
      video.play().catch(() => {});
    });
  };

  const isPlaying = status === "playing";
  const showBigBtn = ready && !isPlaying && (needsManualPlay || status !== "idle");

  return (
    <div className={`f-video-screen f-video-screen--${variant}`}>
      <video
        ref={videoRef}
        src={src}
        width={width}
        height={height}
        muted
        playsInline
        loop
        preload="none"
        controls
        aria-label="사주랩 기능 소개 영상, 30초, 배경 음악"
        aria-describedby="tool-list"
      />
      {showBigBtn && (
        <button
          type="button"
          ref={bigBtnRef}
          className="f-video-big"
          data-cta="video_play"
          onClick={handlePlayWithSound}
        >
          <span className="f-video-big-ico" aria-hidden="true">
            {status === "ended" ? <RotateCcw /> : <Play />}
          </span>
          <span className="f-video-big-label">
            {status === "ended"
              ? "다시 보기"
              : status === "paused"
              ? "이어서 보기"
              : "소리 켜고 보기"}
          </span>
        </button>
      )}
      {ready && isPlaying && (
        <>
          <button
            type="button"
            className="f-video-sound"
            data-cta={muted ? "video_unmute" : "video_mute"}
            aria-pressed={!muted}
            aria-label={muted ? "소리 켜기(처음부터 소리와 함께)" : "소리 끄기"}
            onClick={() => {
              const video = videoRef.current;
              if (!video) return;
              if (video.muted) handlePlayWithSound();
              else video.muted = true;
            }}
          >
            {muted ? <VolumeX aria-hidden="true" /> : <Volume2 aria-hidden="true" />}
            <span>{muted ? "소리 켜기" : "소리 끄기"}</span>
          </button>
          <button
            type="button"
            ref={pauseBtnRef}
            className="f-video-ctrl"
            data-cta="video_pause"
            aria-label="영상 일시정지"
            onClick={() => {
              const video = videoRef.current;
              if (!video) return;
              if (video.paused) {
                userPausedRef.current = false;
                video.play().catch(() => {});
              } else {
                userPausedRef.current = true;
                video.pause();
              }
            }}
          >
            <Pause aria-hidden="true" />
          </button>
        </>
      )}
    </div>
  );
}

// 7. 페이지 방문 및 CTA 클릭 트래커 (300538)
export function ManseTrack({ page }: { page: "manse" | "caravan" }) {
  const sentRef = useRef(false);

  useEffect(() => {
    if (!sentRef.current) {
      sentRef.current = true;
      fetch("/api/manse/track", {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=UTF-8" },
        body: JSON.stringify({ v: 1, kind: "view", page }),
        keepalive: true,
      }).catch(() => {});
    }

    let last = { id: "", at: 0 };
    const onClick = (ev: MouseEvent) => {
      if (ev.type === "auxclick" && ev.button !== 1) return;
      const target = ev.target as HTMLElement | null;
      const cta = target?.closest?.("[data-cta]")?.getAttribute("data-cta");
      if (!cta) return;
      const now = Date.now();
      if (last.id === cta && now - last.at < 1000) return;
      last = { id: cta, at: now };
      fetch("/api/manse/track", {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=UTF-8" },
        body: JSON.stringify({ v: 1, kind: "cta", page, cta }),
        keepalive: true,
      }).catch(() => {});
    };

    document.addEventListener("click", onClick, true);
    document.addEventListener("auxclick", onClick, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("auxclick", onClick, true);
    };
  }, [page]);

  return null;
}
