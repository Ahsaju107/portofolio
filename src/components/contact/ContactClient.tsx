"use client";

import React, { useEffect, useState } from "react";
import { Check } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { DiagonalArrow } from "../Icons";
import { MagneticButton } from "../MagneticButton";
import { PortraitPlaceholder } from "../ProjectArtwork";
import { PopcornText } from "../TextAnimations";

interface FormState {
  name: string;
  email: string;
  organization: string;
  services: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function ContactClient() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    organization: "",
    services: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [localTime, setLocalTime] = useState<string>("--:-- WIB");

  useEffect(() => {
    const updateTime = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-US", {
          timeZone: PROFILE.timezone,
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }).format(new Date());
        setLocalTime(`${formatted} ${PROFILE.timezoneLabel}`);
      } catch {
        setLocalTime("12:00 PM WIB");
      }
    };
    updateTime();
    const interval = setInterval(updateTime, 15000);
    return () => clearInterval(interval);
  }, []);

  const handleChange = (
    field: keyof FormState,
    value: string
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (field in errors) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors: FormErrors = {};

    if (!form.name.trim()) {
      nextErrors.name = "Please enter your name.";
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!form.message.trim()) {
      nextErrors.message = "Please include a short message.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setSubmitted(true);
  };

  return (
    <div className="min-h-screen w-full bg-[#1C1D20] text-white pt-36 sm:pt-44 pb-10">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-12 md:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20">
          {/* Left Column: Heading + Numbered Minimalist Form */}
          <div className="lg:col-span-8">
            <PopcornText
              as="h1"
              triggerOnScroll={false}
              className="text-[clamp(3rem,6.8vw,5.75rem)] font-normal leading-[1.04] tracking-[-0.03em] mb-16 sm:mb-20"
            >
              Let&apos;s start a <br className="hidden sm:block" />
              project together
            </PopcornText>

            {submitted ? (
              <div className="py-16 border-t border-b border-white/15">
                <div className="w-12 h-12 rounded-full bg-[#455CE9] flex items-center justify-center mb-6">
                  <Check className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-3xl sm:text-4xl font-normal tracking-[-0.02em] mb-3">
                  Thank you, {form.name}.
                </h2>
                <p className="text-base sm:text-lg text-white/70 max-w-lg mb-8">
                  Your inquiry has been prepared. For direct correspondence, you
                  can also reach out via{" "}
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="text-white underline underline-offset-4 hover:text-[#455CE9]"
                  >
                    {PROFILE.email}
                  </a>
                  .
                </p>
                <MagneticButton
                  onClick={() => {
                    setSubmitted(false);
                    setForm({
                      name: "",
                      email: "",
                      organization: "",
                      services: "",
                      message: "",
                    });
                  }}
                  liquidFill
                  liquidColor="#455CE9"
                  className="px-7 py-3.5 rounded-full border border-white/25 text-sm text-white"
                >
                  Send another message
                </MagneticButton>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                {/* 01 */}
                <div className="border-t border-white/18 py-8 sm:py-10">
                  <label
                    htmlFor="contact-name"
                    className="flex items-start gap-6 sm:gap-10 cursor-text"
                  >
                    <span className="text-xs sm:text-sm text-white/40 pt-1.5 tabular-nums">
                      01
                    </span>
                    <div className="flex-1">
                      <span className="block text-xl sm:text-[26px] font-normal mb-3">
                        What&apos;s your name?
                      </span>
                      <input
                        id="contact-name"
                        type="text"
                        placeholder="Ahmad Saddam *"
                        value={form.name}
                        onChange={(e) => handleChange("name", e.target.value)}
                        className="w-full bg-transparent text-lg sm:text-xl text-white placeholder:text-white/30 focus:outline-none"
                      />
                      {errors.name && (
                        <p className="text-xs text-[#ff6b6b] mt-2">
                          {errors.name}
                        </p>
                      )}
                    </div>
                  </label>
                </div>

                {/* 02 */}
                <div className="border-t border-white/18 py-8 sm:py-10">
                  <label
                    htmlFor="contact-email"
                    className="flex items-start gap-6 sm:gap-10 cursor-text"
                  >
                    <span className="text-xs sm:text-sm text-white/40 pt-1.5 tabular-nums">
                      02
                    </span>
                    <div className="flex-1">
                      <span className="block text-xl sm:text-[26px] font-normal mb-3">
                        What&apos;s your email?
                      </span>
                      <input
                        id="contact-email"
                        type="email"
                        placeholder="name@organization.com *"
                        value={form.email}
                        onChange={(e) => handleChange("email", e.target.value)}
                        className="w-full bg-transparent text-lg sm:text-xl text-white placeholder:text-white/30 focus:outline-none"
                      />
                      {errors.email && (
                        <p className="text-xs text-[#ff6b6b] mt-2">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </label>
                </div>

                {/* 03 */}
                <div className="border-t border-white/18 py-8 sm:py-10">
                  <label
                    htmlFor="contact-org"
                    className="flex items-start gap-6 sm:gap-10 cursor-text"
                  >
                    <span className="text-xs sm:text-sm text-white/40 pt-1.5 tabular-nums">
                      03
                    </span>
                    <div className="flex-1">
                      <span className="block text-xl sm:text-[26px] font-normal mb-3">
                        What&apos;s the name of your organization?
                      </span>
                      <input
                        id="contact-org"
                        type="text"
                        placeholder="PENS / Studio / Company"
                        value={form.organization}
                        onChange={(e) =>
                          handleChange("organization", e.target.value)
                        }
                        className="w-full bg-transparent text-lg sm:text-xl text-white placeholder:text-white/30 focus:outline-none"
                      />
                    </div>
                  </label>
                </div>

                {/* 04 */}
                <div className="border-t border-white/18 py-8 sm:py-10">
                  <label
                    htmlFor="contact-services"
                    className="flex items-start gap-6 sm:gap-10 cursor-text"
                  >
                    <span className="text-xs sm:text-sm text-white/40 pt-1.5 tabular-nums">
                      04
                    </span>
                    <div className="flex-1">
                      <span className="block text-xl sm:text-[26px] font-normal mb-3">
                        What services are you looking for?
                      </span>
                      <input
                        id="contact-services"
                        type="text"
                        placeholder="Network Engineering, IoT System, Web Development..."
                        value={form.services}
                        onChange={(e) =>
                          handleChange("services", e.target.value)
                        }
                        className="w-full bg-transparent text-lg sm:text-xl text-white placeholder:text-white/30 focus:outline-none"
                      />
                    </div>
                  </label>
                </div>

                {/* 05 */}
                <div className="border-t border-white/18 py-8 sm:py-10">
                  <label
                    htmlFor="contact-message"
                    className="flex items-start gap-6 sm:gap-10 cursor-text"
                  >
                    <span className="text-xs sm:text-sm text-white/40 pt-1.5 tabular-nums">
                      05
                    </span>
                    <div className="flex-1">
                      <span className="block text-xl sm:text-[26px] font-normal mb-3">
                        Your message
                      </span>
                      <textarea
                        id="contact-message"
                        rows={4}
                        placeholder="Hello Saddam, can you help me with... *"
                        value={form.message}
                        onChange={(e) =>
                          handleChange("message", e.target.value)
                        }
                        className="w-full bg-transparent text-lg sm:text-xl text-white placeholder:text-white/30 focus:outline-none resize-none"
                      />
                      {errors.message && (
                        <p className="text-xs text-[#ff6b6b] mt-2">
                          {errors.message}
                        </p>
                      )}
                    </div>
                  </label>
                </div>

                {/* Hairline + Overlapping Magnetic Royal Blue Submit Button */}
                <div className="relative mt-10 mb-28 sm:mb-32 border-t border-white/18">
                  <div className="absolute right-4 sm:right-14 -top-[72px] sm:-top-[88px]">
                    <MagneticButton
                      type="submit"
                      liquidFill
                      liquidColor="#334BD3"
                      strength={0.35}
                      className="w-36 h-36 sm:w-44 sm:h-44 rounded-full bg-[#455CE9] text-white text-base font-normal"
                    >
                      Send it!
                    </MagneticButton>
                  </div>
                </div>
              </form>
            )}
          </div>

          {/* Right Column: Avatar, Contact Details, Location, Socials */}
          <div className="lg:col-span-4 lg:pt-8 space-y-12">
            <div>
              <PortraitPlaceholder
                variant="avatar"
                className="w-20 h-20 sm:w-24 sm:h-24 mb-8"
              />
              <DiagonalArrow
                direction="down-right"
                className="w-4 h-4 text-white/70"
              />
            </div>

            <div>
              <p className="text-[11px] uppercase tracking-[0.08em] text-white/45 mb-3">
                Contact Details
              </p>
              <div className="flex flex-col gap-2 text-base sm:text-[17px] text-white/90">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="hover:text-[#455CE9] transition-colors w-fit"
                >
                  {PROFILE.email}
                </a>
                <a
                  href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
                  className="hover:text-[#455CE9] transition-colors w-fit"
                >
                  {PROFILE.phone}
                </a>
              </div>
            </div>

            <div>
              <p className="text-[11px] uppercase tracking-[0.08em] text-white/45 mb-3">
                Location
              </p>
              <p className="text-base sm:text-[17px] text-white/90">{PROFILE.fullName}</p>
              <p className="text-base sm:text-[17px] text-white/75">{PROFILE.locationFull}</p>
            </div>

            <div>
              <p className="text-[11px] uppercase tracking-[0.08em] text-white/45 mb-3">
                Socials
              </p>
              <div className="flex flex-col gap-2.5 text-base sm:text-[17px] text-white/90">
                {PROFILE.socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#455CE9] transition-colors w-fit"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Metadata Bar */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-8 pt-8 mt-12 border-t border-white/10">
          <div className="flex flex-wrap items-center gap-10 sm:gap-14">
            <div>
              <p className="text-[11px] uppercase tracking-[0.08em] text-white/45 mb-2">
                Version
              </p>
              <p className="text-sm text-white/90">{PROFILE.edition}</p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.08em] text-white/45 mb-2">
                Local Time
              </p>
              <p className="text-sm text-white/90 tabular-nums">{localTime}</p>
            </div>
          </div>

          <div>
            <p className="text-[11px] uppercase tracking-[0.08em] text-white/45 mb-2">
              Socials
            </p>
            <div className="flex items-center gap-6">
              {PROFILE.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-white/90 hover:text-[#455CE9] transition-colors"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
