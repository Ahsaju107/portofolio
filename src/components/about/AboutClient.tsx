"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { ArrowUpRight, X } from "lucide-react";
import {
  ACHIEVEMENTS,
  CERTIFICATES,
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  SERVICES,
  TECH_STACK,
  type CertificateCategory,
} from "@/data/portfolio";
import { DiagonalArrow, WireframeGlobe } from "../Icons";
import { MagneticButton } from "../MagneticButton";
import { CurvedFooter } from "../CurvedFooter";
import { useSmoothScroll } from "../SmoothScrollProvider";
import { PopcornText, ScrollHighlightText } from "../TextAnimations";

gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin, MotionPathPlugin);

const INITIAL_CERT_LIMIT = 5;
const CERT_CATEGORY_ORDER: CertificateCategory[] = [
  "Networking",
  "Cybersecurity",
  "Web & IoT",
  "Competition",
];
type CertFilterOption = "All" | CertificateCategory;

interface ExperiencePanelTheme {
  section: string;
  muted: string;
  divider: string;
  pill: string;
  org: string;
  bullet: string;
  logoWrap: string;
  progressActive: string;
  progressInactive: string;
}

const PANEL_THEMES: ExperiencePanelTheme[] = [
  {
    section: "bg-[#1C1D20] text-white",
    muted: "text-white/60",
    divider: "border-white/15",
    pill: "bg-white/10 text-white/85 border border-white/10",
    org: "text-[#455CE9]",
    bullet: "bg-[#455CE9]",
    logoWrap: "bg-white/10 border-white/15",
    progressActive: "bg-white",
    progressInactive: "bg-white/25",
  },
  {
    section: "bg-[#F1F1F1] text-[#1C1D20]",
    muted: "text-[#6B7280]",
    divider: "border-[rgba(28,29,32,0.15)]",
    pill: "bg-white text-[#1C1D20]/80 border border-[rgba(28,29,32,0.1)]",
    org: "text-[#455CE9]",
    bullet: "bg-[#455CE9]",
    logoWrap: "bg-white border-black/10",
    progressActive: "bg-[#1C1D20]",
    progressInactive: "bg-[#1C1D20]/20",
  },
  {
    section: "bg-[#455CE9] text-white",
    muted: "text-white/75",
    divider: "border-white/20",
    pill: "bg-white/15 text-white border border-white/20",
    org: "text-white",
    bullet: "bg-white",
    logoWrap: "bg-white border-white/20",
    progressActive: "bg-white",
    progressInactive: "bg-white/30",
  },
];

export function AboutClient() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const timelineWrapRef = useRef<HTMLDivElement | null>(null);
  const [previewCert, setPreviewCert] = useState<{
    title: string;
    path: string;
  } | null>(null);
  const [activeCertCategory, setActiveCertCategory] =
    useState<CertFilterOption>("All");
  const [showAllCertificates, setShowAllCertificates] = useState(false);

  const { stopScroll, startScroll } = useSmoothScroll();

  const certCounts = useMemo(() => {
    const counts: Record<CertFilterOption, number> = {
      All: CERTIFICATES.length,
      Networking: 0,
      Cybersecurity: 0,
      "Web & IoT": 0,
      Competition: 0,
    };
    for (const cert of CERTIFICATES) {
      if (cert.category) {
        counts[cert.category] += 1;
      }
    }
    return counts;
  }, []);

  const availableCertCategories = useMemo<CertFilterOption[]>(() => {
    const present = CERT_CATEGORY_ORDER.filter((cat) => certCounts[cat] > 0);
    return ["All", ...present];
  }, [certCounts]);

  const filteredCertificates = useMemo(() => {
    if (activeCertCategory === "All") return CERTIFICATES;
    return CERTIFICATES.filter((c) => c.category === activeCertCategory);
  }, [activeCertCategory]);

  const visibleCertificates = useMemo(() => {
    if (showAllCertificates) return filteredCertificates;
    return filteredCertificates.slice(0, INITIAL_CERT_LIMIT);
  }, [filteredCertificates, showAllCertificates]);

  useEffect(() => {
    if (!previewCert) return;
    stopScroll();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPreviewCert(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      startScroll();
    };
  }, [previewCert, startScroll, stopScroll]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Education SVG DrawSVG + MotionPath timeline (responsive via matchMedia)
      if (timelineWrapRef.current) {
        const mm = gsap.matchMedia();

        mm.add("(min-width: 1024px)", () => {
          gsap.set(".edu-ball-traveler, .edu-milestone-ball, .edu-svg-year", {
            autoAlpha: 0,
          });
          gsap.set(".edu-milestone-ball", {
            scale: 0.4,
            transformOrigin: "center",
          });
          gsap.set(".edu-card", {
            autoAlpha: 0,
            y: 28,
          });

          const pulses = gsap
            .timeline()
            .to(
              ".edu-ball-0",
              {
                autoAlpha: 1,
                scale: 1.35,
                duration: 0.06,
                transformOrigin: "center",
                ease: "elastic(2.5, 1)",
              },
              0.25
            )
            .to(
              ".edu-svg-year-0",
              {
                autoAlpha: 1,
                scale: 1.08,
                duration: 0.06,
                transformOrigin: "right center",
                ease: "elastic(2.5, 1)",
              },
              0.25
            )
            .to(
              ".edu-card-0",
              {
                autoAlpha: 1,
                y: 0,
                duration: 0.14,
                ease: "power3.out",
              },
              0.23
            )
            .to(
              ".edu-ball-1",
              {
                autoAlpha: 1,
                scale: 1.35,
                duration: 0.06,
                transformOrigin: "center",
                ease: "elastic(2.5, 1)",
              },
              0.75
            )
            .to(
              ".edu-svg-year-1",
              {
                autoAlpha: 1,
                scale: 1.08,
                duration: 0.06,
                transformOrigin: "left center",
                ease: "elastic(2.5, 1)",
              },
              0.75
            )
            .to(
              ".edu-card-1",
              {
                autoAlpha: 1,
                y: 0,
                duration: 0.14,
                ease: "power3.out",
              },
              0.73
            );

          gsap
            .timeline({
              defaults: { duration: 1, ease: "none" },
              scrollTrigger: {
                trigger: timelineWrapRef.current,
                scrub: true,
                start: "top center",
                end: "bottom center",
              },
            })
            .to(".edu-ball-traveler", { duration: 0.01, autoAlpha: 1 })
            .from(".edu-the-line", { drawSVG: 0 }, 0)
            .to(
              ".edu-ball-traveler",
              {
                motionPath: {
                  path: ".edu-the-line",
                  align: ".edu-the-line",
                  alignOrigin: [0.5, 0.5],
                },
              },
              0
            )
            .add(pulses, 0);
        });

        mm.add("(max-width: 1023px)", () => {
          gsap.set(".edu-mobile-traveler, .edu-mobile-ball", {
            autoAlpha: 0,
          });
          gsap.set(".edu-mobile-ball", {
            scale: 0.4,
          });
          gsap.set(".edu-card", {
            autoAlpha: 0,
            y: 24,
          });

          gsap
            .timeline({
              defaults: { ease: "none" },
              scrollTrigger: {
                trigger: timelineWrapRef.current,
                scrub: true,
                start: "top 65%",
                end: "bottom 65%",
              },
            })
            .to(".edu-mobile-traveler", { duration: 0.01, autoAlpha: 1 }, 0)
            .from(".edu-mobile-line", { drawSVG: 0, duration: 1 }, 0)
            .fromTo(
              ".edu-mobile-traveler",
              { top: "0%" },
              { top: "100%", duration: 1 },
              0
            );

          const cards = gsap.utils.toArray<HTMLElement>(
            ".edu-card",
            timelineWrapRef.current
          );
          cards.forEach((card, index) => {
            const tl = gsap.timeline({
              scrollTrigger: {
                trigger: card,
                start: "top 78%",
                toggleActions: "play none none reverse",
              },
            });

            tl.to(card, {
              autoAlpha: 1,
              y: 0,
              duration: 0.6,
              ease: "power3.out",
            }).to(
              `.edu-mobile-ball-${index}`,
              {
                autoAlpha: 1,
                scale: 1.25,
                duration: 0.4,
                ease: "elastic(2.5, 1)",
              },
              0
            );
          });
        });
      }

      // Experience fullscreen layered pinning
      const pinnedPanels = gsap.utils.toArray<HTMLElement>(
        ".exp-panel-pinned",
        rootRef.current
      );
      const endPinEl = rootRef.current?.querySelector<HTMLElement>(".exp-end-pin");

      if (pinnedPanels.length > 0 && endPinEl) {
        pinnedPanels.forEach((panel, i) => {
          ScrollTrigger.create({
            trigger: panel,
            start: "top top",
            endTrigger: endPinEl,
            end: "top top",
            pin: true,
            pinSpacing: false,
            id: `exp-panel-${i + 1}`,
          });
        });
      }
    }, rootRef);

    const rafId = requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      cancelAnimationFrame(rafId);
      ctx.revert();
    };
  }, []);

  return (
    <>
      <div ref={rootRef} className="relative z-20 w-full text-[#1C1D20]">
        {/* 1. About Hero (White into #F1F1F1) */}
        <section className="w-full bg-white pt-36 sm:pt-44 pb-20 sm:pb-24">
          <div className="max-w-[1400px] mx-auto px-6 sm:px-12 md:px-20">
            <PopcornText
              as="h1"
              triggerOnScroll={false}
              className="max-w-4xl text-[clamp(2.75rem,6.5vw,5.5rem)] font-normal leading-[1.06] tracking-[-0.03em]"
            >
              {PROFILE.aboutHeadline}
            </PopcornText>
          </div>
        </section>

        <section className="relative w-full bg-[#F1F1F1] pt-20 sm:pt-28 pb-24 sm:pb-32">
          {/* Overlapping Royal Blue Spinning Globe Badge */}
          <div className="max-w-[1400px] mx-auto px-6 sm:px-12 md:px-20 relative">
            <div className="w-full border-t border-[rgba(28,29,32,0.15)] relative -top-20 sm:-top-28">
              <div className="absolute right-8 sm:right-24 -top-16 sm:-top-20 w-32 h-32 sm:w-40 sm:h-40 rounded-full bg-[#455CE9] text-white flex items-center justify-center shadow-lg">
                <WireframeGlobe className="w-12 h-12 sm:w-14 sm:h-14" />
              </div>
            </div>

            {/* Editorial Bio */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-8 sm:pt-12 pb-20 sm:pb-24">
              <div className="lg:col-span-5 flex items-start gap-4">
                <DiagonalArrow direction="down-right" className="w-4 h-4 mt-1.5 text-[#1C1D20]/70" />
                <ScrollHighlightText
                  as="p"
                  className="text-lg sm:text-xl leading-[1.65] text-[#1C1D20]/80 max-w-md"
                >
                  {PROFILE.aboutBio}
                </ScrollHighlightText>
              </div>
            </div>

            {/* What I can help with */}
            <div>
              <PopcornText
                as="h2"
                className="text-4xl sm:text-[52px] font-normal tracking-[-0.03em] mb-12 sm:mb-16"
              >
                What I can help with <span className="text-[#6B7280]">...</span>
              </PopcornText>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-10 sm:gap-12">
                {SERVICES.map((service) => (
                  <div key={service.number} className="flex flex-col">
                    <p className="text-[11px] uppercase tracking-[0.08em] text-[#6B7280] pb-4 border-b border-[rgba(28,29,32,0.15)] mb-6">
                      {service.number}
                    </p>
                    <PopcornText
                      as="h3"
                      className="text-2xl sm:text-3xl font-normal tracking-[-0.02em] mb-4"
                    >
                      {service.title}
                    </PopcornText>
                    <ScrollHighlightText
                      as="p"
                      className="text-base sm:text-[17px] leading-[1.65] text-[#1C1D20]/75"
                    >
                      {service.description}
                    </ScrollHighlightText>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 2. Education Section — GSAP DrawSVG + MotionPath Timeline */}
        <section
          ref={timelineWrapRef}
          className="relative w-full bg-white overflow-hidden"
        >
          {/* Full-bleed Left-Anchored SVG Timeline Stage (desktop only) */}
          <div className="hidden lg:block lg:absolute lg:inset-y-0 lg:left-0 lg:w-[50vw] lg:h-full pointer-events-none">
            <svg
              id="edu-svg-stage"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 560 1440"
              preserveAspectRatio="xMinYMid meet"
              className="w-full h-full overflow-visible"
              aria-hidden="true"
            >
              {/* SVG period labels positioned clear of curve & milestone circles */}
              <text
                className="edu-svg-year edu-svg-year-0 fill-[#1C1D20] text-[30px] font-medium tracking-[0.03em]"
                x="336"
                y="370"
                textAnchor="end"
              >
                {EDUCATION[0]?.period ?? "2023 – 2025"}
              </text>
              <text
                className="edu-svg-year edu-svg-year-1 fill-[#1C1D20] text-[30px] font-medium tracking-[0.03em]"
                x="168"
                y="1090"
                textAnchor="start"
              >
                {EDUCATION[1]?.period ?? "2026 – Present"}
              </text>

              {/* Ghost background curve */}
              <path
                d="M 0 0 C 480 180 480 540 260 720 C 40 900 40 1260 380 1440"
                fill="none"
                stroke="rgba(28, 29, 32, 0.1)"
                strokeWidth="22"
                strokeLinecap="round"
              />

              {/* Drawn royal blue curve */}
              <path
                className="edu-the-line"
                d="M 0 0 C 480 180 480 540 260 720 C 40 900 40 1260 380 1440"
                fill="none"
                stroke="#455CE9"
                strokeWidth="22"
                strokeLinecap="round"
              />

              {/* Static milestone circles */}
              <circle
                className="edu-milestone-ball edu-ball-0"
                r="28"
                cx="392.5"
                cy="360"
                fill="#1C1D20"
              />
              <circle
                className="edu-milestone-ball edu-ball-1"
                r="28"
                cx="110"
                cy="1080"
                fill="#1C1D20"
              />

              {/* MotionPath traveler circle */}
              <circle
                className="edu-ball-traveler"
                r="30"
                cx="0"
                cy="0"
                fill="#455CE9"
              />
            </svg>
          </div>

          {/* Mobile/Tablet Left-Edge Vertical Timeline Rail */}
          <div
            className="lg:hidden absolute inset-y-0 left-5 sm:left-10 w-6 pointer-events-none"
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 24 1000"
              preserveAspectRatio="none"
              className="w-full h-full overflow-visible"
            >
              <path
                d="M 12 0 L 12 1000"
                fill="none"
                stroke="rgba(28, 29, 32, 0.1)"
                strokeWidth="4"
              />
              <path
                className="edu-mobile-line"
                d="M 12 0 L 12 1000"
                fill="none"
                stroke="#455CE9"
                strokeWidth="4"
              />
            </svg>
            <span className="edu-mobile-traveler absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-[#455CE9] shadow-[0_0_0_4px_rgba(69,92,233,0.18)]" />
          </div>

          {/* Right-half Fullscreen Borderless Editorial Education Blocks */}
          <div className="relative z-10 max-w-[1400px] mx-auto pl-14 pr-6 sm:pl-20 sm:pr-12 lg:px-20">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-start-7 lg:col-span-6 flex flex-col">
                {EDUCATION.map((edu, index) => (
                  <div
                    key={edu.id}
                    className={`edu-card edu-card-${index} min-h-[70svh] lg:min-h-screen flex flex-col justify-center py-14 lg:py-16`}
                  >
                    {index === 0 && (
                      <div className="mb-8 sm:mb-10">
                        <p className="text-[11px] uppercase tracking-[0.12em] text-[#6B7280] mb-2">
                          Academic Path
                        </p>
                        <h2 className="text-2xl sm:text-3xl font-normal tracking-[-0.02em] text-[#1C1D20]/60">
                          Education &amp; Background
                        </h2>
                      </div>
                    )}

                    <div className="relative flex items-center gap-4">
                      <span
                        className={`lg:hidden edu-mobile-ball edu-mobile-ball-${index} absolute -left-[31px] sm:-left-[35px] top-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full bg-[#1C1D20]`}
                        aria-hidden="true"
                      />
                      {edu.logo && (
                        <div className="w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center shrink-0">
                          <Image
                            src={edu.logo}
                            alt={`${edu.institution} logo`}
                            width={56}
                            height={56}
                            className="w-full h-full object-contain"
                          />
                        </div>
                      )}
                      <p className="text-xs sm:text-sm uppercase tracking-[0.12em] text-[#455CE9] font-medium">
                        {edu.period}
                      </p>
                    </div>

                    <h3 className="text-[clamp(2.25rem,4.2vw,3.75rem)] font-normal leading-[1.08] tracking-[-0.03em] text-[#1C1D20] mt-3">
                      {edu.institution}
                    </h3>

                    <p className="text-lg sm:text-xl text-[#1C1D20]/80 mt-3">
                      {edu.degree} ·{" "}
                      <span className="text-[#6B7280]">{edu.location}</span>
                    </p>

                    <div className="border-t border-[rgba(28,29,32,0.12)] pt-6 mt-6">
                      <p className="text-base sm:text-lg text-[#1C1D20]/70 leading-relaxed max-w-xl mb-6">
                        {edu.description}
                      </p>
                      <div className="flex flex-wrap gap-2.5">
                        {edu.highlights.map((item) => (
                          <span
                            key={item}
                            className="text-xs sm:text-sm px-4 py-1.5 rounded-full bg-[#F1F1F1] text-[#1C1D20]/80"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 3. Experience Section — Fullscreen Layered Pinning */}
        {EXPERIENCE.map((exp, index) => {
          const theme = PANEL_THEMES[index % PANEL_THEMES.length];
          const isLast = index === EXPERIENCE.length - 1;
          const stepNumber = String(index + 1).padStart(2, "0");
          const totalCount = String(EXPERIENCE.length).padStart(2, "0");

          return (
            <section
              key={exp.id}
              style={{ zIndex: 10 + index }}
              className={`exp-panel-pinned relative w-full h-screen overflow-hidden flex flex-col justify-between ${theme.section}`}
            >
              <div className="max-w-[1400px] mx-auto w-full h-full px-6 sm:px-12 md:px-20 py-8 sm:py-12 md:py-16 flex flex-col justify-between">
                {/* Top Bar */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className={`text-[11px] uppercase tracking-[0.12em] ${theme.muted}`}>
                      Pengalaman · Experience
                    </span>
                    <span className={`text-xs tabular-nums ${theme.muted}`}>
                      {stepNumber} / {totalCount}
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <span
                      className={`px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs uppercase tracking-[0.08em] ${theme.pill}`}
                    >
                      {exp.type} · {exp.location}
                    </span>
                    <span className="hidden sm:inline text-sm font-medium tabular-nums">
                      {exp.period}
                    </span>
                  </div>
                </div>

                {/* Center Editorial Content */}
                <div className="my-auto py-4 sm:py-6">
                  <div className="flex items-center gap-3.5 mb-4 sm:mb-6">
                    {exp.logo && (
                      <div
                        className={`w-11 h-11 sm:w-12 sm:h-12 rounded-xl border p-2 flex items-center justify-center shrink-0 ${theme.logoWrap}`}
                      >
                        <Image
                          src={exp.logo}
                          alt={`${exp.organization} logo`}
                          width={36}
                          height={36}
                          className="w-full h-full object-contain"
                        />
                      </div>
                    )}
                    <p className={`text-base sm:text-xl font-medium ${theme.org}`}>
                      {exp.organization}
                    </p>
                  </div>

                  <h2 className="max-w-5xl text-[clamp(2rem,5.2vw,4.5rem)] font-normal leading-[1.06] tracking-[-0.03em] mb-6 sm:mb-8">
                    {exp.role}
                  </h2>

                  <div
                    className={`grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 pt-6 sm:pt-8 border-t ${theme.divider}`}
                  >
                    <div className="lg:col-span-4 flex lg:flex-col items-baseline lg:items-start justify-between gap-2">
                      <span className="text-5xl sm:text-7xl font-normal tracking-[-0.04em] tabular-nums opacity-25">
                        {stepNumber}
                      </span>
                      <span className={`text-sm sm:text-base font-medium ${theme.muted}`}>
                        {exp.period}
                      </span>
                    </div>

                    <ul className="lg:col-span-8 space-y-3 sm:space-y-4 text-sm sm:text-lg leading-relaxed">
                      {exp.highlights.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-3">
                          <span
                            className={`mt-2.5 w-1.5 h-1.5 rounded-full shrink-0 ${theme.bullet}`}
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Bottom Progress & Scroll Cue */}
                <div
                  className={`flex items-center justify-between gap-4 pt-4 sm:pt-6 border-t ${theme.divider}`}
                >
                  <div className="flex items-center gap-2" aria-label={`Experience ${index + 1} of ${EXPERIENCE.length}`}>
                    {EXPERIENCE.map((item, dotIdx) => (
                      <span
                        key={item.id}
                        className={`h-1 rounded-full transition-all ${
                          dotIdx === index
                            ? `w-8 ${theme.progressActive}`
                            : `w-3 ${theme.progressInactive}`
                        }`}
                      />
                    ))}
                  </div>
                  <p className={`text-xs uppercase tracking-[0.1em] ${theme.muted}`}>
                    {isLast ? "Continue to Achievements" : "Scroll to next experience"}
                  </p>
                </div>
              </div>
            </section>
          );
        })}

        {/* 4. Achievements & Certificates + Core Competencies */}
        <section
          className="exp-end-pin relative w-full bg-white py-24 sm:py-32"
          style={{ zIndex: 10 + EXPERIENCE.length + 5 }}
        >
          <div className="max-w-[1400px] mx-auto px-6 sm:px-12 md:px-20 space-y-24">
            {/* Achievements */}
            <div>
              <p className="text-[11px] uppercase tracking-[0.12em] text-[#6B7280] mb-3">
                Penghargaan
              </p>
              <PopcornText
                as="h2"
                className="text-4xl sm:text-[52px] font-normal tracking-[-0.03em] mb-12"
              >
                Achievements
              </PopcornText>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {ACHIEVEMENTS.map((ach) => (
                  <div
                    key={ach.id}
                    className="p-8 sm:p-10 rounded-2xl bg-[#F1F1F1] flex flex-col justify-between gap-6"
                  >
                    <div>
                      {ach.photo && (
                        <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden bg-black/5 mb-6">
                          <Image
                            src={ach.photo}
                            alt={ach.title}
                            fill
                            sizes="(max-width: 768px) 100vw, 600px"
                            className="object-cover"
                          />
                        </div>
                      )}
                      <div className="flex items-center justify-between gap-4 text-xs uppercase tracking-[0.08em] text-[#6B7280] mb-4">
                        <span>{ach.level}</span>
                        <span>{ach.year}</span>
                      </div>
                      <PopcornText
                        as="h3"
                        className="text-2xl sm:text-3xl font-normal tracking-[-0.02em] mb-2"
                      >
                        {ach.title}
                      </PopcornText>
                      <p className="text-sm font-medium text-[#455CE9] mb-4">
                        {ach.subtitle} — {ach.organizer}
                      </p>
                      <ScrollHighlightText
                        as="p"
                        className="text-sm sm:text-base text-[#1C1D20]/75 leading-relaxed"
                      >
                        {ach.description}
                      </ScrollHighlightText>
                    </div>

                    {ach.certificatePath && (
                      <div>
                        <MagneticButton
                          onClick={() =>
                            setPreviewCert({
                              title: ach.title,
                              path: ach.certificatePath!,
                            })
                          }
                          liquidFill
                          liquidColor="#455CE9"
                          strength={0.25}
                          className="px-6 py-3 rounded-full bg-[#1C1D20] text-white text-xs sm:text-sm"
                        >
                          <span className="inline-flex items-center gap-1.5">
                            View Certificate
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </span>
                        </MagneticButton>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Certificates */}
            <div>
              <p className="text-[11px] uppercase tracking-[0.12em] text-[#6B7280] mb-3">
                Sertifikasi
              </p>
              <PopcornText
                as="h2"
                className="text-4xl sm:text-[52px] font-normal tracking-[-0.03em] mb-8 sm:mb-10"
              >
                Certificates
              </PopcornText>

              {availableCertCategories.length > 2 && (
                <div className="flex flex-wrap items-center gap-2.5 mb-8 sm:mb-10">
                  {availableCertCategories.map((category) => {
                    const isActive = activeCertCategory === category;
                    return (
                      <MagneticButton
                        key={category}
                        onClick={() => {
                          setActiveCertCategory(category);
                          setShowAllCertificates(false);
                          requestAnimationFrame(() => ScrollTrigger.refresh());
                        }}
                        liquidFill={!isActive}
                        liquidColor="#455CE9"
                        strength={0.22}
                        className={`px-5 py-2.5 rounded-full border text-xs sm:text-sm transition-colors ${
                          isActive
                            ? "bg-[#1C1D20] text-white border-[#1C1D20]"
                            : "bg-transparent text-[#1C1D20] border-[rgba(28,29,32,0.2)] hover:text-white"
                        }`}
                      >
                        <span className="inline-flex items-start gap-1">
                          <span>{category}</span>
                          {category !== "All" && (
                            <sup className="text-[10px] opacity-65 mt-0.5">
                              {certCounts[category]}
                            </sup>
                          )}
                        </span>
                      </MagneticButton>
                    );
                  })}
                </div>
              )}

              <div className="border-t border-[rgba(28,29,32,0.15)]">
                {visibleCertificates.map((cert) => (
                  <div
                    key={cert.id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-7 border-b border-[rgba(28,29,32,0.15)]"
                  >
                    <div>
                      <h3 className="text-xl sm:text-2xl font-normal tracking-[-0.02em]">
                        {cert.title}
                      </h3>
                      <p className="text-sm text-[#6B7280] mt-1">
                        {cert.issuer} · {cert.year} · {cert.credentialNote}
                      </p>
                    </div>

                    <div className="shrink-0">
                      <MagneticButton
                        href={cert.verifyUrl}
                        target={cert.verifyUrl !== "#" ? "_blank" : undefined}
                        rel={
                          cert.verifyUrl !== "#"
                            ? "noopener noreferrer"
                            : undefined
                        }
                        liquidFill
                        liquidColor="#455CE9"
                        strength={0.25}
                        className="px-6 py-3 rounded-full border border-[rgba(28,29,32,0.2)] text-[#1C1D20] hover:text-white text-sm transition-colors"
                      >
                        <span className="inline-flex items-center gap-1.5">
                          Verify
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </span>
                      </MagneticButton>
                    </div>
                  </div>
                ))}
              </div>

              {filteredCertificates.length > INITIAL_CERT_LIMIT && (
                <div className="mt-10 flex justify-center">
                  <MagneticButton
                    onClick={() => {
                      setShowAllCertificates((prev) => !prev);
                      requestAnimationFrame(() => ScrollTrigger.refresh());
                    }}
                    liquidFill
                    liquidColor="#455CE9"
                    strength={0.28}
                    className="px-7 py-3.5 rounded-full border border-[rgba(28,29,32,0.2)] text-[#1C1D20] hover:text-white text-sm sm:text-base transition-colors"
                  >
                    {showAllCertificates ? (
                      <span>Show less</span>
                    ) : (
                      <span className="inline-flex items-start gap-1">
                        <span>Show all certificates</span>
                        <sup className="text-[11px] opacity-65 mt-0.5">
                          {filteredCertificates.length}
                        </sup>
                      </span>
                    )}
                  </MagneticButton>
                </div>
              )}
            </div>

            {/* Core Competencies / Tech Stack */}
            <div>
              <p className="text-[11px] uppercase tracking-[0.12em] text-[#6B7280] mb-5">
                Core Competencies
              </p>
              <div className="flex flex-wrap gap-3">
                {TECH_STACK.map((item) => (
                  <span
                    key={item}
                    className="px-5 py-2.5 rounded-full border border-[rgba(28,29,32,0.18)] text-sm sm:text-base text-[#1C1D20] bg-[#F1F1F1]/60"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>

      <CurvedFooter topBgColor="#FFFFFF" />

      {/* Certificate Image Lightbox Modal */}
      {previewCert && (
        <div
          className="fixed inset-0 z-[85] flex items-center justify-center p-4 sm:p-8 bg-black/75 backdrop-blur-sm"
          onClick={() => setPreviewCert(null)}
          role="dialog"
          aria-modal="true"
          aria-label={previewCert.title}
        >
          <div
            className="relative w-full max-w-3xl bg-white rounded-2xl overflow-hidden shadow-2xl p-4 sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 mb-4">
              <h3 className="text-lg sm:text-xl font-medium text-[#1C1D20]">
                {previewCert.title}
              </h3>
              <button
                type="button"
                onClick={() => setPreviewCert(null)}
                aria-label="Close certificate preview"
                className="w-9 h-9 rounded-full bg-[#1C1D20] text-white flex items-center justify-center hover:bg-[#455CE9] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="relative w-full aspect-[4/3] bg-[#F1F1F1] rounded-xl overflow-hidden">
              <Image
                src={previewCert.path}
                alt={previewCert.title}
                fill
                sizes="(max-width: 768px) 100vw, 768px"
                className="object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
