/* eslint-disable @next/next/no-img-element */
"use client";

import React, { useEffect, useRef, useState } from "react";

type CursorType = "default" | "link" | "text" | "unavailable";

const CURSOR_VARIANTS: {
  type: CursorType;
  src: string;
  offsetX: number;
  offsetY: number;
}[] = [
  { type: "default", src: "/cursors/pointer.gif", offsetX: 0, offsetY: 0 },
  { type: "link", src: "/cursors/link.gif", offsetX: -5, offsetY: 0 },
  { type: "text", src: "/cursors/text.gif", offsetX: -5, offsetY: -11 },
  {
    type: "unavailable",
    src: "/cursors/unavailable.gif",
    offsetX: 0,
    offsetY: 0,
  },
];

function getCursorType(target: EventTarget | null): CursorType {
  if (!(target instanceof HTMLElement)) return "default";

  if (
    target.closest("[disabled], [aria-disabled='true'], .cursor-not-allowed")
  ) {
    return "unavailable";
  }

  if (target.closest("input, textarea, [contenteditable='true']")) {
    return "text";
  }

  if (
    target.closest(
      "a, button, [role='button'], label[for], select, summary, .cursor-pointer"
    )
  ) {
    return "link";
  }

  return "default";
}

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const cursorTypeRef = useRef<CursorType>("default");
  const visibleRef = useRef(false);

  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [cursorType, setCursorType] = useState<CursorType>("default");

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!mq.matches) return;

    const rafId = requestAnimationFrame(() => setEnabled(true));
    document.documentElement.classList.add("custom-cursor-active");

    const handleMouseMove = (e: MouseEvent) => {
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }

      if (!visibleRef.current) {
        visibleRef.current = true;
        setVisible(true);
      }

      const nextType = getCursorType(e.target);
      if (nextType !== cursorTypeRef.current) {
        cursorTypeRef.current = nextType;
        setCursorType(nextType);
      }
    };

    const handleMouseEnter = () => {
      if (!visibleRef.current) {
        visibleRef.current = true;
        setVisible(true);
      }
    };

    const handleHide = () => {
      if (visibleRef.current) {
        visibleRef.current = false;
        setVisible(false);
      }
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.documentElement.addEventListener("mouseenter", handleMouseEnter);
    document.documentElement.addEventListener("mouseleave", handleHide);
    window.addEventListener("blur", handleHide);

    return () => {
      cancelAnimationFrame(rafId);
      document.documentElement.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", handleMouseMove);
      document.documentElement.removeEventListener(
        "mouseenter",
        handleMouseEnter
      );
      document.documentElement.removeEventListener("mouseleave", handleHide);
      window.removeEventListener("blur", handleHide);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className={`fixed top-0 left-0 z-[9999] pointer-events-none select-none will-change-transform transition-opacity duration-150 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
      style={{ transform: "translate3d(-100px, -100px, 0)" }}
    >
      <div className="relative w-10 h-10">
        {CURSOR_VARIANTS.map((variant) => (
          <img
            key={variant.type}
            src={variant.src}
            alt=""
            draggable={false}
            className={`absolute top-0 left-0 w-10 h-10 object-contain ${
              cursorType === variant.type ? "opacity-100" : "opacity-0"
            }`}
            style={{
              transform: `translate3d(${variant.offsetX}px, ${variant.offsetY}px, 0)`,
              imageRendering: "pixelated",
            }}
          />
        ))}
      </div>
    </div>
  );
}
