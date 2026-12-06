import React from "react";
import { HeroSection } from "@/components/home/HeroSection";
import { AboutTeaser } from "@/components/home/AboutTeaser";
import { RecentWork } from "@/components/home/RecentWork";
import { CurvedFooter } from "@/components/CurvedFooter";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutTeaser />
      <RecentWork />
      <CurvedFooter topBgColor="#FFFFFF" />
    </>
  );
}
