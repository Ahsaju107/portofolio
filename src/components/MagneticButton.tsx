"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
  strength?: number;
  innerStrength?: number;
  liquidFill?: boolean;
  liquidColor?: string;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  href?: string;
  target?: string;
  rel?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  ariaLabel?: string;
}

export function MagneticButton({
  children,
  className = "",
  innerClassName = "",
  strength = 0.35,
  innerStrength = 0.2,
  liquidFill = true,
  liquidColor = "#455CE9",
  onClick,
  href,
  target,
  rel,
  type = "button",
  disabled = false,
  ariaLabel,
}: MagneticButtonProps) {
  const outerRef = useRef<HTMLElement | null>(null);
  const innerRef = useRef<HTMLSpanElement | null>(null);
  const circleRef = useRef<HTMLSpanElement | null>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer) return;

    const isCoarse =
      typeof window !== "undefined" &&
      window.matchMedia("(pointer: coarse)").matches;

    const ctx = gsap.context(() => {
      if (liquidFill && circleRef.current) {
        const tl = gsap.timeline({ paused: true });
        tl.to(
          circleRef.current,
          {
            top: "-25%",
            width: "150%",
            duration: 0.4,
            ease: "power3.in",
          },
          "enter"
        ).to(
          circleRef.current,
          {
            top: "-150%",
            width: "125%",
            duration: 0.28,
          },
          "exit"
        );
        timelineRef.current = tl;
      }

      if (isCoarse) return;

      const xTo = gsap.quickTo(outer, "x", {
        duration: 1,
        ease: "elastic.out(1, 0.3)",
      });
      const yTo = gsap.quickTo(outer, "y", {
        duration: 1,
        ease: "elastic.out(1, 0.3)",
      });
      const innerXTo = inner
        ? gsap.quickTo(inner, "x", {
            duration: 1,
            ease: "elastic.out(1, 0.3)",
          })
        : null;
      const innerYTo = inner
        ? gsap.quickTo(inner, "y", {
            duration: 1,
            ease: "elastic.out(1, 0.3)",
          })
        : null;

      const handleMouseMove = (e: MouseEvent) => {
        if (disabled) return;
        const { clientX, clientY } = e;
        const { height, width, left, top } = outer.getBoundingClientRect();
        const x = clientX - (left + width / 2);
        const y = clientY - (top + height / 2);
        xTo(x * strength);
        yTo(y * strength);
        innerXTo?.(x * innerStrength);
        innerYTo?.(y * innerStrength);
      };

      const handleMouseLeave = () => {
        xTo(0);
        yTo(0);
        innerXTo?.(0);
        innerYTo?.(0);
      };

      outer.addEventListener("mousemove", handleMouseMove);
      outer.addEventListener("mouseleave", handleMouseLeave);

      return () => {
        outer.removeEventListener("mousemove", handleMouseMove);
        outer.removeEventListener("mouseleave", handleMouseLeave);
      };
    }, outerRef);

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timelineRef.current?.kill();
      ctx.revert();
    };
  }, [disabled, innerStrength, liquidFill, strength]);

  const handleMouseEnter = () => {
    if (disabled || !liquidFill) return;
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    timelineRef.current?.tweenFromTo("enter", "exit");
  };

  const handleMouseLeave = () => {
    if (!liquidFill) return;
    timeoutRef.current = setTimeout(() => {
      timelineRef.current?.play();
    }, 180);
  };

  const sharedClassName = `relative inline-flex items-center justify-center overflow-hidden cursor-pointer select-none ${className}`;

  const content = (
    <>
      {liquidFill && (
        <span
          ref={circleRef}
          aria-hidden="true"
          className="pointer-events-none absolute top-full left-1/2 -translate-x-1/2 w-full h-[150%] rounded-full"
          style={{ backgroundColor: liquidColor }}
        />
      )}
      <span
        ref={innerRef}
        className={`relative z-10 inline-flex items-center justify-center ${innerClassName}`}
      >
        {children}
      </span>
    </>
  );

  if (href) {
    return (
      <a
        ref={outerRef as React.RefObject<HTMLAnchorElement>}
        href={href}
        target={target}
        rel={rel}
        onClick={onClick}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        aria-label={ariaLabel}
        className={sharedClassName}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      ref={outerRef as React.RefObject<HTMLButtonElement>}
      type={type}
      disabled={disabled}
      onClick={onClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      aria-label={ariaLabel}
      className={sharedClassName}
    >
      {content}
    </button>
  );
}
