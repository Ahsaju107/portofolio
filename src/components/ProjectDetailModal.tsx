"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { X, ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/portfolio";
import { useSmoothScroll } from "./SmoothScrollProvider";
import { ProjectArtwork } from "./ProjectArtwork";
import { MagneticButton } from "./MagneticButton";

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectDetailModal({
  project,
  onClose,
}: ProjectDetailModalProps) {
  const { stopScroll, startScroll } = useSmoothScroll();

  useEffect(() => {
    if (!project) return;
    stopScroll();
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      window.removeEventListener("keydown", handleKey);
      startScroll();
    };
  }, [onClose, project, startScroll, stopScroll]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-8 bg-black/65 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white text-[#1C1D20] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        data-lenis-prevent
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-[#1C1D20] text-white flex items-center justify-center hover:bg-[#455CE9] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Cover */}
        <div className="relative w-full h-64 sm:h-80">
          <ProjectArtwork
            project={project}
            sizes="(max-width: 768px) 100vw, 768px"
          />
        </div>

        {/* Body */}
        <div className="p-6 sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs uppercase tracking-[0.08em] text-[#6B7280] mb-3">
            <span>{project.category}</span>
            <span>
              {project.role} · {project.year}
            </span>
          </div>

          <h3 className="text-2xl sm:text-4xl font-medium tracking-[-0.03em] mb-4">
            {project.title}
          </h3>

          <p className="text-base sm:text-lg text-[#1C1D20]/80 leading-relaxed mb-6">
            {project.description}
          </p>

          {/* Optional Extra Gallery */}
          {project.gallery && project.gallery.length > 1 && (
            <div className="mb-7">
              <p className="text-[11px] uppercase tracking-[0.08em] text-[#6B7280] mb-3">
                Documentation
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {project.gallery.map((imgSrc, idx) => (
                  <div
                    key={imgSrc}
                    className="relative aspect-[4/3] rounded-xl overflow-hidden bg-[#F1F1F1] border border-black/10"
                  >
                    <Image
                      src={imgSrc}
                      alt={`${project.title} documentation ${idx + 1}`}
                      fill
                      sizes="(max-width: 640px) 100vw, 340px"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tech Stack */}
          <div className="mb-8">
            <p className="text-[11px] uppercase tracking-[0.08em] text-[#6B7280] mb-3">
              Technologies & Stack
            </p>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-3.5 py-1.5 rounded-full bg-[#F1F1F1] text-xs sm:text-sm text-[#1C1D20] border border-black/10"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap items-center gap-4 pt-5 border-t border-black/10">
            {project.repoUrl && (
              <MagneticButton
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                liquidFill
                liquidColor="#455CE9"
                className="px-6 py-3 rounded-full bg-[#1C1D20] text-white text-sm font-medium"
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
                className="px-6 py-3 rounded-full border border-black/20 text-[#1C1D20] hover:text-white text-sm font-medium"
              >
                <span className="inline-flex items-center gap-2">
                  Live Demo
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </MagneticButton>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
