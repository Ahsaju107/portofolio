import React from "react";
import type { Metadata } from "next";
import { AboutClient } from "@/components/about/AboutClient";

export const metadata: Metadata = {
  title: "About — Ahmad Saddam Juwardi",
  description:
    "Education timeline, experience, achievements, and certifications of Ahmad Saddam Juwardi (PENS Internet Engineering Technology).",
};

export default function AboutPage() {
  return <AboutClient />;
}
