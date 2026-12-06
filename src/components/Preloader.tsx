"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { PRELOADER_WORDS } from "@/data/portfolio";
import { useSmoothScroll } from "./SmoothScrollProvider";

let hasPlayedPreloader = false;

export function Preloader() {
  const [visible, setVisible] = useState(() => !hasPlayedPreloader);
  const [wordIndex, setWordIndex] = useState(0);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  const containerRef = useRef<HTMLDivElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);
  const wordRef = useRef<HTMLParagraphElement | null>(null);
  const { stopScroll, startScroll } = useSmoothScroll();

  useEffect(() => {
    if (hasPlayedPreloader) {
      return;
    }

    const updateDims = () => {
      setDimensions({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };
    const rafId = requestAnimationFrame(updateDims);
    stopScroll();
    return () => cancelAnimationFrame(rafId);
  }, [stopScroll]);

  useEffect(() => {
    if (!visible || hasPlayedPreloader) return;

    if (wordIndex < PRELOADER_WORDS.length - 1) {
      const delay = wordIndex === 0 ? 750 : 150;
      const timer = setTimeout(() => {
        setWordIndex((prev) => prev + 1);
      }, delay);
      return () => clearTimeout(timer);
    }

    // Final word reached — animate exit
    const exitDelay = setTimeout(() => {
      const container = containerRef.current;
      const path = pathRef.current;
      if (!container || !path) {
        hasPlayedPreloader = true;
        setVisible(false);
        startScroll();
        return;
      }

      const w = window.innerWidth;
      const h = window.innerHeight;
      const targetPath = `M0 0 L${w} 0 L${w} ${h} Q${w / 2} ${h} 0 ${h} L0 0`;

      const ctx = gsap.context(() => {
        const tl = gsap.timeline({
          onComplete: () => {
            hasPlayedPreloader = true;
            setVisible(false);
            startScroll();
          },
        });

        tl.to(wordRef.current, {
          opacity: 0,
          y: -16,
          duration: 0.25,
          ease: "power2.in",
        })
          .to(
            container,
            {
              y: "-100vh",
              duration: 0.78,
              ease: "power3.inOut",
            },
            "-=0.05"
          )
          .to(
            path,
            {
              attr: { d: targetPath },
              duration: 0.78,
              ease: "power3.inOut",
            },
            "<"
          );
      }, containerRef);

      return () => ctx.revert();
    }, 240);

    return () => clearTimeout(exitDelay);
  }, [startScroll, visible, wordIndex]);

  if (!visible) return null;

  const { width, height } = dimensions;
  const curve = 260;
  const initialPath =
    width > 0
      ? `M0 0 L${width} 0 L${width} ${height} Q${width / 2} ${height + curve} 0 ${height} L0 0`
      : "";

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#1C1D20]"
      aria-label="Loading portfolio"
    >
      {width > 0 && (
        <svg
          className="absolute top-0 left-0 w-full pointer-events-none"
          style={{ height: `calc(100% + ${curve}px)` }}
          viewBox={`0 0 ${width} ${height + curve}`}
          preserveAspectRatio="none"
        >
          <path ref={pathRef} fill="#1C1D20" d={initialPath} />
        </svg>
      )}

      <p
        ref={wordRef}
        className="relative z-10 flex items-center gap-3 text-white text-3xl sm:text-4xl md:text-5xl font-normal tracking-[-0.02em]"
      >
        <span className="inline-block w-2.5 h-2.5 rounded-full bg-white" />
        <span>{PRELOADER_WORDS[wordIndex]}</span>
      </p>
    </div>
  );
}
