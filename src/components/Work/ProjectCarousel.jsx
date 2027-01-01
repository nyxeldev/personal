"use client";
import { useCallback, useRef, useState } from "react";
import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import useMediaQuery from "@/hooks/useMediaQuery";
import useLanguage from "@/hooks/useLanguage";
import { ProjectCardContent } from "./ProjectCard";

const THRESHOLD = 64;
const FLY_DISTANCE = 420;
const CLICK_SLOP = 6;

/**
 * Mobil uchun aylanma karta stacki: svipe bo'yicha (chap yoki o'ng, farqsiz)
 * tepadagi karta uchib ketadi va navbatning oxiriga o'tadi, keyingisi tepaga chiqadi.
 */
export default function ProjectCarousel({ projects }) {
  const { t } = useLanguage();
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const [order, setOrder] = useState(() => projects.map((_, i) => i));
  const [dragX, setDragX] = useState(0);
  const [phase, setPhase] = useState("idle");
  const [skipTransition, setSkipTransition] = useState(false);

  const startXRef = useRef(0);
  const draggedRef = useRef(false);
  const pointerIdRef = useRef(null);

  const advance = useCallback((dir) => {
    setPhase("leaving");
    setDragX(dir * FLY_DISTANCE);
  }, []);

  const handlePointerDown = (e) => {
    if (phase !== "idle") return;
    pointerIdRef.current = e.pointerId;
    startXRef.current = e.clientX;
    draggedRef.current = false;
    setPhase("dragging");
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // touch emulation in some environments can't capture a synthetic pointer; safe to ignore
    }
  };

  const handlePointerMove = (e) => {
    if (phase !== "dragging") return;
    const dx = e.clientX - startXRef.current;
    if (Math.abs(dx) > CLICK_SLOP) draggedRef.current = true;
    setDragX(dx);
  };

  const handlePointerUp = (e) => {
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // already released or never captured; safe to ignore
    }
    if (phase !== "dragging") return;
    if (Math.abs(dragX) > THRESHOLD) {
      const dir = dragX > 0 ? 1 : -1;
      setPhase("leaving");
      setDragX(dir * FLY_DISTANCE);
    } else {
      setPhase("returning");
      setDragX(0);
    }
  };

  const handleFrontTransitionEnd = () => {
    if (phase === "leaving") {
      setSkipTransition(true);
      setOrder((prev) => [...prev.slice(1), prev[0]]);
      setDragX(0);
      setPhase("idle");
      requestAnimationFrame(() => requestAnimationFrame(() => setSkipTransition(false)));
    } else if (phase === "returning") {
      setPhase("idle");
    }
  };

  const handleClickCapture = (e) => {
    if (draggedRef.current) {
      e.preventDefault();
      draggedRef.current = false;
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "ArrowRight") advance(-1);
    else if (e.key === "ArrowLeft") advance(1);
  };

  const front = order[0];

  const styleFor = (i) => {
    const pos = order.indexOf(i);
    const dur = reducedMotion ? "0s" : "0.4s";

    if (pos === 0) {
      return {
        transform: phase === "dragging" || phase === "leaving" ? `translateX(${dragX}px) rotate(${dragX / 22}deg)` : "none",
        transition: phase === "dragging" ? "none" : `transform ${dur} var(--e-out)`,
      };
    }

    const progress = phase === "dragging" || phase === "leaving" ? Math.min(Math.abs(dragX) / 160, 1) : 0;
    const baseDepth = Math.min(pos, 2);
    const depth = pos === 1 ? baseDepth * (1 - progress) : baseDepth;
    const hidden = pos > 2;

    return {
      transform: `translateY(${depth * 12}px) scale(${1 - depth * 0.05})`,
      opacity: hidden ? 0 : 1,
      transition: skipTransition ? "none" : `transform ${dur} var(--e-out)`,
      pointerEvents: "none",
    };
  };

  return (
    <div
      className="carousel"
      role="group"
      aria-roledescription="carousel"
      aria-label="Projects"
      tabIndex={0}
      onKeyDown={handleKeyDown}
    >
      <div className="carousel__stack">
        {projects.map((p, i) => (
          <Reveal
            key={p.slug}
            id={p.slug}
            className={`carousel__slot carousel__slot--depth-${Math.min(order.indexOf(i), 3)}`}
          >
            <Link
              href={`/projects/${p.slug}`}
              className="carousel__card project-card"
              style={styleFor(i)}
              aria-hidden={i !== front}
              tabIndex={i === front ? undefined : -1}
              draggable={false}
              {...(i === front
                ? {
                    onPointerDown: handlePointerDown,
                    onPointerMove: handlePointerMove,
                    onPointerUp: handlePointerUp,
                    onPointerCancel: handlePointerUp,
                    onTransitionEnd: handleFrontTransitionEnd,
                    onClickCapture: handleClickCapture,
                  }
                : {})}
            >
              <ProjectCardContent {...p} />
            </Link>
          </Reveal>
        ))}
      </div>
      <div className="carousel__dots" role="tablist" aria-label="Select project">
        {projects.map((p, i) => (
          <button
            key={p.slug}
            type="button"
            role="tab"
            aria-selected={i === front}
            aria-current={i === front}
            aria-label={p.title}
            className={`carousel__dot${i === front ? " is-active" : ""}`}
            onClick={() => {
              if (i === front || phase !== "idle") return;
              advance(-1);
            }}
          />
        ))}
      </div>
      <p className="carousel__hint">{t("work.carouselHint")}</p>
    </div>
  );
}
