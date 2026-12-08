"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { PROFILE } from "@/data/portfolio";
import { MagneticButton } from "./MagneticButton";
import { TransitionLink } from "./TransitionProvider";

const NAV_LINKS = [
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const isLightText = pathname === "/" || pathname === "/contact";

  const textColor = isLightText ? "text-white" : "text-[#1C1D20]";
  const dotColor = isLightText ? "bg-white" : "bg-[#1C1D20]";

  const openMobileMenu = () => {
    window.dispatchEvent(new CustomEvent("open-side-drawer"));
  };

  return (
    <header
      className={`absolute top-0 left-0 right-0 z-40 flex items-center justify-between px-6 sm:px-10 md:px-12 py-7 sm:py-8 ${textColor}`}
    >
      {/* Left Brand Mark with Dennis Snellenberg hover slide */}
      <MagneticButton
        liquidFill={false}
        strength={0.22}
        innerStrength={0.1}
        className="!overflow-visible"
      >
        <TransitionLink
          href="/"
          label="Home"
          className="group inline-flex items-center gap-1.5 text-base sm:text-[17px] font-normal tracking-[-0.01em]"
        >
          <span className="inline-block transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:rotate-[360deg]">
            ©
          </span>
          <span className="relative inline-flex overflow-hidden h-[1.35em]">
            <span className="inline-flex items-center transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:-translate-x-full">
              Code by {PROFILE.shortName}
            </span>
            <span
              aria-hidden="true"
              className="absolute left-full top-0 inline-flex items-center whitespace-nowrap transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:-translate-x-full"
            >
              Ahmad {PROFILE.shortName} Juwardi
            </span>
          </span>
        </TransitionLink>
      </MagneticButton>

      {/* Desktop Navigation */}
      <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-8">
        {NAV_LINKS.map((item) => {
          const isActive =
            item.href === "/work"
              ? pathname.startsWith("/work")
              : pathname === item.href;
          return (
            <MagneticButton
              key={item.href}
              liquidFill={false}
              strength={0.28}
              innerStrength={0.14}
              className="!overflow-visible"
            >
              <TransitionLink
                href={item.href}
                label={item.label}
                className="group relative flex flex-col items-center py-1 text-base sm:text-[17px] font-normal tracking-[-0.01em]"
              >
                <span>{item.label}</span>
                <span
                  className={`absolute -bottom-2 w-1.5 h-1.5 rounded-full ${dotColor} transition-transform duration-300 ease-out ${
                    isActive ? "scale-100" : "scale-0 group-hover:scale-100"
                  }`}
                />
              </TransitionLink>
            </MagneticButton>
          );
        })}
      </nav>

      {/* Mobile Menu Trigger */}
      <button
        type="button"
        onClick={openMobileMenu}
        className="md:hidden inline-flex items-center gap-2 text-base font-normal cursor-pointer"
        aria-label="Open navigation menu"
      >
        <span className={`w-1.5 h-1.5 rounded-full ${dotColor}`} />
        <span>Menu</span>
      </button>
    </header>
  );
}
