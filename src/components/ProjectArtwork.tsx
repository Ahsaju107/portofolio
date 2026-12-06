import React from "react";
import Image from "next/image";
import type { ArtworkTheme, Project } from "@/data/portfolio";
import { PROFILE } from "@/data/portfolio";

const THEME_STYLES: Record<
  ArtworkTheme,
  { gradient: string; accent: string; label: string }
> = {
  emerald: {
    gradient: "from-[#0B3B2B] via-[#0F5E42] to-[#15803D]",
    accent: "rgba(255,255,255,0.22)",
    label: "IOT HARDWARE · TELEMETRY",
  },
  blue: {
    gradient: "from-[#0D2159] via-[#1B42A8] to-[#455CE9]",
    accent: "rgba(255,255,255,0.22)",
    label: "FRONTEND · WEB PLATFORM",
  },
  violet: {
    gradient: "from-[#1F153A] via-[#3A2270] to-[#5B3CC4]",
    accent: "rgba(255,255,255,0.22)",
    label: "NETWORKING · SYSADMIN",
  },
  crimson: {
    gradient: "from-[#3D0D20] via-[#7A173B] to-[#A61E4D]",
    accent: "rgba(255,255,255,0.22)",
    label: "FULL-STACK · SECURITY",
  },
};

function ThemeVectorGraphic({ theme }: { theme: ArtworkTheme }) {
  switch (theme) {
    case "emerald":
      return (
        <svg viewBox="0 0 260 120" className="w-full h-24 opacity-85" fill="none">
          <rect x="35" y="18" width="190" height="84" rx="12" stroke="white" strokeOpacity="0.3" strokeWidth="1.5" />
          <circle cx="80" cy="60" r="22" stroke="white" strokeOpacity="0.65" strokeWidth="1.5" />
          <circle cx="80" cy="60" r="6" fill="white" fillOpacity="0.9" />
          <path d="M120 46h76M120 60h56M120 74h66" stroke="white" strokeOpacity="0.6" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "blue":
      return (
        <svg viewBox="0 0 260 120" className="w-full h-24 opacity-85" fill="none">
          <path
            d="M16 95 L70 72 L120 80 L175 42 L242 22"
            stroke="white"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="70" cy="72" r="4.5" fill="white" />
          <circle cx="120" cy="80" r="4.5" fill="white" />
          <circle cx="175" cy="42" r="4.5" fill="white" />
          <circle cx="242" cy="22" r="5" fill="white" />
        </svg>
      );
    case "violet":
      return (
        <svg viewBox="0 0 260 120" className="w-full h-24 opacity-85" fill="none">
          <circle cx="130" cy="60" r="16" stroke="white" strokeWidth="1.8" />
          <circle cx="55" cy="30" r="10" stroke="white" strokeOpacity="0.7" strokeWidth="1.5" />
          <circle cx="205" cy="30" r="10" stroke="white" strokeOpacity="0.7" strokeWidth="1.5" />
          <circle cx="55" cy="90" r="10" stroke="white" strokeOpacity="0.7" strokeWidth="1.5" />
          <circle cx="205" cy="90" r="10" stroke="white" strokeOpacity="0.7" strokeWidth="1.5" />
          <path
            d="M65 34 L116 54 M195 34 L144 54 M65 86 L116 66 M195 86 L144 66"
            stroke="white"
            strokeOpacity="0.55"
            strokeWidth="1.4"
            strokeDasharray="4 3"
          />
        </svg>
      );
    case "crimson":
      return (
        <svg viewBox="0 0 260 120" className="w-full h-24 opacity-85" fill="none">
          <rect x="44" y="20" width="172" height="80" rx="10" stroke="white" strokeOpacity="0.35" strokeWidth="1.5" />
          <rect x="64" y="38" width="52" height="18" rx="4" fill="white" fillOpacity="0.22" />
          <rect x="144" y="38" width="52" height="18" rx="4" fill="white" fillOpacity="0.22" />
          <rect x="64" y="66" width="52" height="18" rx="4" fill="white" fillOpacity="0.8" />
          <rect x="144" y="66" width="52" height="18" rx="4" fill="white" fillOpacity="0.22" />
        </svg>
      );
  }
}

interface ProjectArtworkProps {
  project: Project;
  className?: string;
  compact?: boolean;
  sizes?: string;
}

export function ProjectArtwork({
  project,
  className = "",
  compact = false,
  sizes = "(max-width: 768px) 100vw, 50vw",
}: ProjectArtworkProps) {
  if (project.image) {
    return (
      <div className={`relative w-full h-full overflow-hidden bg-[#1C1D20] ${className}`}>
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes={sizes}
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-black/25" />
        <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex items-end justify-between">
          <div>
            <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-white/75 mb-1">
              {project.filterCategory}
            </p>
            <p
              className={`font-medium tracking-[-0.02em] text-white leading-tight ${
                compact ? "text-lg sm:text-xl" : "text-xl sm:text-2xl"
              }`}
            >
              {project.title}
            </p>
          </div>
        </div>
      </div>
    );
  }

  const style = THEME_STYLES[project.artworkTheme];

  return (
    <div
      className={`relative w-full h-full overflow-hidden bg-gradient-to-br ${style.gradient} flex flex-col justify-between ${
        compact ? "p-5" : "p-6 sm:p-8"
      } ${className}`}
    >
      <div
        className="pointer-events-none absolute -right-12 -top-12 w-48 h-48 rounded-full blur-2xl"
        style={{ background: style.accent }}
      />
      <p className="relative z-10 text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-white/75 font-medium">
        {style.label}
      </p>

      <div className="relative z-10 my-auto py-2">
        <ThemeVectorGraphic theme={project.artworkTheme} />
      </div>

      <p
        className={`relative z-10 font-medium tracking-[-0.02em] text-white leading-tight ${
          compact ? "text-lg sm:text-xl" : "text-xl sm:text-2xl"
        }`}
      >
        {project.title}
      </p>
    </div>
  );
}

interface PortraitPlaceholderProps {
  variant?: "hero" | "avatar";
  className?: string;
}

export function PortraitPlaceholder({
  variant = "hero",
  className = "",
}: PortraitPlaceholderProps) {
  if (variant === "hero" && PROFILE.heroImage) {
    return (
      <div className={`relative overflow-visible ${className}`}>
        <Image
          src={PROFILE.heroImage}
          alt={PROFILE.fullName}
          fill
          priority
          sizes="(max-width: 768px) 100vw, 1200px"
          className="object-contain object-bottom scale-125 sm:scale-105 origin-bottom"
        />
      </div>
    );
  }

  if (variant === "avatar" && PROFILE.avatar) {
    return (
      <div
        className={`relative rounded-full overflow-hidden border border-white/15 bg-[#2A2B30] ${className}`}
      >
        <Image
          src={PROFILE.avatar}
          alt={PROFILE.fullName}
          fill
          sizes="96px"
          className="object-cover object-top"
        />
      </div>
    );
  }

  if (variant === "avatar") {
    return (
      <div
        className={`relative flex items-center justify-center rounded-full bg-[#2A2B30] border border-white/15 overflow-hidden select-none ${className}`}
        aria-label={PROFILE.fullName}
      >
        <svg viewBox="0 0 80 80" className="w-full h-full" fill="none">
          <rect width="80" height="80" fill="#2A2B30" />
          <circle cx="40" cy="30" r="14" fill="#999D9E" fillOpacity="0.45" />
          <path
            d="M14 74c2.5-15 13-22 26-22s23.5 7 26 22"
            fill="#999D9E"
            fillOpacity="0.45"
          />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center text-xs font-semibold tracking-[0.06em] text-white/90">
          AS
        </span>
      </div>
    );
  }

  // Hero full-height editorial portrait silhouette placeholder
  return (
    <div
      className={`relative flex items-end justify-center select-none overflow-hidden ${className}`}
      aria-label={`${PROFILE.fullName} portrait placeholder`}
    >
      <svg
        viewBox="0 0 520 680"
        className="w-full h-full max-w-[540px]"
        fill="none"
        preserveAspectRatio="xMidYMax meet"
      >
        <defs>
          <linearGradient id="heroSilhouette" x1="260" y1="60" x2="260" y2="680" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#26282C" stopOpacity="0.82" />
            <stop offset="55%" stopColor="#1C1D20" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#1C1D20" stopOpacity="0.98" />
          </linearGradient>
          <radialGradient id="heroHalo" cx="50%" cy="32%" r="48%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="260" cy="240" r="210" fill="url(#heroHalo)" />
        {/* Head & neck */}
        <ellipse cx="260" cy="185" rx="76" ry="92" fill="url(#heroSilhouette)" />
        <rect x="228" y="260" width="64" height="58" rx="22" fill="url(#heroSilhouette)" />
        {/* Shoulders & tailored collar */}
        <path
          d="M68 680 C76 470 132 342 224 316 L260 356 L296 316 C388 342 444 470 452 680 Z"
          fill="url(#heroSilhouette)"
        />
        {/* Subtle collar detail */}
        <path
          d="M216 322 L260 388 L304 322"
          stroke="#FFFFFF"
          strokeOpacity="0.18"
          strokeWidth="2"
        />
        {/* Subtle badge */}
        <text
          x="260"
          y="465"
          textAnchor="middle"
          fill="#FFFFFF"
          fillOpacity="0.28"
          fontSize="12"
          letterSpacing="3"
        >
          PORTRAIT PLACEHOLDER
        </text>
      </svg>
    </div>
  );
}
