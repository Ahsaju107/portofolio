"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { PROJECTS, type Project } from "@/data/portfolio";
import { MagneticButton } from "../MagneticButton";
import { ProjectArtwork } from "../ProjectArtwork";
import { ProjectDetailModal } from "../ProjectDetailModal";
import { TransitionLink } from "../TransitionProvider";

export function RecentWork() {
  const featuredProjects = PROJECTS.filter((p) => p.featured);
  const [modalState, setModalState] = useState<{ active: boolean; index: number }>({
    active: false,
    index: 0,
  });
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const containerRef = useRef<HTMLElement | null>(null);
  const modalPreviewRef = useRef<HTMLDivElement | null>(null);
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const cursorLabelRef = useRef<HTMLDivElement | null>(null);

  const xMoveModal = useRef<gsap.QuickToFunc | null>(null);
  const yMoveModal = useRef<gsap.QuickToFunc | null>(null);
  const xMoveCursor = useRef<gsap.QuickToFunc | null>(null);
  const yMoveCursor = useRef<gsap.QuickToFunc | null>(null);
  const xMoveLabel = useRef<gsap.QuickToFunc | null>(null);
  const yMoveLabel = useRef<gsap.QuickToFunc | null>(null);

  useEffect(() => {
    const isCoarse =
      typeof window !== "undefined" &&
      window.matchMedia("(pointer: coarse)").matches;
    if (isCoarse) return;

    const ctx = gsap.context(() => {
      if (modalPreviewRef.current) {
        xMoveModal.current = gsap.quickTo(modalPreviewRef.current, "left", {
          duration: 0.75,
          ease: "power3",
        });
        yMoveModal.current = gsap.quickTo(modalPreviewRef.current, "top", {
          duration: 0.75,
          ease: "power3",
        });
      }
      if (cursorRef.current) {
        xMoveCursor.current = gsap.quickTo(cursorRef.current, "left", {
          duration: 0.48,
          ease: "power3",
        });
        yMoveCursor.current = gsap.quickTo(cursorRef.current, "top", {
          duration: 0.48,
          ease: "power3",
        });
      }
      if (cursorLabelRef.current) {
        xMoveLabel.current = gsap.quickTo(cursorLabelRef.current, "left", {
          duration: 0.42,
          ease: "power3",
        });
        yMoveLabel.current = gsap.quickTo(cursorLabelRef.current, "top", {
          duration: 0.42,
          ease: "power3",
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const { clientX, clientY } = e;
    xMoveModal.current?.(clientX);
    yMoveModal.current?.(clientY);
    xMoveCursor.current?.(clientX);
    yMoveCursor.current?.(clientY);
    xMoveLabel.current?.(clientX);
    yMoveLabel.current?.(clientY);
  };

  return (
    <>
      <section
        ref={containerRef}
        onMouseMove={handleMouseMove}
        className="relative z-20 w-full bg-white text-[#1C1D20] pb-24 sm:pb-32"
      >
        <div className="max-w-[1400px] mx-auto px-6 sm:px-12 md:px-20">
          <p className="text-xs uppercase tracking-[0.12em] text-[#6B7280] mb-8">
            Recent Work
          </p>

          {/* Desktop Editorial Rows */}
          <div className="hidden md:block border-t border-[rgba(28,29,32,0.15)]">
            {featuredProjects.map((project, index) => (
              <button
                key={project.id}
                type="button"
                onMouseEnter={() => setModalState({ active: true, index })}
                onMouseLeave={() => setModalState((prev) => ({ ...prev, active: false }))}
                onClick={() => setSelectedProject(project)}
                className="group w-full text-left flex items-center justify-between py-11 lg:py-12 px-4 border-b border-[rgba(28,29,32,0.15)] transition-colors cursor-pointer"
              >
                <span className="text-5xl lg:text-[68px] font-normal tracking-[-0.03em] text-[#1C1D20] transition-all duration-400 group-hover:-translate-x-3 group-hover:opacity-45">
                  {project.title}
                </span>
                <span className="text-base lg:text-lg text-[#1C1D20]/80 transition-all duration-400 group-hover:translate-x-3 group-hover:opacity-45">
                  {project.category}
                </span>
              </button>
            ))}
          </div>

          {/* Mobile / Touch Card Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 md:hidden">
            {featuredProjects.map((project) => (
              <button
                key={project.id}
                type="button"
                onClick={() => setSelectedProject(project)}
                className="text-left group cursor-pointer"
              >
                <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden mb-4">
                  <ProjectArtwork project={project} compact />
                </div>
                <h3 className="text-2xl font-normal tracking-[-0.02em] mb-1">
                  {project.title}
                </h3>
                <p className="text-sm text-[#6B7280]">{project.category}</p>
              </button>
            ))}
          </div>

          {/* Bottom More Work Pill Button */}
          <div className="mt-16 sm:mt-20 flex justify-center">
            <MagneticButton
              liquidFill
              liquidColor="#455CE9"
              strength={0.3}
              className="px-9 py-5 rounded-full border border-[rgba(28,29,32,0.2)] text-[#1C1D20] hover:text-white transition-colors text-base sm:text-lg"
            >
              <TransitionLink
                href="/work"
                label="Work"
                className="inline-flex items-start gap-1"
              >
                <span>More work</span>
                <sup className="text-[11px] opacity-65 mt-1">
                  {PROJECTS.length}
                </sup>
              </TransitionLink>
            </MagneticButton>
          </div>
        </div>

        {/* Desktop Cursor-Following Square Preview Modal */}
        <div
          ref={modalPreviewRef}
          aria-hidden="true"
          className={`hidden md:block fixed top-0 left-0 w-[340px] h-[300px] -translate-x-1/2 -translate-y-1/2 pointer-events-none overflow-hidden z-30 shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${
            modalState.active ? "scale-100" : "scale-0"
          }`}
        >
          <div
            className="w-full h-full transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)]"
            style={{ transform: `translateY(${-modalState.index * 100}%)` }}
          >
            {featuredProjects.map((project) => (
              <div key={project.id} className="w-full h-full shrink-0">
                <ProjectArtwork project={project} compact sizes="340px" />
              </div>
            ))}
          </div>
        </div>

        {/* Cursor Royal Blue "View" Badge */}
        <div
          ref={cursorRef}
          aria-hidden="true"
          className={`hidden md:block fixed top-0 left-0 w-20 h-20 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#455CE9] pointer-events-none z-40 transition-transform duration-300 ease-out ${
            modalState.active ? "scale-100" : "scale-0"
          }`}
        />
        <div
          ref={cursorLabelRef}
          aria-hidden="true"
          className={`hidden md:flex fixed top-0 left-0 w-20 h-20 -translate-x-1/2 -translate-y-1/2 rounded-full items-center justify-center text-white text-sm font-medium pointer-events-none z-40 transition-transform duration-300 ease-out ${
            modalState.active ? "scale-100" : "scale-0"
          }`}
        >
          View
        </div>
      </section>

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}
