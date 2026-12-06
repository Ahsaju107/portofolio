import React from "react";

interface WireframeGlobeProps {
  className?: string;
}

export function WireframeGlobe({ className = "w-6 h-6" }: WireframeGlobeProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.35}
      className={`animate-spin-slow ${className}`}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9.5" />
      <ellipse cx="12" cy="12" rx="4.2" ry="9.5" />
      <path d="M2.5 12h19" />
      <path d="M4.2 7.5h15.6" />
      <path d="M4.2 16.5h15.6" />
    </svg>
  );
}

interface DiagonalArrowProps {
  direction?: "down-right" | "down-left" | "up-right" | "right";
  className?: string;
}

export function DiagonalArrow({
  direction = "down-right",
  className = "w-4 h-4",
}: DiagonalArrowProps) {
  const rotationMap: Record<NonNullable<DiagonalArrowProps["direction"]>, string> = {
    "down-right": "rotate-0",
    "down-left": "rotate-90",
    "up-right": "-rotate-90",
    right: "-rotate-45",
  };

  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`${rotationMap[direction]} ${className}`}
      aria-hidden="true"
    >
      <path d="M3 3l10 10" />
      <path d="M13 5.5V13H5.5" />
    </svg>
  );
}
