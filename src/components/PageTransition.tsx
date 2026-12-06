"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePageTransition } from "./TransitionProvider";

export function PageTransition() {
  const { transitionLabel, registerOverlay } = usePageTransition();
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);
  const textRef = useRef<HTMLParagraphElement | null>(null);
  const [dimensions, setDimensions] = useState({ width: 1440, height: 900 });

  useEffect(() => {
    const update = () => {
      setDimensions({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  useEffect(() => {
    registerOverlay(overlayRef.current, pathRef.current, textRef.current);
  }, [registerOverlay]);

  const { width, height } = dimensions;
  const curve = 260;

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      className="fixed inset-0 z-[90] hidden items-center justify-center pointer-events-none"
    >
      <svg
        className="absolute top-0 left-0 w-full pointer-events-none"
        style={{ height: `calc(100% + ${curve}px)` }}
        viewBox={`0 0 ${width} ${height + curve}`}
        preserveAspectRatio="none"
      >
        <path
          ref={pathRef}
          fill="#1C1D20"
          d={`M0 0 L${width} 0 L${width} ${height} Q${width / 2} ${height + curve} 0 ${height} L0 0`}
        />
      </svg>

      <p
        ref={textRef}
        className="relative z-10 flex items-center gap-3 text-white text-3xl sm:text-4xl md:text-5xl font-normal tracking-[-0.02em]"
      >
        <span className="inline-block w-2.5 h-2.5 rounded-full bg-white" />
        <span>{transitionLabel}</span>
      </p>
    </div>
  );
}
