"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROFILE } from "@/data/portfolio";
import { MagneticButton } from "../MagneticButton";
import { TransitionLink } from "../TransitionProvider";
import { PopcornText, ScrollHighlightText } from "../TextAnimations";

gsap.registerPlugin(ScrollTrigger);

export function AboutTeaser() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const buttonWrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const buttonWrap = buttonWrapRef.current;
    if (!section || !buttonWrap) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        buttonWrap,
        { y: 40 },
        {
          y: -40,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative z-10 w-full bg-white text-[#1C1D20] py-24 sm:py-32 md:py-40"
    >
      <div className="max-w-[1400px] mx-auto px-6 sm:px-12 md:px-20 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Statement */}
        <div className="lg:col-span-7">
          <PopcornText
            as="h2"
            className="text-3xl sm:text-4xl md:text-[46px] font-normal leading-[1.22] tracking-[-0.025em] text-[#1C1D20]"
          >
            {PROFILE.heroStatement}
          </PopcornText>
        </div>

        {/* Right Bio + Circular Magnetic About Me CTA */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-12">
          <ScrollHighlightText
            as="p"
            className="text-lg sm:text-[19px] leading-[1.6] text-[#1C1D20]/80"
          >
            {PROFILE.heroBio}
          </ScrollHighlightText>

          <div ref={buttonWrapRef} className="flex justify-start lg:justify-end">
            <MagneticButton
              liquidFill
              liquidColor="#455CE9"
              strength={0.38}
              className="w-40 h-40 sm:w-48 sm:h-48 rounded-full bg-[#1C1D20] text-white text-base sm:text-lg font-normal"
            >
              <TransitionLink
                href="/about"
                label="About"
                className="w-full h-full flex items-center justify-center"
              >
                About Me
              </TransitionLink>
            </MagneticButton>
          </div>
        </div>
      </div>
    </section>
  );
}
