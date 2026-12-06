"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useSmoothScroll } from "./SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

const ROUTE_LABELS: Record<string, string> = {
  "/": "Home",
  "/work": "Work",
  "/about": "About",
  "/contact": "Contact",
};

interface TransitionContextValue {
  navigateTo: (href: string, label?: string) => void;
  isTransitioning: boolean;
  transitionLabel: string;
  registerOverlay: (
    overlay: HTMLDivElement | null,
    path: SVGPathElement | null,
    text: HTMLParagraphElement | null
  ) => void;
}

const TransitionContext = createContext<TransitionContextValue>({
  navigateTo: () => {},
  isTransitioning: false,
  transitionLabel: "Home",
  registerOverlay: () => {},
});

export function usePageTransition() {
  return useContext(TransitionContext);
}

export function TransitionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const { scrollTo, stopScroll, startScroll } = useSmoothScroll();

  const [isTransitioning, setIsTransitioning] = useState(false);
  const [transitionLabel, setTransitionLabel] = useState("Home");

  const overlayRef = useRef<HTMLDivElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);
  const textRef = useRef<HTMLParagraphElement | null>(null);
  const isAnimatingRef = useRef(false);

  const registerOverlay = useCallback(
    (
      overlay: HTMLDivElement | null,
      path: SVGPathElement | null,
      text: HTMLParagraphElement | null
    ) => {
      overlayRef.current = overlay;
      pathRef.current = path;
      textRef.current = text;
    },
    []
  );

  // Refresh ScrollTrigger when pathname settles
  useEffect(() => {
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 120);
    return () => clearTimeout(timer);
  }, [pathname]);

  const navigateTo = useCallback(
    (href: string, customLabel?: string) => {
      if (href === pathname || isAnimatingRef.current) return;

      const label = customLabel || ROUTE_LABELS[href] || "Page";
      setTransitionLabel(label);
      setIsTransitioning(true);
      isAnimatingRef.current = true;
      stopScroll();

      const overlay = overlayRef.current;
      const path = pathRef.current;
      const text = textRef.current;

      if (!overlay || !path || !text) {
        router.push(href);
        setIsTransitioning(false);
        isAnimatingRef.current = false;
        startScroll();
        return;
      }

      const w = window.innerWidth;
      const h = window.innerHeight;
      const curve = 260;

      const initialPath = `M0 0 L${w} 0 L${w} ${h} Q${w / 2} ${h + curve} 0 ${h} L0 0`;
      const targetPath = `M0 0 L${w} 0 L${w} ${h} Q${w / 2} ${h} 0 ${h} L0 0`;

      gsap.set(overlay, { y: "100vh", display: "flex" });
      gsap.set(path, { attr: { d: initialPath } });
      gsap.set(text, { opacity: 0, y: 24 });

      const tl = gsap.timeline({
        onComplete: () => {
          gsap.set(overlay, { display: "none" });
          setIsTransitioning(false);
          isAnimatingRef.current = false;
          startScroll();
          ScrollTrigger.refresh();
        },
      });

      // Enter curtain from bottom
      tl.to(overlay, {
        y: "0vh",
        duration: 0.48,
        ease: "power4.inOut",
      })
        .to(
          text,
          {
            opacity: 1,
            y: 0,
            duration: 0.25,
            ease: "power2.out",
          },
          "-=0.2"
        )
        .add(() => {
          router.push(href);
          scrollTo(0, { immediate: true });
        })
        .to({}, { duration: 0.28 })
        .to(text, {
          opacity: 0,
          y: -16,
          duration: 0.2,
          ease: "power2.in",
        })
        // Exit upward with morphing curved bottom SVG
        .to(
          overlay,
          {
            y: "-100vh",
            duration: 0.65,
            ease: "power3.inOut",
          },
          "-=0.08"
        )
        .to(
          path,
          {
            attr: { d: targetPath },
            duration: 0.65,
            ease: "power3.inOut",
          },
          "<"
        );
    },
    [pathname, router, scrollTo, startScroll, stopScroll]
  );

  return (
    <TransitionContext.Provider
      value={{
        navigateTo,
        isTransitioning,
        transitionLabel,
        registerOverlay,
      }}
    >
      {children}
    </TransitionContext.Provider>
  );
}

interface TransitionLinkProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  label?: string;
  children: React.ReactNode;
}

export function TransitionLink({
  href,
  label,
  children,
  onClick,
  ...rest
}: TransitionLinkProps) {
  const { navigateTo } = usePageTransition();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      href.startsWith("http") ||
      href.startsWith("mailto:") ||
      href.startsWith("tel:")
    ) {
      onClick?.(e);
      return;
    }
    e.preventDefault();
    onClick?.(e);
    navigateTo(href, label);
  };

  return (
    <a href={href} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
