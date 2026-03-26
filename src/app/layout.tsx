import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";

import { SmoothScrollProvider } from "@/components/ui/SmoothScrollProvider";

import "./globals.css";

export const metadata: Metadata = {
  title: "Jesko Jets Cinematic Experience",
  description: "A scroll-scrubbed cinematic landing page built with Next.js, Framer Motion, Lenis, and Tailwind CSS."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${GeistSans.variable} bg-ink font-sans text-frost antialiased`}>
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
