"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomEase } from "gsap/CustomEase";
import { PROFILE } from "@/data/portfolio";
import { MagneticButton } from "./MagneticButton";
import { TransitionLink } from "./TransitionProvider";

gsap.registerPlugin(ScrollTrigger, CustomEase);
CustomEase.create("snellenberg", "0.76, 0, 0.24, 1");

const DRAWER_LINKS = [
  { href: "/", label: "Home" },
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function SideDrawer() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const [winHeight, setWinHeight] = useState(900);

  const isOpenRef = useRef(false);
  const hasMountedRef = useRef(false);
  const drawerTlRef = useRef<gsap.core.Timeline | null>(null);

  const buttonWrapRef = useRef<HTMLDivElement | null>(null);
  const drawerRef = useRef<HTMLElement | null>(null);
  const backdropRef = useRef<HTMLDivElement | null>(null);
  const curvePathRef = useRef<SVGPathElement | null>(null);
  const linksWrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    isOpenRef.current = isOpen;
  }, [isOpen]);

  useEffect(() => {
    const updateHeight = () => setWinHeight(window.innerHeight);
    updateHeight();
    window.addEventListener("resize", updateHeight);
    return () => window.removeEventListener("resize", updateHeight);
  }, []);

  // Initialize drawer and backdrop cleanly off-screen on mount
  useEffect(() => {
    if (drawerRef.current) {
      gsap.set(drawerRef.current, {
        xPercent: 100,
        x: 100,
        visibility: "hidden",
      });
    }
    if (backdropRef.current) {
      gsap.set(backdropRef.current, { autoAlpha: 0 });
    }
    return () => {
      drawerTlRef.current?.kill();
    };
  }, []);

  // Listen for mobile Navbar Menu button
  useEffect(() => {
    const handleOpen = () => setIsOpen(true);
    window.addEventListener("open-side-drawer", handleOpen);
    return () => window.removeEventListener("open-side-drawer", handleOpen);
  }, []);

  // Close drawer on browser back/forward navigation
  useEffect(() => {
    const handlePopState = () => setIsOpen(false);
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  // Show floating hamburger button once scrolled past top/hero
  useEffect(() => {
    const wrap = buttonWrapRef.current;
    if (!wrap) return;

    const ctx = gsap.context(() => {
      gsap.set(wrap, { scale: 0, opacity: 0, pointerEvents: "none" });

      ScrollTrigger.create({
        trigger: document.documentElement,
        start: "top -120px",
        end: "max",
        onEnter: () => {
          gsap.to(wrap, {
            scale: 1,
            opacity: 1,
            pointerEvents: "auto",
            duration: 0.38,
            ease: "back.out(1.6)",
          });
        },
        onLeaveBack: () => {
          if (!isOpenRef.current) {
            gsap.to(wrap, {
              scale: 0,
              opacity: 0,
              pointerEvents: "none",
              duration: 0.25,
              ease: "power2.in",
            });
          }
        },
      });
    });

    return () => ctx.revert();
  }, [pathname]);

  // Animate drawer open / close with morphing curved SVG left edge
  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }

    const drawer = drawerRef.current;
    const backdrop = backdropRef.current;
    const curvePath = curvePathRef.current;
    const wrap = buttonWrapRef.current;
    if (!drawer || !backdrop || !curvePath) return;

    drawerTlRef.current?.kill();

    const curvedPath = `M100 0 L102 0 L102 ${winHeight} L100 ${winHeight} Q-100 ${winHeight / 2} 100 0 Z`;
    const flatPath = `M100 0 L102 0 L102 ${winHeight} L100 ${winHeight} Q100 ${winHeight / 2} 100 0 Z`;

    if (isOpen) {
      if (wrap) {
        gsap.to(wrap, {
          scale: 1,
          opacity: 1,
          pointerEvents: "auto",
          duration: 0.25,
        });
      }

      gsap.set(drawer, { visibility: "visible" });
      gsap.set(curvePath, { attr: { d: curvedPath } });

      const tl = gsap.timeline();
      drawerTlRef.current = tl;

      tl.to(backdrop, { autoAlpha: 1, duration: 0.5, ease: "power2.out" }, 0)
        .to(
          drawer,
          {
            xPercent: 0,
            x: 0,
            duration: 0.8,
            ease: "snellenberg",
          },
          0
        )
        .to(
          curvePath,
          {
            attr: { d: flatPath },
            duration: 1.0,
            ease: "snellenberg",
          },
          0
        );

      if (linksWrapRef.current) {
        tl.fromTo(
          linksWrapRef.current.children,
          { x: 80, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.05,
            ease: "snellenberg",
          },
          0.05
        );
      }
    } else {
      const tl = gsap.timeline({
        onComplete: () => {
          gsap.set(drawer, { visibility: "hidden" });
          if (wrap && window.scrollY <= 120) {
            gsap.to(wrap, {
              scale: 0,
              opacity: 0,
              pointerEvents: "none",
              duration: 0.25,
              ease: "power2.in",
            });
          }
        },
      });
      drawerTlRef.current = tl;

      tl.to(
        drawer,
        {
          xPercent: 100,
          x: 100,
          duration: 0.8,
          ease: "snellenberg",
        },
        0
      )
        .to(
          curvePath,
          {
            attr: { d: curvedPath },
            duration: 0.8,
            ease: "snellenberg",
          },
          0
        )
        .to(
          backdrop,
          {
            autoAlpha: 0,
            duration: 0.5,
            ease: "power2.in",
          },
          0
        );

      if (linksWrapRef.current) {
        tl.to(
          linksWrapRef.current.children,
          {
            x: 80,
            duration: 0.8,
            stagger: 0.04,
            ease: "snellenberg",
          },
          0
        );
      }
    }
  }, [isOpen, winHeight]);

  // Escape key closes drawer
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  return (
    <>
      {/* Floating Top-Right Circular Hamburger / Close Button */}
      <div
        ref={buttonWrapRef}
        className="fixed top-6 right-6 sm:top-8 sm:right-8 z-[65]"
      >
        <MagneticButton
          onClick={() => setIsOpen((prev) => !prev)}
          liquidFill
          liquidColor={isOpen ? "#334BD3" : "#455CE9"}
          strength={0.3}
          ariaLabel={isOpen ? "Close navigation drawer" : "Open navigation drawer"}
          className={`w-16 h-16 sm:w-20 sm:h-20 rounded-full border transition-colors duration-300 ${
            isOpen
              ? "bg-[#455CE9] border-white/15"
              : "bg-[#1C1D20] border-white/15"
          }`}
        >
          <div className="relative w-6 h-4 flex flex-col justify-center items-center">
            <span
              className={`block w-6 h-[1.5px] bg-white transition-all duration-300 ${
                isOpen ? "rotate-45 translate-y-[0.75px]" : "-translate-y-1"
              }`}
            />
            <span
              className={`block w-6 h-[1.5px] bg-white transition-all duration-300 ${
                isOpen ? "-rotate-45 -translate-y-[0.75px]" : "translate-y-1"
              }`}
            />
          </div>
        </MagneticButton>
      </div>

      {/* Backdrop */}
      <div
        ref={backdropRef}
        onClick={() => setIsOpen(false)}
        className="fixed inset-0 z-[55] invisible bg-gradient-to-l from-black/45 via-black/25 to-black/10"
        aria-hidden="true"
      />

      {/* Right-Side Curved Drawer */}
      <aside
        ref={drawerRef}
        aria-label="Navigation Drawer"
        className="fixed top-0 right-0 z-[60] flex h-[100dvh] w-full max-w-[480px] bg-[#1C1D20] text-white flex-col justify-between px-10 sm:px-14 pt-28 pb-12"
      >
        {/* Morphing Curved Left SVG Edge */}
        <svg
          className="absolute top-0 -left-[98px] w-[102px] h-full pointer-events-none"
          viewBox={`0 0 102 ${winHeight}`}
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            ref={curvePathRef}
            fill="#1C1D20"
            d={`M100 0 L102 0 L102 ${winHeight} L100 ${winHeight} Q-100 ${winHeight / 2} 100 0 Z`}
          />
        </svg>

        {/* Navigation Links */}
        <div className="relative z-10">
          <p className="text-xs uppercase tracking-[0.12em] text-white/45 pb-5 border-b border-white/15 mb-8">
            Navigation
          </p>

          <nav
            ref={linksWrapRef}
            onMouseLeave={() => setHoveredHref(null)}
            className="flex flex-col gap-3 sm:gap-4 items-start"
          >
            {DRAWER_LINKS.map((item) => {
              const isSelected =
                hoveredHref !== null
                  ? hoveredHref === item.href
                  : pathname === item.href;

              return (
                <div
                  key={item.href}
                  onMouseEnter={() => setHoveredHref(item.href)}
                  className="relative flex items-center"
                >
                  <span
                    className={`absolute -left-6 w-2.5 h-2.5 rounded-full bg-white transition-transform duration-300 ${
                      isSelected ? "scale-100" : "scale-0"
                    }`}
                  />
                  <MagneticButton
                    liquidFill={false}
                    strength={0.28}
                    innerStrength={0.14}
                    className="!overflow-visible"
                  >
                    <TransitionLink
                      href={item.href}
                      label={item.label}
                      onClick={() => setIsOpen(false)}
                      className="text-5xl sm:text-6xl font-normal tracking-[-0.03em] text-white hover:text-white/80 transition-colors py-1 block"
                    >
                      {item.label}
                    </TransitionLink>
                  </MagneticButton>
                </div>
              );
            })}
          </nav>
        </div>

        {/* Drawer Footer Socials */}
        <div className="relative z-10 pt-8 border-t border-white/15">
          <p className="text-xs uppercase tracking-[0.12em] text-white/45 mb-4">
            Socials
          </p>
          <div className="flex flex-wrap items-center gap-6">
            {PROFILE.socials.map((social) => (
              <MagneticButton
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                liquidFill={false}
                strength={0.25}
                innerStrength={0.12}
                className="!overflow-visible text-[15px] text-white/85 hover:text-white transition-colors"
              >
                {social.label}
              </MagneticButton>
            ))}
          </div>
        </div>
      </aside>
    </>
  );
}
