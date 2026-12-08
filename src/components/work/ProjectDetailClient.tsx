"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
} from "lucide-react";
import type { Project } from "@/data/portfolio";
import { CurvedFooter } from "../CurvedFooter";
import { MagneticButton } from "../MagneticButton";
import { ProjectArtwork } from "../ProjectArtwork";
import { PopcornText, ScrollHighlightText } from "../TextAnimations";
import { TransitionLink } from "../TransitionProvider";
import { useSmoothScroll } from "../SmoothScrollProvider";

interface ProjectDetailClientProps {
  project: Project;
  nextProject: Project;
}

export function ProjectDetailClient({
  project,
  nextProject,
}: ProjectDetailClientProps) {
  const galleryImages = useMemo(() => {
    if (project.gallery && project.gallery.length > 0) {
      return project.gallery;
    }
    return project.image ? [project.image] : [];
  }, [project.gallery, project.image]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const { stopScroll, startScroll } = useSmoothScroll();

  const totalImages = galleryImages.length;
  const currentIndex = totalImages > 0 ? activeIndex % totalImages : 0;

  const goPrev = useCallback(() => {
    if (totalImages <= 1) return;
    setActiveIndex((prev) => (prev - 1 + totalImages) % totalImages);
  }, [totalImages]);

  const goNext = useCallback(() => {
    if (totalImages <= 1) return;
    setActiveIndex((prev) => (prev + 1) % totalImages);
  }, [totalImages]);

  useEffect(() => {
    if (lightboxOpen) {
      stopScroll();
    }
    return () => {
      if (lightboxOpen) {
        startScroll();
      }
    };
  }, [lightboxOpen, startScroll, stopScroll]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && lightboxOpen) {
        setLightboxOpen(false);
        return;
      }
      if (e.key === "ArrowLeft") {
        goPrev();
      } else if (e.key === "ArrowRight") {
        goNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [goNext, goPrev, lightboxOpen]);

  const formattedCounter =
    totalImages > 0
      ? `${String(currentIndex + 1).padStart(2, "0")} / ${String(totalImages).padStart(2, "0")}`
      : "";

  return (
    <>
      <article className="relative z-20 w-full bg-white text-[#1C1D20] pt-32 sm:pt-40 pb-20 sm:pb-28">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-12 md:px-20">
          {/* Back Link */}
          <div className="mb-10 sm:mb-12">
            <TransitionLink
              href="/work"
              label="Work"
              className="group inline-flex items-center gap-2.5 text-sm sm:text-base text-[#1C1D20]/75 hover:text-[#455CE9] transition-colors"
            >
              <ArrowLeft className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1" />
              <span>All Work</span>
            </TransitionLink>
          </div>

          {/* Title */}
          <PopcornText
            as="h1"
            triggerOnScroll={false}
            className="max-w-5xl text-[clamp(2.75rem,6.8vw,5.75rem)] font-normal leading-[1.04] tracking-[-0.03em] mb-12 sm:mb-16"
          >
            {project.title}
          </PopcornText>

          {/* 3-Column Metadata Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-10 mb-10 sm:mb-12">
            <div className="border-t border-[rgba(28,29,32,0.15)] pt-4">
              <p className="text-[11px] uppercase tracking-[0.08em] text-[#6B7280] mb-2">
                Role / Services
              </p>
              <p className="text-base sm:text-lg text-[#1C1D20]">{project.role}</p>
            </div>
            <div className="border-t border-[rgba(28,29,32,0.15)] pt-4">
              <p className="text-[11px] uppercase tracking-[0.08em] text-[#6B7280] mb-2">
                Category
              </p>
              <p className="text-base sm:text-lg text-[#1C1D20]">{project.category}</p>
            </div>
            <div className="border-t border-[rgba(28,29,32,0.15)] pt-4">
              <p className="text-[11px] uppercase tracking-[0.08em] text-[#6B7280] mb-2">
                Year
              </p>
              <p className="text-base sm:text-lg text-[#1C1D20] tabular-nums">
                {project.year}
              </p>
            </div>
          </div>

          {/* Action Links */}
          {(project.repoUrl || project.liveUrl) && (
            <div className="flex flex-wrap items-center gap-4 mb-14 sm:mb-16">
              {project.repoUrl && (
                <MagneticButton
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  liquidFill
                  liquidColor="#455CE9"
                  strength={0.28}
                  className="px-7 py-3.5 rounded-full bg-[#1C1D20] text-white text-sm sm:text-base font-normal"
                >
                  <span className="inline-flex items-center gap-2">
                    View Repository
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </MagneticButton>
              )}
              {project.liveUrl && (
                <MagneticButton
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  liquidFill
                  liquidColor="#455CE9"
                  strength={0.28}
                  className="px-7 py-3.5 rounded-full border border-[rgba(28,29,32,0.2)] text-[#1C1D20] hover:text-white text-sm sm:text-base font-normal transition-colors"
                >
                  <span className="inline-flex items-center gap-2">
                    Live Demo
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </MagneticButton>
              )}
            </div>
          )}

          {/* Interactive Documentation Gallery */}
          <section className="mb-16 sm:mb-24" aria-label="Project documentation">
            {totalImages === 0 ? (
              <ProjectArtwork
                project={project}
                className="w-full aspect-[16/9] rounded-2xl"
                sizes="(max-width: 1024px) 100vw, 1200px"
              />
            ) : (
              <div>
                {/* Main Viewer Stage */}
                <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] rounded-2xl overflow-hidden bg-[#141518] border border-black/10 group">
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    className="relative w-full h-full block cursor-zoom-in"
                    aria-label="Open documentation image in fullscreen"
                  >
                    <Image
                      src={galleryImages[currentIndex]}
                      alt={`${project.title} documentation ${currentIndex + 1}`}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 1200px"
                      className="object-contain p-2 sm:p-4"
                    />
                  </button>

                  {/* Top Overlay Controls */}
                  <div className="pointer-events-none absolute inset-x-0 top-0 p-4 sm:p-5 flex items-center justify-between">
                    <span className="px-3.5 py-1.5 rounded-full bg-black/60 backdrop-blur-sm text-white text-xs tabular-nums tracking-[0.08em]">
                      {formattedCounter}
                    </span>

                    <button
                      type="button"
                      onClick={() => setLightboxOpen(true)}
                      aria-label="Expand image"
                      className="pointer-events-auto w-10 h-10 rounded-full bg-black/60 backdrop-blur-sm text-white flex items-center justify-center hover:bg-[#455CE9] transition-colors cursor-pointer"
                    >
                      <Maximize2 className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Prev / Next Controls */}
                  {totalImages > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={goPrev}
                        aria-label="Previous image"
                        className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-black/60 backdrop-blur-sm text-white flex items-center justify-center hover:bg-[#455CE9] transition-colors cursor-pointer"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      <button
                        type="button"
                        onClick={goNext}
                        aria-label="Next image"
                        className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-black/60 backdrop-blur-sm text-white flex items-center justify-center hover:bg-[#455CE9] transition-colors cursor-pointer"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </>
                  )}
                </div>

                {/* Thumbnail Strip */}
                {totalImages > 1 && (
                  <div
                    className="flex items-center gap-3 overflow-x-auto pt-4 pb-1"
                    role="tablist"
                    aria-label="Documentation thumbnails"
                  >
                    {galleryImages.map((imgSrc, idx) => {
                      const isActive = idx === currentIndex;
                      return (
                        <button
                          key={imgSrc}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          aria-label={`View image ${idx + 1} of ${totalImages}`}
                          onClick={() => setActiveIndex(idx)}
                          className={`relative w-24 sm:w-32 aspect-[16/10] shrink-0 rounded-xl overflow-hidden bg-[#141518] border-2 transition-all cursor-pointer ${
                            isActive
                              ? "border-[#455CE9] opacity-100"
                              : "border-transparent opacity-60 hover:opacity-100"
                          }`}
                        >
                          <Image
                            src={imgSrc}
                            alt={`${project.title} thumbnail ${idx + 1}`}
                            fill
                            sizes="140px"
                            className="object-cover"
                          />
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </section>

          {/* Overview & Tech Stack */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pb-20 sm:pb-24 border-b border-[rgba(28,29,32,0.15)]">
            <div className="lg:col-span-7 space-y-6">
              <p className="text-[11px] uppercase tracking-[0.08em] text-[#6B7280]">
                Overview
              </p>
              <p className="text-xl sm:text-2xl font-normal leading-[1.45] tracking-[-0.015em] text-[#1C1D20]">
                {project.summary}
              </p>
              <ScrollHighlightText
                as="p"
                className="text-base sm:text-lg leading-[1.7] text-[#1C1D20]/80"
              >
                {project.description}
              </ScrollHighlightText>
            </div>

            <div className="lg:col-span-5">
              <p className="text-[11px] uppercase tracking-[0.08em] text-[#6B7280] mb-4">
                Technologies &amp; Stack
              </p>
              <div className="flex flex-wrap gap-2.5">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-4 py-2 rounded-full bg-[#F1F1F1] text-xs sm:text-sm text-[#1C1D20] border border-black/10"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Next Project */}
          <div className="pt-16 sm:pt-20">
            <p className="text-[11px] uppercase tracking-[0.08em] text-[#6B7280] mb-4">
              Next Project
            </p>
            <TransitionLink
              href={`/work/${nextProject.slug}`}
              label={nextProject.title}
              className="group flex items-center justify-between gap-6 py-4"
            >
              <div>
                <h2 className="text-3xl sm:text-5xl md:text-6xl font-normal tracking-[-0.03em] text-[#1C1D20] transition-transform duration-300 group-hover:translate-x-2">
                  {nextProject.title}
                </h2>
                <p className="text-sm sm:text-base text-[#6B7280] mt-2">
                  {nextProject.category}
                </p>
              </div>
              <span className="w-14 h-14 sm:w-16 sm:h-16 rounded-full border border-[rgba(28,29,32,0.2)] flex items-center justify-center shrink-0 transition-colors duration-300 group-hover:bg-[#455CE9] group-hover:border-[#455CE9] group-hover:text-white">
                <ArrowUpRight className="w-5 h-5" />
              </span>
            </TransitionLink>
          </div>
        </div>
      </article>

      <CurvedFooter topBgColor="#FFFFFF" />

      {/* Fullscreen Lightbox */}
      {lightboxOpen && totalImages > 0 && (
        <div
          className="fixed inset-0 z-[90] bg-black/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} image preview`}
        >
          <div
            className="relative w-full h-full max-w-6xl max-h-[88vh] flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative w-full h-full">
              <Image
                src={galleryImages[currentIndex]}
                alt={`${project.title} documentation ${currentIndex + 1}`}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>

            {/* Counter */}
            <span className="absolute top-2 left-2 sm:top-4 sm:left-4 px-3.5 py-1.5 rounded-full bg-white/10 text-white text-xs tabular-nums tracking-[0.08em]">
              {formattedCounter}
            </span>

            {/* Close */}
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close fullscreen preview"
              className="absolute top-2 right-2 sm:top-4 sm:right-4 w-11 h-11 rounded-full bg-white/15 text-white flex items-center justify-center hover:bg-[#455CE9] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Lightbox Prev / Next */}
            {totalImages > 1 && (
              <>
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous image"
                  className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white/15 text-white flex items-center justify-center hover:bg-[#455CE9] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next image"
                  className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white/15 text-white flex items-center justify-center hover:bg-[#455CE9] transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
