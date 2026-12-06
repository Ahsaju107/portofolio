"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROFILE } from "@/data/portfolio";
import { DiagonalArrow } from "./Icons";
import { MagneticButton } from "./MagneticButton";
import { PortraitPlaceholder } from "./ProjectArtwork";
import { TransitionLink } from "./TransitionProvider";
import { PopcornText } from "./TextAnimations";

gsap.registerPlugin(ScrollTrigger);

interface CurvedFooterProps {
  topBgColor?: string;
}

export function CurvedFooter({ topBgColor = "#FFFFFF" }: CurvedFooterProps) {
  const footerRef = useRef<HTMLElement | null>(null);
  const circleContainerRef = useRef<HTMLDivElement | null>(null);
  const footerContentRef = useRef<HTMLDivElement | null>(null);
  const ctaButtonRef = useRef<HTMLDivElement | null>(null);
  const [localTime, setLocalTime] = useState<string>("--:-- WIB");

  // Live ticking local time in WIB (GMT+7 / Asia/Jakarta)
  useEffect(() => {
    const updateTime = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-US", {
          timeZone: PROFILE.timezone,
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }).format(new Date());
        setLocalTime(`${formatted} ${PROFILE.timezoneLabel}`);
      } catch {
        setLocalTime("12:00 PM WIB");
      }
    };
    updateTime();
    const interval = setInterval(updateTime, 15000);
    return () => clearInterval(interval);
  }, []);

  // Curved section-to-footer reveal & parallax
  useEffect(() => {
    const footer = footerRef.current;
    const circleContainer = circleContainerRef.current;
    const footerContent = footerContentRef.current;
    const ctaBtn = ctaButtonRef.current;
    if (!footer) return;

    const ctx = gsap.context(() => {
      if (circleContainer) {
        gsap.to(circleContainer, {
          height: 0,
          ease: "none",
          scrollTrigger: {
            trigger: footer,
            start: "top bottom",
            end: "bottom bottom",
            scrub: true,
          },
        });
      }

      if (footerContent) {
        gsap.fromTo(
          footerContent,
          { y: -140 },
          {
            y: 0,
            ease: "none",
            scrollTrigger: {
              trigger: footer,
              start: "top bottom",
              end: "bottom bottom",
              scrub: true,
            },
          }
        );
      }

      if (ctaBtn) {
        gsap.fromTo(
          ctaBtn,
          { x: -80 },
          {
            x: 0,
            ease: "none",
            scrollTrigger: {
              trigger: footer,
              start: "top bottom",
              end: "bottom bottom",
              scrub: true,
            },
          }
        );
      }
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={footerRef}
      className="relative z-0 min-h-[100svh] w-full flex flex-col justify-between bg-[#1C1D20] text-white overflow-hidden"
    >
      {/* Seamless Edge-to-Edge Convex SVG Curve inside the fullscreen footer */}
      <div
        ref={circleContainerRef}
        className="absolute top-0 left-0 right-0 z-20 -mt-[1px] h-[80px] sm:h-[120px] pointer-events-none"
      >
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="w-full h-full block"
          aria-hidden="true"
        >
          <path d="M0,0 L1440,0 Q720,240 0,0 Z" fill={topBgColor} />
        </svg>
      </div>

      {/* Main Fullscreen Footer Content */}
      <div
        ref={footerContentRef}
        className="relative z-10 flex-1 flex flex-col justify-between w-full max-w-[1400px] mx-auto px-6 sm:px-12 md:px-20 pt-32 sm:pt-40 pb-10"
      >
        {/* Main Body */}
        <div className="my-auto py-8">
          {/* Heading Row */}
          <div className="relative flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div>
              <div className="flex items-center gap-4 sm:gap-6 mb-2">
                <PortraitPlaceholder
                  variant="avatar"
                  className="w-16 h-16 sm:w-24 sm:h-24 shrink-0"
                />
                <PopcornText
                  as="h2"
                  start="top 90%"
                  className="text-[clamp(3rem,7.8vw,6.75rem)] font-normal leading-[1.02] tracking-[-0.03em]"
                >
                  Let&apos;s work
                </PopcornText>
              </div>
              <PopcornText
                as="h2"
                start="top 90%"
                delay={0.12}
                className="text-[clamp(3rem,7.8vw,6.75rem)] font-normal leading-[1.02] tracking-[-0.03em]"
              >
                together
              </PopcornText>
            </div>

            <div className="hidden sm:block pb-3 text-white/80">
              <DiagonalArrow direction="down-left" className="w-5 h-5" />
            </div>
          </div>

          {/* Hairline + Overlapping Royal Blue Magnetic Circle CTA */}
          <div className="relative my-16 sm:my-24 border-t border-white/20">
            <div
              ref={ctaButtonRef}
              className="absolute right-6 sm:right-20 -top-[80px] sm:-top-[96px]"
            >
              <MagneticButton
                liquidFill
                liquidColor="#334BD3"
                strength={0.35}
                className="w-40 h-40 sm:w-48 sm:h-48 rounded-full bg-[#455CE9] text-white text-base sm:text-lg font-normal"
              >
                <TransitionLink
                  href="/contact"
                  label="Contact"
                  className="w-full h-full flex items-center justify-center"
                >
                  Get in touch
                </TransitionLink>
              </MagneticButton>
            </div>
          </div>

          {/* Contact Pills */}
          <div className="flex flex-wrap items-center gap-4 pt-6">
            <MagneticButton
              href={`mailto:${PROFILE.email}`}
              liquidFill
              liquidColor="#455CE9"
              strength={0.28}
              className="px-7 py-4 sm:px-9 sm:py-5 rounded-full border border-white/25 text-base sm:text-[17px] text-white transition-colors"
            >
              {PROFILE.email}
            </MagneticButton>

            <MagneticButton
              href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
              liquidFill
              liquidColor="#455CE9"
              strength={0.28}
              className="px-7 py-4 sm:px-9 sm:py-5 rounded-full border border-white/25 text-base sm:text-[17px] text-white transition-colors"
            >
              {PROFILE.phone}
            </MagneticButton>
          </div>
        </div>

        {/* Bottom Metadata Bar */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-8 pt-8 border-t border-white/10">
          <div className="flex flex-wrap items-center gap-10 sm:gap-14">
            <div>
              <p className="text-[11px] uppercase tracking-[0.08em] text-white/45 mb-2">
                Version
              </p>
              <p className="text-[15px] text-white/90">{PROFILE.edition}</p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.08em] text-white/45 mb-2">
                Local Time
              </p>
              <p className="text-[15px] text-white/90 tabular-nums">{localTime}</p>
            </div>
          </div>

          <div>
            <p className="text-[11px] uppercase tracking-[0.08em] text-white/45 mb-2">
              Socials
            </p>
            <div className="flex items-center gap-6">
              {PROFILE.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[15px] text-white/90 hover:text-[#455CE9] transition-colors"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
