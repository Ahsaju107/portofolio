import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { TransitionProvider } from "@/components/TransitionProvider";
import { Preloader } from "@/components/Preloader";
import { Navbar } from "@/components/Navbar";
import { SideDrawer } from "@/components/SideDrawer";
import { PageTransition } from "@/components/PageTransition";
import { CustomCursor } from "@/components/CustomCursor";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ahmad Saddam Juwardi — Internet Engineering Technology",
  description:
    "Personal portfolio of Ahmad Saddam Juwardi — Internet Engineering Technology student at PENS focusing on networking, IoT systems, and modern web development.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plusJakarta.variable} antialiased`}>
      <body className="min-h-screen bg-white text-[#1C1D20] selection:bg-[#455CE9] selection:text-white">
        <SmoothScrollProvider>
          <TransitionProvider>
            <Preloader />
            <Navbar />
            <SideDrawer />
            <main className="relative w-full overflow-x-clip">{children}</main>
            <PageTransition />
            <CustomCursor />
          </TransitionProvider>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
