import React from "react";
import type { Metadata } from "next";
import { ContactClient } from "@/components/contact/ContactClient";

export const metadata: Metadata = {
  title: "Contact — Ahmad Saddam Juwardi",
  description:
    "Get in touch with Ahmad Saddam Juwardi for networking, IoT hardware, or web development collaborations.",
};

export default function ContactPage() {
  return <ContactClient />;
}
