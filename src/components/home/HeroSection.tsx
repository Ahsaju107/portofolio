"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROFILE } from "@/data/portfolio";
import { DiagonalArrow, WireframeGlobe } from "../Icons";
import { PortraitPlaceholder } from "../ProjectArtwork";

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const portraitRef = useRef<HTMLDivElement | null>(null);
  const sliderRef = useRef<HTMLDivElement | null>(null);
  const firstTextRef = useRef<HTMLSpanElement | null>(null);
  const secondTextRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Subtle vertical parallax on hero portrait
      if (portraitRef.current) {
        gsap.to(portraitRef.current, {
          y: 90,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      // Infinite horizontal marquee with scroll-direction & velocity modulation
      let xPercent = 0;
      let direction = -1;

      if (sliderRef.current) {
        gsap.to(sliderRef.current, {
          x: "-300px",
          ease: "none",
          scrollTrigger: {
            trigger: document.documentElement,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.25,
            onUpdate: (self) => {
              direction = self.direction === 1 ? -1 : 1;
            },
          },
        });
      }

      const tick = () => {
        if (!firstTextRef.current || !secondTextRef.current) return;
        if (xPercent < -100) xPercent = 0;
        if (xPercent > 0) xPercent = -100;

        gsap.set(firstTextRef.current, { xPercent });
        gsap.set(secondTextRef.current, { xPercent });
        xPercent += 0.045 * direction;
      };

      gsap.ticker.add(tick);
      return () => {
        gsap.ticker.remove(tick);
      };
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-[100svh] min-h-[640px] bg-[#1C1D20] text-white overflow-hidden flex flex-col justify-end"
    >
      {/* Centered Portrait Placeholder with Scroll Parallax */}
      <div
        ref={portraitRef}
        className="pointer-events-none absolute inset-x-0 bottom-0 top-4 sm:top-8 flex items-end justify-center z-0"
      >
        <PortraitPlaceholder variant="hero" className="w-full h-full max-w-[1200px]" />
      </div>

      {/* Left Floating Location Pill (flat left edge, rounded right) */}
      <div className="hidden sm:flex absolute left-0 top-[44%] -translate-y-1/2 z-20 items-center gap-5 bg-[#27282c] text-white pl-7 pr-4 py-3.5 rounded-r-full shadow-lg">
        <div className="text-sm leading-snug font-normal text-white/95">
          <p>Located in</p>
          <p className="font-medium">{PROFILE.locationShort}</p>
        </div>
        <div className="w-12 h-12 rounded-full bg-[#3A3B3F] flex items-center justify-center text-white/90">
          <WireframeGlobe className="w-6 h-6" />
        </div>
      </div>

      {/* Right Role Title & Diagonal Arrow */}
      <div className="relative sm:absolute sm:right-12 md:right-20 sm:top-[42%] sm:-translate-y-1/2 z-20 px-6 sm:px-0 mb-6 sm:mb-0">
        <DiagonalArrow direction="down-right" className="w-5 h-5 mb-5 text-white" />
        <h1 className="text-2xl sm:text-3xl md:text-[38px] font-normal leading-[1.2] tracking-[-0.02em] text-white">
          <span className="block">{PROFILE.roleLines[0]}</span>
          <span className="block">{PROFILE.roleLines[1]}</span>
        </h1>
      </div>

      {/* Mobile Location Pill */}
      <div className="sm:hidden relative z-20 px-6 mb-4 flex items-center gap-2 text-xs text-white/85">
        <WireframeGlobe className="w-4 h-4" />
        <span>Located in {PROFILE.locationShort}</span>
      </div>

      {/* Bottom Infinite Horizontal Marquee */}
      <div className="relative z-10 w-full overflow-hidden pb-6 sm:pb-8 select-none">
        <div ref={sliderRef} className="relative whitespace-nowrap flex">
          <span
            ref={firstTextRef}
            className="text-[15vw] sm:text-[13vw] md:text-[11.5vw] font-normal leading-[0.95] tracking-[-0.03em] text-white pr-12"
          >
            {PROFILE.fullName} —
          </span>
          <span
            ref={secondTextRef}
            aria-hidden="true"
            className="text-[15vw] sm:text-[13vw] md:text-[11.5vw] font-normal leading-[0.95] tracking-[-0.03em] text-white pr-12"
          >
            {PROFILE.fullName} —
          </span>
        </div>
      </div>
    </section>
  );
}
