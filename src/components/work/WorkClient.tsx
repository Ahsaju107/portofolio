"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { LayoutGrid, List } from "lucide-react";
import {
  PROJECTS,
  type Project,
  type ProjectFilterCategory,
} from "@/data/portfolio";
import { MagneticButton } from "../MagneticButton";
import { ProjectArtwork } from "../ProjectArtwork";
import { ProjectDetailModal } from "../ProjectDetailModal";
import { CurvedFooter } from "../CurvedFooter";
import { PopcornText } from "../TextAnimations";

type FilterOption = "All" | ProjectFilterCategory;

const FILTERS: FilterOption[] = ["All", "IoT", "Networking", "Web Dev"];

export function WorkClient() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [hovered, setHovered] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const pageRef = useRef<HTMLDivElement | null>(null);
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const cursorLabelRef = useRef<HTMLDivElement | null>(null);

  const xMoveCursor = useRef<gsap.QuickToFunc | null>(null);
  const yMoveCursor = useRef<gsap.QuickToFunc | null>(null);
  const xMoveLabel = useRef<gsap.QuickToFunc | null>(null);
  const yMoveLabel = useRef<gsap.QuickToFunc | null>(null);

  const filteredProjects = useMemo(() => {
    if (activeFilter === "All") return PROJECTS;
    return PROJECTS.filter((p) => p.filterCategory === activeFilter);
  }, [activeFilter]);

  const counts = useMemo(() => {
    return {
      All: PROJECTS.length,
      IoT: PROJECTS.filter((p) => p.filterCategory === "IoT").length,
      Networking: PROJECTS.filter((p) => p.filterCategory === "Networking").length,
      "Web Dev": PROJECTS.filter((p) => p.filterCategory === "Web Dev").length,
    } satisfies Record<FilterOption, number>;
  }, []);

  useEffect(() => {
    const isCoarse =
      typeof window !== "undefined" &&
      window.matchMedia("(pointer: coarse)").matches;
    if (isCoarse) return;

    const ctx = gsap.context(() => {
      if (cursorRef.current) {
        xMoveCursor.current = gsap.quickTo(cursorRef.current, "left", {
          duration: 0.45,
          ease: "power3",
        });
        yMoveCursor.current = gsap.quickTo(cursorRef.current, "top", {
          duration: 0.45,
          ease: "power3",
        });
      }
      if (cursorLabelRef.current) {
        xMoveLabel.current = gsap.quickTo(cursorLabelRef.current, "left", {
          duration: 0.4,
          ease: "power3",
        });
        yMoveLabel.current = gsap.quickTo(cursorLabelRef.current, "top", {
          duration: 0.4,
          ease: "power3",
        });
      }
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    xMoveCursor.current?.(e.clientX);
    yMoveCursor.current?.(e.clientY);
    xMoveLabel.current?.(e.clientX);
    yMoveLabel.current?.(e.clientY);
  };

  return (
    <>
      <div
        ref={pageRef}
        onMouseMove={handleMouseMove}
        className="relative z-20 w-full bg-white text-[#1C1D20] pt-36 sm:pt-44 pb-20 sm:pb-28"
      >
        <div className="max-w-[1400px] mx-auto px-6 sm:px-12 md:px-20">
          {/* Headline */}
          <PopcornText
            as="h1"
            triggerOnScroll={false}
            className="max-w-4xl text-[clamp(2.75rem,6.8vw,5.75rem)] font-normal leading-[1.05] tracking-[-0.03em] mb-12 sm:mb-16"
          >
            Building practical networks, IoT, and digital products
          </PopcornText>

          {/* Filter Pills + Grid/List View Toggle */}
          <div className="flex flex-wrap items-center justify-between gap-6 mb-14 sm:mb-16">
            <div className="flex flex-wrap items-center gap-3">
              {FILTERS.map((filter) => {
                const isActive = activeFilter === filter;
                return (
                  <MagneticButton
                    key={filter}
                    onClick={() => setActiveFilter(filter)}
                    liquidFill={!isActive}
                    liquidColor="#455CE9"
                    strength={0.25}
                    className={`px-6 sm:px-7 py-3.5 sm:py-4 rounded-full border text-sm sm:text-base transition-colors ${
                      isActive
                        ? "bg-[#1C1D20] text-white border-[#1C1D20]"
                        : "bg-transparent text-[#1C1D20] border-[rgba(28,29,32,0.2)] hover:text-white"
                    }`}
                  >
                    <span className="inline-flex items-start gap-1">
                      <span>{filter}</span>
                      {filter !== "All" && (
                        <sup className="text-[10px] opacity-65 mt-0.5">
                          {counts[filter]}
                        </sup>
                      )}
                    </span>
                  </MagneticButton>
                );
              })}
            </div>

            <div className="flex items-center gap-3">
              <MagneticButton
                onClick={() => setViewMode("list")}
                liquidFill={viewMode !== "list"}
                liquidColor="#455CE9"
                strength={0.25}
                ariaLabel="List view"
                className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full border transition-colors ${
                  viewMode === "list"
                    ? "bg-[#1C1D20] text-white border-[#1C1D20]"
                    : "bg-transparent text-[#1C1D20] border-[rgba(28,29,32,0.2)] hover:text-white"
                }`}
              >
                <List className="w-4 h-4" />
              </MagneticButton>
              <MagneticButton
                onClick={() => setViewMode("grid")}
                liquidFill={viewMode !== "grid"}
                liquidColor="#455CE9"
                strength={0.25}
                ariaLabel="Grid view"
                className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full border transition-colors ${
                  viewMode === "grid"
                    ? "bg-[#1C1D20] text-white border-[#1C1D20]"
                    : "bg-transparent text-[#1C1D20] border-[rgba(28,29,32,0.2)] hover:text-white"
                }`}
              >
                <LayoutGrid className="w-4 h-4" />
              </MagneticButton>
            </div>
          </div>

          {/* Grid View */}
          {viewMode === "grid" ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-14 sm:gap-y-16">
              {filteredProjects.map((project) => (
                <button
                  key={project.id}
                  type="button"
                  onMouseEnter={() => setHovered(true)}
                  onMouseLeave={() => setHovered(false)}
                  onClick={() => setSelectedProject(project)}
                  className="group text-left cursor-pointer"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F1F1F1] mb-5">
                    <div className="w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.03]">
                      <ProjectArtwork project={project} />
                    </div>
                  </div>

                  <div className="flex items-baseline justify-between gap-4 pb-3 border-b border-[rgba(28,29,32,0.15)] mb-3">
                    <h2 className="text-2xl sm:text-[32px] font-normal tracking-[-0.02em]">
                      {project.title}
                    </h2>
                    <span className="text-sm text-[#6B7280] shrink-0">
                      {project.year}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 text-[15px] sm:text-base text-[#6B7280]">
                    <span>{project.summary}</span>
                  </div>

                  <div className="flex flex-wrap gap-2 mt-4">
                    {project.techStack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="text-xs px-3 py-1 rounded-full bg-[#F1F1F1] text-[#1C1D20]/80"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </button>
              ))}
            </div>
          ) : (
            /* List View */
            <div className="border-t border-[rgba(28,29,32,0.15)]">
              <div className="hidden sm:grid grid-cols-12 py-4 text-[11px] uppercase tracking-[0.08em] text-[#6B7280] border-b border-[rgba(28,29,32,0.15)]">
                <span className="col-span-5">Project</span>
                <span className="col-span-4">Category</span>
                <span className="col-span-2">Stack</span>
                <span className="col-span-1 text-right">Year</span>
              </div>
              {filteredProjects.map((project) => (
                <button
                  key={project.id}
                  type="button"
                  onMouseEnter={() => setHovered(true)}
                  onMouseLeave={() => setHovered(false)}
                  onClick={() => setSelectedProject(project)}
                  className="group w-full text-left grid grid-cols-1 sm:grid-cols-12 items-center gap-2 py-8 border-b border-[rgba(28,29,32,0.15)] cursor-pointer"
                >
                  <span className="sm:col-span-5 text-2xl sm:text-3xl font-normal tracking-[-0.02em] transition-transform duration-300 group-hover:translate-x-2">
                    {project.title}
                  </span>
                  <span className="sm:col-span-4 text-sm text-[#6B7280]">
                    {project.category}
                  </span>
                  <span className="sm:col-span-2 text-xs text-[#6B7280]">
                    {project.techStack.slice(0, 2).join(" · ")}
                  </span>
                  <span className="sm:col-span-1 text-sm text-[#6B7280] sm:text-right">
                    {project.year}
                  </span>
                </button>
              ))}
            </div>
          )}

          {/* Bottom Archive Pill */}
          <div className="mt-20 flex justify-center">
            <MagneticButton
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              liquidFill
              liquidColor="#455CE9"
              strength={0.3}
              className="px-9 py-5 rounded-full border border-[rgba(28,29,32,0.2)] text-[#1C1D20] hover:text-white transition-colors text-base"
            >
              <span className="inline-flex items-start gap-1">
                <span>Archive</span>
                <sup className="text-[11px] opacity-65 mt-1">
                  {PROJECTS.length}
                </sup>
              </span>
            </MagneticButton>
          </div>
        </div>

        {/* Cursor-Following "View" Badge on Desktop */}
        <div
          ref={cursorRef}
          aria-hidden="true"
          className={`hidden md:block fixed top-0 left-0 w-20 h-20 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#455CE9] pointer-events-none z-40 transition-transform duration-300 ease-out ${
            hovered ? "scale-100" : "scale-0"
          }`}
        />
        <div
          ref={cursorLabelRef}
          aria-hidden="true"
          className={`hidden md:flex fixed top-0 left-0 w-20 h-20 -translate-x-1/2 -translate-y-1/2 rounded-full items-center justify-center text-white text-sm font-medium pointer-events-none z-40 transition-transform duration-300 ease-out ${
            hovered ? "scale-100" : "scale-0"
          }`}
        >
          View
        </div>
      </div>

      <CurvedFooter topBgColor="#FFFFFF" />

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}
