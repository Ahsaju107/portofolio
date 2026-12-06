import React from "react";
import type { Metadata } from "next";
import { WorkClient } from "@/components/work/WorkClient";

export const metadata: Metadata = {
  title: "Work — Ahmad Saddam Juwardi",
  description:
    "Selected networking, IoT hardware, and full-stack web engineering projects by Ahmad Saddam Juwardi.",
};

export default function WorkPage() {
  return <WorkClient />;
}
