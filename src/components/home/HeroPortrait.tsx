"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { PROFILE } from "@/data/portfolio";
import { PortraitPlaceholder } from "../ProjectArtwork";

export function HeroPortrait() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const baseLayerRef = useRef<HTMLDivElement | null>(null);
  const decadeLayerRef = useRef<HTMLDivElement | null>(null);
  const scanBeamRef = useRef<HTMLDivElement | null>(null);
  const auraRef = useRef<HTMLDivElement | null>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const progressRef = useRef<{ value: number }>({ value: 0 });

  const [isTransformed, setIsTransformed] = useState(false);

  const runHenshin = useCallback((toDecade: boolean) => {
    const baseLayer = baseLayerRef.current;
    const decadeLayer = decadeLayerRef.current;
    const scanBeam = scanBeamRef.current;
    const aura = auraRef.current;
    if (!baseLayer || !decadeLayer) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    timelineRef.current?.kill();

    if (prefersReducedMotion) {
      gsap.set([baseLayer, decadeLayer], { clipPath: "inset(0% 0% 0% 0%)" });
      gsap.to(baseLayer, {
        opacity: toDecade ? 0 : 1,
        duration: 0.25,
        ease: "power2.out",
      });
      gsap.to(decadeLayer, {
        opacity: toDecade ? 1 : 0,
        duration: 0.25,
        ease: "power2.out",
      });
      return;
    }

    const state = progressRef.current;
    const target = toDecade ? 100 : 0;
    const distance = Math.abs(target - state.value);
    const duration = Math.max(0.18, (distance / 100) * (toDecade ? 0.52 : 0.42));

    const tl = gsap.timeline();
    timelineRef.current = tl;

    gsap.set([baseLayer, decadeLayer], { opacity: 1 });

    if (scanBeam) {
      tl.set(scanBeam, { opacity: 1 }, 0);
    }

    tl.to(
      state,
      {
        value: target,
        duration,
        ease: "power2.inOut",
        onUpdate: () => {
          const p = state.value;
          baseLayer.style.clipPath = `inset(${p}% 0% 0% 0%)`;
          decadeLayer.style.clipPath = `inset(0% 0% ${100 - p}% 0%)`;
          if (scanBeam) {
            scanBeam.style.top = `${p}%`;
          }
        },
      },
      0
    );

    if (aura) {
      tl.to(
        aura,
        {
          opacity: toDecade ? 0.55 : 0.35,
          duration: duration * 0.45,
          ease: "power2.out",
        },
        0
      ).to(
        aura,
        {
          opacity: toDecade ? 0.18 : 0,
          duration: duration * 0.55,
          ease: "power2.in",
        },
        duration * 0.45
      );
    }

    if (scanBeam) {
      tl.to(
        scanBeam,
        {
          opacity: 0,
          duration: 0.16,
          ease: "power2.out",
        },
        Math.max(0, duration - 0.08)
      );
    }

    if (toDecade) {
      tl.fromTo(
        decadeLayer,
        { filter: "brightness(1.35) saturate(1.25)" },
        { filter: "brightness(1) saturate(1)", duration: 0.28, ease: "power2.out" },
        Math.max(0, duration - 0.14)
      );
    }
  }, []);

  useEffect(() => {
    const tl = timelineRef.current;
    return () => {
      tl?.kill();
    };
  }, []);

  if (!PROFILE.heroImage) {
    return (
      <PortraitPlaceholder
        variant="hero"
        className="w-full h-full max-w-[1200px]"
      />
    );
  }

  const handleMouseEnter = () => {
    setIsTransformed(true);
    runHenshin(true);
  };

  const handleMouseLeave = () => {
    setIsTransformed(false);
    runHenshin(false);
  };

  const handleClick = () => {
    const isCoarse =
      typeof window !== "undefined" &&
      window.matchMedia("(pointer: coarse)").matches;
    if (!isCoarse) return;
    const next = !isTransformed;
    setIsTransformed(next);
    runHenshin(next);
  };

  return (
    <div
      ref={containerRef}
      className="pointer-events-none relative w-full h-full max-w-[1200px] overflow-visible"
    >
      {/* Interactive Hit-Box Centered on the Portrait */}
      <div
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onClick={handleClick}
        className="pointer-events-auto absolute inset-y-0 left-1/2 -translate-x-1/2 w-[min(85vw,440px)] cursor-pointer z-20"
        aria-label={`${PROFILE.fullName} — Hover to Henshin into Kamen Rider Decade`}
      />

      {/* Subtle Decade Magenta Aura */}
      <div
        ref={auraRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-[18%] bottom-0 top-[10%] rounded-full opacity-0 blur-3xl"
        style={{
          background:
            "radial-gradient(circle at 50% 45%, rgba(230, 0, 126, 0.55), rgba(230, 0, 126, 0) 70%)",
        }}
      />

      {/* Base Civilian Portrait (clipped away from top as Decade wipes down) */}
      <div
        ref={baseLayerRef}
        className="pointer-events-none absolute inset-0 scale-125 sm:scale-105 origin-bottom"
        style={{ clipPath: "inset(0% 0% 0% 0%)" }}
      >
        <Image
          src={PROFILE.heroImage}
          alt={PROFILE.fullName}
          fill
          priority
          sizes="(max-width: 768px) 100vw, 1200px"
          className="object-contain object-bottom select-none"
        />
      </div>

      {/* Kamen Rider Decade Layer (revealed from top via complementary clip-path) */}
      {PROFILE.heroHoverImage && (
        <div
          ref={decadeLayerRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 scale-125 sm:scale-105 origin-bottom"
          style={{ clipPath: "inset(0% 0% 100% 0%)" }}
        >
          <Image
            src={PROFILE.heroHoverImage}
            alt={`${PROFILE.fullName} — Kamen Rider Decade`}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 1200px"
            className="object-contain object-bottom select-none"
          />
        </div>
      )}

      {/* Decade Magenta Dimensional Scan Beam (shares exact scale & origin with layers) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 scale-125 sm:scale-105 origin-bottom z-10"
      >
        <div
          ref={scanBeamRef}
          className="absolute inset-x-[25%] top-0 h-[3px] opacity-0 -translate-y-1/2"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, #FF1F8F 22%, #FFFFFF 50%, #FF1F8F 78%, transparent 100%)",
            boxShadow:
              "0 0 18px 4px rgba(230, 0, 126, 0.9), 0 0 40px 8px rgba(255, 31, 143, 0.5)",
          }}
        />
      </div>
    </div>
  );
}
