"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { usePageTransition } from "./TransitionProvider";

gsap.registerPlugin(ScrollTrigger, SplitText);

type PopcornTag = "h1" | "h2" | "h3" | "h4" | "p" | "span" | "div";
type HighlightTag = "p" | "div" | "span";

interface PopcornTextProps {
  as?: PopcornTag;
  className?: string;
  children: React.ReactNode;
  triggerOnScroll?: boolean;
  start?: string;
  delay?: number;
  staggerEach?: number;
}

export function PopcornText({
  as = "h2",
  className,
  children,
  triggerOnScroll = true,
  start = "top 85%",
  delay = 0,
  staggerEach = 0.04,
}: PopcornTextProps) {
  const ref = useRef<HTMLElement | null>(null);
  const { isTransitioning } = usePageTransition();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    if (!triggerOnScroll && isTransitioning) {
      gsap.set(el, { autoAlpha: 0 });
      return;
    }

    let split: SplitText | null = null;
    const ctx = gsap.context(() => {
      if (!triggerOnScroll) {
        gsap.set(el, { autoAlpha: 1 });
      }

      split = SplitText.create(el, { type: "words,chars" });
      const chars = split.chars;
      if (!chars.length) return;

      const effectiveStagger = Math.min(
        staggerEach,
        chars.length > 30 ? 1.1 / chars.length : staggerEach
      );

      gsap.from(chars, {
        scale: 0,
        y: 30,
        opacity: 0,
        rotation: () => gsap.utils.random(-20, 20),
        stagger: { each: effectiveStagger, from: "random" },
        duration: 0.4,
        ease: "back.out(2)",
        delay,
        scrollTrigger: triggerOnScroll
          ? {
              trigger: el,
              start,
              once: true,
            }
          : undefined,
      });
    }, ref);

    return () => {
      ctx.revert();
      split?.revert();
    };
  }, [delay, isTransitioning, staggerEach, start, triggerOnScroll]);

  const Component = as as React.ElementType;

  return (
    <Component ref={ref} className={className}>
      {children}
    </Component>
  );
}

interface ScrollHighlightTextProps {
  as?: HighlightTag;
  className?: string;
  children: React.ReactNode;
  dimColor?: string;
  activeColor?: string;
  start?: string;
  end?: string;
  scrub?: boolean | number;
}

export function ScrollHighlightText({
  as = "p",
  className,
  children,
  dimColor = "rgba(28, 29, 32, 0.16)",
  activeColor = "#1C1D20",
  start = "top 82%",
  end = "bottom 48%",
  scrub = true,
}: ScrollHighlightTextProps) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    let split: SplitText | null = null;
    const ctx = gsap.context(() => {
      split = SplitText.create(el, { type: "words" });
      if (!split.words.length) return;

      gsap.fromTo(
        split.words,
        { color: dimColor },
        {
          color: activeColor,
          stagger: 0.1,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start,
            end,
            scrub,
          },
        }
      );
    }, ref);

    return () => {
      ctx.revert();
      split?.revert();
    };
  }, [activeColor, dimColor, end, scrub, start]);

  const Component = as as React.ElementType;

  return (
    <Component ref={ref} className={className}>
      {children}
    </Component>
  );
}
